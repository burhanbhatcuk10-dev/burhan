import { useEffect, useRef } from "react";
import { createShader } from "../lib/gl.js";

// Slow contour ripples used behind page titles. `hue` shifts the colour per page.
const FRAG = `
uniform vec2 res, mouse; uniform float time, hue;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+1.7;a*=.5;}return s;}
vec3 pal(float t){return .55+.45*cos(6.2831*(t+vec3(.0,.12,.32)));}
void main(){
  vec2 uv=gl_FragCoord.xy/res.y; vec2 m=mouse*vec2(res.x/res.y,1.);
  float d=length(uv-m);
  vec2 q=vec2(fbm(uv*1.4+time*.05),fbm(uv*1.4-time*.04+4.));
  float f=fbm(uv*1.2+q*1.6+exp(-d*4.)*.35);
  float line=smoothstep(.09,.0,abs(fract(f*11.-time*.12)-.5)-.02);
  vec3 col=pal(hue+f*.45);
  float a=line*.55+smoothstep(.35,.85,f)*.32+exp(-d*5.)*.18;
  gl_FragColor=vec4(col,a*smoothstep(0.,.45,gl_FragCoord.y/res.y));
}`;

export default function Flow({ hue = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const mouse = [0.7, 0.6];
    const target = [0.7, 0.6];
    const shader = createShader(canvas, FRAG, {
      maxDpr: 1,
      onFrame(gl, u) {
        mouse[0] += (target[0] - mouse[0]) * 0.05;
        mouse[1] += (target[1] - mouse[1]) * 0.05;
        gl.uniform2f(u("mouse"), mouse[0], mouse[1]);
        gl.uniform1f(u("hue"), hue);
      },
    });
    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      target[0] = (e.clientX - r.left) / r.width;
      target[1] = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      shader?.destroy();
    };
  }, [hue]);
  return <canvas ref={ref} className="flow" aria-hidden="true" />;
}
