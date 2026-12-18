/* =================================================================
   three.js 中文展示页 — 数据驱动 + Three.js + 交互
   ================================================================= */

import * as THREE from "three";

/* ---------- DATA: 特性 ---------- */
const FEATURES = [
  {
    no: "01",
    title: "易用",
    en: "Easy to Use",
    desc: "数行代码即可搭建一个完整的 3D 场景，API 设计贴近 Web 开发者直觉。",
    icon: "sparkles",
  },
  {
    no: "02",
    title: "轻量",
    en: "Lightweight",
    desc: "核心包 gzip 后约 160 KB，按需引入扩展，避免冗余下载。",
    icon: "feather",
  },
  {
    no: "03",
    title: "跨浏览器",
    en: "Cross-Browser",
    desc: "覆盖现代桌面与移动浏览器，社区维护一致的回退与降级策略。",
    icon: "globe",
  },
  {
    no: "04",
    title: "多渲染器",
    en: "Multi-Renderer",
    desc: "内置 WebGL 与 WebGPU 渲染器，SVG 与 CSS3D 渲染器可作为附加组件。",
    icon: "layers",
  },
];

/* ---------- DATA: 资源磁贴 ---------- */
const SECTIONS = [
  {
    no: "01",
    title: "示例",
    en: "Examples",
    sub: "250+ 官方可运行示例",
    url: "https://threejs.org/examples/",
    icon: "play",
  },
  {
    no: "02",
    title: "文档",
    en: "Documentation",
    sub: "完整 API 参考",
    url: "https://threejs.org/docs/",
    icon: "book",
  },
  {
    no: "03",
    title: "手册",
    en: "Manual",
    sub: "系统化学习路径",
    url: "https://threejs.org/manual/",
    icon: "scroll",
  },
  {
    no: "04",
    title: "Wiki",
    en: "Wiki",
    sub: "社区维护的知识库",
    url: "https://github.com/mrdoob/three.js/wiki",
    icon: "library",
  },
  {
    no: "05",
    title: "迁移指南",
    en: "Migration Guide",
    sub: "版本升级指引",
    url: "https://github.com/mrdoob/three.js/wiki/Migration-Guide",
    icon: "route",
  },
  {
    no: "06",
    title: "常见问题",
    en: "FAQ",
    sub: "Stack Overflow 标签",
    url: "https://stackoverflow.com/questions/tagged/three.js",
    icon: "help",
  },
  {
    no: "07",
    title: "论坛",
    en: "Forum",
    sub: "Discourse 讨论区",
    url: "https://discourse.threejs.org/",
    icon: "message",
  },
  {
    no: "08",
    title: "Discord",
    en: "Chat",
    sub: "实时开发者社区",
    url: "https://discord.gg/56GBJwAnUS",
    icon: "chat",
  },
];

/* ---------- DATA: 代码片段 ---------- */
const CODE_SAMPLE = `import * as THREE from 'three';

const width = window.innerWidth, height = window.innerHeight;

// 初始化
const camera = new THREE.PerspectiveCamera(70, width / height, 0.01, 10);
camera.position.z = 1;

const scene = new THREE.Scene();
const geometry = new THREE.BoxGeometry(0.2, 0.2, 0.2);
const material = new THREE.MeshNormalMaterial();
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(width, height);
renderer.setAnimationLoop(animate);
document.body.appendChild(renderer.domElement);

// 动画
function animate(time) {
  mesh.rotation.x = time / 2000;
  mesh.rotation.y = time / 1000;
  renderer.render(scene, camera);
}`;

const CLONE_CMD = "git clone --depth=1 https://github.com/mrdoob/three.js.git";

/* ---------- DATA: 视觉作品 ---------- */
const SHOWCASE = [
  {
    id: "nebula",
    no: "01",
    title: "点阵星云",
    en: "Cosmic Dust",
    sub: "5000 颗粒子沿螺旋臂分布，鼠标悬停时聚集。",
    tag: "Points",
  },
  {
    id: "crystal",
    no: "02",
    title: "脉冲晶体",
    en: "Pulsing Crystal",
    sub: "二十面体细分 + 顶点位移着色器，自发光呼吸节律。",
    tag: "Shader",
  },
  {
    id: "wave",
    no: "03",
    title: "液态水波",
    en: "Liquid Surface",
    sub: "高密度平面几何在双正弦波下持续起伏。",
    tag: "Geometry",
  },
  {
    id: "mobius",
    no: "04",
    title: "莫比乌斯带",
    en: "Möbius Strip",
    sub: "参数化 BufferGeometry + 双面彩虹渐变。",
    tag: "Parametric",
  },
];

/* ---------- Inline SVG icons (1.5px stroke) ---------- */
const ICONS = {
  sparkles:
    '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  feather: '<path d="M20 4 9 15l-3 1 1-3L20 4zM14 9l3 3"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  layers: '<path d="M12 2 2 7l10 5 10-5-10-5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  book: '<path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4zM18 4v13"/>',
  scroll:
    '<path d="M5 4h12a2 2 0 0 1 2 2v12a4 4 0 0 1-4 4H5V4zM5 4v14M9 8h6M9 12h6"/>',
  library:
    '<rect x="3" y="3" width="4" height="18" rx="0.5"/><rect x="9" y="3" width="4" height="18" rx="0.5"/><path d="M15 4l4 1-3 17-4-1z"/>',
  route:
    '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 0.7-1.5 1.2-1.5 2.5M12 17h.01"/>',
  message:
    '<path d="M21 12a8 8 0 0 1-12.4 6.7L3 20l1.3-5.6A8 8 0 1 1 21 12z"/>',
  chat: '<path d="M14 4h7v7M21 4l-9 9M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
};

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const iconSVG = (name, size = 24) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;

/* ---------- Lightweight tokenizer for syntax highlight ---------- */
function highlightJS(src) {
  const escape = (s) =>
    s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const tokens = [];
  const KEYWORDS = new Set([
    "import",
    "from",
    "const",
    "let",
    "var",
    "new",
    "function",
    "return",
    "if",
    "else",
    "for",
    "while",
    "true",
    "false",
    "null",
    "undefined",
    "this",
    "of",
    "in",
    "class",
    "export",
    "default",
    "async",
    "await",
  ]);
  const TYPES = new Set([
    "THREE",
    "PerspectiveCamera",
    "Scene",
    "BoxGeometry",
    "MeshNormalMaterial",
    "Mesh",
    "WebGLRenderer",
  ]);
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    // comment
    if (c === "/" && src[i + 1] === "/") {
      const end = src.indexOf("\n", i);
      const stop = end === -1 ? src.length : end;
      tokens.push(`<span class="tk-c">${escape(src.slice(i, stop))}</span>`);
      i = stop;
      continue;
    }
    // string
    if (c === '"' || c === "'" || c === "`") {
      const quote = c;
      let j = i + 1;
      while (j < src.length && src[j] !== quote) {
        if (src[j] === "\\") j++;
        j++;
      }
      tokens.push(`<span class="tk-s">${escape(src.slice(i, j + 1))}</span>`);
      i = j + 1;
      continue;
    }
    // number
    if (/\d/.test(c) || (c === "." && /\d/.test(src[i + 1] || ""))) {
      const m = src.slice(i).match(/^\d+(\.\d+)?/);
      if (m) {
        tokens.push(`<span class="tk-n">${m[0]}</span>`);
        i += m[0].length;
        continue;
      }
    }
    // identifier / keyword
    if (/[A-Za-z_$]/.test(c)) {
      const m = src.slice(i).match(/^[A-Za-z_$][A-Za-z0-9_$]*/);
      if (m) {
        const word = m[0];
        const isFn = src[i + word.length] === "(";
        if (KEYWORDS.has(word)) {
          tokens.push(`<span class="tk-k">${word}</span>`);
        } else if (TYPES.has(word)) {
          tokens.push(`<span class="tk-t">${word}</span>`);
        } else if (isFn) {
          tokens.push(`<span class="tk-f">${word}</span>`);
        } else {
          tokens.push(escape(word));
        }
        i += word.length;
        continue;
      }
    }
    tokens.push(escape(c));
    i++;
  }
  return tokens.join("");
}

/* ---------- Render features ---------- */
function renderFeatures() {
  const host = $("#features-grid");
  if (!host) return;
  host.innerHTML = FEATURES.map(
    (f, i) => `
      <article class="feature" data-reveal style="--d:${i * 70}ms">
        <div class="feature__no">№ ${f.no}</div>
        <div class="feature__icon">${iconSVG(f.icon, 28)}</div>
        <h3 class="feature__title">${f.title}</h3>
        <p class="feature__title-en">${f.en}</p>
        <p class="feature__desc">${f.desc}</p>
      </article>`,
  ).join("");
}

/* ---------- Render resources ---------- */
function renderResources() {
  const host = $("#resources-grid");
  if (!host) return;
  host.innerHTML = SECTIONS.map(
    (s, i) => `
      <a class="res" href="${s.url}" target="_blank" rel="noopener noreferrer" data-reveal style="--d:${i * 50}ms">
        <div class="res__no">№ ${s.no}</div>
        <div class="res__icon">${iconSVG(s.icon, 28)}</div>
        <h3 class="res__title">${s.title}</h3>
        <p class="res__sub">
          <span>${s.en} · ${s.sub}</span>
          <span class="res__arrow" aria-hidden="true">↗</span>
        </p>
      </a>`,
  ).join("");
}

/* ---------- Render code ---------- */
function renderCode() {
  const host = $("#code-block");
  if (host) {
    const highlighted = highlightJS(CODE_SAMPLE);
    host.innerHTML = highlighted
      .split("\n")
      .map(
        (line, idx) =>
          `<span class="code__line"><span class="code__ln" aria-hidden="true">${idx + 1}</span>${line}</span>`,
      )
      .join("");
  }
  const cmd = $("#clone-cmd");
  if (cmd) cmd.innerHTML = `<span class="prompt">$</span>${CLONE_CMD}`;
}

/* ---------- Copy buttons ---------- */
function setupCopy() {
  const codeBtn = $("#copy-btn");
  if (codeBtn) {
    codeBtn.addEventListener("click", () => {
      copyText(CODE_SAMPLE, codeBtn);
    });
  }
  const cloneBtn = $("#clone-copy");
  if (cloneBtn) {
    cloneBtn.addEventListener("click", () => {
      copyText(CLONE_CMD, cloneBtn);
    });
  }
}

