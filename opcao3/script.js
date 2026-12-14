/* ==========================================================================
   CONFIGURAÇÃO FÁCIL DO CONVITE — ANALUA 1 ANO
   ========================================================================== */
const CONVITE_CONFIG = {
  nome: "Analua",
  idade: "1 ano",
  frase:
    "“No nosso jardim encantado, a florzinha mais doce está completando seu primeiro aninho! Venha viver este conto de fadas conosco.”",
  dia: "22",
  mes: "JANEIRO",
  dataCurta: "22/01",
  horario: "18:30",
  localNome: "SALÃO ALLEGRA",
  enderecoLinha1: "Loteamento Adeodato, 2036",
  enderecoBairro: "Bairro Eucaliptos",
  roupaTamanho: "Tamanho 2",
  sapatoTamanho: "Tamanho 20",

  // Opcional: número com DDI+DDD (ex.: "5511999999999") para abrir direto na sua conversa
  whatsappNumero: "",

  // Opcional: caminho para MP3 próprio (ex.: "assets/musica.mp3")
  customAudioUrl: "",
};

/* ==========================================================================
   FUNÇÕES MATEMÁTICAS DE SUAVIZAÇÃO CINEMATOGRÁFICA
   ========================================================================== */
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const progress = (t, start, end) => clamp01((t - start) / (end - start));
const easeInOutSine = (x) => -(Math.cos(Math.PI * clamp01(x)) - 1) / 2;
const easeInOutCubic = (x) => {
  const v = clamp01(x);
  return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
};
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp01(x), 3);

// Avalia curva de Bézier cúbica 2D para o rio de estrelas saindo da maçã
function cubicBezier2D(t, p0, p1, p2, p3) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    u: uuu * p0.u + 3 * uu * t * p1.u + 3 * u * tt * p2.u + ttt * p3.u,
    v: uuu * p0.v + 3 * uu * t * p1.v + 3 * u * tt * p2.v + ttt * p3.v,
  };
}

// Converte coordenadas normalizadas (u, v) da arte 768x1376 para pixels exatos na tela,
// respeitando o `background-size: cover` e o zoom/pan atual da câmera!
const ART_ASPECT = 768 / 1376;
function artUVToScreen(u, v, W, H, camScale = 1, camOffsetY = 0) {
  const viewAspect = W / H;
  let drawW, drawH;
  if (viewAspect > ART_ASPECT) {
    drawW = W;
    drawH = W / ART_ASPECT;
  } else {
    drawH = H;
    drawW = H * ART_ASPECT;
  }
  let x = (W - drawW) * 0.5 + u * drawW;
  let y = (H - drawH) * 0.5 + v * drawH;

  x = W * 0.5 + (x - W * 0.5) * camScale;
  y = H * 0.5 + (y - H * 0.5) * camScale + camOffsetY * H;
  return { x, y, unit: (drawW / 768) * camScale };
}

/* ==========================================================================
   COODENADAS EXATAS DOS PONTOS DE LUZ NAS ILUSTRAÇÕES (768 x 1376)
   ========================================================================== */
const SCENE1_LIGHTS = [
  { u: 0.090, v: 0.075, r: 34, intensity: 0.36, speed: 1.4, phase: 0.2 }, // Lanterna sup. esq.
  { u: 0.175, v: 0.435, r: 46, intensity: 0.46, speed: 1.7, phase: 1.5 }, // Lanterna meia-esq.
  { u: 0.870, v: 0.115, r: 48, intensity: 0.46, speed: 1.5, phase: 2.8 }, // Lanterna sup. dir.
  { u: 0.800, v: 0.380, r: 44, intensity: 0.44, speed: 1.8, phase: 4.1 }, // Lanterna meia-dir.
  { u: 0.615, v: 0.190, r: 72, intensity: 0.24, speed: 0.8, phase: 0.9, cool: true }, // Lua crescente
  { u: 0.530, v: 0.425, r: 58, intensity: 0.22, speed: 1.1, phase: 3.3 }, // Brilho do castelo
];

const SCENE2_LIGHTS = [
  { u: 0.635, v: 0.525, r: 92, intensity: 0.56, speed: 1.35, phase: 0.0 }, // Maçã mágica nas mãos da Analua!
  { u: 0.075, v: 0.095, r: 44, intensity: 0.42, speed: 1.6, phase: 1.1 },  // Lanterna esq.
  { u: 0.252, v: 0.145, r: 48, intensity: 0.44, speed: 1.45, phase: 2.3 }, // Lanterna centro-esq.
  { u: 0.822, v: 0.268, r: 52, intensity: 0.36, speed: 1.2, phase: 3.4 },  // Janela redonda da casinha
  { u: 0.805, v: 0.062, r: 68, intensity: 0.24, speed: 0.75, phase: 0.6, cool: true }, // Lua crescente
];

// Curva S da trilha mágica saindo da maçã na foto original da Analua
const APPLE_TRAIL_CURVE = {
  p0: { u: 0.635, v: 0.520 },
  p1: { u: 0.720, v: 0.410 },
  p2: { u: 0.675, v: 0.250 },
  p3: { u: 0.725, v: 0.070 },
};

