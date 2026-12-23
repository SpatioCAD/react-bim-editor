
function getState() {
  const key = "__spatio_webgpu_async_pipe_v1";
  let st = globalThis[key];
  if (!st) {
    st = {
      installed: false,
      modules: new Map(),
      layouts: new Map(),
      pending: new Set(),
      ready: new Map(),
      errors: new Map(),
      asyncStarts: 0,
      hits: 0,
      fallbacks: 0,
    };
    globalThis[key] = st;
  }
  return st;
}

export function spatio_webgpu_install_async_shim() {
  const st = getState();
  if (st.installed) return true;
  if (typeof GPUDevice === "undefined" || !GPUDevice.prototype) return false;
  const proto = GPUDevice.prototype;
  if (typeof proto.createComputePipelineAsync !== "function") return false;
  if (typeof proto.createShaderModule !== "function" || typeof proto.createPipelineLayout !== "function" || typeof proto.createComputePipeline !== "function") {
    return false;
  }
  const origCreateShaderModule = proto.createShaderModule;
  const origCreatePipelineLayout = proto.createPipelineLayout;
  const origCreateComputePipeline = proto.createComputePipeline;

  proto.createShaderModule = function(desc) {
    const mod = origCreateShaderModule.call(this, desc);
    if (desc && typeof desc.label === "string" && desc.label.startsWith("spatio_trace_")) {
      st.modules.set(desc.label, { device: this, module: mod });
    }
    return mod;
  };
  proto.createPipelineLayout = function(desc) {
    const layout = origCreatePipelineLayout.call(this, desc);
    if (desc && typeof desc.label === "string" && desc.label.startsWith("spatio_pt_pl:")) {
      st.layouts.set(desc.label, { device: this, layout });
    }
    return layout;
  };
  proto.createComputePipeline = function(desc) {
    if (desc && typeof desc.label === "string" && st.ready.has(desc.label)) {
      const pipe = st.ready.get(desc.label);
      st.ready.delete(desc.label);
      st.hits += 1;
      return pipe;
    }
    if (desc && typeof desc.label === "string" && desc.label.startsWith("trace_")) {
      st.fallbacks += 1;
    }
    return origCreateComputePipeline.call(this, desc);
  };
  st.installed = true;
  return true;
}

export function spatio_webgpu_begin_async_compute_pipeline(pipeLabel, layoutLabel, moduleLabel, entryPoint) {
  const st = getState();
  if (!st.installed) return 0;
  if (st.ready.has(pipeLabel)) return 2;
  if (st.pending.has(pipeLabel)) return 1;
  const modEntry = st.modules.get(moduleLabel);
  const layoutEntry = st.layouts.get(layoutLabel);
  if (!modEntry || !layoutEntry || modEntry.device !== layoutEntry.device) {
    return 0;
  }
  const device = modEntry.device;
  if (typeof device.createComputePipelineAsync !== "function") return 0;
  st.errors.delete(pipeLabel);
  st.pending.add(pipeLabel);
  st.asyncStarts += 1;
  device.createComputePipelineAsync({
    label: pipeLabel,
    layout: layoutEntry.layout,
    compute: { module: modEntry.module, entryPoint },
  }).then(
    (pipeline) => {
      st.pending.delete(pipeLabel);
      st.ready.set(pipeLabel, pipeline);
    },
    (err) => {
      st.pending.delete(pipeLabel);
      st.errors.set(pipeLabel, String(err && err.message ? err.message : err));
    },
  );
  return 1;
}

export function spatio_webgpu_poll_async_compute_pipeline(pipeLabel) {
  const st = getState();
  if (!st.installed) return 0;
  if (st.ready.has(pipeLabel)) return 2;
  if (st.pending.has(pipeLabel)) return 1;
  if (st.errors.has(pipeLabel)) {
    st.errors.delete(pipeLabel);
    return -1;
  }
  return 0;
}

export function spatio_webgpu_clear_async_cache(moduleLabel, layoutLabel) {
  const st = getState();
  if (moduleLabel) st.modules.delete(moduleLabel);
  if (layoutLabel) st.layouts.delete(layoutLabel);
}
