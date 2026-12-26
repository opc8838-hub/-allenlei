(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[220],{574:(e,t,a)=>{"use strict";a.d(t,{default:()=>d});var o=a(5155),r=a(2115);let n=`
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
`;function i(e,t,a){let o=e.createShader(t);if(e.shaderSource(o,a),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(o);throw e.deleteShader(o),Error(t)}return o}function d(){let e=(0,r.useRef)(null),[t,a]=(0,r.useState)(!1);return((0,r.useEffect)(()=>{let o,r,d;if(t)return;let f=e.current,u=f?.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!u)return void a(!0);try{if(o=i(u,u.VERTEX_SHADER,n),r=i(u,u.FRAGMENT_SHADER,l),d=u.createProgram(),u.attachShader(d,o),u.attachShader(d,r),u.linkProgram(d),!u.getProgramParameter(d,u.LINK_STATUS))throw Error(u.getProgramInfoLog(d))}catch(e){console.warn("Hero light shader unavailable:",e),a(!0);return}let s=u.createBuffer();u.bindBuffer(u.ARRAY_BUFFER,s),u.bufferData(u.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),u.STATIC_DRAW),u.useProgram(d);let c=u.getAttribLocation(d,"aPosition");u.enableVertexAttribArray(c),u.vertexAttribPointer(c,2,u.FLOAT,!1,0,0);let m=u.getUniformLocation(d,"uTime"),h=u.getUniformLocation(d,"uAspect"),v=u.getUniformLocation(d,"uIntensity");u.uniform1f(v,1.08),u.clearColor(0,0,0,0);let p=window.matchMedia("(prefers-reduced-motion: reduce)"),b=!0,w=!p.matches,g=0,x=0,A=performance.now(),B=()=>{let e=f.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,window.innerWidth<700?.9:1.15),a=Math.max(1,Math.round(e.width*t)),o=Math.max(1,Math.round(e.height*t));(f.width!==a||f.height!==o)&&(f.width=a,f.height=o,u.viewport(0,0,a,o)),u.uniform1f(h,a/Math.max(1,o))},y=e=>{if(g=0,!b||!w||document.hidden)return;let t=window.innerWidth<700?1e3/30:20;e-x>=t&&(x=e,B(),u.clear(u.COLOR_BUFFER_BIT),u.uniform1f(m,(e-A)/1e3),u.drawArrays(u.TRIANGLES,0,6)),g=window.requestAnimationFrame(y)},P=()=>{let e=b&&w&&!document.hidden;e&&!g&&(g=window.requestAnimationFrame(y)),!e&&g&&(window.cancelAnimationFrame(g),g=0),f.style.opacity=w?"":"0"},C=e=>{w=!e.matches,P()},k=()=>P(),E=new IntersectionObserver(([e])=>{b=e.isIntersecting,P()});return E.observe(f),window.addEventListener("resize",B),document.addEventListener("visibilitychange",k),p.addEventListener?.("change",C),B(),P(),()=>{g&&window.cancelAnimationFrame(g),E.disconnect(),window.removeEventListener("resize",B),document.removeEventListener("visibilitychange",k),p.removeEventListener?.("change",C),u.deleteBuffer(s),u.deleteProgram(d),u.deleteShader(o),u.deleteShader(r)}},[t]),t)?(0,o.jsx)("div",{className:"intro-light-fallback","aria-hidden":"true"}):(0,o.jsx)("canvas",{ref:e,className:"intro-light-canvas","aria-hidden":"true"})}},4515:(e,t,a)=>{Promise.resolve().then(a.bind(a,574)),Promise.resolve().then(a.t.bind(a,8500,23))}},e=>{e.O(0,[500,441,794,358],()=>e(e.s=4515)),_N_E=e.O()}]);