import { prefersReducedMotion } from "../hooks.js";

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

/**
 * Runs a full-screen fragment shader on a canvas. Pauses when off screen.
 * Returns null if WebGL is unavailable, so callers can keep their CSS fallback.
 */
export function createShader(canvas, frag, { onFrame, maxDpr = 1.5 } = {}) {
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
  if (!gl) return null;
  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, "precision highp float;\n" + frag));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const cache = {};
  const u = (n) => (n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(prog, n)));

  const texture = (unit, source) => {
    const t = texture[unit] || (texture[unit] = gl.createTexture());
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  };

  let raf = 0;
  let visible = true;
  const still = prefersReducedMotion();
  const t0 = performance.now();

  const draw = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (!w || !h) return; // canvas is leaving the page
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    const time = still ? 8 : (performance.now() - t0) / 1000;
    gl.uniform2f(u("res"), w, h);
    gl.uniform1f(u("time"), time);
    onFrame?.(gl, u, time);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = () => {
    draw();
    raf = visible && !still ? requestAnimationFrame(loop) : 0;
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  });
  io.observe(canvas);
  raf = requestAnimationFrame(loop);

  return {
    gl,
    texture,
    redraw: draw,
    destroy() {
      cancelAnimationFrame(raf);
      raf = 0;
      visible = false;
      io.disconnect();
    },
  };
}
