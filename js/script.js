/* ==========================================================================
   «Sin Soltar el Acelerador» — Canción y Videoclip Para Marely 🎶💖
   Motor Musical Dual (Banda / Piano) + Escenario Beat-Reactivo 3D
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ======================================================================
    // 1. COMPOSICIÓN ORIGINAL: 20 FRASES SINCRONIZADAS (67 SEGUNDOS)
    // ======================================================================
    // Frecuencias clave (Fa Mayor / Re Menor)
    const CHORDS = {
        F:  [87.31, 261.63, 349.23, 440.00],
        C:  [130.81, 261.63, 329.63, 392.00],
        Dm: [146.83, 293.66, 349.23, 440.00],
        Bb: [116.54, 233.08, 293.66, 349.23],
        Gm: [98.00, 293.66, 349.23, 466.16],
        Am: [110.00, 261.63, 329.63, 440.00]
    };

    const songTimeline = [
        // 0: INTRO
        {
            section: "✨ INTRO", isChorus: false,
            cameoImg: "assets/images/flor.png",
            cameoText: "Escrito desde cero para ti, Marely...",
            lyric: "♪ Iniciando nuestra melodía, piensa en nosotros... ♪",
            chord: CHORDS.F,
            melody: [440.00, 0, 523.25, 0, 587.33, 523.25, 440.00, 0, 392.00, 0, 349.23, 0]
        },
        // 1-4: VERSO 1
        {
            section: "💬 VERSO I", isChorus: false,
            cameoImg: "assets/images/taiki.gif",
            cameoText: "Paciencia e ilusión en cada latido...",
            lyric: "Miro la pantalla esperando una señal,",
            chord: CHORDS.F,
            melody: [349.23, 440.00, 523.25, 0, 523.25, 466.16, 440.00, 0, 392.00, 0, 0, 0]
        },
        {
            section: "💬 VERSO I", isChorus: false,
            cameoImg: "assets/images/dick.gif",
            cameoText: "Respetando tus días y tu ritmo...",
            lyric: "sé que tienes días largos y no te quiero apurar.",
            chord: CHORDS.C,
            melody: [392.00, 440.00, 466.16, 0, 466.16, 440.00, 392.00, 0, 349.23, 329.63, 0, 0]
        },
        {
            section: "💬 VERSO I", isChorus: false,
            cameoImg: "assets/images/maomao.gif",
            cameoText: "Cuidando tu tiempo como un tesoro...",
            lyric: "Si necesitas tiempo, yo te lo voy a cuidar,",
            chord: CHORDS.Dm,
            melody: [440.00, 523.25, 587.33, 0, 587.33, 523.25, 440.00, 0, 349.23, 0, 0, 0]
        },
        {
            section: "💬 VERSO I", isChorus: false,
            cameoImg: "assets/images/flor.png",
            cameoText: "Un cariño sincero nunca se cansa...",
            lyric: "porque un amor tan puro no se cansa de esperar.",
            chord: CHORDS.Bb,
            melody: [466.16, 440.00, 392.00, 0, 349.23, 392.00, 440.00, 0, 392.00, 0, 0, 0]
        },
        // 5-6: PRE-CORO
        {
            section: "🏎️💨 PRE-CORO", isChorus: false,
            cameoImg: "assets/images/tood.gif",
            cameoText: "Calentando motores... sin dudas ni miedos",
            lyric: "Pero no te confundas, no me voy a frenar,",
            chord: CHORDS.Gm,
            melody: [466.16, 523.25, 587.33, 0, 587.33, 659.25, 698.46, 0, 587.33, 0, 0, 0]
        },
        {
            section: "🏎️💨 PRE-CORO", isChorus: false,
            cameoImg: "assets/images/vegueta.gif",
            cameoText: "¡Determinación total hacia ti!",
            lyric: "mi pie sigue en el acelerador sin mirar atrás...",
            chord: CHORDS.C,
            melody: [523.25, 587.33, 659.25, 0, 698.46, 659.25, 587.33, 0, 523.25, 587.33, 659.25, 0]
        },
        // 7-10: CORO PRINCIPAL
        {
            section: "🎺💖 CORO", isChorus: true,
            cameoImg: "assets/images/vegueta.gif",
            cameoText: "¡Por nada del mundo te pienso dejar!",
            lyric: "¡Por nada del mundo te pienso dejar, Marely!",
            chord: CHORDS.F,
            melody: [698.46, 698.46, 659.25, 587.33, 523.25, 0, 587.33, 698.46, 659.25, 0, 0, 0]
        },
        {
            section: "🎺💖 CORO", isChorus: true,
            cameoImg: "assets/images/taiki.gif",
            cameoText: "Paciencia infinita, rumbo fijo contigo...",
            lyric: "Te esperaré paciente, pero siempre yendo por ti.",
            chord: CHORDS.C,
            melody: [659.25, 587.33, 523.25, 0, 440.00, 466.16, 523.25, 0, 587.33, 523.25, 0, 0]
        },
        {
            section: "🎺💖 CORO", isChorus: true,
            cameoImg: "assets/images/saitama.gif",
            cameoText: "Solo contigo quiero todo lo que sueñe...",
            lyric: "Solo contigo quiero todo lo que sueñe vivir,",
            chord: CHORDS.Dm,
            melody: [587.33, 698.46, 783.99, 0, 698.46, 659.25, 587.33, 0, 523.25, 0, 0, 0]
        },
        {
            section: "🎺💖 CORO", isChorus: true,
            cameoImg: "assets/images/flor.png",
            cameoText: "Te amo y te quiero con todo mi corazón 💖",
            lyric: "porque te amo y te quiero con todo mi corazón, así.",
            chord: CHORDS.Bb,
            melody: [466.16, 523.25, 587.33, 0, 523.25, 440.00, 392.00, 0, 349.23, 0, 0, 0]
        },
        // 11-14: VERSO 2 (CAMEOS DE PERSONAJES)
        {
            section: "✨ VERSO II", isChorus: false,
            cameoImg: "assets/images/vegueta.gif",
            cameoText: "Orgullo guerrero que jamás se rinde...",
            lyric: "Con orgullo invencible que jamás se va a rendir,",
            chord: CHORDS.F,
            melody: [440.00, 523.25, 587.33, 0, 523.25, 440.00, 392.00, 0, 440.00, 0, 0, 0]
        },
        {
            section: "✨ VERSO II", isChorus: false,
            cameoImg: "assets/images/maomao.gif",
            cameoText: "Mao Mao analizó la fórmula: eres tú 🌿",
            lyric: "buscando cada día la fórmula de verte sonreír.",
            chord: CHORDS.Am,
            melody: [523.25, 587.33, 659.25, 0, 587.33, 523.25, 440.00, 0, 523.25, 0, 0, 0]
        },
        {
            section: "✨ VERSO II", isChorus: false,
            cameoImg: "assets/images/dick.gif",
            cameoText: "Nightwing & Red Hood cuidando tus pasos...",
            lyric: "Aunque caiga la noche, cuidaré tu caminar,",
            chord: CHORDS.Dm,
            melody: [587.33, 523.25, 440.00, 0, 440.00, 466.16, 523.25, 0, 440.00, 0, 0, 0]
        },
        {
            section: "✨ VERSO II", isChorus: false,
            cameoImg: "assets/images/saitama.gif",
            cameoText: "Fuerza absoluta en esta promesa ✨",
            lyric: "con una fuerza entera que nadie podrá frenar.",
            chord: CHORDS.C,
            melody: [392.00, 440.00, 523.25, 0, 587.33, 523.25, 466.16, 0, 523.25, 587.33, 659.25, 0]
        },
        // 15-18: GRAN CORO FINAL
        {
            section: "🔥💖 GRAN FINAL", isChorus: true,
            cameoImg: "assets/images/vegueta.gif",
            cameoText: "¡Por nada del mundo me aparto de ti!",
            lyric: "¡Por nada del mundo me aparto de ti, Marely!",
            chord: CHORDS.F,
            melody: [698.46, 783.99, 698.46, 659.25, 587.33, 0, 523.25, 587.33, 698.46, 0, 0, 0]
        },
        {
            section: "🔥💖 GRAN FINAL", isChorus: true,
            cameoImg: "assets/images/tood.gif",
            cameoText: "Esperaré tu mensaje y estar contigo...",
            lyric: "Esperaré tu mensaje, esperaré poder estar junto a ti.",
            chord: CHORDS.C,
            melody: [659.25, 587.33, 523.25, 0, 440.00, 523.25, 587.33, 0, 659.25, 587.33, 0, 0]
        },
        {
            section: "🔥💖 GRAN FINAL", isChorus: true,
            cameoImg: "assets/images/taiki.gif",
            cameoText: "A toda velocidad por tu corazón...",
            lyric: "A toda velocidad late este pecho solo por ti,",
            chord: CHORDS.Bb,
            melody: [587.33, 698.46, 783.99, 0, 698.46, 587.33, 523.25, 0, 466.16, 0, 0, 0]
        },
        {
            section: "🔥💖 GRAN FINAL", isChorus: true,
            cameoImg: "assets/images/flor.png",
            cameoText: "Te amo con toda el alma, Marely 💖",
            lyric: "te amo con toda el alma... y aquí sigo, para ti.",
            chord: CHORDS.C,
            melody: [523.25, 466.16, 440.00, 0, 392.00, 440.00, 523.25, 0, 698.46, 0, 0, 0]
        },
        // 19: OUTRO
        {
            section: "🌹 OUTRO", isChorus: false,
            cameoImg: "assets/images/flor.png",
            cameoText: "Siempre tuyo, con todo el corazón: Ángel 💖",
            lyric: "♪ Con todo mi amor... siempre tuyo: Ángel 💖 ♪",
            chord: CHORDS.F,
            melody: [523.25, 0, 440.00, 0, 349.23, 0, 0, 0, 0, 0, 0, 0]
        }
    ];

    const STEPS_PER_BAR = 12;
    const STEP_MS = 280;
    const TOTAL_STEPS = songTimeline.length * STEPS_PER_BAR;


    // ======================================================================
    // 2. ESCENARIO 3D BEAT-REACTIVO (CORAZÓN + NOTAS + FUEGOS)
    // ======================================================================
    const canvas = document.getElementById('stage-canvas');
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0;

    function resizeStage() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    resizeStage();
    window.addEventListener('resize', resizeStage);

    let beatPulse = 0; // Sube con cada golpe de tambora/piano y decae suave
    let chorusActive = false;
    let rotY = 0;

    const HEART_POINTS = 220;
    const heartParticles = Array.from({ length: HEART_POINTS }, (_, i) => {
        const t = (i / HEART_POINTS) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        return {
            bx: hx * 9.5 + (Math.random() - 0.5) * 14,
            by: hy * 9.5 + (Math.random() - 0.5) * 14,
            bz: (Math.random() - 0.5) * 65,
            size: Math.random() * 2 + 1.1,
            color: i % 3 === 0 ? '#ffd166' : (i % 2 === 0 ? '#ff3b82' : '#ff9ec4')
        };
    });

    const floatingSparks = [];
    function emitSparks(x, y, count = 8) {
        const glyphs = ['💖', '🎶', '✨', '🌸', '🔥'];
        for (let i = 0; i < count; i++) {
            floatingSparks.push({
                x, y,
                vx: (Math.random() - 0.5) * 5.2,
                vy: -Math.random() * 4.5 - 1.2,
                glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
                size: Math.random() * 12 + 13,
                alpha: 1
            });
        }
    }

    const bgStars = Array.from({ length: 80 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.4 + 0.4,
        a: Math.random(),
        da: (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1)
    }));

    function renderStage() {
        ctx.clearRect(0, 0, width, height);

        // Estrellas
        for (const s of bgStars) {
            s.a += s.da;
            if (s.a > 1 || s.a < 0.15) s.da = -s.da;
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, Math.max(0.15, s.a))})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Corazón 3D que late al ritmo
        beatPulse *= 0.9;
        rotY += chorusActive ? 0.018 : 0.008;
        const cosR = Math.cos(rotY);
        const sinR = Math.sin(rotY);
        const fov = Math.min(width, height) * 0.72;
        const cx = width / 2;
        const cy = height / 2;
        const pulseScale = 1 + beatPulse * 0.14;

        for (const p of heartParticles) {
            const x3 = p.bx * pulseScale;
            const y3 = p.by * pulseScale;
            const z3 = p.bz * pulseScale;

            const rx = x3 * cosR - z3 * sinR;
            const rz = x3 * sinR + z3 * cosR + 410;
            if (rz <= 20) continue;

            const s = fov / rz;
            ctx.fillStyle = p.color;
            ctx.globalAlpha = Math.min(0.9, 380 / rz);
            ctx.beginPath();
            ctx.arc(cx + rx * s, cy + y3 * s, Math.max(0.8, p.size * s), 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Fuegos / Corazones flotantes
        for (let i = floatingSparks.length - 1; i >= 0; i--) {
            const f = floatingSparks[i];
            f.x += f.vx;
            f.y += f.vy;
            f.vy += 0.06;
            f.alpha -= 0.022;
            if (f.alpha <= 0) {
                floatingSparks.splice(i, 1);
            } else {
                ctx.save();
                ctx.globalAlpha = f.alpha;
                ctx.font = `${f.size}px serif`;
                ctx.fillText(f.glyph, f.x, f.y);
                ctx.restore();
            }
        }

        requestAnimationFrame(renderStage);
    }
    renderStage();


    // ======================================================================
    // 3. MOTOR MUSICAL DUAL (VERSIÓN BANDA VS VERSIÓN PIANO)
    // ======================================================================
    let audioCtx = null;
    let masterOut = null;
    let arrangement = 'banda'; // 'banda' | 'piano'
    let isPlaying = false;
    let globalStep = 0;
    let songInterval = null;

    function ensureAudio() {
        if (!audioCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AC();

            const lowpass = audioCtx.createBiquadFilter();
            lowpass.type = 'lowpass';
            lowpass.frequency.value = 2800;

            const delay = audioCtx.createDelay();
            delay.delayTime.value = 0.26;
            const fb = audioCtx.createGain();
            fb.gain.value = 0.24;

            lowpass.connect(audioCtx.destination);
            lowpass.connect(delay);
            delay.connect(fb);
            fb.connect(delay);
            delay.connect(audioCtx.destination);

            masterOut = lowpass;
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
    }

    function playTone(freq, dur, vol, oscType, cutoff = 1800) {
        if (!audioCtx || !masterOut || !freq) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const flt = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();

        osc.type = oscType;
        osc.frequency.setValueAtTime(freq, now);

        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(cutoff, now);
        flt.frequency.exponentialRampToValueAtTime(Math.max(400, cutoff * 0.45), now + dur);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(vol, now + 0.028);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        osc.connect(flt);
        flt.connect(gain);
        gain.connect(masterOut);

        osc.start(now);
        osc.stop(now + dur);
    }

    function playTamboraKick() {
        if (!audioCtx || !masterOut) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(115, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.16);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(masterOut);
        osc.start(now);
        osc.stop(now + 0.19);
    }

    const specBars = document.querySelectorAll('#spectrum-bars span');
    function animateSpectrum(intensity) {
        specBars.forEach((bar, i) => {
            const centerBoost = 1 - Math.abs(i - 7.5) / 9;
            const h = 6 + (Math.random() * 22 + 8) * intensity * centerBoost;
            bar.style.height = `${Math.round(h)}px`;
        });
    }

    // Elementos de UI del Videoclip
    const mvVisualFrame = document.getElementById('mv-visual-frame');
    const mvSectionPill = document.getElementById('mv-section-pill');
    const cameoImg = document.getElementById('cameo-img');
    const cameoCaption = document.getElementById('cameo-caption');
    const cameoRing = document.querySelector('.cameo-avatar-ring');
    const linePrev = document.getElementById('line-prev');
    const lineActive = document.getElementById('line-active');
    const lineNext = document.getElementById('line-next');
    const seekFill = document.getElementById('mv-seek-fill');
    const timeCurEl = document.getElementById('mv-time-cur');
    const timeTotEl = document.getElementById('mv-time-tot');
    const mainPlayBtn = document.getElementById('main-play-btn');
    const topPlayBtn = document.getElementById('top-play-btn');
    const jumpPills = document.querySelectorAll('.jump-pill');

    function formatTime(secs) {
        const m = Math.floor(secs / 60);
        const s = Math.floor(secs % 60);
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    let lastBarShown = -1;
    function syncUiToStep(step) {
        const barIdx = Math.floor(step / STEPS_PER_BAR) % songTimeline.length;
        const bar = songTimeline[barIdx];

        if (barIdx !== lastBarShown) {
            lastBarShown = barIdx;
            chorusActive = bar.isChorus;
            mvVisualFrame.classList.toggle('chorus-glow', bar.isChorus);
            mvSectionPill.textContent = bar.section;

            if (cameoImg.getAttribute('src') !== bar.cameoImg) {
                cameoImg.setAttribute('src', bar.cameoImg);
            }
            cameoCaption.textContent = bar.cameoText;

            const prevBar = songTimeline[(barIdx - 1 + songTimeline.length) % songTimeline.length];
            const nextBar = songTimeline[(barIdx + 1) % songTimeline.length];
            linePrev.textContent = barIdx === 0 ? "..." : prevBar.lyric;
            lineActive.textContent = bar.lyric;
            lineNext.textContent = nextBar.lyric;

            // Resaltar salto activo
            jumpPills.forEach(p => {
                const startB = parseInt(p.dataset.bar, 10);
                p.classList.toggle('active', barIdx >= startB && (
                    (startB === 0 && barIdx === 0) ||
                    (startB === 1 && barIdx >= 1 && barIdx <= 4) ||
                    (startB === 5 && barIdx >= 5 && barIdx <= 6) ||
                    (startB === 7 && barIdx >= 7 && barIdx <= 10) ||
                    (startB === 11 && barIdx >= 11 && barIdx <= 14) ||
                    (startB === 15 && barIdx >= 15)
                ));
            });

            // Celebrar al entrar al Coro
            if (barIdx === 7 || barIdx === 15) {
                const rect = mvVisualFrame.getBoundingClientRect();
                emitSparks(rect.left + rect.width / 2, rect.top + 60, 14);
            }
        }

        const pct = ((step % TOTAL_STEPS) / TOTAL_STEPS) * 100;
        seekFill.style.width = `${pct.toFixed(2)}%`;
        timeCurEl.textContent = formatTime(((step % TOTAL_STEPS) * STEP_MS) / 1000);
        timeTotEl.textContent = formatTime((TOTAL_STEPS * STEP_MS) / 1000);
    }

    function stepSong() {
        if (!isPlaying) return;
        const modStep = globalStep % TOTAL_STEPS;
        const barIdx = Math.floor(modStep / STEPS_PER_BAR);
        const stepInBar = modStep % STEPS_PER_BAR;
        const bar = songTimeline[barIdx];
        const [bass, c1, c2, c3] = bar.chord;
        const melFreq = bar.melody[stepInBar];

        syncUiToStep(modStep);

        let pulseStrength = 0.35;
        if (arrangement === 'banda') {
            // Compás Banda Sinaloense (Tuba en 0 y 6, Acorde en 4 y 8, Tambora en coro)
            if (stepInBar === 0 || stepInBar === 6) {
                playTone(bass, 0.52, 0.14, 'triangle', 950);
                if (bar.isChorus || stepInBar === 0) {
                    playTamboraKick();
                    beatPulse = 1.0;
                    pulseStrength = 1.0;
                    if (cameoRing) {
                        cameoRing.style.transform = 'scale(1.06)';
                        setTimeout(() => { if (cameoRing) cameoRing.style.transform = 'scale(1)'; }, 140);
                    }
                }
            }
            if (stepInBar === 2 || stepInBar === 4 || stepInBar === 8 || stepInBar === 10) {
                playTone(c1, 0.22, 0.04, 'sawtooth', 1300);
                playTone(c2, 0.22, 0.04, 'triangle', 1400);
            }
            if (melFreq > 0) {
                // Trompeta + Clarinete en terceras aproximadas (6ta abajo / 3ra abajo)
                playTone(melFreq, 0.45, bar.isChorus ? 0.085 : 0.065, 'sawtooth', 1900);
                playTone(melFreq * 0.8, 0.45, 0.045, 'triangle', 1600);
                pulseStrength = Math.max(pulseStrength, 0.8);
            }
        } else {
            // Versión Piano & Cuerdas: arpegio fluido + pad cálido
            const arpNotes = [bass, c1, c2, c3, c2, c1];
            const arpNote = arpNotes[stepInBar % arpNotes.length];
            playTone(arpNote, 0.75, 0.055, 'triangle', 2200);

            if (stepInBar === 0) {
                beatPulse = 0.7;
                pulseStrength = 0.75;
                playTone(c1, 2.8, 0.03, 'sine', 1200);
                playTone(c3, 2.8, 0.03, 'sine', 1200);
            }
            if (melFreq > 0) {
                playTone(melFreq, 0.85, 0.09, 'triangle', 2600);
                playTone(melFreq * 2, 0.4, 0.02, 'sine', 3000);
                pulseStrength = Math.max(pulseStrength, 0.85);
            }
        }

        animateSpectrum(pulseStrength);
        globalStep++;
    }

    function setPlayback(play) {
        isPlaying = play;
        if (isPlaying) {
            ensureAudio();
            mainPlayBtn.textContent = '❚❚ Pausar';
            topPlayBtn.textContent = '❚❚';
            clearInterval(songInterval);
            stepSong();
            songInterval = setInterval(stepSong, STEP_MS);
        } else {
            mainPlayBtn.textContent = '▶ Reanudar';
            topPlayBtn.textContent = '▶';
            clearInterval(songInterval);
            specBars.forEach(b => b.style.height = '6px');
        }
    }

    // Controles de reproducción
    document.getElementById('launch-mv-btn').addEventListener('click', () => {
        ensureAudio();
        document.getElementById('premiere-curtain').classList.add('hidden');
        setTimeout(() => setPlayback(true), 350);
    });

    mainPlayBtn.addEventListener('click', () => setPlayback(!isPlaying));
    topPlayBtn.addEventListener('click', () => setPlayback(!isPlaying));

    // Cambio de versión musical en vivo (Banda <-> Piano)
    const arrBtns = document.querySelectorAll('.arr-btn');
    arrBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            arrBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            arrangement = btn.dataset.style;
            if (!isPlaying) setPlayback(true);
        });
    });

    // Saltar en la línea de tiempo
    document.getElementById('mv-seek-bar').addEventListener('click', (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        globalStep = Math.floor(ratio * TOTAL_STEPS);
        lastBarShown = -1;
        syncUiToStep(globalStep);
        if (!isPlaying) setPlayback(true);
    });

    jumpPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const targetBar = parseInt(pill.dataset.bar, 10);
            globalStep = targetBar * STEPS_PER_BAR;
            lastBarShown = -1;
            syncUiToStep(globalStep);
            if (!isPlaying) setPlayback(true);
        });
    });

    // Botón enviar latido al video
    const beatHeartBtn = document.getElementById('beat-heart-btn');
    beatHeartBtn.addEventListener('click', () => {
        beatPulse = 1.4;
        const rect = beatHeartBtn.getBoundingClientRect();
        emitSparks(rect.left + rect.width / 2, rect.top, 14);
        if (navigator.vibrate) navigator.vibrate(25);
        ensureAudio();
        playTone(698.46, 0.35, 0.06, 'sine', 2400);
    });

    // Botón copiar letra completa
    const copyLyricsBtn = document.getElementById('copy-lyrics-btn');
    copyLyricsBtn.addEventListener('click', async () => {
        const fullLyrics =
`🎶 «Sin Soltar el Acelerador» — Para Marely 💖

[Verso I]
Miro la pantalla esperando una señal,
sé que tienes días largos y no te quiero apurar.
Si necesitas tiempo, yo te lo voy a cuidar,
porque un amor tan puro no se cansa de esperar.

[Pre-Coro]
Pero no te confundas, no me voy a frenar,
mi pie sigue en el acelerador sin mirar atrás...

[Coro]
¡Por nada del mundo te pienso dejar, Marely!
Te esperaré paciente, pero siempre yendo por ti.
Solo contigo quiero todo lo que sueñe vivir,
porque te amo y te quiero con todo mi corazón, así.

[Verso II]
Con orgullo invencible que jamás se va a rendir,
buscando cada día la fórmula de verte sonreír.
Aunque caiga la noche, cuidaré tu caminar,
con una fuerza entera que nadie podrá frenar.

[Gran Final]
¡Por nada del mundo me aparto de ti, Marely!
Esperaré tu mensaje, esperaré poder estar junto a ti.
A toda velocidad late este pecho solo por ti,
te amo con toda el alma... y aquí sigo, para ti.

— Ángel 💖`;

        try {
            await navigator.clipboard.writeText(fullLyrics);
            copyLyricsBtn.textContent = '✓ ¡Letra Copiada al Portapapeles! 💖';
            setTimeout(() => {
                copyLyricsBtn.textContent = '📋 Copiar Letra de Nuestra Canción';
            }, 2500);
        } catch (e) {
            copyLyricsBtn.textContent = '💖 Letra lista arriba para leer';
        }
    });

    // Inicializar vista de tiempo total
    timeTotEl.textContent = formatTime((TOTAL_STEPS * STEP_MS) / 1000);

});
