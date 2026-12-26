(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[220],{574:(e,t,a)=>{"use strict";a.d(t,{default:()=>d});var r=a(5155),o=a(2115);let n=`
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`,l=`
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uAspect;
  uniform float uIntensity;

  const float TAU = 6.28318530718;

  float band(float y, float center, float width) {
    float d = abs(y - center) / width;
    return exp(-d * d);
  }

  float hash1(float p) {
    return fract(sin(p * 127.1) * 43758.5453123);
  }

  float noise1(float p) {
    float i = floor(p);
    float f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(hash1(i), hash1(i + 1.0), f);
  }

  float wave(float x, float time, float frequency, float speed, float sharpness) {
    float phase = x * frequency - time * speed;
    float broad = noise1(phase * 2.25 + 9.0);
    float fine = noise1(phase * 7.8 + 31.0);
    float carrier = 0.5 + 0.5 * sin(phase * TAU + 0.28 * sin(phase * 2.73));
    float value = mix(carrier, broad * 0.72 + fine * 0.28, 0.68);
    return pow(smoothstep(0.12, 0.92, value), sharpness);
  }

  float longPacket(float x, float time, float phase, float speed) {
    float p = fract(x - time * speed + phase);
    float enter = smoothstep(0.02, 0.16, p);
    float leave = 1.0 - smoothstep(0.58, 0.96, p);
    return enter * leave;
  }

  float beamBundle(float y, float center, float width, float x, float time, float phase, float speed) {
    float envelope = band(y, center, width);
    float broadFlow = noise1(x * 3.1 - time * speed + phase);
    float softPulse = 0.5 + 0.5 * sin((x * 1.25 - time * speed * 0.43 + phase) * TAU);
    float texture = 0.34 + 0.44 * broadFlow + 0.22 * softPulse;
    return envelope * texture;
  }

  void main() {
    vec2 uv = vUv;
    float x = uv.x * max(1.0, uAspect / 1.7777778);
    float t = uTime;

    float slow = 0.16 + 0.84 * wave(x, t, 1.35, 0.31, 2.1);
    float medium = 0.12 + 0.88 * wave(x, t, 2.55, 0.54, 3.5);
    float fast = 0.08 + 0.92 * wave(x, t, 5.35, 0.96, 5.4);

    float driftA = 0.0026 * sin(x * 8.7 - t * 5.4) + 0.0012 * sin(x * 21.0 - t * 9.2);
    float driftB = 0.0018 * sin(x * 11.5 - t * 6.8);

    float warmAtmosphere = band(uv.y, 0.555 + driftA * 0.35, 0.102) * (0.07 + 0.17 * slow);
    float redRibbon = band(uv.y, 0.585 + driftA, 0.019) * (0.10 + 0.68 * medium);
    float redCore = band(uv.y, 0.602 + driftA * 0.72, 0.0032) * (0.12 + 1.04 * fast);
    float whiteGlow = band(uv.y, 0.645 + driftB * 0.4, 0.039) * (0.03 + 0.29 * slow);
    float whiteCore = band(uv.y, 0.654 + driftB, 0.0038) * (0.08 + 0.93 * medium);
    float blueRibbon = band(uv.y, 0.708 - driftA * 0.5, 0.017) * (0.06 + 0.48 * medium);
    float blueCore = band(uv.y, 0.724 - driftB * 0.65, 0.0024) * (0.09 + 0.82 * fast);
    float upperTrace = band(uv.y, 0.756 + driftB, 0.0013) * (0.05 + 0.51 * fast);

    float packetA = longPacket(x, t, 0.15, 0.38);
    float packetB = longPacket(x, t, 0.62, 0.27);
    float packetC = longPacket(x, t, 0.86, 0.58);
    redRibbon *= 0.62 + 0.72 * packetA;
    whiteCore *= 0.52 + 0.90 * packetB;
    blueCore *= 0.58 + 0.78 * packetC;

    float bundleWarm = beamBundle(uv.y, 0.628 + driftA * 0.26, 0.054, x, t, 0.4, 1.45)
      * (0.42 + 0.58 * packetA);
    float bundleWarmCore = band(uv.y, 0.635 + driftB * 0.18, 0.022)
      * (0.30 + 0.70 * medium) * (0.52 + 0.48 * packetB);
    float bundleBlue = beamBundle(uv.y, 0.710 - driftB * 0.2, 0.040, x, t, 3.2, 1.08)
      * (0.48 + 0.52 * packetC);
    float bundleWarmLow = beamBundle(uv.y, 0.558 - driftA * 0.16, 0.032, x, t, 2.15, 1.78)
      * (0.50 + 0.50 * packetC);
    float bundleJaw = beamBundle(uv.y, 0.505 + driftA * 0.12, 0.042, x, t, 1.35, 1.32)
      * (0.50 + 0.50 * packetA);
    float bundleBlueHigh = beamBundle(uv.y, 0.770 + driftB * 0.14, 0.055, x, t, 4.25, 0.88)
      * (0.54 + 0.46 * packetB);
    float bundleBlueHighCore = beamBundle(uv.y, 0.766 + driftB * 0.1, 0.024, x, t, 4.25, 0.88)
      * (0.48 + 0.52 * packetB);

    vec3 color = vec3(0.0);
    color += vec3(0.78, 0.035, 0.008) * warmAtmosphere * 0.32;
    color += vec3(1.00, 0.15, 0.035) * bundleWarm * 0.90;
    color += vec3(1.00, 0.82, 0.61) * bundleWarmCore * 1.06;
    color += vec3(0.30, 0.70, 0.92) * bundleBlue * 0.43;
    color += vec3(0.92, 0.095, 0.018) * bundleWarmLow * 0.38;
    color += vec3(1.00, 0.27, 0.085) * bundleJaw * 0.63;
    color += vec3(0.28, 0.66, 0.90) * bundleBlueHigh * 0.66;
    color += vec3(0.78, 0.92, 1.00) * bundleBlueHighCore * 0.86;

    float bundles = max(max(bundleWarm, bundleWarmCore), max(bundleBlue * 0.5, max(max(bundleWarmLow * 0.45, bundleJaw * 0.58), max(bundleBlueHigh * 0.62, bundleBlueHighCore * 0.72))));
    float alpha = clamp(length(color) * 0.15 + bundles * 0.32, 0.0, 0.76);
    gl_FragColor = vec4(color * uIntensity, alpha * uIntensity);
  }
`;function i(e,t,a){let r=e.createShader(t);if(e.shaderSource(r,a),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(t)}return r}function d(){let e=(0,o.useRef)(null),[t,a]=(0,o.useState)(!1);return((0,o.useEffect)(()=>{let r,o,d;if(t)return;let s=e.current,c=s?.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!c)return void a(!0);try{if(r=i(c,c.VERTEX_SHADER,n),o=i(c,c.FRAGMENT_SHADER,l),d=c.createProgram(),c.attachShader(d,r),c.attachShader(d,o),c.linkProgram(d),!c.getProgramParameter(d,c.LINK_STATUS))throw Error(c.getProgramInfoLog(d))}catch(e){console.warn("Hero light shader unavailable:",e),a(!0);return}let f=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,f),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),c.STATIC_DRAW),c.useProgram(d);let u=c.getAttribLocation(d,"aPosition");c.enableVertexAttribArray(u),c.vertexAttribPointer(u,2,c.FLOAT,!1,0,0);let h=c.getUniformLocation(d,"uTime"),m=c.getUniformLocation(d,"uAspect"),p=c.getUniformLocation(d,"uIntensity");c.uniform1f(p,1.08),c.clearColor(0,0,0,0);let b=window.matchMedia("(prefers-reduced-motion: reduce)"),v=!0,w=!b.matches,x=0,g=0,y=performance.now(),A=()=>{let e=s.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,window.innerWidth<700?.9:1.15),a=Math.max(1,Math.round(e.width*t)),r=Math.max(1,Math.round(e.height*t));(s.width!==a||s.height!==r)&&(s.width=a,s.height=r,c.viewport(0,0,a,r)),c.uniform1f(m,a/Math.max(1,r))},B=e=>{if(x=0,!v||!w||document.hidden)return;let t=window.innerWidth<700?1e3/30:20;e-g>=t&&(g=e,A(),c.clear(c.COLOR_BUFFER_BIT),c.uniform1f(h,(e-y)/1e3),c.drawArrays(c.TRIANGLES,0,6)),x=window.requestAnimationFrame(B)},C=()=>{let e=v&&w&&!document.hidden;e&&!x&&(x=window.requestAnimationFrame(B)),!e&&x&&(window.cancelAnimationFrame(x),x=0),s.style.opacity=w?"":"0"},k=e=>{w=!e.matches,C()},P=()=>C(),E=new IntersectionObserver(([e])=>{v=e.isIntersecting,C()});return E.observe(s),window.addEventListener("resize",A),document.addEventListener("visibilitychange",P),b.addEventListener?.("change",k),A(),C(),()=>{x&&window.cancelAnimationFrame(x),E.disconnect(),window.removeEventListener("resize",A),document.removeEventListener("visibilitychange",P),b.removeEventListener?.("change",k),c.deleteBuffer(f),c.deleteProgram(d),c.deleteShader(r),c.deleteShader(o)}},[t]),t)?(0,r.jsx)("div",{className:"intro-light-fallback","aria-hidden":"true"}):(0,r.jsx)("canvas",{ref:e,className:"intro-light-canvas","aria-hidden":"true"})}},7634:(e,t,a)=>{Promise.resolve().then(a.bind(a,9300)),Promise.resolve().then(a.bind(a,574)),Promise.resolve().then(a.t.bind(a,8500,23))},9300:(e,t,a)=>{"use strict";a.d(t,{default:()=>n});var r=a(5155),o=a(2115);function n({contact:e}){let[t,a]=(0,o.useState)(!1),l=async e=>{try{await navigator.clipboard.writeText(e),a(!0),window.setTimeout(()=>a(!1),1800)}catch{let t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();try{document.execCommand("copy"),a(!0),window.setTimeout(()=>a(!1),1800)}finally{document.body.removeChild(t)}}},i=e.find(e=>"WeChat"===e.en||"微信"===e.zh),d=e.filter(e=>e!==i);return(0,r.jsxs)("section",{id:"contact",className:"ab-contact-sec",children:[(0,r.jsx)("h2",{className:"ab-h",children:"联系 Contact"}),(0,r.jsxs)("p",{className:"ab-contact",children:["合作、演讲与课程邀约，欢迎联系。",(0,r.jsx)("span",{children:"For projects, talks and workshops."})]}),i?(0,r.jsxs)("div",{className:"ab-wx-card",children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("p",{className:"ab-wx-label",children:["微信联系 \xb7 黎健堂",(0,r.jsx)("span",{children:"WeChat"})]}),(0,r.jsx)("p",{className:"ab-wx-id",children:i.value}),(0,r.jsx)("p",{className:"ab-wx-note",children:"添加时请备注你感兴趣的合作、演讲或课程"})]}),(0,r.jsx)("button",{type:"button",className:"ab-wx-btn",onClick:()=>l(i.value),children:t?"已复制微信号 ✓":"复制微信号"})]}):null,(0,r.jsx)("ul",{className:"ab-list ab-reach",children:d.map(e=>(0,r.jsxs)("li",{children:[(0,r.jsx)("span",{children:(0,r.jsx)("b",{children:e.zh})}),(0,r.jsx)("span",{className:"en",children:e.en}),(0,r.jsx)("em",{children:e.href?(0,r.jsxs)("a",{href:e.href,target:e.href.startsWith("http")?"_blank":void 0,rel:e.href.startsWith("http")?"noopener noreferrer":void 0,children:[e.value,e.href.startsWith("http")?" ↗":""]}):e.value})]},e.zh))})]})}}},e=>{e.O(0,[500,441,794,358],()=>e(e.s=7634)),_N_E=e.O()}]);