const SCENE3_LIGHTS = [
  { u: 0.166, v: 0.368, r: 56, intensity: 0.48, speed: 1.4, phase: 0.4 }, // Lanterna dourada esquerda
  { u: 0.834, v: 0.368, r: 56, intensity: 0.48, speed: 1.5, phase: 2.3 }, // Lanterna dourada direita
];

// Estrelinhas fixas cintilando suavemente no arco estrelado da Cena 3 e no céu da Cena 2
const ARCH_TWINKLE_STARS = [
  { u: 0.46, v: 0.20, size: 4.5, speed: 1.1, phase: 0.2 },
  { u: 0.58, v: 0.25, size: 4.0, speed: 0.9, phase: 1.9 },
  { u: 0.73, v: 0.27, size: 4.8, speed: 1.2, phase: 3.4 },
  { u: 0.34, v: 0.26, size: 3.6, speed: 1.0, phase: 4.7 },
  { u: 0.52, v: 0.16, size: 3.4, speed: 0.8, phase: 2.6 },
];

/* ==========================================================================
   MOTOR DE ÁUDIO — CAIXINHA DE MÚSICA & HARPA DE CONTO DE FADAS
   ========================================================================== */
class FairytaleAudioEngine {
  constructor(customUrl = "") {
    this.customUrl = customUrl;
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.loopTimer = null;
    this.stepIndex = 0;
    this.audioEl = null;

    if (this.customUrl) {
      this.audioEl = new Audio(this.customUrl);
      this.audioEl.loop = true;
      this.audioEl.preload = "auto";
    }
  }

  init() {
    if (this.ctx) return;
    if (navigator.audioSession) {
      try {
        navigator.audioSession.type = "playback";
      } catch {}
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.52;

    const reverb = this.ctx.createConvolver();
    reverb.buffer = this.createImpulseResponse(2.8, 2.4);

    const wetGain = this.ctx.createGain();
    wetGain.gain.value = 0.48;
    const dryGain = this.ctx.createGain();
    dryGain.gain.value = 0.68;

    this.voiceBus = this.ctx.createGain();
    this.voiceBus.connect(dryGain);
    this.voiceBus.connect(reverb);
    reverb.connect(wetGain);

    dryGain.connect(this.masterGain);
    wetGain.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);
  }

  createImpulseResponse(duration, decay) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay) * 0.45;
      }
    }
    return impulse;
  }

  midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  playCelestaNote(midi, time, duration = 1.8, velocity = 0.18) {
    if (!this.ctx || this.isMuted) return;
    const freq = this.midiToFreq(midi);
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const g2 = this.ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, time);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, time);

    g2.gain.setValueAtTime(0.11, time);
    g2.gain.exponentialRampToValueAtTime(0.001, time + 0.32);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(velocity, time + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + duration);

    osc1.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(this.voiceBus);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration + 0.06);
    osc2.stop(time + duration + 0.06);
  }

  playHarpPluck(midi, time, duration = 2.2, velocity = 0.1) {
    if (!this.ctx || this.isMuted) return;
    const freq = this.midiToFreq(midi);
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, time);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(freq * 2.8, time);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.15, time + 0.8);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(velocity, time + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.voiceBus);

    osc.start(time);
    osc.stop(time + duration + 0.06);
  }

  playMagicOpenGlissando() {
    this.init();
    if (!this.ctx || this.isMuted) return;
    if (this.ctx.state === "suspended") this.ctx.resume();

    const now = this.ctx.currentTime;
    const notes = [65, 69, 72, 76, 77, 81, 84, 88, 93];
    notes.forEach((midi, idx) => {
      this.playCelestaNote(midi, now + idx * 0.09, 2.0, 0.12);
    });
  }

  playUiChime() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;
    this.playCelestaNote(81, now, 0.9, 0.09);
    this.playCelestaNote(88, now + 0.09, 1.1, 0.1);
  }

  startMusic() {
    if (this.customUrl && this.audioEl) {
      this.isPlaying = true;
      this.audioEl.muted = this.isMuted;
      this.audioEl.play().catch(() => {});
      return;
    }

    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") this.ctx.resume();
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.stepIndex = 0;

    const waltzBars = [
      { harp: 53, lead: 72 }, { harp: 60, lead: null }, { harp: 64, lead: 74 },
      { harp: 58, lead: 77 }, { harp: 62, lead: null }, { harp: 65, lead: 81 },
      { harp: 57, lead: 79 }, { harp: 60, lead: null }, { harp: 64, lead: 76 },
      { harp: 50, lead: 74 }, { harp: 57, lead: 76 }, { harp: 60, lead: 77 },
      { harp: 55, lead: 74 }, { harp: 58, lead: null }, { harp: 62, lead: 72 },
      { harp: 48, lead: 76 }, { harp: 55, lead: null }, { harp: 62, lead: 74 },
      { harp: 53, lead: 77 }, { harp: 57, lead: 81 }, { harp: 60, lead: 84 },
      { harp: 55, lead: 81 }, { harp: 60, lead: 79 }, { harp: 64, lead: 76 },
    ];

    const beatMs = 540; // Valsa bem calma, doce e sonhadora

    const scheduleStep = () => {
      if (!this.isPlaying) return;
      if (!this.isMuted && this.ctx && this.ctx.state === "running") {
        const step = waltzBars[this.stepIndex % waltzBars.length];
        const t = this.ctx.currentTime + 0.04;
        const isDownbeat = this.stepIndex % 3 === 0;
        if (step.harp) {
          this.playHarpPluck(step.harp, t, isDownbeat ? 2.4 : 1.6, isDownbeat ? 0.11 : 0.08);
        }
        if (step.lead) {
          this.playCelestaNote(step.lead, t, 2.1, 0.16);
        }
      }
      this.stepIndex++;
      this.loopTimer = setTimeout(scheduleStep, beatMs);
    };

    this.loopTimer = setTimeout(scheduleStep, 900);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.audioEl) this.audioEl.muted = this.isMuted;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0.0001 : 0.52,
        this.ctx.currentTime,
        0.12
      );
    }
    return this.isMuted;
  }
}

