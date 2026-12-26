import { useEffect, useRef, useState } from "react";
import { createShader } from "../lib/gl.js";
import { profile } from "../data.js";

// A dusk lake under mountain ridges. The name sits on the far shore and reflects in rippling water.
const FRAG = `
uniform vec2 res; uniform float time, intro, light; uniform sampler2D word;
uniform vec3 drops[10];
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(float x){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(vec2(x,3.7*float(i)));x*=2.07;a*=.5;}return s;}
vec3 scene(vec2 uv, float asp){
  float hz=.40; float y=uv.y-hz; float x=(uv.x-.5)*asp;
  vec3 top=mix(vec3(.028,.047,.16),vec3(.62,.70,.93),light);
  vec3 mid=mix(vec3(.21,.17,.46),vec3(.86,.83,.96),light);
  vec3 low=mix(vec3(.98,.50,.36),vec3(1.,.80,.66),light);
  vec3 c=mix(low,mid,smoothstep(0.,.22,y)); c=mix(c,top,smoothstep(.16,.58,y));
  vec2 sp=vec2(x-asp*.24,y-.21-(1.-intro)*-.18);
  float d=length(sp);
  c+=vec3(1.,.66,.16)*(.34*exp(-d*7.));
  c=mix(c,vec3(1.,.77,.30),smoothstep(.062,.058,d));
  vec2 g=uv*vec2(asp,1.)*90.; float st=step(.985,hash(floor(g)));
  c+=st*smoothstep(.35,.05,length(fract(g)-.5))*smoothstep(.2,.5,y)*(.5+.5*sin(time*2.+hash(floor(g))*40.))*(1.-light);
  for(int i=0;i<3;i++){ float fi=float(i);
    float h=(.215-fi*.062)*(.35+fbm(x*(1.5+fi*.9)+fi*11.+time*.004*fi))*(.55+.45*intro);
    vec3 m=mix(vec3(.24,.19,.45),vec3(.035,.05,.15),fi/2.);
    m=mix(m,mix(vec3(.60,.62,.84),vec3(.20,.27,.50),fi/2.),light);
    float e=smoothstep(h+.002,h,y);
    float snow=(i==0)?smoothstep(h-.03,h,y)*smoothstep(.13,.19,h):0.;
    c=mix(c,mix(m,vec3(.93,.86,.95),snow*.55),e);
  }
  return c;
}
void main(){
  vec2 uv=gl_FragCoord.xy/res; float asp=res.x/res.y; float hz=.40;
  vec3 c; vec2 w=vec2(0.);
  for(int i=0;i<10;i++){ float age=time-drops[i].z; if(age<0.||age>3.) continue;
    vec2 q=(uv-drops[i].xy)*vec2(asp,3.2); float r=length(q);
    float ring=sin((r-age*.55)*60.)*exp(-pow((r-age*.55)*11.,2.))*(1.-age/3.);
    w+=normalize(q+1e-4)*ring*.012; }
  if(uv.y>=hz){
    c=scene(uv,asp);
    vec4 t=texture2D(word,uv); c=mix(c,t.rgb,t.a);
  } else {
    float depth=(hz-uv.y)/hz;
    float wx=sin(uv.y*190./(depth+.35)+time*1.6+noise(uv*vec2(9.,40.))*5.)*.0035*(depth+.15)
            +(noise(vec2(uv.x*14.,uv.y*70.-time*.9))-.5)*.022*depth;
    vec2 m=vec2(uv.x+wx,2.*hz-uv.y+wx*.6)+w;
    c=scene(m,asp);
    vec4 t=texture2D(word,m); c=mix(c,t.rgb,t.a*.8);
    c*=mix(.82,.42,depth); c=mix(c,mix(vec3(.04,.07,.22),vec3(.66,.73,.93),light),depth*.5);
    c+=vec3(1.,.7,.3)*smoothstep(.72,1.,noise(vec2(uv.x*30.+time*.2,uv.y*260.+time)))*exp(-abs((uv.x-.5)*asp-asp*.24)*7.)*.55;
    c+=(abs(w.x)+abs(w.y))*9.;
  }
  c+=(hash(uv*res+time)-.5)*.025;
  gl_FragColor=vec4(c,1.);
}`;

function paintName(canvas, light) {
  const W = canvas.clientWidth * 1.5;
  const H = canvas.clientHeight * 1.5;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d");
  x.textAlign = "center";
  x.fillStyle = light ? "#141b4a" : "#f4f2ff";
  const lines = W / H < 1.1 ? [profile.firstName, profile.lastName] : [profile.name];
  const font = (s) => `800 ${s}px "Bricolage Grotesque Variable", sans-serif`;
  x.font = font(100);
  const widest = Math.max(...lines.map((l) => x.measureText(l).width));
  const size = Math.min((W * 0.9 * 100) / widest, H * 0.2);
  x.font = font(size);
  const base = H * 0.6 - size * (lines.length > 1 ? 0.3 : 0.12);
  lines.forEach((l, i) => x.fillText(l, W / 2, base - (lines.length - 1 - i) * size * 0.9));
  return c;
}

export default function Lake({ theme }) {
  const ref = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const drops = new Float32Array(30).fill(-10);
    let n = 0;
    let last = 0;
    let painted = "";
    let shader;
    const t0 = performance.now();
    const now = () => (performance.now() - t0) / 1000;

    shader = createShader(canvas, FRAG, {
      onFrame(gl, u, time) {
        const light = themeRef.current === "light";
        const key = `${canvas.width}x${canvas.height}${light}${document.fonts.status}`;
        if (key !== painted && shader) {
          painted = key;
          shader.texture(1, paintName(canvas, light));
          gl.uniform1i(u("word"), 1);
        }
        gl.uniform1f(u("light"), light ? 1 : 0);
        gl.uniform1f(u("intro"), 1 - Math.pow(1 - Math.min(1, time / 3), 3));
        gl.uniform3fv(u("drops[0]"), drops);
      },
    });
    if (!shader) {
      setFailed(true);
      return;
    }
    const add = (x, y) => {
      drops.set([x, y, now()], (n++ % 10) * 3);
    };
    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = 1 - (e.clientY - r.top) / r.height;
      if (y < 0.4 && now() - last > 0.14) {
        last = now();
        add(x, y);
      }
    };
    const rain = setInterval(() => add(Math.random(), Math.random() * 0.32), 1500);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    return () => {
      clearInterval(rain);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      shader.destroy();
    };
  }, []);

  return (
    <div className={`lake ${failed ? "failed" : ""}`}>
      <canvas ref={ref} aria-hidden="true" />
      <h1 className="lake-name">{profile.name}</h1>
    </div>
  );
}