const copyTimers = new WeakMap();

async function copyText(text, btn) {
  const label = btn.querySelector("span");
  const status = $("#copy-status");
  if (!btn.dataset.copyOrig) {
    btn.dataset.copyOrig = label ? label.textContent : "复制";
  }
  const original = btn.dataset.copyOrig;
  const prevTimer = copyTimers.get(btn);
  if (prevTimer) clearTimeout(prevTimer);

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      legacyCopy(text);
    }
  } catch (e) {
    legacyCopy(text);
  }

  if (status) {
    status.textContent = "";
    requestAnimationFrame(() => {
      status.textContent = "已复制到剪贴板";
    });
  }
  if (label) label.textContent = "已复制";
  btn.classList.add("is-copied");
  copyTimers.set(
    btn,
    setTimeout(() => {
      if (label) label.textContent = original;
      btn.classList.remove("is-copied");
    }, 1600),
  );
}

function legacyCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "absolute";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
  } catch (e) {}
  document.body.removeChild(ta);
}

/* ---------- Reveal on scroll ---------- */
function setupReveal() {
  const items = $$("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- Hero scene: Open Book of "On Liberty" (J. S. Mill) ----------
   Hardcover volume resting solidly on a walnut table. Curved page blocks
   with striated paper edges, woven headbands, draped silk ribbon,
   arc-length-preserving page-turn physics with diagonal corner peel,
   matching curved depth-map shadows, and organic reading choreography.
*/
function initHero() {
  const canvas = $("#hero-canvas");
  if (!canvas) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.72;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 1.94, 3.22);
  camera.lookAt(0, 0.02, 0.04);

  // ---------- Lights: editorial warm key + cool fill + rim ----------
  scene.add(new THREE.AmbientLight(0xfff4e0, 0.32));
  const key = new THREE.DirectionalLight(0xffe6b8, 0.36);
  key.position.set(2.3, 4.1, 2.1);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0003;
  key.shadow.normalBias = 0.012;
  key.shadow.radius = 2.8;
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 12;
  key.shadow.camera.left = -1.75;
  key.shadow.camera.right = 1.75;
  key.shadow.camera.top = 1.75;
  key.shadow.camera.bottom = -1.75;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xb8c4ee, 0.2);
  fill.position.set(-2.2, 2.0, 1.0);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffd9a0, 0.13);
  rim.position.set(0, 1.2, -2.6);
  scene.add(rim);

  // ---------- Grounded physical dimensions ----------
  const TABLE_Y = -0.18;
  const PW = 1.02;
  const PD = 1.44;
  const COVER_H = 0.028;
  const COVER_OVERHANG = 0.045;
  const GUTTER_HEIGHT = 0.042;
  const N = 5;
  const LEAF_GAP = 0.0024;
  const GUTTER_TOP_Y = COVER_H + GUTTER_HEIGHT + 0.002;

  // ---------- Procedural matte walnut table + shadow catcher ----------
  function makeWalnutTableTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const g = c.getContext("2d");

    g.fillStyle = "#20160f";
    g.fillRect(0, 0, 512, 512);

    // subtle horizontal walnut grain lines
    for (let y = 0; y < 512; y += 2) {
      const wave = Math.sin(y * 0.045) * 0.5 + 0.5;
      const alpha = 0.035 + wave * 0.045;
      g.fillStyle =
        y % 4 === 0
          ? `rgba(14, 9, 5, ${alpha})`
          : `rgba(54, 36, 22, ${alpha * 0.85})`;
      g.fillRect(0, y, 512, 1.5);
    }

    // fine wood pores
    g.globalAlpha = 0.07;
    for (let i = 0; i < 650; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const len = 12 + Math.random() * 36;
      g.fillStyle = Math.random() < 0.5 ? "#120b06" : "#342315";
      g.fillRect(x, y, len, 1);
    }
    g.globalAlpha = 1;

    // wide soft radial vignette
    const vg = g.createRadialGradient(256, 256, 40, 256, 256, 380);
    vg.addColorStop(0, "rgba(0, 0, 0, 0)");
    vg.addColorStop(0.65, "rgba(12, 8, 5, 0.28)");
    vg.addColorStop(1, "rgba(8, 5, 3, 0.62)");
    g.fillStyle = vg;
    g.fillRect(0, 0, 512, 512);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  const tableTex = makeWalnutTableTexture();
  const table = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 8),
    new THREE.MeshStandardMaterial({
      map: tableTex,
      roughness: 1.0,
      metalness: 0.0,
    }),
  );
  table.rotation.x = -Math.PI / 2;
  table.position.y = TABLE_Y - 0.001;
  table.receiveShadow = true;
  scene.add(table);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 8),
    new THREE.ShadowMaterial({ opacity: 0.48 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = TABLE_Y + 0.0005;
  ground.receiveShadow = true;
  scene.add(ground);

  /* =================================================================
     Page texture factory — "On Liberty" by John Stuart Mill (1859)
     Distinct recto & verso spreads with running headers, mirrored
     editorial margins, drop caps, and warm matte cream paper stock.
     ================================================================= */
  const TEXTS = {
    chapter: [
      "THE subject of this Essay is not the so-called",
      "Liberty of the Will, so unfortunately opposed to",
      "the misnamed doctrine of Philosophical Necessity;",
      "but Civil, or Social Liberty: the nature and limits",
      "of the power which can be legitimately exercised",
      "by society over the individual.",
      "",
      "A struggle, nearly as old as the oldest of the free",
      "communities, has in every age distinguished the",
      "men who have claimed some degree of intellectual",
      "and moral independence, from those who, in the",
      "language of an ancient philosopher, would reduce",
      "all things to a single standard.",
    ],
    text1: [
      "The grand, leading principle, towards which every",
      "argument unfolded in these pages directly converges,",
      "is the absolute and essential importance of human",
      "development in its richest diversity.",
      "",
      "He who knows only his own side of the case, knows",
      "little of that; and he who knows only that, and",
      "knows nothing of the opposite side, is in a poor",
      "way to attain even a knowledge of that.",
      "",
      "The spirit of improvement is not always a spirit of",
      "liberty, for it may aim at imposing improvements",
      "by force upon an unwilling people.",
    ],
    text2: [
      "If all mankind minus one, were of one opinion, and",
      "only one person were of the contrary opinion,",
      "mankind would be no more justified in silencing",
      "that one person, than he, if he had the power,",
      "would be justified in silencing mankind.",
      "",
      "The peculiarity of the evidence of religious truths",
      "is, that it is a purely historical question, of which",
      "no one can be a competent judge, except such as",
      "have actually examined the evidence.",
      "",
      "Complete liberty of contradicting and disproving",
      "our opinion, is the very condition which justifies",
      "us in assuming its truth for purposes of action.",
    ],
    text3: [
      "To be a member of a minority, does not involve the",
      "suppression of one's individuality; on the contrary,",
      "it is essential to the formation of that individuality",
      "that a man should have the protection of opinions",
      "and usages, which do not personally concern him.",
      "",
      "There is a class of persons whose peculiar function",
      "it is to observe and to note down what passes in",
      "the world; to be the watchful sentinels of public",
      "interest, the censors of public vice, and the",
      "advocates of public virtue.",
    ],
    text4: [
      "The only purpose for which power can be rightfully",
      "exercised over any member of a civilized community,",
      "against his will, is to prevent harm to others.",
      "His own good, either physical or moral, is not a",
      "sufficient warrant.",
      "",
      "Over himself, over his own body and mind, the",
      "individual is sovereign. That is, perhaps, hardly",
      "necessary to say, that this doctrine is meant to",
      "apply only to human beings in the maturity of",
      "their faculties.",
    ],
    text5: [
      "Truth gains more even by the errors of one who,",
      "with due study and preparation, thinks for himself,",
      "than by the true opinions of those who only hold",
      "them because they do not suffer themselves to",
      "think.",
      "",
      "Not that it is solely, or chiefly, to form great",
      "thinkers, that freedom of thinking is required.",
      "On the contrary, it is as much and even more",
      "indispensable, to enable average human beings to",
      "attain the mental stature which they are capable of.",
    ],
    text6: [
      "It is not because men's desires are strong that",
      "they act ill; it is because their consciences are",
      "weak. There is no natural connexion between strong",
      "impulses and a weak conscience.",
      "",
      "A people, it appears, may be progressive for a",
      "certain length of time, and then stop: when does",
      "it stop? When it ceases to possess individuality.",
      "Whatever crushes individuality is despotism, by",
      "whatever name it may be called.",
    ],
  };

  const PAGE_W = 512;
  const PAGE_H = 720;

  const pagePaintJobs = [];
  function createPaintedPageTexture(paintFn) {
    const c = document.createElement("canvas");
    c.width = PAGE_W;
    c.height = PAGE_H;
    const g = c.getContext("2d");
    paintFn(g);
    const tex = textureFromCanvas(c);
    pagePaintJobs.push({ g, tex, paintFn });
    return tex;
  }

  function paintPaperBase(g) {
    const grad = g.createLinearGradient(0, 0, 0, PAGE_H);
    grad.addColorStop(0, "#f4ecd4");
    grad.addColorStop(0.5, "#efe4c6");
    grad.addColorStop(1, "#e6d8b2");
    g.fillStyle = grad;
    g.fillRect(0, 0, PAGE_W, PAGE_H);

    // fiber / pulp grain
    g.globalAlpha = 0.06;
    for (let i = 0; i < 1600; i++) {
      g.fillStyle =
        Math.random() < 0.5
          ? "rgba(120, 90, 50, 0.5)"
          : "rgba(50, 35, 20, 0.4)";
      g.fillRect(Math.random() * PAGE_W, Math.random() * PAGE_H, 1, 1);
    }
    g.globalAlpha = 0.04;
    g.strokeStyle = "rgba(80, 60, 30, 0.5)";
    g.lineWidth = 0.6;
    for (let i = 0; i < 70; i++) {
      g.beginPath();
      const x = Math.random() * PAGE_W;
      const y = Math.random() * PAGE_H;
      const a = Math.random() * Math.PI * 2;
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6);
      g.stroke();
    }
    g.globalAlpha = 1;

    // foxing spots — subtle age stains
    g.globalAlpha = 0.09;
    for (let i = 0; i < 12; i++) {
      const r = 4 + Math.random() * 14;
      const x = Math.random() * PAGE_W;
      const y = Math.random() * PAGE_H;
      const rg = g.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, "rgba(120, 70, 20, 0.6)");
      rg.addColorStop(1, "rgba(120, 70, 20, 0)");
      g.fillStyle = rg;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
  }

  function paintMargins(g, side = "recto", runningHeader = "") {
    g.strokeStyle = "rgba(50, 32, 18, 0.32)";
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(48, 54);
    g.lineTo(PAGE_W - 48, 54);
    g.moveTo(48, PAGE_H - 54);
    g.lineTo(PAGE_W - 48, PAGE_H - 54);
    g.stroke();

    // Vermilion editorial rule on the outer margin
    const ruleX = side === "verso" ? PAGE_W - 70 : 70;
    g.strokeStyle = "rgba(194, 65, 12, 0.42)";
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(ruleX, 74);
    g.lineTo(ruleX, PAGE_H - 74);
    g.stroke();

    if (runningHeader) {
      g.font = "10px 'JetBrains Mono', monospace";
      g.fillStyle = "rgba(50, 32, 18, 0.5)";
      g.textAlign = "center";
      g.textBaseline = "alphabetic";
      g.fillText(runningHeader, PAGE_W / 2, 42);
    }
  }

  function paintPageNumber(g, n) {
    g.font = "12px 'JetBrains Mono', monospace";
    g.fillStyle = "rgba(50, 32, 18, 0.6)";
    g.textAlign = "center";
    g.textBaseline = "alphabetic";
    g.fillText("— " + n + " —", PAGE_W / 2, PAGE_H - 30);
  }

  function textureFromCanvas(c) {
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }

  function makeTextTexture({
    text,
    dropCap = null,
    pageNo = 1,
    indent = false,
    side = "recto",
    runningHeader = side === "verso"
      ? "ON LIBERTY"
      : "CHAPTER I · INTRODUCTION",
  }) {
    return createPaintedPageTexture((g) => {
      paintPaperBase(g);
      paintMargins(g, side, runningHeader);

      const left = side === "verso" ? 56 : 86;
      const top = 100;
      const lineH = 22;

      g.font = "15.5px 'Georgia', 'Noto Serif SC', serif";
      g.fillStyle = "rgba(28, 18, 10, 0.85)";
      g.textAlign = "left";
      g.textBaseline = "top";

      let y = top;
      let firstLineUsed = !dropCap;

      text.forEach((line, idx) => {
        if (line === "") {
          y += lineH * 0.6;
          return;
        }
        const x0 = left;
        const useIndent = !firstLineUsed ? false : indent && idx === 0;
        const xStart = useIndent ? x0 + 26 : x0;

        if (!firstLineUsed && dropCap) {
          g.font = "bold 54px 'Fraunces', 'Georgia', serif";
          g.fillStyle = "rgba(160, 50, 12, 0.94)";
          g.fillText(dropCap, x0, y - 6);
          g.font = "15.5px 'Georgia', 'Noto Serif SC', serif";
          g.fillStyle = "rgba(28, 18, 10, 0.85)";
          g.fillText(line, x0 + 48, y + 4);
          firstLineUsed = true;
          y += lineH;
          return;
        }

        g.fillText(line, xStart, y);
        y += lineH;
      });

      paintPageNumber(g, pageNo);
    });
  }

  function makeFrontispieceTexture() {
    return createPaintedPageTexture((g) => {
      paintPaperBase(g);

      g.strokeStyle = "rgba(40, 26, 14, 0.5)";
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(80, 110);
      g.lineTo(PAGE_W - 80, 110);
      g.stroke();

      g.fillStyle = "rgba(160, 50, 12, 0.8)";
      g.font = "22px serif";
      g.textAlign = "center";
      g.fillText("❦", PAGE_W / 2, 130);

      g.fillStyle = "rgba(28, 18, 10, 0.85)";
      g.font = "italic 26px 'Fraunces', 'Georgia', serif";
      g.fillText("ON", PAGE_W / 2, 210);
      g.font = "bold 60px 'Fraunces', 'Georgia', serif";
      g.fillText("LIBERTY", PAGE_W / 2, 280);

      g.font = "italic 18px 'Georgia', serif";
      g.fillStyle = "rgba(60, 40, 24, 0.7)";
      g.fillText("a treatise", PAGE_W / 2, 320);

      g.fillStyle = "rgba(28, 18, 10, 0.8)";
      g.font = "20px 'Fraunces', 'Georgia', serif";
      g.fillText("John Stuart Mill", PAGE_W / 2, 410);

      g.font = "12px 'JetBrains Mono', monospace";
      g.fillStyle = "rgba(50, 32, 18, 0.6)";
      g.fillText("London · 1859", PAGE_W / 2, 460);

      g.strokeStyle = "rgba(40, 26, 14, 0.5)";
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(80, PAGE_H - 110);
      g.lineTo(PAGE_W - 80, PAGE_H - 110);
      g.stroke();
      g.fillStyle = "rgba(160, 50, 12, 0.7)";
      g.font = "18px serif";
      g.fillText("❦", PAGE_W / 2, PAGE_H - 90);

      paintPageNumber(g, "i");
    });
  }

  function makeChapterOpenerTexture() {
    return createPaintedPageTexture((g) => {
      paintPaperBase(g);
      paintMargins(g, "recto", "ON LIBERTY");

      g.textAlign = "center";
      g.fillStyle = "rgba(160, 50, 12, 0.9)";
      g.font = "italic 22px 'Fraunces', 'Georgia', serif";
      g.fillText("Chapter I", PAGE_W / 2, 195);

      g.fillStyle = "rgba(28, 18, 10, 0.92)";
      g.font = "bold 46px 'Fraunces', 'Georgia', serif";
      g.fillText("INTRODUCTION", PAGE_W / 2, 248);

      g.strokeStyle = "rgba(160, 50, 12, 0.7)";
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(PAGE_W / 2 - 70, 286);
      g.lineTo(PAGE_W / 2 + 70, 286);
      g.stroke();
      g.fillStyle = "rgba(160, 50, 12, 0.85)";
      g.font = "16px serif";
      g.fillText("❦", PAGE_W / 2, 304);

      g.font = "15.5px 'Georgia', serif";
      g.fillStyle = "rgba(28, 18, 10, 0.82)";
      g.textAlign = "left";
      g.textBaseline = "top";
      const lines = TEXTS.chapter.slice(0, 6);
      let y = 372;
      lines.forEach((line) => {
        g.fillText(line, 86, y);
        y += 22;
      });

      paintPageNumber(g, 1);
    });
  }

  // Striated page-block edge texture (simulates ~80 stacked sheets)
  function makePageEdgeTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const g = c.getContext("2d");

    const bg = g.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0, "#d7c7a0");
    bg.addColorStop(0.5, "#e8dab8");
    bg.addColorStop(1, "#cbb98f");
    g.fillStyle = bg;
    g.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y += 3) {
      const shade = 0.08 + Math.random() * 0.14;
      g.fillStyle =
        y % 6 === 0
          ? `rgba(92, 66, 36, ${shade})`
          : `rgba(255, 248, 232, ${shade * 0.9})`;
      g.fillRect(0, y, 256, 1.2);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 4;
    return tex;
  }

  // Woven headband/tailband cloth texture
  function makeHeadbandTexture() {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 32;
    const g = c.getContext("2d");
    for (let x = 0; x < 128; x += 8) {
      g.fillStyle = x % 16 === 0 ? "#a83214" : "#d8ad48";
      g.fillRect(x, 0, 8, 32);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /* =================================================================
     Book — grounded hardcover volume on the table
     ================================================================= */
  const book = new THREE.Group();
  book.position.set(0, TABLE_Y, 0);
  scene.add(book);

  // ---------- Hardcover boards + inner endpapers ----------
  const coverMat = new THREE.MeshStandardMaterial({
    color: 0x3a160c,
    roughness: 0.84,
    metalness: 0.0,
  });
  const coverW = PW + COVER_OVERHANG;
  const coverD = PD + COVER_OVERHANG * 2;
  const coverGeo = new THREE.BoxGeometry(coverW, COVER_H, coverD);

  const leftCover = new THREE.Mesh(coverGeo, coverMat);
  leftCover.position.set(-coverW / 2 - 0.008, COVER_H / 2, 0);
  leftCover.castShadow = true;
  leftCover.receiveShadow = true;
  book.add(leftCover);

  const rightCover = new THREE.Mesh(coverGeo, coverMat);
  rightCover.position.set(coverW / 2 + 0.008, COVER_H / 2, 0);
  rightCover.castShadow = true;
  rightCover.receiveShadow = true;
  book.add(rightCover);

  // Inner cream endpaper liners leaving a leather turn-in border
  const endpaperMat = new THREE.MeshStandardMaterial({
    color: 0xe3d6b4,
    roughness: 0.96,
    metalness: 0.0,
  });
  const endpaperGeo = new THREE.PlaneGeometry(PW + 0.015, PD + 0.018);
  endpaperGeo.rotateX(-Math.PI / 2);

  const leftEndpaper = new THREE.Mesh(endpaperGeo, endpaperMat);
  leftEndpaper.position.set(-(PW + 0.015) / 2 - 0.004, COVER_H + 0.0006, 0);
  leftEndpaper.receiveShadow = true;
  book.add(leftEndpaper);

  const rightEndpaper = new THREE.Mesh(endpaperGeo, endpaperMat);
  rightEndpaper.position.set((PW + 0.015) / 2 + 0.004, COVER_H + 0.0006, 0);
  rightEndpaper.receiveShadow = true;
  book.add(rightEndpaper);

  // Curved dark leather spine cradle under the gutter
  const spineGeo = new THREE.CylinderGeometry(
    0.048,
    0.048,
    coverD,
    20,
    1,
    true,
    Math.PI * 0.5,
    Math.PI,
  );
  spineGeo.rotateX(Math.PI / 2);
  const spine = new THREE.Mesh(
    spineGeo,
    new THREE.MeshStandardMaterial({
      color: 0x240c06,
      roughness: 0.86,
      side: THREE.DoubleSide,
    }),
  );
  spine.scale.set(1, 0.55, 1);
  spine.position.set(0, COVER_H + 0.002, 0);
  spine.castShadow = true;
  spine.receiveShadow = true;
  book.add(spine);

  // Woven headbands at top & bottom of spine
  const headbandTex = makeHeadbandTexture();
  const headbandMat = new THREE.MeshStandardMaterial({
    map: headbandTex,
    roughness: 0.88,
  });
  const headbandGeo = new THREE.BoxGeometry(0.056, 0.012, 0.018);
  const headBandTop = new THREE.Mesh(headbandGeo, headbandMat);
  headBandTop.position.set(0, COVER_H + GUTTER_HEIGHT - 0.006, -PD / 2 + 0.006);
  book.add(headBandTop);

  const headBandBottom = new THREE.Mesh(headbandGeo, headbandMat);
  headBandBottom.position.set(
    0,
    COVER_H + GUTTER_HEIGHT - 0.006,
    PD / 2 - 0.006,
  );
  book.add(headBandBottom);

  // ---------- Shared resting profile (matches leaf shader identically) ----------
  function smoothstepJS(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function restingThetaRight(s) {
    return 0.34 * Math.exp(-5.2 * s) - 0.095 * smoothstepJS(0.22, 0.95, s);
  }

  function sampleRestingProfile(steps = 28) {
    const pts = [{ x: 0, y: COVER_H + GUTTER_HEIGHT }];
    let px = 0;
    let py = COVER_H + GUTTER_HEIGHT;
    const ds = 1 / steps;
    for (let k = 0; k < steps; k++) {
      const sMid = (k + 0.5) * ds;
      const th = restingThetaRight(sMid);
      px += Math.cos(th) * ds * PW;
      py += Math.sin(th) * ds * PW;
      pts.push({ x: px, y: py });
    }
    return pts;
  }

  function makeCurvedStackGeometry(sign) {
    const steps = 28;
    const profile = sampleRestingProfile(steps);
    const halfD = PD / 2;
    const baseY = COVER_H;

    const positions = [];
    const uvs = [];
    const topIndices = [];
    const sideIndices = [];

    function pushVert(x, y, z, u, v) {
      positions.push(x, y, z);
      uvs.push(u, v);
      return positions.length / 3 - 1;
    }

    // Group 0: Curved top surface
    const topGrid = [];
    for (let i = 0; i <= steps; i++) {
      const s = i / steps;
      const pt = profile[i];
      const wx = sign * pt.x;
      const wy = pt.y;
      const uCoord = sign > 0 ? s : 1 - s;
      const iHead = pushVert(wx, wy, -halfD, uCoord, 1);
      const iTail = pushVert(wx, wy, halfD, uCoord, 0);
      topGrid.push([iHead, iTail]);
    }
    for (let i = 0; i < steps; i++) {
      const a = topGrid[i][0];
      const b = topGrid[i][1];
      const c = topGrid[i + 1][1];
      const d = topGrid[i + 1][0];
      if (sign > 0) {
        topIndices.push(a, b, d, b, c, d);
      } else {
        topIndices.push(a, d, b, b, d, c);
      }
    }

    // Group 1: Striated side walls (head, tail, fore-edge, gutter)
    // Head edge (z = -halfD) & Tail edge (z = +halfD)
    for (let i = 0; i < steps; i++) {
      const s0 = i / steps;
      const s1 = (i + 1) / steps;
      const p0 = profile[i];
      const p1 = profile[i + 1];
      const x0 = sign * p0.x;
      const x1 = sign * p1.x;

      // Head wall (facing -Z)
      const h0t = pushVert(x0, p0.y, -halfD, s0 * 2, 1);
      const h1t = pushVert(x1, p1.y, -halfD, s1 * 2, 1);
      const h0b = pushVert(x0, baseY, -halfD, s0 * 2, 0);
      const h1b = pushVert(x1, baseY, -halfD, s1 * 2, 0);
      if (sign > 0) sideIndices.push(h0t, h1t, h0b, h1t, h1b, h0b);
      else sideIndices.push(h0t, h0b, h1t, h1t, h0b, h1b);

      // Tail wall (facing +Z)
      const t0t = pushVert(x0, p0.y, halfD, s0 * 2, 1);
      const t1t = pushVert(x1, p1.y, halfD, s1 * 2, 1);
      const t0b = pushVert(x0, baseY, halfD, s0 * 2, 0);
      const t1b = pushVert(x1, baseY, halfD, s1 * 2, 0);
      if (sign > 0) sideIndices.push(t0t, t0b, t1t, t1t, t0b, t1b);
      else sideIndices.push(t0t, t1t, t0b, t1t, t1b, t0b);
    }

    // Fore-edge wall (at s = 1, facing ±X)
    const pEnd = profile[steps];
    const xEnd = sign * pEnd.x;
    const fht = pushVert(xEnd, pEnd.y, -halfD, 0, 1);
    const ftt = pushVert(xEnd, pEnd.y, halfD, 2.5, 1);
    const fhb = pushVert(xEnd, baseY, -halfD, 0, 0);
    const ftb = pushVert(xEnd, baseY, halfD, 2.5, 0);
    if (sign > 0) sideIndices.push(fht, ftt, fhb, ftt, ftb, fhb);
    else sideIndices.push(fht, fhb, ftt, ftt, fhb, ftb);

    // Gutter inner wall (at s = 0, facing ∓X)
    const pStart = profile[0];
    const ght = pushVert(0, pStart.y, -halfD, 0, 1);
    const gtt = pushVert(0, pStart.y, halfD, 2.5, 1);
    const ghb = pushVert(0, baseY, -halfD, 0, 0);
    const gtb = pushVert(0, baseY, halfD, 2.5, 0);
    if (sign > 0) sideIndices.push(ght, ghb, gtt, gtt, ghb, gtb);
    else sideIndices.push(ght, gtt, ghb, gtt, gtb, ghb);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex([...topIndices, ...sideIndices]);
    geo.clearGroups();
    geo.addGroup(0, topIndices.length, 0);
    geo.addGroup(topIndices.length, sideIndices.length, 1);
    geo.computeVertexNormals();
    return geo;
  }

  // ---------- 12 distinct page textures ----------
  const leftBaseTex = makeFrontispieceTexture();
  const rightBaseTex = makeTextTexture({
    text: TEXTS.text6,
    dropCap: "I",
    pageNo: 11,
    side: "recto",
  });
  const rectoTextures = [
    makeChapterOpenerTexture(),
    makeTextTexture({
      text: TEXTS.chapter,
      dropCap: "T",
      pageNo: 3,
      side: "recto",
    }),
    makeTextTexture({
      text: TEXTS.text2,
      dropCap: "I",
      pageNo: 5,
      side: "recto",
    }),
    makeTextTexture({
      text: TEXTS.text4,
      dropCap: "T",
      pageNo: 7,
      side: "recto",
    }),
    makeTextTexture({
      text: TEXTS.text5,
      dropCap: "T",
      pageNo: 9,
      side: "recto",
    }),
  ];
  const versoTextures = [
    makeTextTexture({
      text: TEXTS.text1,
      dropCap: "H",
      pageNo: 2,
      indent: true,
      side: "verso",
    }),
    makeTextTexture({
      text: TEXTS.text3,
      dropCap: "T",
      pageNo: 4,
      side: "verso",
    }),
    makeTextTexture({
      text: TEXTS.text6,
      dropCap: "A",
      pageNo: 6,
      indent: true,
      side: "verso",
    }),
    makeTextTexture({
      text: TEXTS.text1,
      dropCap: "W",
      pageNo: 8,
      side: "verso",
    }),
    makeTextTexture({
      text: TEXTS.text4,
      dropCap: "O",
      pageNo: 10,
      indent: true,
      side: "verso",
    }),
  ];

  const pageEdgeTex = makePageEdgeTexture();
  const stackEdgeMat = new THREE.MeshStandardMaterial({
    map: pageEdgeTex,
    roughness: 0.96,
    metalness: 0.0,
  });

  const leftStack = new THREE.Mesh(makeCurvedStackGeometry(-1), [
    new THREE.MeshStandardMaterial({
      map: leftBaseTex,
      roughness: 0.98,
      metalness: 0.0,
    }),
    stackEdgeMat,
  ]);
  leftStack.castShadow = true;
  leftStack.receiveShadow = true;
  book.add(leftStack);

  const rightStack = new THREE.Mesh(makeCurvedStackGeometry(1), [
    new THREE.MeshStandardMaterial({
      map: rightBaseTex,
      roughness: 0.98,
      metalness: 0.0,
    }),
    stackEdgeMat,
  ]);
  rightStack.castShadow = true;
  rightStack.receiveShadow = true;
  book.add(rightStack);

  // ---------- Draped vermilion silk ribbon bookmark ----------
  function makeDrapedRibbonGeometry() {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.002, COVER_H + GUTTER_HEIGHT - 0.001, -PD * 0.42),
      new THREE.Vector3(-0.003, COVER_H + GUTTER_HEIGHT - 0.001, PD * 0.15),
      new THREE.Vector3(-0.008, COVER_H + GUTTER_HEIGHT - 0.003, PD * 0.49),
      new THREE.Vector3(-0.024, COVER_H + 0.018, PD * 0.545),
      new THREE.Vector3(-0.068, 0.004, PD * 0.62),
      new THREE.Vector3(-0.15, 0.003, PD * 0.72),
      new THREE.Vector3(-0.24, 0.003, PD * 0.79),
    ]);
    const segs = 36;
    const width = 0.042;
    const pts = curve.getPoints(segs);
    const positions = [];
    const indices = [];

    for (let i = 0; i <= segs; i++) {
      const p = pts[i];
      const t = i / segs;
      const tan = curve.getTangent(t).normalize();
      const side = new THREE.Vector3(tan.z, 0, -tan.x).normalize();
      const halfW = width * 0.5;
      const pL = p.clone().addScaledVector(side, -halfW);
      const pR = p.clone().addScaledVector(side, halfW);
      positions.push(pL.x, pL.y, pL.z, pR.x, pR.y, pR.z);
    }
    // Swallowtail V-notch tip
    const tipCenter = pts[segs]
      .clone()
      .addScaledVector(curve.getTangent(1).normalize(), -0.024);
    const tipIdx = positions.length / 3;
    positions.push(tipCenter.x, tipCenter.y, tipCenter.z);

    for (let i = 0; i < segs - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
    const lastL = (segs - 1) * 2;
    const lastR = lastL + 1;
    const endL = segs * 2;
    const endR = endL + 1;
    indices.push(lastL, endL, tipIdx, lastL, tipIdx, lastR, lastR, tipIdx, endR);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  const ribbon = new THREE.Mesh(
    makeDrapedRibbonGeometry(),
    new THREE.MeshStandardMaterial({
      color: 0xb8380b,
      roughness: 0.52,
      metalness: 0.04,
      side: THREE.DoubleSide,
    }),
  );
  ribbon.castShadow = true;
  ribbon.receiveShadow = true;
  book.add(ribbon);

  /* =================================================================
     Arc-length-preserving physical leaf deformation shader
     Compiles identically into MeshStandardMaterial and MeshDepthMaterial
     so turning pages cast crisp, matching curved shadows.
     ================================================================= */
  const LEAF_DEFORM_COMMON = /* glsl */ `
    uniform float uProgress;
    uniform float uDir;
    uniform float uTwist;
    uniform float uRightY;
    uniform float uLeftY;
    uniform float uTime;
    uniform float uLeafSeed;
    uniform float uFlutter;

    float leafTurnEase(float t) {
      float x = clamp(t, 0.0, 1.0);
      float w = pow(x, 0.90);
      return w * w * w * (w * (w * 6.0 - 15.0) + 10.0);
    }

    float leafThetaR(float s) {
      return 0.34 * exp(-5.2 * s) - 0.095 * smoothstep(0.22, 0.95, s);
    }

    vec3 evalLeafPos(float u, float v, out float outAirborne) {
      float p = clamp(uProgress, 0.0, 1.0);
      float pv;
      if (uDir > 0.0) {
        float lag = uTwist * v;
        pv = clamp((p - lag) / max(1.0 - uTwist, 0.001), 0.0, 1.0);
      } else {
        float rev = 1.0 - p;
        float lag = uTwist * v;
        pv = 1.0 - clamp((rev - lag) / max(1.0 - uTwist, 0.001), 0.0, 1.0);
      }

      float tDir = uDir > 0.0 ? pv : (1.0 - pv);
      float eq = leafTurnEase(tDir);
      float q = uDir > 0.0 ? eq : (1.0 - eq);

      float peel = sin(3.14159265 * smoothstep(0.0, 0.42, eq))
                 * (1.0 - smoothstep(0.18, 0.48, eq));
      float drag = sin(3.14159265 * smoothstep(0.08, 1.0, eq));
      outAirborne = max(peel, drag);

      float sideSign = (p < 0.5) ? 1.0 : -1.0;
      float restMask = 1.0 - smoothstep(0.0, 0.04, sin(3.14159265 * p));

      const int STEPS = 16;
      float ds = u / float(STEPS);
      float px = 0.0;
      float py = 0.0;

      for (int k = 0; k < STEPS; k++) {
        float s = (float(k) + 0.5) * ds;
        float thR = leafThetaR(s);
        float thL = 3.14159265 - thR;
        float theta = mix(thR, thL, q);

        // Phase A: corner peel-up curl
        theta += uDir * 0.46 * peel * pow(s, 1.4);
        // Phase B & C: S-curve air drag & cushioned rolling settle
        theta += uDir * 0.22 * drag * sin(3.14159265 * s) * (1.0 - s);
        theta -= uDir * 0.58 * drag * pow(s, 1.35);
        // Subtle air micro-flutter
        theta += 0.022 * drag * s * sin(s * 6.5 - eq * 9.0 + uLeafSeed * 6.2831);
        // Gentle idle corner draft on top resting leaf
        theta += sideSign * restMask * uFlutter * 0.055 * pow(s, 2.0) * (1.0 - v * 0.7);

        px += cos(theta) * ds * ${PW.toFixed(4)};
        py += sin(theta) * ds * ${PW.toFixed(4)};
      }

      float ySpine = mix(uRightY, uLeftY, smoothstep(0.05, 0.95, q))
                   + 0.005 * sin(3.14159265 * q);
      float xSpine = (1.0 - 2.0 * q) * 0.003;

      return vec3(xSpine + px, ySpine + py, (0.5 - v) * ${PD.toFixed(4)});
    }
  `;

  function makeLeafMaterials(frontTex, backTex, index) {
    const uniforms = {
      uProgress: { value: 0 },
      uDir: { value: 1 },
      uTwist: { value: 0.18 },
      uRightY: { value: GUTTER_TOP_Y + (N - 1 - index) * LEAF_GAP },
      uLeftY: { value: GUTTER_TOP_Y + index * LEAF_GAP },
      uTime: { value: 0 },
      uLeafSeed: { value: (index * 0.37 + 0.19) % 1.0 },
      uFlutter: { value: 0 },
    };

    const mat = new THREE.MeshStandardMaterial({
      map: frontTex,
      roughness: 0.98,
      metalness: 0.0,
      side: THREE.DoubleSide,
    });
    mat.customProgramCacheKey = () => "book-leaf-pbr-v1";

    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.uniforms.uBackMap = { value: backTex };

      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          `
          #include <common>
          varying float vLeafU;
          varying float vAirborne;
          ${LEAF_DEFORM_COMMON}
          `,
        )
        .replace(
          "#include <beginnormal_vertex>",
          `
          #include <beginnormal_vertex>
          float _lu0 = clamp(position.x / ${PW.toFixed(4)}, 0.0, 1.0);
          float _lv0 = clamp(0.5 - position.z / ${PD.toFixed(4)}, 0.0, 1.0);
          float _eps = 0.008;
          float _airC = 0.0;
          float _airU = 0.0;
          float _airV = 0.0;
          vec3 _pC = evalLeafPos(_lu0, _lv0, _airC);
          vec3 _pU = evalLeafPos(min(_lu0 + _eps, 1.0), _lv0, _airU);
          vec3 _pV = evalLeafPos(_lu0, min(_lv0 + _eps, 1.0), _airV);
          if (_lu0 + _eps > 1.0) {
            _pU = _pC - (evalLeafPos(_lu0 - _eps, _lv0, _airU) - _pC);
          }
          if (_lv0 + _eps > 1.0) {
            _pV = _pC - (evalLeafPos(_lu0, _lv0 - _eps, _airV) - _pC);
          }
          objectNormal = normalize(cross(_pU - _pC, _pV - _pC));
          `,
        )
        .replace(
          "#include <begin_vertex>",
          `
          #include <begin_vertex>
          transformed = _pC;
          vLeafU = _lu0;
          vAirborne = _airC;
          `,
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          `
          #include <common>
          uniform sampler2D uBackMap;
          varying float vLeafU;
          varying float vAirborne;
          `,
        )
        .replace(
          "#include <map_fragment>",
          `
          vec4 sampledDiffuseColor;
          if (gl_FrontFacing) {
            sampledDiffuseColor = texture2D(map, vMapUv);
          } else {
            sampledDiffuseColor = texture2D(uBackMap, vec2(1.0 - vMapUv.x, vMapUv.y));
          }
          diffuseColor *= sampledDiffuseColor;
          `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
          float restGutter = mix(0.64, 1.0, smoothstep(0.0, 0.16, vLeafU));
          float airGutter = mix(0.84, 1.0, smoothstep(0.0, 0.10, vLeafU));
          float gutterAO = mix(restGutter, airGutter, smoothstep(0.0, 0.5, vAirborne));
          outgoingLight *= gutterAO;
          outgoingLight += vec3(0.035, 0.026, 0.012) * vAirborne * smoothstep(0.15, 0.85, vLeafU);
          #include <opaque_fragment>
          `,
        );
    };

    const depthMat = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      side: THREE.DoubleSide,
    });
    depthMat.customProgramCacheKey = () => "book-leaf-depth-v1";
    depthMat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          `
          #include <common>
          ${LEAF_DEFORM_COMMON}
          `,
        )
        .replace(
          "#include <begin_vertex>",
          `
          #include <begin_vertex>
          float _lu = clamp(position.x / ${PW.toFixed(4)}, 0.0, 1.0);
          float _lv = clamp(0.5 - position.z / ${PD.toFixed(4)}, 0.0, 1.0);
          float _air = 0.0;
          transformed = evalLeafPos(_lu, _lv, _air);
          `,
        );
    };

    return { mat, depthMat, uniforms };
  }

  // ---------- Build the animated leaves ----------
  const leafGeo = new THREE.PlaneGeometry(PW, PD, 40, 20);
  leafGeo.translate(PW / 2, 0, 0);
  leafGeo.rotateX(-Math.PI / 2);

  const leaves = [];
  for (let i = 0; i < N; i++) {
    const { mat, depthMat, uniforms } = makeLeafMaterials(
      rectoTextures[i],
      versoTextures[i],
      i,
    );
    const leaf = new THREE.Mesh(leafGeo, mat);
    leaf.customDepthMaterial = depthMat;
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    leaf.frustumCulled = false;
    book.add(leaf);
    leaves.push({ mesh: leaf, mat, depthMat, uniforms, i });
  }

  /* =================================================================
     Stateful interactive page-turn controller
     - Supports organic auto-play + manual flipNext / flipPrev / pause
     - Updates live spread readout (#book-spread)
     ================================================================= */
  const FORWARD_TURNS = [1.88, 2.02, 1.94, 2.08, 1.92];
  const FORWARD_GAP = 0.68;
  const HOLD_END = 2.1;
  const RETURN_TURN = 1.42;
  const RETURN_STAGGER = 0.36;
  const HOLD_START = 1.8;
  const SPREAD_LABELS = [
    "On Liberty · p. i–1",
    "On Liberty · p. 2–3",
    "On Liberty · p. 4–5",
    "On Liberty · p. 6–7",
    "On Liberty · p. 8–9",
    "On Liberty · p. 10–11",
  ];

  const spreadEl = $("#book-spread");
  const prevBtn = $("#book-prev");
  const toggleBtn = $("#book-toggle");
  const nextBtn = $("#book-next");

  const leafCtrl = Array.from({ length: N }, () => ({
    side: 0,
    progress: 0,
    dir: 1,
    twist: 0.18,
    anim: null,
  }));

  let userPaused = false;
  let manualHold = 0;
  let autoPhase = "forward"; // "forward" | "holdEnd" | "return" | "holdStart"
  let autoTimer = 0.6;
  let nextAutoIdx = 0;
  let returnDispatched = 0;
  let lastSpreadIdx = -1;

  function startLeafFlip(i, toSide, dur, twist) {
    const lc = leafCtrl[i];
    const from = lc.progress;
    const dir = toSide === 1 ? 1 : -1;
    lc.side = toSide;
    lc.dir = dir;
    lc.twist = twist;
    lc.anim = { from, to: toSide, dir, elapsed: 0, dur, twist };
  }

  function syncSpreadLabel() {
    if (!spreadEl) return;
    let settledLeft = 0;
    for (let i = 0; i < N; i++) {
      if (leafCtrl[i].side === 1) settledLeft++;
    }
    if (settledLeft !== lastSpreadIdx) {
      lastSpreadIdx = settledLeft;
      spreadEl.textContent = SPREAD_LABELS[settledLeft] || SPREAD_LABELS[0];
    }
  }

  function flipNext() {
    manualHold = 3.8;
    const idx = leafCtrl.findIndex((lc) => lc.side === 0);
    if (idx !== -1) {
      startLeafFlip(idx, 1, 1.35, 0.18);
      nextAutoIdx = idx + 1;
      autoPhase = nextAutoIdx >= N ? "holdEnd" : "forward";
      autoTimer = FORWARD_GAP;
    } else {
      for (let k = N - 1; k >= 0; k--) {
        const delayIdx = N - 1 - k;
        const lc = leafCtrl[k];
        lc.side = 0;
        lc.dir = -1;
        lc.twist = 0.14;
        lc.anim = {
          from: lc.progress,
          to: 0,
          dir: -1,
          elapsed: -delayIdx * 0.24,
          dur: 1.25,
          twist: 0.14,
        };
      }
      nextAutoIdx = 0;
      autoPhase = "holdStart";
      autoTimer = HOLD_START;
    }
    syncSpreadLabel();
    if (reduceMotion) stepLeaves(10);
  }

  function flipPrev() {
    manualHold = 3.8;
    let idx = -1;
    for (let i = N - 1; i >= 0; i--) {
      if (leafCtrl[i].side === 1) {
        idx = i;
        break;
      }
    }
    if (idx !== -1) {
      startLeafFlip(idx, 0, 1.35, 0.14);
      nextAutoIdx = idx;
      autoPhase = "forward";
      autoTimer = FORWARD_GAP;
    } else {
      startLeafFlip(0, 1, 1.35, 0.18);
      nextAutoIdx = 1;
      autoPhase = "forward";
      autoTimer = FORWARD_GAP;
    }
    syncSpreadLabel();
    if (reduceMotion) stepLeaves(10);
  }

  function stepLeaves(dt) {
    // Advance active leaf animations
    let anyAnimating = false;
    for (let i = 0; i < N; i++) {
      const lc = leafCtrl[i];
      if (lc.anim) {
        lc.anim.elapsed += dt;
        if (lc.anim.elapsed >= 0) {
          const tNorm = Math.min(lc.anim.elapsed / lc.anim.dur, 1);
          lc.progress = lc.anim.from + (lc.anim.to - lc.anim.from) * tNorm;
          if (tNorm >= 1) {
            lc.progress = lc.anim.to;
            lc.anim = null;
          }
        }
        if (lc.anim) anyAnimating = true;
      }
    }

    // Auto-play state machine
    if (!userPaused && !reduceMotion) {
      if (manualHold > 0) {
        manualHold = Math.max(0, manualHold - dt);
      } else if (!anyAnimating) {
        autoTimer -= dt;
        if (autoTimer <= 0) {
          if (autoPhase === "forward") {
            if (nextAutoIdx < N) {
              const dur = FORWARD_TURNS[nextAutoIdx];
              startLeafFlip(nextAutoIdx, 1, dur, 0.18);
              nextAutoIdx++;
              autoTimer = dur + FORWARD_GAP;
              if (nextAutoIdx >= N) {
                autoPhase = "holdEnd";
                autoTimer = dur + HOLD_END;
              }
            }
          } else if (autoPhase === "holdEnd") {
            autoPhase = "return";
            returnDispatched = 0;
            autoTimer = 0;
          } else if (autoPhase === "return") {
            for (let i = N - 1; i >= 0; i--) {
              const stagger = (N - 1 - i) * RETURN_STAGGER;
              const lc = leafCtrl[i];
              lc.side = 0;
              lc.dir = -1;
              lc.twist = 0.14;
              lc.anim = {
                from: lc.progress,
                to: 0,
                dir: -1,
                elapsed: -stagger,
                dur: RETURN_TURN,
                twist: 0.14,
              };
            }
            nextAutoIdx = 0;
            autoPhase = "holdStart";
            autoTimer = (N - 1) * RETURN_STAGGER + RETURN_TURN + HOLD_START;
          } else if (autoPhase === "holdStart") {
            autoPhase = "forward";
            autoTimer = 0.1;
          }
        }
      }
    }

    // Push uniforms
    let topRight = -1;
    let topLeft = -1;
    for (let i = 0; i < N; i++) {
      if (leafCtrl[i].progress <= 0.001 && topRight === -1) topRight = i;
      if (leafCtrl[i].progress >= 0.999) topLeft = i;
    }

    const breeze = reduceMotion ? 0 : 0.5 + 0.5 * Math.sin(animTime * 1.15);
    leaves.forEach((lf, idx) => {
      const lc = leafCtrl[idx];
      lf.uniforms.uProgress.value = lc.progress;
      lf.uniforms.uDir.value = lc.dir;
      lf.uniforms.uTwist.value = lc.twist;
      lf.uniforms.uTime.value = animTime;
      lf.uniforms.uFlutter.value =
        idx === topRight || idx === topLeft ? breeze : 0;
    });
    syncSpreadLabel();
  }

  // Repaint 12 page textures once web fonts finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      pagePaintJobs.forEach(({ g, tex, paintFn }) => {
        paintFn(g);
        tex.needsUpdate = true;
      });
      if (reduceMotion) renderer.render(scene, camera);
    });
  }

  /* =================================================================
     Tiny drifting motes — dust caught in the warm reading lamp
     ================================================================= */
  const moteCount = 42;
  const motePos = new Float32Array(moteCount * 3);
  const moteSeed = new Float32Array(moteCount);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 3.8;
    motePos[i * 3 + 1] = Math.random() * 1.4 - 0.12;
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 2.8 + 0.4;
    moteSeed[i] = Math.random();
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
  moteGeo.setAttribute("aSeed", new THREE.BufferAttribute(moteSeed, 1));

  const moteMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixel: { value: renderer.getPixelRatio() },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute float aSeed;
      uniform float uTime;
      uniform float uPixel;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        vec3 p = position;
        p.x -= mod(uTime * 0.16 + aSeed * 4.0, 4.0) - 2.0;
        p.x = mod(p.x + 2.0, 4.0) - 2.0;
        p.y += sin(uTime * 0.48 + aSeed * 12.0) * 0.14;
        p.z += cos(uTime * 0.36 + aSeed * 8.0) * 0.08;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (3.8 + aSeed * 4.6) * uPixel * (140.0 / -mv.z);
        vAlpha = 0.07 + 0.14 * aSeed;
        vSeed = aSeed;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        float a = smoothstep(0.5, 0.0, d);
        float twinkle = 0.72 + 0.28 * sin(uTime * 0.9 + vSeed * 24.0);
        gl_FragColor = vec4(vec3(1.0, 0.96, 0.86), a * vAlpha * twinkle);
      }
    `,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  // Reduced motion: 2 leaves settled left, 1 leaf caught mid-turn, 2 settled right
  function drawStatic() {
    leaves.forEach((lf) => {
      const lc = leafCtrl[lf.i];
      if (lf.i < 2) {
        lc.side = 1;
        lc.progress = 1;
      } else if (lf.i === 2) {
        lc.side = 0;
        lc.progress = 0.46;
      } else {
        lc.side = 0;
        lc.progress = 0;
      }
      lf.uniforms.uProgress.value = lc.progress;
      lf.uniforms.uDir.value = 1;
      lf.uniforms.uTwist.value = 0.18;
      lf.uniforms.uFlutter.value = 0;
    });
    syncSpreadLabel();
    renderer.render(scene, camera);
  }

  // ---------- Interactive controls ----------
  const onCanvasClick = (event) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const relX = (event.clientX - rect.left) / rect.width;
    if (relX < 0.48) flipPrev();
    else flipNext();
    if (reduceMotion) renderer.render(scene, camera);
  };
  canvas.addEventListener("click", onCanvasClick);

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      flipPrev();
      if (reduceMotion) renderer.render(scene, camera);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      flipNext();
      if (reduceMotion) renderer.render(scene, camera);
    });
  }
  if (toggleBtn) {
    if (reduceMotion) {
      userPaused = true;
      toggleBtn.setAttribute("aria-pressed", "true");
      toggleBtn.setAttribute("aria-label", "继续翻页");
      toggleBtn.textContent = "继续";
    }
    toggleBtn.addEventListener("click", () => {
      userPaused = !userPaused;
      manualHold = 0;
      toggleBtn.setAttribute("aria-pressed", String(userPaused));
      toggleBtn.setAttribute("aria-label", userPaused ? "继续翻页" : "暂停翻页");
      toggleBtn.textContent = userPaused ? "继续" : "暂停";
    });
  }

  // ---------- Resize ----------
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 1;
    const h = rect.height || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduceMotion) renderer.render(scene, camera);
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  // Pause rendering while off screen or tab is hidden
  let isVisible = true;
  const heroIO = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0].isIntersecting;
    },
    { threshold: 0.01 },
  );
  heroIO.observe(canvas);

  // Subtle pointer parallax
  const parallax = { x: 0, y: 0, tx: 0, ty: 0 };
  const stage = canvas.closest(".hero__stage") || canvas;
  const onPointerMove = (event) => {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    parallax.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    parallax.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  };
  const onPointerLeave = () => {
    parallax.tx = 0;
    parallax.ty = 0;
  };
  if (!reduceMotion) {
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);
  }

  // ---------- Main animation loop (pause-safe dt accumulation) ----------
  let animTime = 0;
  let lastNow = performance.now();
  const onVisibilityChange = () => {
    lastNow = performance.now();
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  function tick(now) {
    if (reduceMotion) return;
    requestAnimationFrame(tick);
    const dt = Math.min((now - lastNow) * 0.001, 0.05);
    lastNow = now;
    if (!isVisible || document.hidden) return;

    animTime += dt;
    stepLeaves(dt);
    moteMat.uniforms.uTime.value = animTime;

    // Subtle camera breathing + pointer parallax (book stays grounded on table)
    parallax.x += (parallax.tx - parallax.x) * 0.06;
    parallax.y += (parallax.ty - parallax.y) * 0.06;
    const breath = Math.sin(animTime * 0.55) * 0.015;
    camera.position.x = parallax.x * 0.22 + Math.sin(animTime * 0.22) * 0.012;
    camera.position.y = 1.94 - parallax.y * 0.11 + breath;
    camera.position.z = 3.22 + breath * 0.5;
    camera.lookAt(0, 0.02, 0.04);
    renderer.render(scene, camera);
  }
  if (reduceMotion) {
    drawStatic();
  } else {
    syncSpreadLabel();
    requestAnimationFrame(tick);
  }

  // ---------- Cleanup ----------
  window.addEventListener("pagehide", () => {
    ro.disconnect();
    heroIO.disconnect();
    document.removeEventListener("visibilitychange", onVisibilityChange);
    canvas.removeEventListener("click", onCanvasClick);
    stage.removeEventListener("pointermove", onPointerMove);
    stage.removeEventListener("pointerleave", onPointerLeave);
    renderer.dispose();
    [
      table,
      ground,
      leftCover,
      rightCover,
      leftEndpaper,
      rightEndpaper,
      spine,
      headBandTop,
      headBandBottom,
      leftStack,
      rightStack,
      ribbon,
      ...leaves.map((l) => l.mesh),
    ].forEach((m) => {
      m.geometry.dispose();
      if (Array.isArray(m.material)) m.material.forEach((mm) => mm.dispose());
      else m.material.dispose();
      if (m.customDepthMaterial) m.customDepthMaterial.dispose();
    });
    [
      tableTex,
      pageEdgeTex,
      headbandTex,
      leftBaseTex,
      rightBaseTex,
      ...rectoTextures,
      ...versoTextures,
    ].forEach((t) => t.dispose());
    moteGeo.dispose();
    moteMat.dispose();
  });
}

