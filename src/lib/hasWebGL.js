// Some computers have 3D graphics switched off. The astronaut and globe are skipped there, and the rest of the site still works.
export const hasWebGL = (() => {
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
})();
