import { useEffect, useRef, useState } from "react";
import { createShader } from "../lib/gl.js";

// Liquid displacement transition between project images.
const FRAG = `
uniform vec2 res, mouse; uniform float time, mixv; uniform sampler2D a, b;
void main(){
  vec2 uv=gl_FragCoord.xy/res;
  float n=sin(uv.y*9.+time)*.5+sin(uv.x*13.-time*.7)*.5;
  float e=sin(mixv*3.14159);
  vec2 d=uv-mouse; float r=length(d);
  vec2 rip=normalize(d+1e-4)*sin(r*40.-time*5.)*exp(-r*6.)*.012;
  float k=smoothstep(0.,1.,clamp(mixv*1.8-uv.x*.8+n*.1,0.,1.));
  vec2 ua=uv+vec2(n*.12*k,0.)+rip, ub=uv-vec2(n*.12*(1.-k),0.)+rip;
  vec2 s=vec2(.012*e,0.);
  vec3 ca=vec3(texture2D(a,ua+s).r,texture2D(a,ua).g,texture2D(a,ua-s).b);
  vec3 cb=vec3(texture2D(b,ub+s).r,texture2D(b,ub).g,texture2D(b,ub-s).b);
  gl_FragColor=vec4(mix(ca,cb,k),1.);
}`;

export default function Preview({ images, index }) {
  const ref = useRef(null);
  const api = useRef({ from: 0, to: 0, start: 0 });
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const loaded = [];
    const mouse = [0.5, 0.5];
    let shader;
    let dead = false;
    let shown = "";
    Promise.all(
      images.map(
        (src, i) =>
          new Promise((res, rej) => {
            const im = new Image();
            im.onload = () => res((loaded[i] = im));
            im.onerror = rej;
            im.src = src;
          })
      )
    )
      .then(() => {
        if (dead) return;
        shader = createShader(canvas, FRAG, {
          onFrame(gl, u) {
            const s = api.current;
            const key = `${s.from}-${s.to}`;
            if (key !== shown && shader) {
              shown = key;
              shader.texture(0, loaded[s.from]);
              shader.texture(1, loaded[s.to]);
              gl.uniform1i(u("a"), 0);
              gl.uniform1i(u("b"), 1);
            }
            gl.uniform1f(u("mixv"), Math.min(1, (performance.now() - s.start) / 900));
            gl.uniform2f(u("mouse"), mouse[0], mouse[1]);
          },
        });
        setOk(Boolean(shader));
      })
      .catch(() => {});
    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse[0] = (e.clientX - r.left) / r.width;
      mouse[1] = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener("pointermove", move);
    return () => {
      dead = true;
      window.removeEventListener("pointermove", move);
      shader?.destroy();
    };
  }, [images]);

  useEffect(() => {
    const s = api.current;
    if (s.to !== index) api.current = { from: s.to, to: index, start: performance.now() };
  }, [index]);

  return (
    <div className="preview">
      <img src={images[index]} alt="" style={{ opacity: ok ? 0 : 1 }} />
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
}