/* ---------- Render showcase grid (skeleton) ---------- */
function renderShowcase() {
  const host = $("#showcase-grid");
  if (!host) return;
  host.innerHTML = SHOWCASE.map(
    (d, i) => `
      <article class="demo" data-demo="${d.id}" data-reveal style="--d:${i * 80}ms">
        <div class="demo__stage">
          <div class="demo__placeholder">awaiting viewport</div>
          <canvas class="demo__canvas" role="img" aria-label="${d.title} 实时演示"></canvas>
        </div>
        <div class="demo__body">
          <div class="demo__heading">
            <p class="demo__no">№ ${d.no}</p>
            <h3 class="demo__title">${d.title}</h3>
            <p class="demo__sub">${d.sub}</p>
          </div>
          <span class="demo__tag">${d.tag}</span>
        </div>
      </article>`,
  ).join("");
}

/* ---------- Showcase scene builders ----------
   Each builder receives (canvas, ctx) and returns { update, dispose, resize }.
   All keep within r187 public API: BufferGeometry, ShaderMaterial, etc.
*/
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const DEMOS = {
  nebula: (canvas) => buildNebula(canvas),
  crystal: (canvas) => buildCrystal(canvas),
  wave: (canvas) => buildWave(canvas),
  mobius: (canvas) => buildMobius(canvas),
};

