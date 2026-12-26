(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[974],{574:(e,t,a)=>{"use strict";a.d(t,{default:()=>l});var i=a(5155),r=a(2115);let o=`
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`,n=`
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
`;function s(e,t,a){let i=e.createShader(t);if(e.shaderSource(i,a),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i);throw e.deleteShader(i),Error(t)}return i}function l(){let e=(0,r.useRef)(null),[t,a]=(0,r.useState)(!1);return((0,r.useEffect)(()=>{let i,r,l;if(t)return;let d=e.current,u=d?.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!u)return void a(!0);try{if(i=s(u,u.VERTEX_SHADER,o),r=s(u,u.FRAGMENT_SHADER,n),l=u.createProgram(),u.attachShader(l,i),u.attachShader(l,r),u.linkProgram(l),!u.getProgramParameter(l,u.LINK_STATUS))throw Error(u.getProgramInfoLog(l))}catch(e){console.warn("Hero light shader unavailable:",e),a(!0);return}let h=u.createBuffer();u.bindBuffer(u.ARRAY_BUFFER,h),u.bufferData(u.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),u.STATIC_DRAW),u.useProgram(l);let c=u.getAttribLocation(l,"aPosition");u.enableVertexAttribArray(c),u.vertexAttribPointer(c,2,u.FLOAT,!1,0,0);let p=u.getUniformLocation(l,"uTime"),m=u.getUniformLocation(l,"uAspect"),f=u.getUniformLocation(l,"uIntensity");u.uniform1f(f,1.08),u.clearColor(0,0,0,0);let v=window.matchMedia("(prefers-reduced-motion: reduce)"),g=!0,w=!v.matches,y=0,x=0,b=performance.now(),k=()=>{let e=d.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,window.innerWidth<700?.9:1.15),a=Math.max(1,Math.round(e.width*t)),i=Math.max(1,Math.round(e.height*t));(d.width!==a||d.height!==i)&&(d.width=a,d.height=i,u.viewport(0,0,a,i)),u.uniform1f(m,a/Math.max(1,i))},T=e=>{if(y=0,!g||!w||document.hidden)return;let t=window.innerWidth<700?1e3/30:20;e-x>=t&&(x=e,k(),u.clear(u.COLOR_BUFFER_BIT),u.uniform1f(p,(e-b)/1e3),u.drawArrays(u.TRIANGLES,0,6)),y=window.requestAnimationFrame(T)},A=()=>{let e=g&&w&&!document.hidden;e&&!y&&(y=window.requestAnimationFrame(T)),!e&&y&&(window.cancelAnimationFrame(y),y=0),d.style.opacity=w?"":"0"},M=e=>{w=!e.matches,A()},S=()=>A(),L=new IntersectionObserver(([e])=>{g=e.isIntersecting,A()});return L.observe(d),window.addEventListener("resize",k),document.addEventListener("visibilitychange",S),v.addEventListener?.("change",M),k(),A(),()=>{y&&window.cancelAnimationFrame(y),L.disconnect(),window.removeEventListener("resize",k),document.removeEventListener("visibilitychange",S),v.removeEventListener?.("change",M),u.deleteBuffer(h),u.deleteProgram(l),u.deleteShader(i),u.deleteShader(r)}},[t]),t)?(0,i.jsx)("div",{className:"intro-light-fallback","aria-hidden":"true"}):(0,i.jsx)("canvas",{ref:e,className:"intro-light-canvas","aria-hidden":"true"})}},3583:(e,t,a)=>{"use strict";a.d(t,{default:()=>R});var i=a(5155),r=a(2115),o=a(8500),n=a.n(o),s=a(5269),l=a(9625),d=a(5911);let u=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,h=`
  precision highp float;

  #define MAX_PLANES 32
  #define MAX_LINKS 32

  varying vec2 vUv;

  uniform vec2  uResolution;   // canvas size in px
  uniform vec2  uSize;         // resting plane size in px
  uniform float uRadius;       // resting corner radius in px

  // per-plane state, driven from JS
  uniform float uCount;
  uniform vec2  uPos[MAX_PLANES];    // centre in px, origin at screen centre
  uniform float uRot[MAX_PLANES];    // radians
  // xy = 0..1 per axis, z = brightness (1 = lit, 0 = black), w = which atlas
  // cell this plane wears. All three ride in here rather than in arrays of
  // their own because GLSL ES gives every element of a uniform array a full
  // vec4 row whatever it is declared as — zw were already being paid for and
  // thrown away. The cell is resolved on the CPU because it depends on where
  // the plane sits on the ring, not on its index, and working that out per
  // pixel in the loop below would be absurd.
  uniform vec4  uScale[MAX_PLANES];

  // honey threads between neighbours, driven from JS
  uniform float uLinkCount;
  uniform vec2  uLinkA[MAX_LINKS];
  uniform vec2  uLinkB[MAX_LINKS];
  // (radius at the ends, radius at the pinch, droop, fillet)
  uniform vec4  uLinkPar[MAX_LINKS];

  uniform float uK;            // smin blend strength in px
  uniform float uWobble;       // surface tension noise amount, px
  uniform float uTime;
  uniform vec3  uColor;
  uniform vec3  uPage;         // what is behind the ring, for the tag to read

  // All the artwork lives in one atlas: ESSL 1.00 cannot index an array of
  // samplers with a varying index, so a per-plane texture is not an option.
  uniform sampler2D uAtlas;
  uniform vec2  uGrid;         // atlas cells across, down
  uniform float uBlend;        // px over which neighbouring art crossfades
  uniform float uTextured;
  uniform sampler2D uVideo;    // one active front-card preview at a time
  uniform float uVideoCell;
  uniform float uVideoMix;
  uniform vec4 uVideoFit;      // cover-fit scale.xy and offset.xy

  // --- pointer -------------------------------------------------------------
  // Nothing is ever drawn at the cursor. It only changes how the ring behaves
  // around it: the field goes soft, and a wake runs out through the surface.
  // Packed into vec4s for the same reason the link parameters are.
  uniform vec4 uMouse;  // cursor.xy px, presence 0..1, blend px added at it
  uniform vec4 uMelt;   // reach px, wake px, wake frequency, wake speed

  // --- the cursor tag ------------------------------------------------------
  // Drawn in this pass with everything else rather than as an element over the
  // canvas. That is what lets its label inspect the pixels it is sitting on and
  // invert against them, and it means the glass refracts the ring the same way
  // the lip does instead of having to sample it back out of a backdrop.
  uniform sampler2D uTagTex;  // the label; only its alpha is used, as a mask
  uniform vec4 uTag;   // centre.xy px, scale.xy — scale 0 is simply absent
  uniform vec4 uTagP;  // half width, half height, corner radius, refract px
  uniform vec4 uTagQ;  // frost, rim gain, unused, unused

  vec2 atlasUV(vec2 uv, float idx) {
    float col = mod(idx, uGrid.x);
    float row = floor(idx / uGrid.x);
    return (vec2(col, row) + uv) / uGrid;
  }


  // --- glass lip -----------------------------------------------------------
  // A band along the top and bottom of the screen behaving like the rounded
  // edge of a thick glass sheet. Because the whole scene is evaluated from p,
  // warping p here refracts the planes and the honey together, with no second
  // pass and no render target.
  uniform float uBandTop;     // px
  uniform float uBandBottom;  // px
  uniform vec4  uGlass;       // refract px, squeeze, ripple px, ripple freq
  uniform float uFringe;      // px of chromatic split inside the band
  uniform float uSheen;       // lift applied across the lip

  // Warps p in place and returns how deep into the lip this pixel sits, 0..1.
  float glassBend(inout vec2 p) {
    float band = p.y > 0.0 ? uBandTop : uBandBottom;
    if (band <= 0.5) return 0.0;

    float dy = abs(p.y) - (uResolution.y * 0.5 - band);
    if (dy <= 0.0) return 0.0;

    float t = clamp(dy / band, 0.0, 1.0);
    // Circular profile: barely bends at the inner edge, falls away sharply at
    // the very edge, which is what reads as thickness rather than a gradient.
    float bend = 1.0 - sqrt(max(0.0, 1.0 - t * t));

    float s = sign(p.y);
    // Sampling back toward centre throws content outward, so the image
    // stretches forward into the lip and swells as it reaches the edge.
    // Both terms are signed: negatives invert the lip and compress instead.
    p.y -= s * bend * (uGlass.x + sin(p.x * uGlass.w) * uGlass.z);
    p.x *= 1.0 - bend * uGlass.y;

    return bend;
  }

  // --- simplex noise -------------------------------------------------------
  // Copyright (C) 2011 Ashima Arts. All rights reserved.
  // Copyright (C) 2011-2016 by Stefan Gustavson (Classic noise and others)
  // Distributed under the MIT License. https://github.com/ashima/webgl-noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                            + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
                            dot(x12.zw, x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  // --- sdf helpers ---------------------------------------------------------
  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  // The honey between two planes: a flat slab spanning centre to centre, as
  // wide as the edges it comes off and pinched in the middle, drooping under
  // its own weight.
  //
  // Deliberately not a capsule. A capsule has a round cross-section, so at
  // full merge it bulges out past the flat sides of the planes themselves.
  // This is swept as a box, so while the planes overlap it stays entirely
  // inside them and the silhouette reads as one flat card.
  float sdBridge(vec2 p, vec2 a, vec2 b, float rEnd, float rMid, float sag) {
    vec2 ba = b - a;
    float len = length(ba);
    if (len < 0.001) return 1e6;

    vec2 dir = ba / len;
    vec2 nrm = vec2(-dir.y, dir.x);

    vec2 q = p - (a + b) * 0.5;
    float along = dot(q, dir);
    float across = dot(q, nrm);

    float h = clamp(along / len + 0.5, 0.0, 1.0);
    float bell = sin(3.14159265 * h);           // 0 at the ends, 1 in the middle

    // droop, world -Y, resolved onto the across axis
    across += sag * bell * nrm.y;

    float taper = pow(1.0 - bell, 1.7);         // 1 at the ends, 0 in the middle
    float r = mix(rMid, rEnd, taper);

    // Ends are square and buried inside the planes, so they never show.
    return max(abs(along) - len * 0.5, abs(across) - r);
  }

  // The tag's own outline, scaled by whatever the pop animation is doing.
  float sdTag(vec2 p) {
    vec2 hs = uTagP.xy * abs(uTag.zw);
    return sdRoundBox(p - uTag.xy, hs, min(uTagP.z, min(hs.x, hs.y)));
  }

  // Its surface normal, by difference. A pill's normal is vertical along the
  // flat edges and radial round the ends, so nothing simpler than this gets the
  // refraction pointing the right way the whole way round.
  vec2 tagNormal(vec2 p) {
    vec2 e = vec2(1.0, 0.0);
    vec2 g = vec2(
      sdTag(p + e.xy) - sdTag(p - e.xy),
      sdTag(p + e.yx) - sdTag(p - e.yx)
    );
    float l = length(g);
    return l > 0.0001 ? g / l : vec2(0.0);
  }

  // smooth minimum — this is what makes the shapes read as liquid.
  // Note it also behaves as a plain min() when a is the 1e6 sentinel.
  float smin(float a, float b, float k) {
    if (k <= 0.0001) return min(a, b);
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  void main() {
    // Screen position, kept unbent: the tag is pinned to the cursor, so it is
    // placed and drawn here rather than in the lip's warped space.
    vec2 ps = (vUv - 0.5) * uResolution;

    vec2 p = ps;
    float bend = glassBend(p);

    // The tag refracts whatever is under it, so its warp has to be applied to
    // the sampling position before the field is read — the same order the lip
    // works in. Flat through the middle, bending hard at the rim, which is what
    // reads as a thickness of glass rather than a smear.
    float dTag = sdTag(ps);
    float tagOn = min(abs(uTag.z), abs(uTag.w));
    if (tagOn > 0.001 && dTag < 0.0 && uTagP.w > 0.0) {
      float depth = clamp(-dTag / max(uTagP.y * abs(uTag.w), 1.0), 0.0, 1.0);
      float t = 1.0 - depth;
      p += tagNormal(ps) * (1.0 - sqrt(max(0.0, 1.0 - t * t))) * uTagP.w;
    }

    // Read after the bend, so the cursor acts in the same warped space as the
    // ring: dragged into the lip, its influence is refracted with everything
    // else rather than sitting flat on top of it.
    float toMouse = length(p - uMouse.xy);

    // Blend strength is lifted in a halo around the cursor, so the ring goes
    // soft exactly where it is being touched and stays crisp everywhere else.
    // Resolved once per pixel rather than per plane: it costs one length().
    float k = uK;
    if (uMouse.z > 0.001) {
      float t = 1.0 - smoothstep(0.0, max(uMelt.x, 1.0), toMouse);
      k += uMouse.w * uMouse.z * t * t;
    }

    float d = 1e6;

    // The two planes nearest this pixel, tracked alongside the field so the
    // colour can be resolved without a second pass. In the goo between two
    // planes both are close, which is exactly where the crossfade belongs.
    float d0 = 1e6, d1 = 1e6;
    vec2 uv0 = vec2(0.5), uv1 = vec2(0.5);
    float im0 = 0.0, im1 = 0.0;
    float dm0 = 1.0, dm1 = 1.0;

    float halfSpan = length(uSize) * 0.5;

    for (int i = 0; i < MAX_PLANES; i++) {
      if (float(i) >= uCount) break;

      vec4 st = uScale[i];
      vec2 sc = st.xy;
      float grown = max(sc.x, sc.y);
      if (grown <= 0.0001) continue;

      vec2 q = p - uPos[i];
      // Anything further out than this cannot affect the surface, so it can be
      // skipped outright — this is what keeps 32 planes affordable. Scaled by
      // the plane rather than fixed, because a plane swollen under the cursor
      // reaches further than its resting size, as does the melt around it.
      float cull = halfSpan * grown + k + uWobble + 8.0;
      if (dot(q, q) > cull * cull) continue;

      // into the plane's local frame
      float a  = uRot[i];
      float ca = cos(a), sa = sin(a);
      q = vec2(q.x * ca + q.y * sa, -q.x * sa + q.y * ca);

      vec2 halfSize = max(uSize * 0.5 * sc, vec2(0.0001));

      // starts as a circle (r = half extent), relaxes into the rounded rect
      float rMax = min(halfSize.x, halfSize.y);
      float r = min(rMax, mix(rMax, uRadius, smoothstep(0.30, 1.0, min(sc.x, sc.y))));

      float di = sdRoundBox(q, halfSize, r);
      d = smin(d, di, k);

      // Local UV. Clamped, so the goo outside a plane carries that plane's
      // edge colour rather than repeating or sampling the next atlas cell.
      vec2 luv = q / (2.0 * halfSize) + 0.5;
      luv.y = 1.0 - luv.y;
      luv = clamp(luv, 0.004, 0.996);

      if (di < d0) {
        d1 = d0; uv1 = uv0; im1 = im0; dm1 = dm0;
        d0 = di; uv0 = luv; im0 = st.w; dm0 = st.z;
      } else if (di < d1) {
        d1 = di; uv1 = luv; im1 = st.w; dm1 = st.z;
      }
    }

    // Threads strung between neighbours as they pull apart.
    for (int i = 0; i < MAX_LINKS; i++) {
      if (float(i) >= uLinkCount) break;

      vec4 par = uLinkPar[i];
      // Radii are allowed to go negative: that lifts the bridge's field clear
      // of the surface so it fades out, rather than bottoming out at zero as a
      // half-covered hairline. Only cull once it is further out than the
      // antialiasing can reach.
      if (par.x <= -3.0) continue;

      vec2 a = uLinkA[i];
      vec2 b = uLinkB[i];
      vec2 mid = (a + b) * 0.5;
      float reach = length(b - a) * 0.5 + par.x + par.w + 8.0;
      if (dot(p - mid, p - mid) > reach * reach) continue;

      d = smin(d, sdBridge(p, a, b, par.x, par.y, par.z), par.w);
    }

    // Surface tension wobble, decays to zero so resting planes are dead flat.
    if (uWobble > 0.001) {
      float n = snoise(p * 0.012 + vec2(uTime * 0.22, uTime * -0.17));
      d += n * uWobble;
    }

    // A capillary wake off the cursor, amplitude driven by how fast it is
    // moving. Rings out from it and dies over the same reach the softening
    // uses, so a flick leaves a ripple in the surface that outlives the
    // movement that made it.
    if (uMelt.y > 0.001) {
      d += sin(toMouse * uMelt.z - uTime * uMelt.w)
         * uMelt.y * exp(-toMouse / max(uMelt.x, 1.0));
    }

    // Clamped, not just floored: the distance cull above leaves a step in the
    // field, and an unclamped fwidth across that step paints a half-opaque
    // outline along every cull boundary.
    float aa = clamp(fwidth(d), 0.5, 2.0);
    float alpha = 1.0 - smoothstep(-aa, aa, d);

    // The tag has to survive this: it can overhang the edge of a card, and
    // those pixels are its own even though the ring has nothing there.
    float taa = clamp(fwidth(dTag), 0.5, 2.0);
    float ta = tagOn > 0.001 ? 1.0 - smoothstep(-taa, taa, dTag) : 0.0;

    if (alpha <= 0.001 && ta <= 0.001) discard;

    // Even mix where the two nearest planes are equidistant, resolving to
    // whichever is clearly nearer beyond uBlend. Both the art and the dim are
    // carried across on it, so neither can put a seam down the goo.
    float nearest = smoothstep(-uBlend, uBlend, d1 - d0);

    vec3 col = uColor;
    if (uTextured > 0.5) {
      vec3 c0, c1;

      // Uniform branch, so the derivatives the mip selection needs stay
      // defined. The offset is scaled by bend, so outside the lip the three
      // taps land on the same texel and there is no fringe.
      if (uFringe > 0.0) {
        vec2 fr = vec2(uFringe * bend / max(uSize.x, 1.0), 0.0);
        c0 = vec3(
          texture2D(uAtlas, atlasUV(uv0 + fr, im0)).r,
          texture2D(uAtlas, atlasUV(uv0, im0)).g,
          texture2D(uAtlas, atlasUV(uv0 - fr, im0)).b
        );
        c1 = vec3(
          texture2D(uAtlas, atlasUV(uv1 + fr, im1)).r,
          texture2D(uAtlas, atlasUV(uv1, im1)).g,
          texture2D(uAtlas, atlasUV(uv1 - fr, im1)).b
        );
      } else {
        c0 = texture2D(uAtlas, atlasUV(uv0, im0)).rgb;
        c1 = texture2D(uAtlas, atlasUV(uv1, im1)).rgb;
      }

      // Only the selected project gets a live sampler. Keeping video outside
      // the atlas avoids re-uploading the full multi-card sheet every frame.
      float video0 = (1.0 - step(0.5, abs(im0 - uVideoCell))) * uVideoMix;
      float video1 = (1.0 - step(0.5, abs(im1 - uVideoCell))) * uVideoMix;
      vec2 videoUv0 = uVideoFit.zw + uv0 * uVideoFit.xy;
      vec2 videoUv1 = uVideoFit.zw + uv1 * uVideoFit.xy;
      float videoInside0 =
        step(0.0, videoUv0.x) * step(videoUv0.x, 1.0) *
        step(0.0, videoUv0.y) * step(videoUv0.y, 1.0);
      float videoInside1 =
        step(0.0, videoUv1.x) * step(videoUv1.x, 1.0) *
        step(0.0, videoUv1.y) * step(videoUv1.y, 1.0);
      vec3 videoColor0 = texture2D(uVideo, videoUv0).rgb * videoInside0;
      vec3 videoColor1 = texture2D(uVideo, videoUv1).rgb * videoInside1;
      c0 = mix(c0, videoColor0, video0);
      c1 = mix(c1, videoColor1, video1);

      col = mix(c1, c0, nearest);
    }

    // Cards standing off the one being pointed at are turned down, so the
    // hovered card reads as the lit one. Untextured, uColor is already almost
    // black and there is nothing here to see — which is fine, that mode exists
    // to read the goo's silhouette.
    col *= mix(dm1, dm0, nearest);

    // A touch of lift where the lip is steepest, so the band reads as a
    // surface catching light rather than only a warp.
    col += bend * uSheen;

    // --- the tag -------------------------------------------------------------
    if (ta > 0.001) {
        // Where the ring does not reach, the page is what shows through the
        // glass, so the label has something real to read there too.
        vec3 under = mix(uPage, col, alpha);
        vec3 glass = mix(under, vec3(1.0), uTagQ.x);

        // Rim: lit where it faces the light, dark where it turns away. Signing
        // it is what gives an edge that reads as thickness rather than as an
        // outline drawn on.
        float band = clamp(1.0 + dTag / max(uTagP.z, 1.0), 0.0, 1.0);
        glass += band * band * uTagQ.y *
                 dot(tagNormal(ps), vec2(-0.7071, 0.7071));

        // The label. Pure black or pure white, decided per pixel from what that
        // pixel is sitting on, so a glyph crossing a light edge onto a dark one
        // changes colour halfway across. A blend cannot do this — inverting a
        // mid grey returns a mid grey — and picking one colour for the whole
        // label cannot either.
        vec2 tuv = (ps - uTag.xy) / (uTagP.xy * 2.0 * abs(uTag.zw)) + 0.5;
        float m = texture2D(uTagTex, clamp(tuv, 0.0, 1.0)).a;
        float l = dot(glass, vec3(0.2126, 0.7152, 0.0722));
        // Narrow, not hard: a step here would alias along the boundary.
        glass = mix(glass, vec3(1.0 - smoothstep(0.46, 0.54, l)), m);

      col = mix(col, glass, ta);
      alpha = max(alpha, ta);
    }

    // Written straight through. The atlas is tagged NoColorSpace so sampling
    // returns the authored sRGB values, and this shader adds no output
    // encoding of its own — decoding on read without encoding on write is
    // what darkens everything.
    gl_FragColor = vec4(col, alpha);
  }
`,c=JSON.parse('{"hN":[{"id":"about","file":"me/profile-blue.jpg","name":"Allen Lei","type":"About","year":"关于","href":"/about","numbered":false,"chapter":null,"description":"I run B2W Studio. I set the direction and the taste; a team of AI agents makes it real — launch films, websites, mini programs, and our own products, hely.fun and CellMotion. I came up through business: a menswear label in 2013, the brand your present in 2015, five years at Alibaba in local services, two more as a Douyin local-life partner. AI can make almost anything in seconds now. What I care about is what it does once it lands in someone\'s hands — whether their day gets a little better."},{"id":"toe","file":"covers/toe-globe.jpg","name":"Today on Earth","type":"Life\'s Work","year":"Daily","href":"/work/toe","chapter":"Life\'s Work","chapter_zh":"一生的作品","description":"The planet, right now — 48 seconds, twice a day, from live public cameras.","previewVideo":"media/toe-globe.mp4","previewDelay":1},{"id":"mutedmen","file":"covers/mutedmen-01.jpg","name":"MutedMEN","type":"Life\'s Work","year":"#001—#096","href":"/work/mutedmen","chapter":"Life\'s Work","chapter_zh":"一生的作品","description":"An illustrated menswear IP — 96 daily drawings and counting."},{"id":"hely","file":"covers/hely.png","name":"hely.fun","type":"Products","year":"2026","href":"/work/hely","chapter":"Products","chapter_zh":"产品","description":"AI image making without prompts — pick a scene, fill a form, get the image.","previewVideo":"media/hely.mp4","previewDelay":1},{"id":"cellmotion","file":"covers/cellmotion.png","name":"CellMotion","type":"Products","year":"2026","href":"/work/cellmotion","chapter":"Products","chapter_zh":"产品","description":"Editable motion for type, icons and media. Export, or hand it to an AI frontend. 35★ on GitHub.","previewVideo":"media/cellmotion.mp4","previewDelay":1},{"id":"toneduo","file":"covers/tonedue.jpg","name":"Tone Duo","type":"Products","year":"2026","href":"/work/toneduo","chapter":"Products","chapter_zh":"产品","description":"An avatar studio that runs entirely in your browser."},{"id":"yourpresent","file":"covers/clothes.jpg","name":"your present","type":"Brands","year":"2015—","href":"/work/yourpresent","chapter":"Brands","chapter_zh":"品牌","description":"Clothing label since 2015. A garment-rack site with AI-generated turnarounds."},{"id":"b2w","file":"covers/movie.jpg","name":"Back 2 Work Studio","type":"Brands","year":"2026","href":"/work/b2w","chapter":"Brands","chapter_zh":"品牌","description":"Design, film and motion studio — 48 works and an open handbook."},{"id":"hotl","file":"covers/hotl.jpg","name":"H.O.T.L. — Human on the Loop","type":"Brands","year":"2026","href":"/work/hotl","chapter":"Brands","chapter_zh":"品牌","description":"A fictional band with real output. Black ink is the machine, blue pen is the human."},{"id":"feishu-bridge","file":"covers/feishu-bridge.png","name":"Feishu Agent Bridge","type":"Tools","year":"2026","href":"/work/feishu-bridge","chapter":"Tools","chapter_zh":"工具","description":"Claude Code, Codex and Grok in your Feishu group chats. Local, streaming, open source (4★)."},{"id":"seaspace","file":"covers/seaspace.jpg","name":"Sea Space","type":"Tools","year":"2026","href":"/work/seaspace","chapter":"Tools","chapter_zh":"工具","description":"A content-growth agent for going global, from signal to sales."},{"id":"cardbot","file":"covers/cardbot.jpg","name":"CardBot","type":"Tools","year":"2026","href":"/work/cardbot","chapter":"Tools","chapter_zh":"工具","description":"Sales & email workbench for exporters — AI drafts, humans approve."},{"id":"tingshouqian","file":"covers/tingshouqian.jpg","name":"Before You Post","type":"Tools","year":"2026","href":"/work/tingshouqian","chapter":"Tools","chapter_zh":"工具","description":"Semi-automatic publishing — the agent prepares everything, a human presses send."},{"id":"carbounity","file":"covers/carbounity.jpg","name":"Carbounity","type":"Websites","year":"2026","href":"/work/carbounity","chapter":"Websites","chapter_zh":"网站","description":"Full redesign and migration for a local AI community, with a hackathon hub."},{"id":"keynote","file":"covers/keynote.jpg","name":"Making of a Keynote Film","type":"Websites","year":"2026","href":"/work/keynote","chapter":"Websites","chapter_zh":"网站","description":"A champion launch film, unpacked as a website — scrub the timeline, see who did what."},{"id":"agenthub","file":"covers/agenthub.jpg","name":"Carbounity Agent Hub","type":"Websites","year":"2026","href":"/work/agenthub","chapter":"Websites","chapter_zh":"网站","description":"Seven themed screens introducing the community\'s agent track."},{"id":"lianying","file":"covers/lianying-trailer.jpg","name":"Lianying LY-600 Launch Film","type":"Films","year":"2026","href":"/work/lianying","chapter":"Films","chapter_zh":"影像","description":"Competition winner. A five-act, founder-led launch film made with AI and code.","previewVideo":"media/lianying.mp4","previewDelay":1},{"id":"tanji-film","file":"covers/tanji.jpg","name":"Carbounity Intro","type":"Films","year":"2026","href":"/work/tanji-film","chapter":"Films","chapter_zh":"影像","description":"90 seconds, all code-driven motion and score."},{"id":"quiet-hours","file":"covers/quiet-hours.jpg","name":"QUIET HOURS","type":"Films","year":"2026","href":"/work/quiet-hours","chapter":"Films","chapter_zh":"影像","description":"Editorial poster reel."},{"id":"eyewear","file":"covers/yourpresent-eyewear.jpg","name":"your present \xd7 Eyewear","type":"Films","year":"2026","href":"/work/eyewear","chapter":"Films","chapter_zh":"影像","description":"Collab wordmark and product cut."},{"id":"coverflow","file":"covers/coverflow.jpg","name":"Glass Cover Flow","type":"Lab","year":"2026","href":"/work/coverflow","chapter":"Lab","chapter_zh":"实验室","description":"Liquid-glass 3D cover flow for React. My most-starred repo (79★)."},{"id":"orb","file":"covers/orb.jpg","name":"Glass Light Orb","type":"Lab","year":"2026","href":"/work/orb","chapter":"Lab","chapter_zh":"实验室","description":"A refractive WebGL orb with moving light strands (6★)."},{"id":"handcatch","file":"covers/hand-catch.jpg","name":"Hand Catch","type":"Lab","year":"2026","href":"/work/handcatch","chapter":"Lab","chapter_zh":"实验室","description":"Real-time 3D: a hand catches a falling phone."},{"id":"liveportal","file":"covers/live-portal.jpg","name":"Live Portal","type":"Lab","year":"2026","href":"/work/liveportal","chapter":"Lab","chapter_zh":"实验室","description":"A photo you can lean into."},{"id":"prismroad","file":"covers/prism-road.jpg","name":"Prism Road","type":"Lab","year":"2026","href":"/work/prismroad","chapter":"Lab","chapter_zh":"实验室","description":"Rainbow light flowing down the road."},{"id":"dg-guomao","file":"covers/dg-guomao.jpg","name":"Guomao Crossroad","type":"Lab","year":"2026","href":"/work/dg-guomao","chapter":"Lab","chapter_zh":"实验室","description":"An isometric miniature of a real crossroad, drawn in code."},{"id":"ai-salon","file":"covers/teach_ai_salon.jpg","name":"Four Big AI Updates, Unpacked","type":"Talks","year":"2026","href":"/work/ai-salon","chapter":"Talks","chapter_zh":"分享","description":"Carbounity AI Salon (Dec 19, 2026) — four major model releases unpacked with live demos. 61 screens."},{"id":"trae","file":"covers/teach_trae.png","name":"One Idea, One Person, 1689 Cases","type":"Talks","year":"2026","href":"/work/trae","chapter":"Talks","chapter_zh":"分享","description":"TRAE Friends OPC Talk — from idea to product to leading machines. 200+ in the room."},{"id":"zhujiang","file":"covers/teach_zhujiang.png","name":"You Hold the Wheel","type":"Talks","year":"2026","href":"/work/zhujiang","chapter":"Talks","chapter_zh":"分享","description":"A campus talk on jobs, workflows and starting up in the AI era."},{"id":"deepseek","file":"covers/teach_deepseek.png","name":"DeepSeek for Parents","type":"Talks","year":"2026","href":"/work/deepseek","chapter":"Talks","chapter_zh":"分享","description":"Parents build a game their kid picks, and a daily briefing — no code."}],"qr":{"zh":"一天一点，善待这个世界。","en":"A little every day, kinder to the world."}}'),p=c.hN,m=p.map(e=>e.file),f=16/9,v=Math.round(1024/(16/9)),g=["left","right"],w=e=>e?.firstElementChild?.children;function y(e,t,a){e&&(t>=1?(e.style.filter="none",e.style.opacity="1"):t<=0?(e.style.filter="none",e.style.opacity="0"):(e.style.filter=`blur(${Math.min(a/t-a,100)}px)`,e.style.opacity=`${Math.pow(t,.4)}`))}function x(e,t,a){let i={t:1},r=["",""],o=[!1,!1],n=()=>{let r=t[e];if(!r)return;let n=w(r.layers[0]),s=w(r.layers[1]),l=w(r.plain),d=i.t;for(let e=0;e<2;e++)o[e]?(y(n?.[e],1-d,a.nameBlur),y(s?.[e],d,a.nameBlur),l?.[e]&&(l[e].style.opacity="0")):(n?.[e]&&(n[e].style.opacity="0"),s?.[e]&&(s[e].style.opacity="0"),l?.[e]&&(l[e].style.opacity="1"));r.goo&&(r.goo.style.filter=d>=1?"none":`url(#name-goo) blur(${a.nameSoften}px)`)};return{m:i,set:s=>{let l=t[e];if(!l?.layers[0]||!l.layers[1]||!l.plain)return;d.Ay.killTweensOf(i),i.t=1,n();let u=[s[0]??"",s[1]??""];o=[u[0]!==r[0],u[1]!==r[1]];let h=w(l.layers[0]),c=w(l.layers[1]),p=w(l.plain);for(let e=0;e<2;e++)h?.[e]&&(h[e].textContent=r[e]),c?.[e]&&(c[e].textContent=u[e]),p?.[e]&&(p[e].textContent=u[e]);if(r=u,!o[0]&&!o[1]){i.t=1,n();return}i.t=0,n(),d.Ay.to(i,{t:1,duration:a.nameMorphTime,ease:a.nameEase,onUpdate:n})}}}let b=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,k=`
  precision highp float;

  varying vec2 vUv;

  uniform sampler2D uTex;
  uniform float uReveal;
  uniform vec3  uColor;
  uniform float uOpacity;

  void main() {
    float gy = vUv.y + 1.0 - uReveal;
    if (gy > 1.0 || gy < 0.0) discard;

    float a = texture2D(uTex, vec2(vUv.x, gy)).a;
    if (a <= 0.001) discard;

    gl_FragColor = vec4(uColor, a * uOpacity);
  }
`,T=2*Math.PI,A=Math.PI/2,M=Math.PI/180,S=e=>e<0?0:e>1?1:e,L=e=>1-Math.pow(1-e,3),E=(e,t,a)=>{let i=S((a-e)/(t-e));return i*i*(3-2*i)},C=e=>0===e?0:e%2==1?(e+1)/2:-e/2,P=(e,t)=>1-Math.pow(1-t,60*e),z="portfolio:return-project",j=()=>{let e=new s.GYF(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,e};function B({skipEntry:e=!1}){let t=(0,r.useRef)(null),a=(0,r.useRef)(null),o=(0,r.useRef)([]),n=(0,r.useRef)(null),c=(0,r.useRef)(null),w=(0,r.useRef)(null),y=(0,r.useRef)({left:{box:null,goo:null,layers:[],plain:null},right:{box:null,goo:null,layers:[],plain:null}});return(0,r.useEffect)(()=>{let i,r,B,F,R,I,U,_,N,W=t.current,O=a.current,q=n.current,V=!1,D={refWidth:1512,refHeight:870,fitHeight:0,minScale:.5,maxScale:1.75,narrowAt:1024,narrowPlane:1.25,narrowRadius:1.3,narrowText:1.5,narrowPosX:-2.5,narrowEndScale:4.22,tightAt:640,tightRadius:.82,tightPosX:-3.5,tightSplit:.8,tightName:1.5,tightNameBottom:16,tightNameRight:16,tightMetaWidth:70,planeSize:98,count:p.length,ringRadius:340,seed:0,radial:!0,radius:6,textured:!0,blend:14,imageOffset:0,holdAfter:0,loaderChase:1,loaderBottom:1,loaderOut:.45,stagger:.34,launchTime:1.95,spreadEase:"power2.out",spreadTime:3.6,stageAt:.7,spinTurns:1+1/p.length,spinTime:2.6,spinEase:"power2.inOut",spinDelay:0,posX:-2,posY:0,endScale:4.46,moveTime:2.2,moveEase:"power2.inOut",moveDelay:.2,scrollSpeed:.0022,damping:.94,maxSpeed:12,dragSpeed:1,snap:!0,snapTime:.8,snapFrom:1,pickTime:.55,pickEase:"power3.inOut",text:"SELECTED WORKS",textSize:41,textFont:"Givonic",textWeight:400,textTracking:0,textColor:"#0a0a0a",textAt:.42,textTime:.95,textStagger:.015,textEase:"power4.out",textOut:!0,textOutAt:-.5,textOutTime:.7,textOutEase:"power2.in",metaLeft:5.5,metaRight:5.5,metaGapL:4.7,metaGapR:3.6,metaWidth:34,nameSize:24/1440*100,nameFont:"Givonic",nameWeight:400,idxSize:16/1440*100,idxFont:"Givonic",idxWeight:400,listSize:.9,nameMorphTime:1.2,nameEase:"circ.out",nameBlur:8.5,nameEdge:400,nameCut:.33,nameSoften:.35,glass:!0,bandTop:.08,bandBottom:.08,refract:60,squeeze:.05,ripple:5,rippleFreq:.02,fringe:1.5,sheen:.05,hover:!0,touchHold:.16,touchSlop:10,lag:.3,melt:34,meltReach:260,reach:1.7,swell:.09,pull:26,grab:.14,release:.06,web:.2,webReach:1.15,wave:4,waveFreq:.05,waveSpeed:7,sideScale:.035,sidePush:17,sideDim:.15,sideReach:2.4,tagFrom:1024,tagText:"View",tagSize:14,tagWeight:500,tagArrow:14,tagGap:6,tagX:64,tagY:-38,tagFrost:.16,tagRim:.02,tagRefract:39.5,thread:1,thin:.4,pinch:.35,sag:6,dissolve:2.9,fillet:14,wobble:3,goo:35};if(e)try{let e=window.sessionStorage.getItem(z),t=p.findIndex(t=>t.file===e);t>=0&&(D.imageOffset=t-1)}catch{}let G=e?{progress:1,launch:1,spread:1,spin:D.spinTurns*T,shift:1}:{progress:0,launch:0,spread:0,spin:0,shift:0},$={restingGap:0,window:"",scale:1,band:"wide"};try{i=new l.JeP({antialias:!1,alpha:!0,powerPreference:"high-performance"})}catch(e){console.error("[ring] could not create a WebGL context:",e);return}i.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),W.appendChild(i.domElement);let Y=new s.Z58,H=new s.qUd(-1,1,1,-1,-100,100),X={uResolution:{value:new s.I9Y(1,1)},uSize:{value:new s.I9Y(160,90)},uRadius:{value:D.radius},uCount:{value:D.count},uPos:{value:Array.from({length:32},()=>new s.I9Y)},uRot:{value:new Float32Array(32)},uScale:{value:Array.from({length:32},()=>new s.IUQ(0,0,1,0))},uLinkCount:{value:0},uLinkA:{value:Array.from({length:32},()=>new s.I9Y)},uLinkB:{value:Array.from({length:32},()=>new s.I9Y)},uLinkPar:{value:Array.from({length:32},()=>new s.IUQ)},uK:{value:D.goo},uWobble:{value:D.wobble},uTime:{value:0},uColor:{value:new s.Q1f("#0a0a0a")},uAtlas:{value:j()},uGrid:{value:new s.I9Y(1,1)},uBlend:{value:D.blend},uTextured:{value:0},uVideo:{value:j()},uVideoCell:{value:-1},uVideoMix:{value:0},uVideoFit:{value:new s.IUQ(1,1,0,0)},uBandTop:{value:0},uBandBottom:{value:0},uGlass:{value:new s.IUQ},uFringe:{value:0},uSheen:{value:0},uMouse:{value:new s.IUQ},uMelt:{value:new s.IUQ},uTagTex:{value:new s.GYF(new Uint8Array([0,0,0,0]),1,1)},uTag:{value:new s.IUQ},uTagP:{value:new s.IUQ},uTagQ:{value:new s.IUQ},uPage:{value:new s.Q1f("#fafafa")}},Q=new s.eaF(new s.bdM(1,1),new s.BKk({vertexShader:u,fragmentShader:h,uniforms:X,transparent:!0,depthWrite:!1}));Q.renderOrder=10,Y.add(Q);let K=new s.YJl;Y.add(K);let J=(B=[],F=[],{build:()=>{R();let e=D.textSize,t=2*Math.min(window.devicePixelRatio,2),a=`${D.textWeight} ${e}px "${D.textFont}", ui-sans-serif, system-ui, sans-serif`,i=document.createElement("canvas").getContext("2d");i.font=a;let r=[...D.text],o=r.map(e=>i.measureText(e).width),n=D.textTracking*e,l=o.reduce((e,t)=>e+t,0)+n*(r.length-1),d=.25*e,u=1.3*e+2*d,h=-l/2;r.forEach((i,r)=>{let l=o[r];if(i.trim()){let r=l+2*d,o=document.createElement("canvas");o.width=Math.max(1,Math.ceil(r*t)),o.height=Math.max(1,Math.ceil(u*t));let n=o.getContext("2d");n.scale(t,t),n.font=a,n.textBaseline="alphabetic",n.fillStyle="#000",n.fillText(i,d,d+e);let c=new s.GOR(o);c.colorSpace=s.jf0,c.minFilter=s.k6q,c.magFilter=s.k6q,c.generateMipmaps=!1;let p=new s.BKk({vertexShader:b,fragmentShader:k,uniforms:{uTex:{value:c},uReveal:{value:0},uColor:{value:new s.Q1f(D.textColor)},uOpacity:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1}),m=new s.eaF(new s.bdM(1,1),p);m.scale.set(r,u,1),m.position.set(h+l/2,0,0),m.renderOrder=0,K.add(m),B.push(p.uniforms.uReveal),F.push(p.uniforms.uOpacity)}h+=l+n})},dispose:R=()=>{for(let e of[...K.children])K.remove(e),e.geometry.dispose(),e.material.uniforms.uTex.value?.dispose(),e.material.dispose();B=[],F=[]},get chars(){return B},get fades(){return F}}),Z=(I={sx:.5,sy:0},U=new Image,_=!1,N=null,{box:I,build:()=>{let e=2*Math.min(window.devicePixelRatio,2),t=document.createElement("canvas");t.width=Math.ceil(104*e),t.height=Math.ceil(40*e);let a=t.getContext("2d");a.scale(e,e),a.font=`${D.tagWeight} ${D.tagSize}px "${D.textFont}", ui-sans-serif, system-ui, sans-serif`,a.textBaseline="middle",a.fillStyle="#fff";let i=a.measureText(D.tagText).width,r=(104-(D.tagArrow+D.tagGap+i))*.5;if(a.fillText(D.tagText,r+D.tagArrow+D.tagGap,20),_){let e=(40-D.tagArrow)*.5;a.drawImage(U,r,e,D.tagArrow,D.tagArrow)}N?.dispose(),(N=new s.GOR(t)).colorSpace=s.jf0,N.minFilter=s.k6q,N.magFilter=s.k6q,N.generateMipmaps=!1,X.uTagTex.value=N},show:e=>{d.Ay.killTweensOf(I),e?(d.Ay.to(I,{sx:1,duration:.62,ease:"elastic.out(1, 0.5)"}),d.Ay.to(I,{sy:1,duration:.74,ease:"elastic.out(1, 0.42)"})):d.Ay.to(I,{sx:.5,sy:0,duration:.28,ease:"power3.in"})},load:e=>{U.onload=()=>{_=!0,e?.()},U.src="/arrow-top-right-svgrepo-com.svg"},dispose:()=>{d.Ay.killTweensOf(I),N?.dispose()}}),ee=function(e,t){let{groups:a,list:i,loader:r,cut:o,live:n}=e,s=x("left",a,t),l=x("right",a,t),u=()=>{o?.setAttribute("values",`1 0 0 0 0
       0 1 0 0 0
       0 0 1 0 0
       0 0 0 ${t.nameEdge} ${-t.nameEdge*t.nameCut}`)};return{show:e=>{let t=p[e];if(!t)return;let a=p.slice(0,e+1).filter(e=>!1!==e.numbered).length;s.set([String(a).padStart(2,"0"),t.name]),l.set([t.type,t.year]),n&&(n.textContent=`${t.name}. ${t.type}, ${t.year}. ${t.description??""}`)},style:({textK:e,tight:o,viewW:n})=>{let s=t.nameSize*e*(o?t.tightName:1),l=`${s}vw`,d=`${t.idxSize*e}vw`,h=`"${t.nameFont}", ui-sans-serif, system-ui, sans-serif`,c=`"${t.idxFont}", ui-sans-serif, system-ui, sans-serif`,p=`${t.nameWeight}`,m=`${t.idxWeight}`,f=3*s;for(let e of g){let i=a[e];if(!i?.box)continue;let r="right"===e,u=o&&!r;if(o&&r){i.box.style.display="none";continue}if(i.box.style.display="",i.box.style.width=`${u?t.tightMetaWidth:t.metaWidth}vw`,i.box.style.height=`${f}vw`,u){let e=f*n/100,a=s*n/100;i.box.style.top="auto",i.box.style.left="auto",i.box.style.right=`${t.tightNameRight}px`,i.box.style.bottom=`${t.tightNameBottom+.5*a-.5*e}px`,i.box.style.transform="none"}else i.box.style.top="",i.box.style.bottom="",i.box.style.transform="",i.box.style.left=r?"auto":`${t.metaLeft}vw`,i.box.style.right=r?`${t.metaRight}vw`:"auto";for(let e of[...i.layers,i.plain]){if(!e)continue;e.style.justifyContent=u||r?"flex-end":"flex-start";let a=e.firstElementChild;a.style.gap=`${r?t.metaGapR:t.metaGapL}vw`;let[i,o]=a.children;i.style.display=u?"none":"",i.style.fontFamily=r?h:c,i.style.fontSize=r?l:d,i.style.fontWeight=r?p:m,o.style.fontFamily=r?c:h,o.style.fontSize=r?d:l,o.style.fontWeight=r?m:p}}i&&(i.style.fontSize=`${t.listSize*e}vw`),r&&(r.style.bottom=`${t.loaderBottom}vh`,r.style.fontFamily=c,r.style.fontSize=d,r.style.fontWeight=m),u()},setThreshold:u,dispose:()=>{d.Ay.killTweensOf(s.m),d.Ay.killTweensOf(l.m)}}}({groups:y.current,list:O,loader:q,cut:w.current,live:c.current},D),et=!1,ea=0,ei=!1,er=[],eo=function(e=m,t,a=[],i=[]){let r=Math.ceil(Math.sqrt(e.length)),o=Math.ceil(e.length/r),n=document.createElement("canvas");n.width=1024*r,n.height=o*v;let l=n.getContext("2d"),d=new s.GOR(n);d.flipY=!1,d.colorSpace=s.jf0,d.wrapS=s.ghU,d.wrapT=s.ghU,d.minFilter=s.k6q,d.magFilter=s.k6q,d.generateMipmaps=!1;let u=0,h=()=>t?.(u/e.length),c=(t,o)=>{let n;return(n=`/${e[t]}`,new Promise((e,t)=>{let a=new Image;o&&(a.fetchPriority=o),a.onload=()=>e(a),a.onerror=()=>t(Error(`failed to load ${n}`)),a.src=n})).then(e=>((e,t)=>{let o=t%r*1024,n=Math.floor(t/r)*v,s=Math.max(1024/e.width,v/e.height)*(i[t]??1),d=e.width*s,u=e.height*s;l.save(),l.beginPath(),l.rect(o,n,1024,v),l.clip();let[h=.5,c=.5]=a[t]??[];l.drawImage(e,o+(1024-d)*h,n+(v-u)*c,d,u),l.restore()})(e,t)).catch(e=>console.warn("[atlas]",e.message)).finally(()=>{u++,h()})},p=c(0,"high").then(()=>{d.needsUpdate=!0}),f=Promise.all([p,...e.slice(1).map((e,t)=>c(t+1,"low"))]).then(()=>{d.needsUpdate=!0});return h(),{texture:d,grid:[r,o],count:e.length,first:p,ready:f}}(m,e=>{V||(ea=e)},p.map(e=>e.coverPosition),p.map(e=>e.coverScale));X.uAtlas.value.dispose(),eo.texture.anisotropy=i.capabilities.getMaxAnisotropy(),X.uAtlas.value=eo.texture,X.uGrid.value.set(eo.grid[0],eo.grid[1]);let en=eo.count,es=e=>{if(en<=0)return 0;let t=C(e);return((Math.round(D.imageOffset)-t)%en+en)%en},el=p.some(e=>e.previewVideo),ed=null,eu=null,eh=0,ec="",ep=0,em=[.5,.5],ef="cover",ev=1,eg=-1,ew=!1,ey=0,ex=()=>{if(!ed?.videoWidth||!ed.videoHeight)return;let e=ed.videoWidth/ed.videoHeight,t="contain"===ef,a=t?e<f?f/e:1:e>f?f/e:1,i=t?e>f?e/f:1:e<f?e/f:1;a/=ev,i/=ev;let[r=.5,o=.5]=em;X.uVideoFit.value.set(a,i,(1-a)*r,(1-i)*o)},eb=()=>{!V&&ed&&!(eg<0)&&ew&&"hidden"!==document.visibilityState&&ed.paused&&ed.play().catch(()=>{})},ek=()=>{window.clearTimeout(ey),ey=window.setTimeout(eb,0)},eT=()=>{"visible"===document.visibilityState&&ek()};el&&((ed=document.createElement("video")).muted=!0,ed.loop=!0,ed.playsInline=!0,ed.preload="auto",ed.disablePictureInPicture=!0,ed.addEventListener("loadedmetadata",ex),ed.addEventListener("pause",ek),ed.addEventListener("ended",ek),(eu=new s.Nv2(ed)).flipY=!1,eu.colorSpace=s.jf0,eu.minFilter=s.k6q,eu.magFilter=s.k6q,eu.generateMipmaps=!1,X.uVideo.value.dispose(),X.uVideo.value=eu),document.addEventListener("visibilitychange",eT),window.addEventListener("focus",ek),window.addEventListener("pageshow",ek);let eA=()=>{ep+=1,eg=-1,ew=!1,window.clearTimeout(eh),window.clearTimeout(ey),eh=0,ey=0,d.Ay.killTweensOf(X.uVideoMix),X.uVideoMix.value=0,ed&&(ed.pause(),ed.readyState>HTMLMediaElement.HAVE_NOTHING&&(ed.currentTime=0))};eo.first.then(()=>{V||(et=!0)}),eo.ready.then(()=>{V||(ea=1)});let eM=1,eS=1,eL={left:0,top:0},eE=1,eC=1,eP=1,ez=1,ej=!1,eB=!1,eF=()=>ee.style({textK:ez,tight:eB,viewW:eM}),eR=()=>{let e,t,a,r,o,n;eM=W.clientWidth,eS=W.clientHeight,e=eM/Math.max(1,D.refWidth),t=eS/Math.max(1,D.refHeight),a=e*(1-D.fitHeight)+Math.min(e,t)*D.fitHeight,eE=Math.min(D.maxScale,Math.max(D.minScale,a)),r=eM<=D.narrowAt,o=eM<=D.tightAt,ej=r,eB=o,eC=r?D.narrowPlane:1,eP=(r?D.narrowRadius:1)*(o?D.tightRadius:1),ez=r?D.narrowText:1,$.window=`${Math.round(eM)} x ${Math.round(eS)}`,$.scale=Math.round(1e3*eE)/1e3,$.band=o?"tight":r?"narrow":"wide",n=eE*ez*(o?D.tightSplit:1),K.scale.set(n,n,1),i.setSize(eM,eS),H.left=-eM/2,H.right=eM/2,H.top=eS/2,H.bottom=-eS/2,H.updateProjectionMatrix(),Q.scale.set(eM,eS,1),X.uResolution.value.set(eM,eS);let s=i.domElement.getBoundingClientRect();eL.left=s.left,eL.top=s.top},eI=()=>{eR(),eF()};eR(),window.addEventListener("resize",eI);let eU={x:0,y:0},e_=0,eN=e,eW=0,eO=!1,eq=0,eV=0,eD=!1,eG=0,e$=0,eY=!1,eH=0,eX=0,eQ=0,eK=!0,eJ=0,eZ=e=>{let t=e.clientX-eL.left-eU.x;return Math.atan2(-(e.clientY-eL.top-eU.y),t)},e0=()=>{eY&&(d.Ay.killTweensOf(G),eY=!1)},e1={x:0,y:0,inside:!1,seeded:!1},e2={x:0,y:0,amt:0,wake:0},e5=!1,e3=!1,e4=0,e6=()=>{clearTimeout(e4),e4=0,e3=!1},e8=e=>{e5="touch"===e.pointerType,e1.x=e.clientX-eL.left-.5*eM,e1.y=.5*eS-(e.clientY-eL.top),e1.inside=!0,e1.seeded||(e1.seeded=!0,e2.x=e1.x,e2.y=e1.y)},e9=()=>{e1.inside=!1},e7=e=>{if(!eN)return;e.preventDefault();let t=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(!(1>Math.abs(t))&&(window.clearTimeout(eJ),eJ=window.setTimeout(()=>{eK=!0},180),eK)){var a;let e,i,r;eK=!1,a=Math.sign(t),e0(),eW=0,eD=!1,e=T/Math.round(D.count),i=D.seed*M-e_,r=Math.round((G.spin+i)/e),eY=!0,d.Ay.to(G,{spin:(r+a)*e-i,duration:.62,ease:"power3.inOut",onComplete:()=>{eY=!1}})}},te=e=>{eH=0,eX=e.clientX,eQ=e.clientY,e8(e),eN&&(e0(),e5&&(clearTimeout(e4),e4=setTimeout(()=>{e3=!0},1e3*D.touchHold)),eO=!0,eD=!1,eW=0,eq=eZ(e),eV=performance.now(),i.domElement.setPointerCapture?.(e.pointerId))},tt=e=>{if(e8(e),eH+=Math.abs(e.clientX-eX)+Math.abs(e.clientY-eQ),eX=e.clientX,eQ=e.clientY,e5&&!e3&&eH>D.touchSlop&&e6(),!eO)return;let t=eZ(e),a=t-eq;a>Math.PI&&(a-=T),a<-Math.PI&&(a+=T);let i=a*D.dragSpeed;G.spin+=i;let r=performance.now();eW=i/(Math.max(8,r-eV)/1e3),eq=t,eV=r},ta=e=>{e8(e),e6(),eO&&(eO=!1,i.domElement.releasePointerCapture?.(e.pointerId))},ti=()=>{!eN||eH>=5||tw<0||(e=>{let t=p[es(e)];if(t?.href){try{window.sessionStorage.setItem(z,t.file)}catch{}window.location.assign(t.href);return}let a=T/Math.round(D.count),i=e_-D.seed*M-C(e)*a,r=i+Math.round((G.spin-i)/T)*T,o=Math.abs(r-G.spin)/a;o<.01||(eW=0,eD=!1,eY=!0,d.Ay.killTweensOf(G),d.Ay.to(G,{spin:r,duration:D.pickTime*Math.sqrt(Math.max(1,o)),ease:D.pickEase,onComplete:()=>{eY=!1}}))})(tw)};W.addEventListener("wheel",e7,{passive:!1}),W.addEventListener("pointerdown",te),W.addEventListener("pointermove",tt),W.addEventListener("pointerup",ta),W.addEventListener("pointercancel",ta),W.addEventListener("pointerleave",e9),W.addEventListener("click",ti);let tr={shown:0},to=new Float32Array(32),tn=new Float32Array(32),ts=[],tl=Array.from({length:32},()=>new s.I9Y),td=new Float32Array(32),tu=new Float32Array(32),th=new Float32Array(32),tc=new Float32Array(32),tp=new Float32Array(32),tm=new s.I9Y,tf=e=>Math.max(.05,1+D.swell*td[e]-D.sideScale*tp[e]),tv=-1,tg=-1,tw=-1,ty=!1,tx=0;Z.build(),Z.load(()=>{V||Z.build()}),eF();let tb=null,tk=()=>{if(!V&&!tb){if(e){q&&d.Ay.set(q,{opacity:0}),O&&d.Ay.set(O,{opacity:1}),Z.build(),eF(),eN=!0,tb=d.Ay.timeline({paused:!0});return}J.build(),Z.build(),eF(),tb?.kill(),tb=(()=>{eN=!1,tg=-1,eW=0,eO=!1,eD=!1,e0();let e=++tx;q&&d.Ay.set(q,{opacity:+!ei});let t=d.Ay.timeline({delay:.25,onComplete:()=>{eN=!0}});t.fromTo(G,{progress:0,launch:0,spread:0,spin:0,shift:0},{progress:1,duration:1.2,ease:"power2.out"}),t.addPause(">",()=>{let a;a=()=>{d.Ay.delayedCall(D.holdAfter,()=>{!V&&e===tx&&(t.resume(),q&&d.Ay.to(q,{opacity:0,duration:D.loaderOut,ease:"power2.in"}))})},ei?a():er.push(a)}),t.to(G,{launch:1,duration:D.launchTime,ease:"power2.inOut"});let a=t.duration()-.15;t.to(G,{spread:1,duration:D.spreadTime,ease:D.spreadEase},a);let i=a+D.stageAt*D.spreadTime;t.to(G,{spin:D.spinTurns*T,duration:D.spinTime,ease:D.spinEase},i+D.spinDelay),t.to(G,{shift:1,duration:D.moveTime,ease:D.moveEase},i+D.moveDelay);let r=a+D.textAt*D.spreadTime;if(J.chars.length&&t.fromTo(J.chars,{value:0},{value:1,duration:D.textTime,ease:D.textEase,stagger:D.textStagger},r),D.textOut&&J.fades.length){let e=Math.max(i+D.spinDelay+D.spinTime,i+D.moveDelay+D.moveTime);t.fromTo(J.fades,{value:1},{value:0,duration:D.textOutTime,ease:D.textOutEase,stagger:D.textStagger},Math.max(0,e+D.textOutAt))}return O&&t.fromTo(O,{opacity:0},{opacity:1,duration:D.textTime,ease:D.textEase},r),t})()}},tT=e?0:setTimeout(tk,3e3);e?tk():(document.fonts?.ready??Promise.resolve()).then(tk).catch(tk);let tA=performance.now(),tM=tA;return i.setAnimationLoop(()=>{let e,t,a,r=performance.now(),n=Math.min(.05,(r-tM)/1e3);if(tM=r,X.uTime.value=(r-tA)*.001,eN&&!eO&&!eY){G.spin+=eW*n,eW*=Math.pow(D.damping,60*n);let e=0;if(D.snap){let t=T/Math.round(D.count),a=Math.max(.01,-(60*Math.log(D.damping))),i=Math.max(D.snapFrom,a*t*.5),r=4.8/Math.max(.05,D.snapTime);if(!eD&&Math.abs(eW)<i){let e=G.spin+eW/a,i=D.seed*M-e_;eG=Math.round((e+i)/t)*t-i,e$=Math.max(Math.abs(eW),.5*t*r),eD=!0}if(eD){e=eG-G.spin;let t=Math.max(-e$,Math.min(e$,e*r));eW+=(t-eW)*S(r*n)}}else eD=!1;.0015>Math.abs(eW)&&8e-4>Math.abs(e)&&(eW=0,G.spin+=e)}let s=Math.min(ea,S(G.progress));tr.shown+=(s-tr.shown)*P(n,D.loaderChase);let l=Math.min(100,Math.max(1,Math.round(100*tr.shown)));if(q&&(q.textContent=String(l).padStart(3,"0")),!ei&&l>=100){for(let e of(ei=!0,er))e();er.length=0}e=D.hover&&(e5?e3:e1.inside)&&e1.seeded&&eN,e2.amt+=(!!e-e2.amt)*P(n,.12),t=P(n,D.lag),e2.x+=(e1.x-e2.x)*t,e2.y+=(e1.y-e2.y)*t,a=Math.hypot(e1.x-e2.x,e1.y-e2.y),e2.wake=Math.max(e2.wake*Math.pow(.94,60*n),S(a/(2600*Math.max(n,.001)))),X.uMouse.value.set(e2.x,e2.y,e2.amt,D.melt*eE),X.uMelt.value.set(D.meltReach*eE,D.wave*eE*e2.wake*e2.amt,D.waveFreq,D.waveSpeed),(e=>{let t,a=Math.round(D.count);X.uCount.value=a;let i=T/a,r=S(G.spread),n=ej?D.narrowEndScale:D.endScale,s=eB?D.tightPosX:ej?D.narrowPosX:D.posX,l=S(G.shift),d=(1+(n-1)*l)*eE,u=s*eM*.5*l,h=D.posY*eS*.5*l;eU.x=.5*eM+u,eU.y=.5*eS-h,e_=0!==u||0!==h?Math.atan2(-h,-u):0;let c=D.planeSize*eC*d,p=c/f;X.uSize.value.set(c,p),X.uRadius.value=D.radius*eC*d;let m=D.radial?p:c,v=D.radial?c:p,g=D.ringRadius*eP*d,w=2*g*Math.sin(i/2)-m;$.restingGap=Math.round(w/d*10)/10;let y=Math.max(1,w),x=Math.max(1,Math.abs(C(a-1))),b=Math.max(.1,.94-D.stagger);tn[0]=0;for(let e=1;e<=x;e++){let t=S((r-(.06+(e-1)/x*D.stagger))/b),a=t*t*(3-2*t);to[e]=a,tn[e]=tn[e-1]+a}let k=D.seed*M,z=(t=S(G.launch))<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,j=g*z;ts.length=0;let B=e2.amt>.001,F=Math.max(1,D.reach*c),R=Math.max(1,D.sideReach*c),I=P(e,D.grab),U=P(e,D.release),_=-1,N=1e9,W=0,O=e1.inside&&e1.seeded&&eN,q=-1,V=B?tw:-1;for(let e=0;e<a;e++){let t=C(e),a=Math.abs(t),r=0===e?S(G.progress):to[a],o=es(e),n=k+Math.sign(t)*i*tn[a]+G.spin,s=Math.cos(n)*j+u,l=Math.sin(n)*j+h;tl[e].set(s,l);let d=n-e_,m=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)));m<N&&(N=m,_=e,W=o);let f=0,v=0,g=0;if(B){let e=e2.x-s,t=e2.y-l,a=Math.hypot(e,t);if((f=E(F,.22*F,a)*e2.amt*r)>1e-4&&a>1e-4){let i=D.pull*eE*f/a;v=e*i,g=t*i}}let w=f>td[e]?I:U;td[e]+=(f-td[e])*w,tu[e]+=(v-tu[e])*w,th[e]+=(g-th[e])*w;let y=0;V>=0&&e!==V&&(y=E(R,.2*R,Math.hypot(tm.x-s,tm.y-l))*r),tp[e]+=(y-tp[e])*(y>tp[e]?I:U);let x=0,b=0;if(tp[e]>1e-4){let t=s-tm.x,a=l-tm.y,i=Math.hypot(t,a);if(i>1e-4){let r=D.sidePush*eE*tp[e]/i;x=t*r,b=a*r}}X.uPos.value[e].set(s+tu[e]+x,l+th[e]+b),X.uRot.value[e]=(D.radial?n:n+A)*z;let T=0===e?L(S(r/.7)):L(S(r/.34)),M=0===e?L(S((r-.18)/.74)):L(S((r-.06)/.36)),P=tf(e);if(X.uScale.value[e].set(T*P,M*P,1-D.sideDim*tp[e],o),O&&q<0){let t=X.uRot.value[e],a=e2.x-(s+tu[e]+x),i=e2.y-(l+th[e]+b),r=Math.cos(t),o=Math.sin(t);Math.abs(a*r+i*o)<=.5*c*T*P&&Math.abs(-a*o+i*r)<=.5*p*M*P&&(q=e)}ts.push(e)}for(let e=a;e<32;e++)X.uScale.value[e].set(0,0,1,0),td[e]=0,tu[e]=0,th[e]=0,tp[e]=0;let Y=(tw=q)>=0&&!e5&&eM>D.tagFrom;if(Y!==ty&&(ty=Y,Z.show(Y)),tw>=0&&tm.copy(tl[tw]),X.uTag.value.set(e2.x+D.tagX,e2.y+D.tagY,Z.box.sx,Z.box.sy),X.uTagP.value.set(52,20,20,D.tagRefract),X.uTagQ.value.set(D.tagFrost,D.tagRim,0,0),_>=0&&en>0&&W!==tv){tv=W;let e=o.current;for(let t=0;t<e.length;t++){let a=e[t];if(!a)continue;let i=t===tv;a.style.opacity=i?"1":"0.2",i?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")}}ts.sort((e,t)=>C(e)-C(t));let H=.5*v*D.thread,Q=Math.min(r>.995&&a>2?a:a-1,32);for(let e=0;e<Q;e++){let t=ts[e],i=ts[(e+1)%a],r=X.uPos.value[t],o=X.uPos.value[i],n=X.uScale.value[t],s=X.uScale.value[i],l=(D.radial?n.y:n.x)/tf(t),u=(D.radial?s.y:s.x)/tf(i),h=S((tl[t].distanceTo(tl[i])-.5*m*(l+u))/y),p=0;if(B&&D.web>1e-4){let e=(r.x+o.x)*.5,t=(r.y+o.y)*.5,a=Math.max(1,D.webReach*c);p=E(a,.15*a,Math.hypot(e2.x-e,e2.y-t))*e2.amt}tc[e]+=(p-tc[e])*(p>tc[e]?I:U);let f=H*Math.max(Math.pow(1-h,D.thin),D.web*tc[e])-D.dissolve,v=f*(1-(1-D.pinch)*E(0,.7,h));X.uLinkA.value[e].copy(r),X.uLinkB.value[e].copy(o),X.uLinkPar.value[e].set(f,v,D.sag*d*Math.pow(h,1.5),Math.min(D.fillet*d*E(0,.35,h),1.5*Math.max(v,0)))}for(let e=Q;e<32;e++)X.uLinkPar.value[e].set(-100,-100,0,0);X.uLinkCount.value=Q,X.uK.value=D.goo*eC*eE,X.uWobble.value=D.wobble*eE*(1-E(.2,.95,G.progress)),X.uTextured.value=D.textured&&et?1:0,X.uBlend.value=Math.max(.5,D.blend*eC*d);let K=D.glass;X.uBandTop.value=K?D.bandTop*eS:0,X.uBandBottom.value=K?D.bandBottom*eS:0,X.uGlass.value.set(D.refract,D.squeeze,D.ripple,D.rippleFreq),X.uFringe.value=K?D.fringe:0,X.uSheen.value=K?D.sheen:0})(n),eN&&!eO&&!eY&&0===eW&&tv>=0&&tv!==tg&&(tg=tv,ee.show(tv),(e=>{eA();let t=p[e];if(!t?.previewVideo||!ed||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let a=`/${t.previewVideo}`;em=t.previewPosition??[.5,.5],ef=t.previewFit??"cover",ev=t.previewScale??1,ec!==a?(ec=a,X.uVideoFit.value.set(1,1,0,0),ed.src=a,ed.load()):ex(),X.uVideoCell.value=e,eg=e;let i=ep;eh=window.setTimeout(()=>{V||i!==ep||(ed.readyState>HTMLMediaElement.HAVE_NOTHING&&(ed.currentTime=0),ed.play().then(()=>{V||i!==ep||(ew=!0,d.Ay.to(X.uVideoMix,{value:1,duration:.3,ease:"power2.out"}))}).catch(()=>{i===ep&&(X.uVideoMix.value=0)}))},(t.previewDelay??1)*1e3)})(tv)),i.render(Y,H)}),()=>{V=!0,clearTimeout(e4),clearTimeout(tT),clearTimeout(eJ),eA(),document.removeEventListener("visibilitychange",eT),window.removeEventListener("focus",ek),window.removeEventListener("pageshow",ek),ed&&(ed.removeEventListener("loadedmetadata",ex),ed.removeEventListener("pause",ek),ed.removeEventListener("ended",ek),ed.removeAttribute("src"),ed.load()),i.setAnimationLoop(null),window.removeEventListener("resize",eI),W.removeEventListener("wheel",e7),W.removeEventListener("pointerdown",te),W.removeEventListener("pointermove",tt),W.removeEventListener("pointerup",ta),W.removeEventListener("pointercancel",ta),W.removeEventListener("pointerleave",e9),W.removeEventListener("click",ti),tb?.kill(),d.Ay.killTweensOf(J.chars),d.Ay.killTweensOf(J.fades),d.Ay.killTweensOf(O),ee.dispose(),Z.dispose(),J.dispose(),r?.destroy(),Q.geometry.dispose(),Q.material.dispose(),X.uAtlas.value?.dispose(),X.uVideo.value?.dispose(),X.uTagTex.value?.dispose(),i.dispose(),i.forceContextLoss(),i.domElement.remove()}},[e]),(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("div",{ref:t,className:"fixed inset-0 touch-none"}),(0,i.jsx)("ul",{ref:a,"aria-label":"Projects",style:{fontFamily:'"Givonic", ui-sans-serif, system-ui, sans-serif'},className:"pointer-events-none fixed right-[5.5vw] top-[8vh] z-10 flex flex-col items-start text-right leading-[1.4] tracking-[0.01em] text-[#0a0a0a] opacity-0 max-sm:hidden",children:p.map((e,t)=>[e.chapter&&e.chapter!==p[t-1]?.chapter?(0,i.jsxs)("li",{className:"mt-[1.1em] text-[0.72em] tracking-[0.06em] text-[#8a8a86] first:mt-0",style:{fontFamily:"inherit"},children:[e.chapter_zh," \xb7 ",e.chapter]},`ch-${e.chapter}`):null,(0,i.jsx)("li",{ref:e=>{o.current[t]=e},style:{opacity:.2},children:e.name},e.file)])}),[{side:"left",justify:"flex-start"},{side:"right",justify:"flex-end"}].map(({side:e,justify:t})=>{let a=(0,i.jsxs)("span",{className:"flex items-baseline whitespace-nowrap",children:[(0,i.jsx)("span",{}),(0,i.jsx)("span",{})]});return(0,i.jsxs)("div",{ref:t=>{y.current[e].box=t},"aria-hidden":"true",className:"pointer-events-none fixed top-1/2 z-10 -translate-y-1/2 tracking-[-0.01em] text-[#0a0a0a]",children:[(0,i.jsx)("span",{ref:t=>{y.current[e].goo=t},className:"absolute inset-0",style:{willChange:"filter"},children:[0,1].map(r=>(0,i.jsx)("span",{ref:t=>{y.current[e].layers[r]=t},className:"absolute inset-0 flex items-center",style:{justifyContent:t},children:a},r))}),(0,i.jsx)("span",{ref:t=>{y.current[e].plain=t},className:"absolute inset-0 flex items-center",style:{justifyContent:t},children:a})]},e)}),(0,i.jsx)("div",{ref:n,"aria-hidden":"true",className:"pointer-events-none fixed left-1/2 z-10 -translate-x-1/2 tracking-[-0.01em] text-[#0a0a0a]"}),(0,i.jsx)("div",{ref:c,"aria-live":"polite",className:"sr-only"}),(0,i.jsx)("svg",{"aria-hidden":"true",className:"pointer-events-none absolute h-0 w-0",focusable:"false",children:(0,i.jsx)("defs",{children:(0,i.jsx)("filter",{id:"name-goo",x:"-20%",y:"-100%",width:"140%",height:"300%",colorInterpolationFilters:"sRGB",children:(0,i.jsx)("feColorMatrix",{ref:w,in:"SourceGraphic",type:"matrix",values:"1 0 0 0 0\r\n\n                      0 1 0 0 0\r\n\n                      0 0 1 0 0\r\n\n                      0 0 0 255 -140"})})})})]})}var F=a(574);function R({initialEntered:e=!1,skipCarouselEntry:t=!1}){let[a,o]=(0,r.useState)(+!!e),[s,l]=(0,r.useState)(e),d=(0,r.useRef)(+!!e),u=(0,r.useRef)(null),h=(0,r.useRef)(null),p=(0,r.useRef)(null),m=(0,r.useCallback)(()=>{if(h.current||p.current||s)return;let e=d.current,t=performance.now(),a=i=>{let r=Math.min(1,(i-t)/980),n=e+(1-e)*(r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2);if(d.current=n,o(n),r<1){h.current=window.requestAnimationFrame(a);return}h.current=null,p.current=window.setTimeout(()=>l(!0),90)};h.current=window.requestAnimationFrame(a)},[s]);(0,r.useEffect)(()=>{if(s)return;let e=e=>{e.preventDefault(),e.deltaY>0&&m()},t=e=>{["ArrowDown","PageDown"," ","Enter"].includes(e.key)&&(e.preventDefault(),m())},a=e=>{u.current=e.clientY},i=e=>{null===u.current||u.current-e.clientY>14&&(u.current=null,m())},r=()=>{u.current=null};return window.addEventListener("wheel",e,{passive:!1}),window.addEventListener("keydown",t),window.addEventListener("pointerdown",a),window.addEventListener("pointermove",i),window.addEventListener("pointerup",r),()=>{window.removeEventListener("wheel",e),window.removeEventListener("keydown",t),window.removeEventListener("pointerdown",a),window.removeEventListener("pointermove",i),window.removeEventListener("pointerup",r),h.current&&window.cancelAnimationFrame(h.current),p.current&&window.clearTimeout(p.current)}},[s,m]);let f=Math.min(1,Math.max(0,(a-.4)/.6));return(0,i.jsx)("main",{className:"prototype",style:{"--intro":a,"--wipe":f},children:s?(0,i.jsxs)("section",{className:"carousel-stage","aria-label":"Selected works",children:[(0,i.jsx)(B,{skipEntry:t}),(0,i.jsxs)("header",{className:"index-header",children:[(0,i.jsxs)(n(),{href:"/",className:"brand","aria-label":"Allen Lei 首页",children:[(0,i.jsx)("i",{}),"Allen Lei"]}),(0,i.jsxs)("nav",{"aria-label":"Primary navigation",children:[(0,i.jsx)(n(),{href:"/works",children:"作品 Works"}),(0,i.jsx)(n(),{href:"/about",children:"关于 About"}),(0,i.jsx)(n(),{href:"/about#contact",children:"联系 Contact"})]})]}),(0,i.jsxs)("p",{className:"prototype-note",children:[c.qr.zh,(0,i.jsx)("span",{children:c.qr.en})]})]}):(0,i.jsxs)("section",{className:"intro-stage","aria-label":"Portfolio introduction",children:[(0,i.jsxs)("video",{autoPlay:!0,muted:!0,loop:!0,playsInline:!0,poster:"/hero-ascii-light-poster.jpg",children:[(0,i.jsx)("source",{media:"(min-width: 1900px)",src:"/hero-ascii-light-2560.mp4",type:"video/mp4"}),(0,i.jsx)("source",{src:"/hero-ascii-light-1600.mp4",type:"video/mp4"})]}),(0,i.jsx)(F.default,{}),(0,i.jsx)("div",{className:"intro-shade"}),(0,i.jsx)("div",{className:"intro-grain"}),(0,i.jsxs)("header",{className:"intro-header",children:[(0,i.jsxs)("a",{href:"/",className:"brand brand-light","aria-label":"Allen Lei 首页",children:[(0,i.jsx)("i",{}),"Allen Lei"]}),(0,i.jsxs)("nav",{"aria-label":"Primary navigation",children:[(0,i.jsx)("a",{href:"/works",children:"作品 Works"}),(0,i.jsx)("a",{href:"/about",children:"关于 About"}),(0,i.jsx)("a",{href:"/about#contact",children:"联系 Contact"})]}),(0,i.jsx)("div",{className:"intro-actions",children:(0,i.jsx)("span",{children:"中 / EN"})})]}),(0,i.jsxs)("button",{className:"intro-cue",type:"button",onClick:m,children:[(0,i.jsx)("span",{children:"向下滚动"}),(0,i.jsx)("i",{})]}),(0,i.jsx)("div",{className:"white-wipe"})]})})}},4662:(e,t,a)=>{Promise.resolve().then(a.bind(a,3583))}},e=>{e.O(0,[367,831,592,500,911,441,794,358],()=>e(e.s=4662)),_N_E=e.O()}]);