/* ==========================================================================
   DIRETOR CINEMATOGRÁFICO UNIFICADO (DELTA-TIME 60/120 FPS)
   Controla em um único loop fluido:
   1. Envelope 3D, selo derretendo em pó de ouro e luzes saindo de DENTRO do bolso
   2. Cross-dissolves lentos e orgânicos (sem cortes secos nem flashes brancos)
   3. Halos de lanternas, lua, maçã mágica e rio de estrelas nas coordenadas exatas
   ========================================================================== */
class FairytaleDirector {
  constructor(els, audio) {
    this.els = els;
    this.audio = audio;

    this.mainCtx = els.magicCanvas.getContext("2d");
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.W = 0;
    this.H = 0;

    // Estado da linha do tempo
    this.state = "idle"; // idle | playing | card
    this.worldTime = 0;
    this.seqTime = 0; // Segundos desde o toque no livro
    this.lastStamp = performance.now();

    // Pesos de visibilidade das 3 cenas (0..1)
    this.wScene1 = 1;
    this.wScene2 = 0;
    this.wScene3 = 0;

    // Transformações suaves de câmera atuais
    this.cam1 = { scale: 1.0, offsetY: 0 };
    this.cam2 = { scale: 1.0, offsetY: 0 };
    this.cam3 = { scale: 1.0, offsetY: 0 };

    this.ambientMotes = [];
    this.trailStars = [];
    this.freeSparkles = [];
    this.trailSpawnAccum = 0;
    this.girlVideoStarted = false;
    this.transitionBurstDone = false;
    this.cardRevealed = false;

    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.seedAmbientMotes(22);
    this.seedInitialTrail(24);
    this.applySceneStates(1, 0, 0);

    this.tick = this.tick.bind(this);
    requestAnimationFrame(this.tick);
  }