function attachDemoPointer(canvas) {
  const host = canvas.closest(".demo__stage") || canvas;
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, hover: 0, hoverTarget: 0 };
  const onMove = (e) => {
    const r = host.getBoundingClientRect();
    if (!r.width || !r.height) return;
    ptr.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ptr.ty = -(((e.clientY - r.top) / r.height - 0.5) * 2);
    ptr.hoverTarget = 1;
  };
  const onLeave = () => {
    ptr.hoverTarget = 0;
    ptr.tx = 0;
    ptr.ty = 0;
  };
  host.addEventListener("pointermove", onMove, { passive: true });
  host.addEventListener("pointerleave", onLeave);
  return {
    ptr,
    step() {
      ptr.x += (ptr.tx - ptr.x) * 0.08;
      ptr.y += (ptr.ty - ptr.y) * 0.08;
      ptr.hover += (ptr.hoverTarget - ptr.hover) * 0.08;
    },
    detach() {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    },
  };
}

/* Demo 1: Particle Nebula — luminous spiral arms + hover gathering */
function buildNebula(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.set(0, 0.72, 4.1);
  camera.lookAt(0, 0, 0);

  const COUNT = 5000;
  const arms = 3;
  const positions = new Float32Array(COUNT * 3);
  const colors = new Float32Array(COUNT * 3);
  const sizes = new Float32Array(COUNT);
  const baseAngle = new Float32Array(COUNT);

  const cVermilion = new THREE.Color(0xea580c);
  const cAmber = new THREE.Color(0xe5aa58);
  const cPaper = new THREE.Color(0xf6f3ec);
  const cCool = new THREE.Color(0x8fa1c4);
  const tmp = new THREE.Color();

  for (let i = 0; i < COUNT; i++) {
    const arm = i % arms;
    const t = Math.random();
    const radius = 0.25 + t * 2.25 + (Math.random() - 0.5) * 0.18;
    const spin = t * Math.PI * 4.2 + arm * ((Math.PI * 2) / arms);
    const wobble = (Math.random() - 0.5) * (0.55 - t * 0.4);
    positions[i * 3] = Math.cos(spin) * radius + wobble;
    positions[i * 3 + 1] = (Math.random() - 0.5) * (0.22 + (1 - t) * 0.36);
    positions[i * 3 + 2] = Math.sin(spin) * radius + wobble * 0.6;
    baseAngle[i] = spin;

    if (t < 0.22) {
      tmp.copy(cVermilion).lerp(cAmber, t / 0.22);
    } else if (t < 0.62) {
      tmp.copy(cAmber).lerp(cPaper, (t - 0.22) / 0.4);
    } else {
      tmp.copy(cPaper).lerp(cCool, (t - 0.62) / 0.38);
    }
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
    sizes[i] = (0.45 + Math.random() * 0.65 + (1 - t) * 1.1) * 0.044;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aAngle", new THREE.BufferAttribute(baseAngle, 1));

  const uniforms = {
    uTime: { value: 0 },
    uPixel: { value: renderer.getPixelRatio() },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uHover: { value: 0 },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aAngle;
      uniform float uTime;
      uniform float uPixel;
      uniform vec2 uPointer;
      uniform float uHover;
      varying vec3 vColor;
      void main() {
        vColor = color;
        float spin = aAngle * 0.2 + uTime * 0.14;
        float c = cos(spin), s = sin(spin);
        vec3 p = position;
        p.x = c * position.x - s * position.z;
        p.z = s * position.x + c * position.z;
        p.y += sin(uTime * 0.65 + aAngle * 2.0) * 0.045;

        // Pointer gathering vortex on hover
        vec3 target = vec3(uPointer.x * 1.85, uPointer.y * 0.45, -uPointer.y * 1.35);
        vec3 delta = target - p;
        float dist = length(delta);
        float pull = uHover * exp(-dist * 0.65) * 0.72;
        p += delta * pull;

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * (1.0 + pull * 0.45) * 330.0 * uPixel / -mv.z;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        float a = smoothstep(0.5, 0.0, d);
        a = pow(a, 1.8);
        gl_FragColor = vec4(vColor, a * 0.92);
      }
    `,
    vertexColors: true,
  });

  const points = new THREE.Points(geo, mat);
  scene.add(points);
  const pointer = attachDemoPointer(canvas);

  function resize() {
    const r = canvas.getBoundingClientRect();
    const w = r.width || 1;
    const h = r.height || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();

  return {
    update(t) {
      pointer.step();
      uniforms.uTime.value = t * 0.001;
      uniforms.uPointer.value.set(pointer.ptr.x, pointer.ptr.y);
      uniforms.uHover.value = pointer.ptr.hover;
      points.rotation.y = t * 0.00014 + pointer.ptr.x * 0.16;
      renderer.render(scene, camera);
    },
    dispose() {
      pointer.detach();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    },
    resize,
  };
}

/* Demo 2: Pulsing Crystal — crisp geodesic icosahedron + dual orbital rings */
function buildCrystal(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 3.35);

  const geo = new THREE.IcosahedronGeometry(1, 6);

  const uniforms = {
    uTime: { value: 0 },
    uAmp: { value: 0.08 },
    uColor: { value: new THREE.Color(0xc2410c) },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    wireframe: true,
    transparent: true,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uAmp;
      varying float vNoise;
      float n3(vec3 p){
        return sin(p.x*3.0+uTime)*sin(p.y*3.0+uTime*0.7)*sin(p.z*3.0+uTime*1.3);
      }
      void main(){
        vec3 p = position;
        float d = n3(normalize(p) + uTime*0.2);
        p += normal * d * uAmp;
        vNoise = d;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying float vNoise;
      void main(){
        float a = 0.52 + 0.48 * (0.5 + 0.5 * vNoise);
        vec3 c = mix(uColor, vec3(0.96, 0.95, 0.92), a);
        gl_FragColor = vec4(c, 0.88);
      }
    `,
  });

  const group = new THREE.Group();
  scene.add(group);

  const mesh = new THREE.Mesh(geo, mat);
  group.add(mesh);

  const solid = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.9, 3),
    new THREE.MeshBasicMaterial({
      color: 0x181816,
      transparent: true,
      opacity: 0.24,
    }),
  );
  group.add(solid);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.5, 0.006, 8, 160),
    new THREE.MeshBasicMaterial({ color: 0xea580c }),
  );
  ring.rotation.x = Math.PI / 2.5;
  group.add(ring);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.36, 0.004, 8, 140),
    new THREE.MeshBasicMaterial({
      color: 0xf6f3ec,
      transparent: true,
      opacity: 0.42,
    }),
  );
  ring2.rotation.x = -Math.PI / 3.2;
  ring2.rotation.y = Math.PI / 6;
  group.add(ring2);

  const pointer = attachDemoPointer(canvas);

  function resize() {
    const r = canvas.getBoundingClientRect();
    const w = r.width || 1;
    const h = r.height || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();

  return {
    update(t) {
      pointer.step();
      uniforms.uTime.value = t * 0.001;
      uniforms.uAmp.value = 0.08 + pointer.ptr.hover * 0.05;
      mesh.rotation.y = t * 0.0003;
      mesh.rotation.x = t * 0.00018;
      solid.rotation.x = -mesh.rotation.x * 0.6;
      solid.rotation.y = -mesh.rotation.y * 0.6;
      ring.rotation.z = t * 0.0004;
      ring2.rotation.z = -t * 0.00032;
      group.rotation.y = pointer.ptr.x * 0.32;
      group.rotation.x = -pointer.ptr.y * 0.24;
      renderer.render(scene, camera);
    },
    dispose() {
      pointer.detach();
      geo.dispose();
      mat.dispose();
      solid.geometry.dispose();
      solid.material.dispose();
      ring.geometry.dispose();
      ring.material.dispose();
      ring2.geometry.dispose();
      ring2.material.dispose();
      renderer.dispose();
    },
    resize,
  };
}

