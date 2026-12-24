// Dedicated Web Worker for SpatioCAD pure-CPU scene preparation (PBR packing + BVH build).
// Bootstrapped as `{ type: "module" }` so wasm-bindgen ES module & `./snippets/...` resolve cleanly.

let initialized = false;
let wasmModuleExports = null;
let initError = null;
let messageQueue = Promise.resolve();

async function fetchChunkFromCacheOrNetwork(url, cacheBucket) {
  let cache = null;
  if (typeof caches !== "undefined") {
    try {
      cache = await caches.open(cacheBucket || "spatiocad-wasm-v1");
      const matched = await cache.match(url);
      if (matched && matched.ok) {
        return matched;
      }
    } catch (_) {}
  }
  const resp = await fetch(url);
  if (!resp.ok) {
    throw new Error(`HTTP ${resp.status} fetching WASM chunk ${url}`);
  }
  if (cache) {
    try {
      await cache.put(url, resp.clone());
    } catch (_) {}
  }
  return resp;
}

async function buildStudioDecompressedWasmResponse(partUrls, cacheBucket) {
  const responses = await Promise.all(
    partUrls.map((url) => fetchChunkFromCacheOrNetwork(url, cacheBucket)),
  );
  const combinedStream = new ReadableStream({
    async start(controller) {
      try {
        for (const resp of responses) {
          if (resp.body) {
            const reader = resp.body.getReader();
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              controller.enqueue(value);
            }
          } else {
            controller.enqueue(new Uint8Array(await resp.arrayBuffer()));
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });
  const wasmStream = combinedStream.pipeThrough(new DecompressionStream("gzip"));
  return new Response(wasmStream, {
    headers: { "Content-Type": "application/wasm" },
  });
}

async function initializeWasm(cfg) {
  if (initialized && wasmModuleExports) {
    return wasmModuleExports;
  }
  if (!cfg || !cfg.glueUrl) {
    throw new Error("Missing glueUrl in worker init message");
  }
  const mod = await import(cfg.glueUrl);
  const initFn = mod.default;
  if (typeof initFn !== "function") {
    throw new Error("wasm-bindgen glue module missing default init() export");
  }

  let didInit = false;
  if (typeof WebAssembly !== "undefined" && cfg.wasmModule instanceof WebAssembly.Module) {
    await initFn({ module_or_path: cfg.wasmModule });
    didInit = true;
  } else if (cfg.wasmBytes && (cfg.wasmBytes instanceof ArrayBuffer || ArrayBuffer.isView(cfg.wasmBytes))) {
    await initFn({ module_or_path: cfg.wasmBytes });
    didInit = true;
  } else if (Array.isArray(cfg.wasmPartUrls) && cfg.wasmPartUrls.length >= 2) {
    const wasmResp = await buildStudioDecompressedWasmResponse(
      cfg.wasmPartUrls,
      cfg.wasmCacheBucket || "spatiocad-wasm-v1",
    );
    await initFn({ module_or_path: wasmResp });
    didInit = true;
  } else if (cfg.wasmUrl) {
    await initFn({ module_or_path: cfg.wasmUrl });
    didInit = true;
  } else {
    await initFn();
    didInit = true;
  }

  if (!didInit || typeof mod.spatio_worker_build_trace_scene !== "function") {
    throw new Error("spatio_worker_build_trace_scene export missing from wasm-bindgen module");
  }

  wasmModuleExports = mod;
  initialized = true;
  initError = null;
  return mod;
}

async function handleMessage(msg) {
  if (!msg || typeof msg !== "object") return;

  if (msg.type === "init") {
    try {
      await initializeWasm(msg);
      self.postMessage({ type: "ready" });
    } catch (err) {
      initError = String(err && err.stack ? err.stack : err);
      self.postMessage({ type: "init-error", error: initError });
    }
    return;
  }

  if (msg.type === "build") {
    const jobId = msg.jobId;
    try {
      if (!initialized) {
        if (initError) {
          throw new Error(initError);
        }
        throw new Error("Worker received build before init completed");
      }
      if (!(msg.prepBuffer instanceof ArrayBuffer)) {
        throw new Error("Missing prepBuffer ArrayBuffer in build message");
      }

      const inputBytes = new Uint8Array(msg.prepBuffer);
      let lastPostMs = 0;
      let lastStage = "";
      const progressCb = (stageLabel, fraction) => {
        const now = typeof performance !== "undefined" ? performance.now() : Date.now();
        const label = String(stageLabel || "");
        const frac = Number(fraction) || 0;
        if (label !== lastStage || frac >= 1.0 || now - lastPostMs >= 32) {
          lastStage = label;
          lastPostMs = now;
          self.postMessage({
            type: "progress",
            jobId,
            stageLabel: label,
            fraction: frac,
          });
        }
      };

      const outView = wasmModuleExports.spatio_worker_build_trace_scene(inputBytes, progressCb);
      const resultBuffer =
        outView.byteOffset === 0 && outView.byteLength === outView.buffer.byteLength
          ? outView.buffer
          : outView.slice().buffer;
      self.postMessage({ type: "done", jobId, resultBuffer }, [resultBuffer]);
    } catch (err) {
      self.postMessage({
        type: "error",
        jobId,
        error: String(err && err.message ? err.message : err),
      });
    }
  }
}

self.onmessage = (event) => {
  const data = event && event.data;
  messageQueue = messageQueue.then(() => handleMessage(data));
};