  resize() {
    const stageRect = this.els.stage.getBoundingClientRect();
    this.W = stageRect.width;
    this.H = stageRect.height;
    this.els.magicCanvas.width = Math.floor(this.W * this.dpr);
    this.els.magicCanvas.height = Math.floor(this.H * this.dpr);
    this.mainCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  seedAmbientMotes(count) {
    this.ambientMotes = [];
    for (let i = 0; i < count; i++) {
      this.ambientMotes.push({
        u: Math.random(),
        v: Math.random(),
        vu: (Math.random() - 0.5) * 0.012,
        vv: -0.012 - Math.random() * 0.018,
        size: 1.5 + Math.random() * 2.3,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.9 + Math.random() * 0.9,
      });
    }
  }

  seedInitialTrail(count) {
    this.trailStars = [];
    for (let i = 0; i < count; i++) {
      this.trailStars.push(this.createAppleTrailStar(Math.random()));
    }
  }

  createAppleTrailStar(initialT = 0) {
    return {
      t: initialT,
      speed: 0.15 + Math.random() * 0.08,
      offsetNormal: (Math.random() - 0.5) * 0.036,
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleSpeed: 1.2 + Math.random() * 1.0,
      size: 1.8 + Math.random() * 2.8,
      isFourStar: Math.random() > 0.45,
      rot: Math.random() * Math.PI,
    };
  }

  startOpening() {
    if (this.state !== "idle") return;
    this.resize();
    this.state = "playing";
    this.seqTime = 0;
    this.girlVideoStarted = false;
    this.transitionBurstDone = false;
    this.cardRevealed = false;
    this.els.envelopePrompts.classList.add("fade-out");

    // Destrava os 2 vídeos dentro do gesto de clique (compatibilidade total iOS Safari)
    if (this.els.vidGirl) {
      this.els.vidGirl.muted = true;
      this.els.vidGirl.currentTime = 0;
      const p2 = this.els.vidGirl.play();
      if (p2 && p2.then) {
        p2.then(() => {
          if (!this.girlVideoStarted) {
            this.els.vidGirl.pause();
            this.els.vidGirl.currentTime = 0;
          }
        }).catch(() => {});
      }
    }

    if (this.els.vidBook) {
      this.els.vidBook.muted = true;
      this.els.vidBook.currentTime = 0;
      this.els.vidBook.play().catch(() => {});
    }

    // Brilho dourado suave saindo do livro ao tocar
    this.spawnGentleSealDissolve(this.W * 0.62, this.H * 0.63);
  }

  skipToCard() {
    this.state = "card";
    this.seqTime = 20;
    if (this.els.vidBook) this.els.vidBook.pause();
    if (this.els.vidGirl) this.els.vidGirl.pause();
    if (this.els.goldenBloom) this.els.goldenBloom.style.opacity = "0";
    this.applySceneStates(0, 0, 1);
    if (!this.cardRevealed) {
      this.cardRevealed = true;
      this.els.cardContent.classList.add("revealed");
      this.els.btnReplay.classList.remove("hidden");
    }
  }

  resetToEnvelope() {
    this.state = "idle";
    this.seqTime = 0;
    this.girlVideoStarted = false;
    this.transitionBurstDone = false;
    this.cardRevealed = false;
    this.freeSparkles = [];

    if (this.els.vidBook) {
      this.els.vidBook.pause();
      this.els.vidBook.currentTime = 0;
    }
    if (this.els.vidGirl) {
      this.els.vidGirl.pause();
      this.els.vidGirl.currentTime = 0;
    }
    if (this.els.goldenBloom) {
      this.els.goldenBloom.style.opacity = "0";
    }

    this.els.scene1Camera.style.transform = "scale(1)";
    this.els.scene1Camera.style.filter = "none";
    this.els.scene2Camera.style.transform = "scale(1)";
    this.els.scene2Camera.style.filter = "none";
    this.els.cardContent.classList.remove("revealed");
    this.els.btnReplay.classList.add("hidden");
    this.els.envelopePrompts.classList.remove("fade-out");

    this.applySceneStates(1, 0, 0);
  }

  applySceneStates(w1, w2, w3) {
    this.wScene1 = w1;
    this.wScene2 = w2;
    this.wScene3 = w3;

    const setEl = (el, w, interactive) => {
      el.style.opacity = w.toFixed(4);
      el.style.visibility = w > 0.004 ? "visible" : "hidden";
      el.style.pointerEvents = interactive ? "auto" : "none";
    };

    setEl(this.els.sceneEnvelope, w1, this.state === "idle");
    setEl(this.els.sceneStory, w2, this.state === "playing" && w2 > 0.35 && w3 < 0.5);
    setEl(this.els.sceneCard, w3, w3 > 0.65);
  }

  spawnGentleSealDissolve(cx, cy) {
    for (let i = 0; i < 36; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * 28;
      const driftSpeed = 12 + Math.random() * 32;
      this.freeSparkles.push({
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
        vx: Math.cos(angle) * driftSpeed * 0.55,
        vy: -18 - Math.random() * 38,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 10 + Math.random() * 16,
        size: 1.6 + Math.random() * 2.8,
        isStar: i % 3 === 0,
        rot: Math.random() * Math.PI,
        life: 0,
        maxLife: 1.8 + Math.random() * 1.5,
        delay: Math.random() * 0.55,
      });
    }
  }

  spawnTapSparkles(x, y) {
    for (let i = 0; i < 10; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 10 + Math.random() * 24;
      this.freeSparkles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 14,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 6,
        size: 1.5 + Math.random() * 2.2,
        isStar: i % 2 === 0,
        rot: Math.random() * Math.PI,
        life: 0,
        maxLife: 1.1 + Math.random() * 0.6,
        delay: 0,
      });
    }
  }

  /* ========================================================================
     ATUALIZAÇÃO DA COREOGRAFIA DOS 2 VÍDEOS REAIS + MOLDURA FINAL
     ======================================================================== */
  updateTimeline(dt) {
    if (this.state === "idle") {
      this.cam1.scale = 1.0;
      this.els.scene1Camera.style.transform = "scale(1)";
      return;
    }

    if (this.state === "playing") {
      this.seqTime += dt;
      const t = this.seqTime;

      // 1. Mergulho suave no brilho das páginas abertas do Livro (4.3s -> 6.1s)
      const bookZoom = easeInOutCubic(progress(t, 4.3, 6.1));
      this.cam1.scale = 1.0 + bookZoom * 0.2;
      this.els.scene1Camera.style.transformOrigin = "50% 62%";
      this.els.scene1Camera.style.transform = `scale(${this.cam1.scale.toFixed(4)})`;
      this.els.scene1Camera.style.filter =
        bookZoom > 0.01
          ? `blur(${(bookZoom * 4.5).toFixed(2)}px) brightness(${(1 + bookZoom * 0.28).toFixed(3)})`
          : "none";

      // 2. Dispara o Clipe 2 (Analua real animada 5.03s) aos 4.8s
      if (t >= 4.8 && !this.girlVideoStarted) {
        this.girlVideoStarted = true;
        if (this.els.vidGirl) {
          this.els.vidGirl.currentTime = 0;
          this.els.vidGirl.play().catch(() => {});
        }
      }

      // 3. Transição cinematográfica dourada Livro -> Analua (4.8s -> 6.15s) SEM bolinhas/pontinhos sobre o rosto!
      const d12 = easeInOutSine(progress(t, 4.8, 6.15));
      const bloom12 = Math.sin(clamp01((t - 4.7) / 1.6) * Math.PI);

      const girlEnter = 1 - easeOutCubic(progress(t, 4.8, 6.5));
      const girlExit = easeInOutSine(progress(t, 9.0, 11.2));
      this.cam2.scale = 1.0 + girlEnter * 0.08 + girlExit * 0.06;
      this.els.scene2Camera.style.transformOrigin = "50% 48%";
      this.els.scene2Camera.style.transform = `scale(${this.cam2.scale.toFixed(4)})`;
      this.els.scene2Camera.style.filter =
        girlEnter > 0.01
          ? `blur(${(girlEnter * 3.0).toFixed(2)}px) brightness(${(1 + girlEnter * 0.22).toFixed(3)})`
          : "none";

      // 4. Transição suave da Analua -> Moldura Interativa Final (9.0s -> 11.2s)
      const d23 = easeInOutSine(progress(t, 9.0, 11.2));
      const bloom23 = Math.sin(clamp01((t - 8.9) / 2.4) * Math.PI) * 0.55;

      if (this.els.goldenBloom) {
        const bloomAlpha = Math.max(bloom12 * 0.85, bloom23);
        this.els.goldenBloom.style.opacity = bloomAlpha.toFixed(4);
      }

      const settle3 = 1 - easeOutCubic(progress(t, 9.0, 11.6));
      this.cam3.scale = 1 + settle3 * 0.045;
      this.els.scene3Camera.style.transform = `scale(${this.cam3.scale.toFixed(4)})`;

      const w1 = 1 - d12;
      const w2 = d12 * (1 - d23);
      const w3 = d23;
      this.applySceneStates(w1, w2, w3);

      // 5. Revela textos e botões interativos do convite aos 10.0s
      if (t >= 10.0 && !this.cardRevealed) {
        this.cardRevealed = true;
        this.els.cardContent.classList.add("revealed");
        this.els.btnReplay.classList.remove("hidden");
      }

      if (t >= 11.8) {
        this.state = "card";
        if (this.els.vidBook) this.els.vidBook.pause();
        if (this.els.vidGirl) this.els.vidGirl.pause();
        if (this.els.goldenBloom) this.els.goldenBloom.style.opacity = "0";
        this.applySceneStates(0, 0, 1);
      }
      return;
    }

    if (this.state === "card") {
      this.cam3.scale = 1.0;
    }
  }

  /* ========================================================================
     RENDERIZAÇÃO DO CANVAS INTERNO DO BOLSO DO ENVELOPE
     ======================================================================== */
  renderPocketCanvas(dt) {
    const ctx = this.pocketCtx;
    ctx.clearRect(0, 0, this.pocketW, this.pocketH);
    if (this.pocketWisps.length === 0) return;

    ctx.globalCompositeOperation = "lighter";

    for (let i = this.pocketWisps.length - 1; i >= 0; i--) {
      const p = this.pocketWisps[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.pocketWisps.splice(i, 1);
        continue;
      }

      const lifeRatio = p.life / p.maxLife;
      // Fade-in suave ao nascer e fade-out longo ao subir ao céu
      const envAlpha = Math.sin(lifeRatio * Math.PI);

      p.y += p.vy * dt;
      p.x += p.vx * dt + Math.cos(this.worldTime * p.swaySpeed + p.swayPhase) * p.swayAmp * dt;
      p.rot += 0.4 * dt;

      if (p.isOrb) {
        // Pequena lanterninha/orbe dourado quente igual à magia saindo do envelope no vídeo
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.2);
        grad.addColorStop(0, `rgba(255, 252, 228, ${(envAlpha * 0.95).toFixed(3)})`);
        grad.addColorStop(0.32, `rgba(255, 206, 96, ${(envAlpha * 0.65).toFixed(3)})`);
        grad.addColorStop(0.7, `rgba(255, 152, 48, ${(envAlpha * 0.22).toFixed(3)})`);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        this.drawFourPointStar(ctx, p.x, p.y, p.size, p.rot, envAlpha * 0.9);
      }
    }

    ctx.globalCompositeOperation = "source-over";
  }

  /* ========================================================================
     RENDERIZAÇÃO DOS EFEITOS ANCORADOS ÀS ILUSTRAÇÕES (LANTERNAS, MAÇÃ, ARCO)
     ======================================================================== */
  drawSceneLightHalos(ctx, lights, sceneWeight, cam) {
    if (sceneWeight <= 0.01) return;
    for (let i = 0; i < lights.length; i++) {
      const L = lights[i];
      const pos = artUVToScreen(L.u, L.v, this.W, this.H, cam.scale, cam.offsetY);
      const pulse = 0.78 + 0.22 * Math.sin(this.worldTime * L.speed + L.phase);
      const radius = L.r * pos.unit * (0.94 + 0.1 * pulse);
      const alpha = L.intensity * pulse * sceneWeight;

      const grad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, radius);
      if (L.cool) {
        grad.addColorStop(0, `rgba(255, 252, 232, ${(alpha * 0.85).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(215, 228, 255, ${(alpha * 0.35).toFixed(3)})`);
        grad.addColorStop(1, "transparent");
      } else {
        grad.addColorStop(0, `rgba(255, 248, 210, ${(alpha * 0.92).toFixed(3)})`);
        grad.addColorStop(0.38, `rgba(255, 196, 82, ${(alpha * 0.48).toFixed(3)})`);
        grad.addColorStop(0.75, `rgba(255, 140, 42, ${(alpha * 0.16).toFixed(3)})`);
        grad.addColorStop(1, "transparent");
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  updateAndDrawAppleTrail(ctx, dt, weight) {
    if (weight <= 0.01) return;

    this.trailSpawnAccum += dt * 4.2;
    while (this.trailSpawnAccum >= 1) {
      this.trailSpawnAccum -= 1;
      if (this.trailStars.length < 34) {
        this.trailStars.push(this.createAppleTrailStar(0));
      }
    }

    const { p0, p1, p2, p3 } = APPLE_TRAIL_CURVE;

    for (let i = this.trailStars.length - 1; i >= 0; i--) {
      const s = this.trailStars[i];
      s.t += s.speed * dt;
      s.rot += 0.45 * dt;

      if (s.t >= 1) {
        s.t = 0;
      }

      const pt = cubicBezier2D(s.t, p0, p1, p2, p3);
      const wobble = Math.sin(this.worldTime * s.wobbleSpeed + s.wobblePhase) * 0.012;
      const u = pt.u + s.offsetNormal + wobble;
      const v = pt.v + wobble * 0.5;

      const screen = artUVToScreen(u, v, this.W, this.H, this.cam2.scale, this.cam2.offsetY);
      const fadeEnvelope = Math.sin(s.t * Math.PI);
      const twinkle = 0.65 + 0.35 * Math.sin(this.worldTime * 2.6 + s.wobblePhase);
      const alpha = fadeEnvelope * twinkle * weight * 0.92;
      const r = s.size * screen.unit;

      if (s.isFourStar) {
        this.drawFourPointStar(ctx, screen.x, screen.y, r, s.rot, alpha);
      } else {
        const grad = ctx.createRadialGradient(screen.x, screen.y, 0, screen.x, screen.y, r * 2.6);
        grad.addColorStop(0, `rgba(255, 250, 218, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(255, 206, 94, ${(alpha * 0.5).toFixed(3)})`);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(screen.x, screen.y, r * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  drawArchTwinkleStars(ctx, weight, cam) {
    if (weight <= 0.01) return;
    for (let i = 0; i < ARCH_TWINKLE_STARS.length; i++) {
      const st = ARCH_TWINKLE_STARS[i];
      const pos = artUVToScreen(st.u, st.v, this.W, this.H, cam.scale, cam.offsetY);
      const pulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(this.worldTime * st.speed + st.phase));
      this.drawFourPointStar(
        ctx,
        pos.x,
        pos.y,
        st.size * pos.unit,
        0,
        pulse * weight * 0.75
      );
    }
  }

  drawFourPointStar(ctx, x, y, r, rot, alpha) {
    if (alpha <= 0.005) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = Math.min(1, alpha);

    // Halo difuso macio ao redor da estrelinha
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.4);
    halo.addColorStop(0, "rgba(255, 248, 212, 0.75)");
    halo.addColorStop(0.5, "rgba(255, 210, 102, 0.25)");
    halo.addColorStop(1, "transparent");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.4, 0, Math.PI * 2);
    ctx.fill();

    // Núcleo de 4 pontas delicado
    ctx.fillStyle = "#fff9dc";
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(a) * r * 1.65, Math.sin(a) * r * 1.65);
      const b = a + Math.PI / 4;
      ctx.lineTo(Math.cos(b) * r * 0.34, Math.sin(b) * r * 0.34);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  renderMainCanvas(dt) {
    const ctx = this.mainCtx;
    ctx.clearRect(0, 0, this.W, this.H);
    ctx.globalCompositeOperation = "lighter";

    // Halos respirantes sobre as lanternas e estrelas pintadas do arco da Cena 3
    this.drawSceneLightHalos(ctx, SCENE3_LIGHTS, this.wScene3, this.cam3);
    this.drawArchTwinkleStars(ctx, this.wScene3, this.cam3);

    // 4. Vagalumes dourados lentos no ambiente (suavizados no centro do cartão na Cena 3)
    for (let i = 0; i < this.ambientMotes.length; i++) {
      const m = this.ambientMotes[i];
      m.u += m.vu * dt + Math.sin(this.worldTime * 0.6 + m.phase) * 0.008 * dt;
      m.v += m.vv * dt;
      if (m.v < -0.04) {
        m.v = 1.04;
        m.u = Math.random();
      }
      if (m.u < -0.04) m.u = 1.04;
      if (m.u > 1.04) m.u = -0.04;

      const x = m.u * this.W;
      const y = m.v * this.H;
      const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(this.worldTime * m.phaseSpeed + m.phase));

      // Na Cena 2 (Analua real), oculta 100% das bolinhas flutuantes para nunca passar no rosto dela;
      // na Cena 3, mantém os vagalumes apenas nas bordas florais para leitura limpa
      const inCardCenter =
        m.u > 0.17 && m.u < 0.83 && m.v > 0.20 && m.v < 0.84;
      const cardAttenuation = inCardCenter ? 1 - this.wScene3 * 0.82 : 1;
      const girlAttenuation = 1 - this.wScene2;
      const alpha = 0.62 * twinkle * cardAttenuation * girlAttenuation;
      if (alpha <= 0.005) continue;

      const grad = ctx.createRadialGradient(x, y, 0, x, y, m.size * 3.2);
      grad.addColorStop(0, `rgba(255, 246, 200, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.45, `rgba(245, 196, 82, ${(alpha * 0.42).toFixed(3)})`);
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, m.size * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Pó dourado delicado do selo derretendo e de toques na tela
    for (let i = this.freeSparkles.length - 1; i >= 0; i--) {
      const p = this.freeSparkles[i];
      if (p.delay > 0) {
        p.delay -= dt;
        continue;
      }
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.freeSparkles.splice(i, 1);
        continue;
      }

      p.x += p.vx * dt + Math.sin(this.worldTime * 1.8 + p.swayPhase) * p.swayAmp * dt;
      p.y += p.vy * dt;
      p.rot += 0.5 * dt;

      const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.9;
      if (p.isStar) {
        this.drawFourPointStar(ctx, p.x, p.y, p.size, p.rot, alpha);
      } else {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.6);
        grad.addColorStop(0, `rgba(255, 248, 214, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(255, 198, 86, ${(alpha * 0.45).toFixed(3)})`);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalCompositeOperation = "source-over";
  }

  tick(now) {
    const dt = Math.min(Math.max((now - this.lastStamp) / 1000, 0.001), 0.05);
    this.lastStamp = now;
    this.worldTime += dt;

    this.updateTimeline(dt);
    this.renderMainCanvas(dt);

    requestAnimationFrame(this.tick);
  }
}

/* ==========================================================================
   INICIALIZAÇÃO E INTERAÇÕES DOS BOTÕES / MODAIS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Preenche dados reais
  document.getElementById("honoree-name").textContent = CONVITE_CONFIG.nome;
  document.getElementById("honoree-age").textContent = CONVITE_CONFIG.idade;
  document.getElementById("card-quote").textContent = CONVITE_CONFIG.frase;
  document.getElementById("party-day").textContent = CONVITE_CONFIG.dia;
  document.getElementById("party-month").textContent = CONVITE_CONFIG.mes;
  document.getElementById("party-time").textContent = CONVITE_CONFIG.horario;
  document.getElementById("venue-name").textContent = CONVITE_CONFIG.localNome;
  document.getElementById("venue-short").textContent =
    `${CONVITE_CONFIG.enderecoLinha1} • ${CONVITE_CONFIG.enderecoBairro}`;

  document.getElementById("gift-clothes").textContent = CONVITE_CONFIG.roupaTamanho;
  document.getElementById("gift-shoes").textContent = CONVITE_CONFIG.sapatoTamanho;

  const fullAddressQuery = `${CONVITE_CONFIG.localNome}, ${CONVITE_CONFIG.enderecoLinha1}, ${CONVITE_CONFIG.enderecoBairro}`;
  const encodedAddr = encodeURIComponent(fullAddressQuery);
  document.getElementById("link-gmaps").href =
    `https://www.google.com/maps/search/?api=1&query=${encodedAddr}`;
  document.getElementById("link-waze").href =
    `https://waze.com/ul?q=${encodedAddr}&navigate=yes`;

  // 2. Referências de elementos
  const els = {
    stage: document.getElementById("stage"),
    preloader: document.getElementById("preloader"),
    sceneEnvelope: document.getElementById("scene-envelope"),
    sceneStory: document.getElementById("scene-story"),
    sceneCard: document.getElementById("scene-card"),
    scene1Camera: document.getElementById("scene1-camera"),
    scene2Camera: document.getElementById("scene2-camera"),
    scene3Camera: document.getElementById("scene3-camera"),
    vidBook: document.getElementById("vid-book"),
    vidGirl: document.getElementById("vid-girl"),
    goldenBloom: document.getElementById("golden-bloom"),
    envelopeTrigger: document.getElementById("envelope-trigger"),
    envelopePrompts: document.getElementById("envelope-prompts"),
    magicCanvas: document.getElementById("magic-canvas"),
    cardContent: document.getElementById("card-content"),
    topControls: document.getElementById("top-controls"),
    btnSound: document.getElementById("btn-sound"),
    iconSoundOn: document.getElementById("icon-sound-on"),
    iconSoundOff: document.getElementById("icon-sound-off"),
    btnReplay: document.getElementById("btn-replay"),
    btnSkipStory: document.getElementById("btn-skip-story"),
  };

  const audio = new FairytaleAudioEngine(CONVITE_CONFIG.customAudioUrl);
  const director = new FairytaleDirector(els, audio);

  // 3. Pré-carregamento da capa do livro e da moldura final antes de liberar o palco
  const preloadAssets = [
    "assets/poster-livro-real.jpg",
    "assets/poster-analua-real.jpg",
    "assets/scene3-frame.jpg",
  ];

  Promise.race([
    Promise.all(
      preloadAssets.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = resolve;
            img.src = src;
          })
      )
    ),
    new Promise((resolve) => setTimeout(resolve, 2600)),
  ]).then(() => {
    els.preloader.classList.add("fade-out");
    els.stage.dataset.scene = "envelope";
  });

  // 4. Clique no Envelope ou em "CLIQUE PARA ABRIR" (abre de qualquer ponto da capa!)
  const handleOpenInvite = () => {
    if (director.state !== "idle") return;
    director.startOpening();
    els.topControls.classList.remove("hidden");
    try {
      audio.playMagicOpenGlissando();
      audio.startMusic();
    } catch (err) {
      console.warn("Aviso de áudio:", err);
    }
  };

  els.envelopeTrigger.addEventListener("click", handleOpenInvite);
  els.envelopePrompts.addEventListener("click", handleOpenInvite);
  els.sceneEnvelope.addEventListener("click", handleOpenInvite);

  els.btnSkipStory.addEventListener("click", () => {
    audio.playUiChime();
    director.skipToCard();
  });

  els.btnReplay.addEventListener("click", () => {
    audio.playUiChime();
    director.resetToEnvelope();
  });

  els.btnSound.addEventListener("click", () => {
    const muted = audio.toggleMute();
    els.iconSoundOn.classList.toggle("hidden", muted);
    els.iconSoundOff.classList.toggle("hidden", !muted);
  });

  document.addEventListener("visibilitychange", () => {
    if (!audio.ctx) return;
    if (document.hidden) {
      audio.ctx.suspend();
      if (audio.audioEl) audio.audioEl.pause();
    } else if (audio.isPlaying && !audio.isMuted) {
      audio.ctx.resume();
      if (audio.audioEl) audio.audioEl.play().catch(() => {});
    }
  });

  els.stage.addEventListener("pointerdown", (e) => {
    const rect = els.stage.getBoundingClientRect();
    director.spawnTapSparkles(e.clientX - rect.left, e.clientY - rect.top);
  });

  // 5. Modais
  const openModal = (id) => {
    const modal = document.getElementById(id);
    if (!modal) return;
    audio.playUiChime();
    modal.hidden = false;
  };

  const closeAllModals = () => {
    document.querySelectorAll(".modal-backdrop").forEach((m) => {
      m.hidden = true;
    });
  };

  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.modal));
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  // Formulário Confirmar Presença -> WhatsApp
  document.getElementById("rsvp-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nomeConvidado = document.getElementById("rsvp-name").value.trim();
    const adultos = document.getElementById("rsvp-adults").value;
    const criancas = document.getElementById("rsvp-kids").value;
    const textoCriancas = criancas === "0" ? "sem crianças" : `${criancas} criança(s)`;

    const mensagem =
      `🍎✨ Olá! Confirmando presença no aniversário de *${CONVITE_CONFIG.idade}* da *${CONVITE_CONFIG.nome}*!\n\n` +
      `👑 *Convidado(s):* ${nomeConvidado}\n` +
      `👨‍👩‍👧 *Quantidade:* ${adultos} adulto(s), ${textoCriancas}\n` +
      `📅 *Data:* ${CONVITE_CONFIG.dataCurta} às ${CONVITE_CONFIG.horario} (${CONVITE_CONFIG.localNome})`;

    const phoneClean = (CONVITE_CONFIG.whatsappNumero || "").replace(/\D/g, "");
    const waUrl = phoneClean
      ? `https://wa.me/${phoneClean}?text=${encodeURIComponent(mensagem)}`
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(mensagem)}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");
    closeAllModals();
  });

  // Copiar Endereço
  const btnCopyAddress = document.getElementById("btn-copy-address");
  btnCopyAddress.addEventListener("click", async () => {
    const textToCopy = `${CONVITE_CONFIG.localNome} - ${CONVITE_CONFIG.enderecoLinha1}, ${CONVITE_CONFIG.enderecoBairro}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      const original = btnCopyAddress.textContent;
      btnCopyAddress.textContent = "Endereço copiado! ✓";
      setTimeout(() => {
        btnCopyAddress.textContent = original;
      }, 2200);
    } catch {
      btnCopyAddress.textContent = textToCopy;
    }
  });
});