/* Demo 3: Liquid Wave — clean grid + interactive pointer ripples */
function buildWave(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 1.25, 3.25);
  camera.lookAt(0, 0, 0);

  const geo = new THREE.PlaneGeometry(4.2, 2.6, 88, 56);
  geo.rotateX(-Math.PI / 2);

  const uniforms = {
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uHover: { value: 0 },
    uColorA: { value: new THREE.Color(0x2a2723) },
    uColorB: { value: new THREE.Color(0xc2410c) },
    uColorC: { value: new THREE.Color(0xf6f3ec) },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    wireframe: true,
    transparent: true,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform vec2 uPointer;
      uniform float uHover;
      varying float vH;
      void main(){
        vec3 p = position;
        float h = sin(p.x * 1.4 + uTime * 0.9) * 0.17
                + sin(p.z * 1.7 - uTime * 0.7) * 0.13
                + sin((p.x + p.z) * 2.1 + uTime * 1.2) * 0.055;

        // Concentric pointer ripple on hover
        vec2 wp = vec2(uPointer.x * 1.7, -uPointer.y * 1.0);
        float d = length(p.xz - wp);
        h += uHover * sin(d * 7.0 - uTime * 5.2) * exp(-d * 1.15) * 0.16;

        p.y += h;
        vH = h;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uColorC;
      varying float vH;
      void main(){
        float t = smoothstep(-0.26, 0.28, vH);
        vec3 c = mix(uColorA, uColorB, t);
        c = mix(c, uColorC, pow(t, 3.2) * 0.65);
        gl_FragColor = vec4(c, 0.92);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);
  const pointer = attachDemoPointer(canvas);

  function resize() {
    const r = canvas.getBoundingClientRect();
    const w = r.width || 1;
    const h = r.height || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();

  return {
    update(t) {
      pointer.step();
      uniforms.uTime.value = t * 0.001;
      uniforms.uPointer.value.set(pointer.ptr.x, pointer.ptr.y);
      uniforms.uHover.value = pointer.ptr.hover;
      mesh.rotation.z = Math.sin(t * 0.0002) * 0.05 + pointer.ptr.x * 0.08;
      mesh.rotation.x = -pointer.ptr.y * 0.06;
      renderer.render(scene, camera);
    },
    dispose() {
      pointer.detach();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    },
    resize,
  };
}

/* Demo 4: Möbius Strip — clean parametric strip + crisp boundary rims */
function buildMobius(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
  camera.position.set(0, 1.45, 3.35);
  camera.lookAt(0, 0, 0);

  const U = 180;
  const V = 18;
  const cols = V + 1;
  const positions = new Float32Array((U + 1) * cols * 3);
  const uvs = new Float32Array((U + 1) * cols * 2);
  const indices = [];

  for (let i = 0; i <= U; i++) {
    const u = (i / U) * Math.PI * 2;
    for (let j = 0; j <= V; j++) {
      const v = (j / V - 0.5) * 0.68;
      const r = 1.0 + v * 0.5 * Math.cos(u * 0.5);
      const x = r * Math.cos(u);
      const y = r * Math.sin(u);
      const z = v * 0.5 * Math.sin(u * 0.5);
      const idx = (i * cols + j) * 3;
      positions[idx] = x * 1.08;
      positions[idx + 1] = z * 1.08;
      positions[idx + 2] = y * 1.08;
      uvs[(i * cols + j) * 2] = i / U;
      uvs[(i * cols + j) * 2 + 1] = j / V;
    }
  }
  for (let i = 0; i < U; i++) {
    for (let j = 0; j < V; j++) {
      const a = i * cols + j;
      const b = (i + 1) * cols + j;
      const c = (i + 1) * cols + (j + 1);
      const d = i * cols + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const uniforms = {
    uTime: { value: 0 },
    uInk: { value: new THREE.Color(0x181816) },
    uVermilion: { value: new THREE.Color(0xc2410c) },
    uPaper: { value: new THREE.Color(0xf6f3ec) },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNorm;
      void main(){
        vUv = uv;
        vNorm = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uInk;
      uniform vec3 uVermilion;
      uniform vec3 uPaper;
      varying vec2 vUv;
      varying vec3 vNorm;
      vec3 hsv2rgb(vec3 c){
        vec4 K = vec4(1.0, 2.0/3.0, 1.0/3.0, 3.0);
        vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
        return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
      }
      void main(){
        float t = vUv.x + uTime * 0.06;
        float s = sin(t * 6.2831) * 0.5 + 0.5;
        vec3 hue = hsv2rgb(vec3(t, 0.62, 0.96));
        vec3 c = mix(uInk, hue, 0.68);
        c = mix(c, uVermilion, smoothstep(0.4, 0.55, s) * 0.58);
        vec3 n = gl_FrontFacing ? vNorm : -vNorm;
        float light = 0.68 + 0.36 * max(dot(n, normalize(vec3(0.4, 0.8, 0.5))), 0.0);
        float edgeGlow = smoothstep(0.36, 0.5, abs(vUv.y - 0.5)) * 0.16;
        gl_FragColor = vec4(mix(c * light, uPaper, edgeGlow), 1.0);
      }
    `,
  });

  const group = new THREE.Group();
  scene.add(group);

  const mesh = new THREE.Mesh(geo, mat);
  group.add(mesh);

  // Two crisp boundary rim lines (j = 0 and j = V)
  function makeBoundaryRim(jIndex) {
    const pts = [];
    for (let i = 0; i <= U; i++) {
      const idx = (i * cols + jIndex) * 3;
      pts.push(
        new THREE.Vector3(positions[idx], positions[idx + 1], positions[idx + 2]),
      );
    }
    return new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({
        color: 0xf6f3ec,
        transparent: true,
        opacity: 0.55,
      }),
    );
  }
  const rimA = makeBoundaryRim(0);
  const rimB = makeBoundaryRim(V);
  group.add(rimA, rimB);

  const pointer = attachDemoPointer(canvas);

  function resize() {
    const r = canvas.getBoundingClientRect();
    const w = r.width || 1;
    const h = r.height || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();

  return {
    update(t) {
      pointer.step();
      uniforms.uTime.value = t * 0.001;
      group.rotation.y = t * 0.00022 + pointer.ptr.x * 0.35;
      group.rotation.x = pointer.ptr.y * 0.25;
      renderer.render(scene, camera);
    },
    dispose() {
      pointer.detach();
      geo.dispose();
      mat.dispose();
      rimA.geometry.dispose();
      rimA.material.dispose();
      rimB.geometry.dispose();
      rimB.material.dispose();
      renderer.dispose();
    },
    resize,
  };
}

/* ---------- Activate showcase scenes on intersection ---------- */
function setupShowcase() {
  const cards = $$(".demo");
  if (!cards.length) return;
  const reduced = reduceMotion;

  const active = new Map();
  let raf = 0;
  let last = performance.now();

  function loop(now) {
    const dt = now - last;
    last = now;
    if (!document.hidden) {
      active.forEach((ctx) => {
        try {
          ctx.update(now, dt);
        } catch (e) {
          console.error("showcase update failed", e);
        }
      });
    }
    raf = active.size ? requestAnimationFrame(loop) : 0;
  }

  function startLoop() {
    if (reduced || raf) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const card = entry.target;
        const id = card.dataset.demo;
        const canvas = card.querySelector(".demo__canvas");
        const ph = card.querySelector(".demo__placeholder");
        if (entry.isIntersecting) {
          if (!active.has(id)) {
            const builder = DEMOS[id];
            if (!builder) return;
            try {
              const ctx = builder(canvas);
              const ro = new ResizeObserver(() => {
                ctx.resize();
                if (reduced) ctx.update(performance.now(), 0);
              });
              ro.observe(canvas);
              active.set(id, { ...ctx, ro });
              if (ph) ph.style.display = "none";
              if (reduced) ctx.update(performance.now(), 0);
              else startLoop();
            } catch (e) {
              console.error("showcase init failed", e);
            }
          }
        } else {
          const ctx = active.get(id);
          if (ctx) {
            ctx.ro.disconnect();
            ctx.dispose();
            active.delete(id);
            if (ph) ph.style.display = "";
            if (!active.size && raf) {
              cancelAnimationFrame(raf);
              raf = 0;
            }
          }
        }
      });
    },
    { rootMargin: "200px 0px", threshold: 0.05 },
  );
  cards.forEach((c) => io.observe(c));

  window.addEventListener("pagehide", () => {
    io.disconnect();
    if (raf) cancelAnimationFrame(raf);
    active.forEach((ctx) => {
      ctx.ro.disconnect();
      ctx.dispose();
    });
    active.clear();
  });
}

/* ---------- Topbar shadow, reading progress & scrollspy ---------- */
function setupTopbar() {
  const topbar = $(".topbar");
  const navLinks = $$(".nav a");
  const sections = navLinks
    .map((a) => ({
      link: a,
      target: $(a.getAttribute("href")),
    }))
    .filter((item) => item.target);

  let ticking = false;
  const update = () => {
    const sy = window.scrollY;
    if (topbar) topbar.classList.toggle("is-scrolled", sy > 8);

    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress =
      maxScroll > 0 ? Math.max(0, Math.min(1, sy / maxScroll)) : 0;
    document.documentElement.style.setProperty("--scroll", progress.toFixed(4));

    let currentId = "";
    const probe = sy + 140;
    for (const { target } of sections) {
      if (target.offsetTop <= probe) currentId = target.id;
    }
    sections.forEach(({ link, target }) => {
      if (target.id === currentId) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}

/* ---------- Init ---------- */
function safeInit(name, fn) {
  try {
    fn();
  } catch (e) {
    console.error(`${name} init failed`, e);
  }
}

function init() {
  renderFeatures();
  renderShowcase();
  renderResources();
  renderCode();
  setupCopy();
  setupReveal();
  setupTopbar();
  safeInit("hero", initHero);
  safeInit("showcase", setupShowcase);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
