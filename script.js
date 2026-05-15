/**
 * FAHAD Portfolio — Ultra-Premium Script
 * Navbar · Scroll Animations · Particle Field · Widget Interactions
 */

/* ══════════════════════════════════════════════════════
   UTILITY
══════════════════════════════════════════════════════ */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

/* ══════════════════════════════════════════════════════
   1. NAVBAR — scroll + active link
══════════════════════════════════════════════════════ */
const navbar = $('#navbar');
const navLinks = $$('.nav-link');
const sections = $$('section[id]');

window.addEventListener('scroll', () => {
    // Frosted glass effect on scroll
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active link based on visible section
    let current = '';
    sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        if (window.scrollY >= top) current = sec.id;
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        // Map nav link data-page to section IDs
        const page = link.dataset.page;
        const map = { work: 'hero', stack: 'stack', systems: 'systems', contact: 'contact' };
        if (map[page] === current || page === current) {
            link.classList.add('active');
        }
    });
}, { passive: true });

// Hamburger menu (mobile)
const hamburger = $('#nav-hamburger');
const navLinksContainer = $('.nav-links');
hamburger && hamburger.addEventListener('click', () => {
    const open = navLinksContainer.style.display === 'flex';
    navLinksContainer.style.display = open ? 'none' : 'flex';
    navLinksContainer.style.flexDirection = 'column';
    navLinksContainer.style.position = 'absolute';
    navLinksContainer.style.top = '80px';
    navLinksContainer.style.right = '2rem';
    navLinksContainer.style.background = 'rgba(255,255,255,0.95)';
    navLinksContainer.style.backdropFilter = 'blur(20px)';
    navLinksContainer.style.borderRadius = '16px';
    navLinksContainer.style.padding = '1rem 1.5rem';
    navLinksContainer.style.boxShadow = '0 12px 48px rgba(60,80,120,0.15)';
    navLinksContainer.style.border = '1px solid rgba(255,255,255,0.85)';
});

/* ══════════════════════════════════════════════════════
   (SCROLL REVEAL removed - handled purely by unified JS physics engine)
══════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════
   3. TECH PROGRESS BARS — animate in on view
══════════════════════════════════════════════════════ */
const progressFills = $$('.tech-progress-fill');
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fill = entry.target;
            const target = fill.style.width;
            fill.style.width = '0%';
            requestAnimationFrame(() => {
                setTimeout(() => { fill.style.width = target; }, 100);
            });
            progressObserver.unobserve(fill);
        }
    });
}, { threshold: 0.5 });
progressFills.forEach(f => progressObserver.observe(f));

/* ══════════════════════════════════════════════════════
   4. STAT COUNTER — rolling number effect
══════════════════════════════════════════════════════ */
function animateCount(el, target, duration = 1400) {
    const start = 0;
    const startTime = performance.now();
    const suffix = el.textContent.replace(/[0-9]/g, '');

    function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

const statNums = $$('.journey-stat-num');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const raw = entry.target.textContent;
            const num = parseInt(raw.replace(/\D/g, ''), 10);
            const suffix = raw.replace(/[0-9]/g, '');
            entry.target.textContent = '0' + suffix;
            animateCount(entry.target, num);
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.6 });
statNums.forEach(el => statObserver.observe(el));

/* ══════════════════════════════════════════════════════
   5. CONTACT FORM — project tag toggle
══════════════════════════════════════════════════════ */
const projTags = $$('.proj-tag');
projTags.forEach(tag => {
    tag.addEventListener('click', () => {
        projTags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
    });
});

// Form submission
const form = $('#contact-form');
form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = $('#btn-initiate');
    btn.textContent = 'Transmission sent ✓';
    btn.style.background = '#22c55e';
    setTimeout(() => {
        btn.textContent = 'Initiate Transmission';
        btn.style.background = '';
        form.reset();
        projTags.forEach((t, i) => { t.classList.toggle('active', i === 0); });
    }, 3000);
});

/* ══════════════════════════════════════════════════════
   6. PREMIUM 3D WIDGET PHYSICS & SCROLL SCRUB
══════════════════════════════════════════════════════ */
let globalMouseX = window.innerWidth / 2;
let globalMouseY = window.innerHeight / 2;

// Smooth scroll target tracking
let currentScrollY = window.scrollY;
let targetScrollY = window.scrollY;

window.addEventListener('mousemove', (e) => {
    globalMouseX = e.clientX;
    globalMouseY = e.clientY;
}, { passive: true });

window.addEventListener('scroll', () => {
    targetScrollY = window.scrollY;
}, { passive: true });

const widgetData = $$('.glass-widget').map(el => {
    return {
        el,
        animType: el.dataset.anim || 'default',
        // High-performance cached geometry measurements
        offsetTop: 0, height: 0, width: 0, left: 0,
        cX: 0, cY: 0, cRotX: 0, cRotY: 0, cScale: 1, cOpacity: 0,
        hX: 0, hY: 0,
        isHovered: false
    };
});

function calculateWidgetBounds() {
    // Pure math layout measurements, decoupling reads and writes
    widgetData.forEach(d => d.el.style.transform = 'none');
    widgetData.forEach(d => {
        const rect = d.el.getBoundingClientRect();
        d.offsetTop = rect.top + window.scrollY;

        // Priority Hardware Acceleration: Preemptively inform GPU of incoming layout mutations
        d.el.style.willChange = 'transform, opacity';
        d.el.style.transition = 'border-color 0.3s ease, box-shadow 0.35s ease';

        d.height = rect.height;
        d.width = rect.width;
        d.left = rect.left;
        d.isBento = d.el.closest('#work') !== null;
    });
}
window.addEventListener('resize', calculateWidgetBounds, { passive: true });
// Boot initial bounds
setTimeout(calculateWidgetBounds, 150);

widgetData.forEach(data => {
    data.el.addEventListener('mouseenter', () => data.isHovered = true);
    data.el.addEventListener('mouseleave', () => {
        data.isHovered = false;
        data.hX = 0;
        data.hY = 0;
    });

    // Spotlight hover gradient and local tilt tracking
    data.el.addEventListener('mousemove', (e) => {
        const rect = data.el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        data.el.style.setProperty('--mouse-x', `${x}px`);
        data.el.style.setProperty('--mouse-y', `${y}px`);

        // Normalized coordinates from center of widget (-1 to 1) for precise 3D tilt
        data.hX = (x / rect.width) * 2 - 1;
        data.hY = (y / rect.height) * 2 - 1;
    }, { passive: true });
});

const heroFahad = $('#hero-fahad');
const heroPortfolio = $('#hero-portfolio');
const darkOverlay = $('#dark-overlay');
const heroExtras = $$('.hero-eyebrow, .hero-desc, .hero-btns');
const screenEdgeGradient = $('#screen-edge-gradient');
const screenShadeGradient = $('#screen-shade-gradient');
const screenEdgeContainer = $('#screen-edge-container');

function renderPremiumPhysics() {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const winH = window.innerHeight;

    // Ultra smooth scroll lerp
    currentScrollY += (targetScrollY - currentScrollY) * 0.12;

    if (screenEdgeGradient) {
        // Rotate BOTH the sharp tracer border and the massive ambient screen shade
        screenEdgeGradient.style.transform = `rotate(${currentScrollY * 0.4}deg)`;
        if (screenShadeGradient) {
            screenShadeGradient.style.transform = `rotate(${currentScrollY * 0.4}deg)`;
        }
    }

    if (heroFahad && heroPortfolio) {
        // Phase 1: 0 to 450px (Intro sliding)
        const phase1Progress = Math.min(Math.max(currentScrollY / 450, 0), 1);
        const easePhase1 = 1 - Math.pow(1 - phase1Progress, 3); // Cubic ease out

        // Phase 2: 450 to 900px (In-your-face explosion)
        const phase2Progress = Math.min(Math.max((currentScrollY - 450) / 450, 0), 1);
        const easePhase2 = Math.pow(phase2Progress, 3); // Cubic ease in for acceleration

        // FAHAD MB (Phase 1 only)
        const fX = easePhase1 * -40;
        const fOpacity = 1 - (easePhase1 * 1.8);
        heroFahad.style.transform = `translate3d(${fX}vw, 0, 0) scale(${1 - easePhase1 * 0.1})`;
        heroFahad.style.opacity = Math.max(0, fOpacity);

        // It's My PORTFOLIO (Phases 1 and 2)
        const pX = (1 - easePhase1) * 30;

        // Scale physics: enter gently in phase 1, explode massively in phase 2
        let pScale = 0.8 + (easePhase1 * 0.2);
        pScale += easePhase2 * 12;

        // Opacity physics: fade in during phase 1, fade out sharply during explosion
        let pOpacity = (easePhase1 - 0.2) * 2;
        if (easePhase2 > 0.4) {
            pOpacity = 1 - ((easePhase2 - 0.4) * 2.5);
        }

        // ── Oryzo-Style Neon Frame Glow (Phase 2 Only) ──
        if (screenEdgeContainer) {
            if (phase2Progress > 0 && phase2Progress < 1) {
                // Math.sin creates a perfect 0 -> 1 -> 0 arc during the explosion phase
                const virusIntensity = Math.sin(phase2Progress * Math.PI);

                // Keep the glowing border incredibly vibrant exactly when the title hits your face
                // No creeping mask, just a beautiful pure neon frame fading in and out exactly as requested
                screenEdgeContainer.style.opacity = virusIntensity * 1.5;
            } else {
                screenEdgeContainer.style.opacity = 0;
            }
        }

        heroPortfolio.style.transform = `translate3d(${pX}vw, 0, 0) scale(${pScale})`;
        heroPortfolio.style.opacity = Math.min(1, Math.max(0, pOpacity));

        // Manage mouse interaction dynamically for text scatter canvas
        if (fOpacity > 0.05) heroFahad.style.pointerEvents = 'auto';
        else heroFahad.style.pointerEvents = 'none';

        if (pOpacity > 0.05) heroPortfolio.style.pointerEvents = 'auto';
        else heroPortfolio.style.pointerEvents = 'none';

        // Let the surrounding sub-text elegantly fade out in phase 1
        heroExtras.forEach(el => {
            el.style.opacity = Math.max(0, fOpacity);
            el.style.transform = `translate3d(0, ${easePhase1 * -20}px, 0)`;
        });

        // Dark Overlay logic (Phases 2 and 3)
        if (darkOverlay) {
            let overlayOpacity = 0;
            if (currentScrollY > 450 && currentScrollY <= 900) {
                // Ramp up darkness heavily as text scales out
                overlayOpacity = Math.pow(phase2Progress, 1.5) * 0.95;
            } else if (currentScrollY > 900) {
                // Phase 3: Slowly recover to normal flow over the next 450px of bento scrolling
                const phase3Progress = Math.min((currentScrollY - 900) / 450, 1);
                overlayOpacity = 0.95 * (1 - phase3Progress);
            }
            darkOverlay.style.opacity = overlayOpacity;
        }
    }

    widgetData.forEach((data, index) => {
        if (!data.height) return; // wait for geometry initialization

        // ── CONTINUOUS SCROLL SCRUB PHYSICS ──
        const widgetCenterY = (data.offsetTop - currentScrollY) + (data.height / 2);
        const distFromCenter = widgetCenterY - cy;
        // normalized value: 0 is center of screen, -1 is top edge, 1 is bottom edge
        const normalized = distFromCenter / (winH * 0.7);
        const clamped = Math.max(-1.5, Math.min(1.5, normalized));

        let sParallaxY = 0, sRotateX = 0, sRotateY = 0, sScale = 1, sTranslateX = 0;
        const absClamped = Math.abs(clamped);
        let sOpacity = 1 - (absClamped * absClamped * absClamped * Math.sqrt(absClamped));

        if (data.animType === 'slide-right') {
            sTranslateX = clamped * 120;
            sRotateX = clamped * -10;
            sScale = 1 - Math.abs(clamped) * 0.15;
            sParallaxY = clamped * 40;
        } else if (data.animType === 'slide-left') {
            sTranslateX = clamped * -120;
            sRotateX = clamped * -10;
            sScale = 1 - Math.abs(clamped) * 0.15;
            sParallaxY = clamped * 40;
        } else if (data.animType === 'zoom-out') {
            sScale = 1 + Math.abs(clamped) * 0.4;
            sParallaxY = clamped * 80;
        } else {
            // fade-up / default elegant vertical parallax
            sParallaxY = clamped * 120;
            sRotateX = clamped * -10;
            sScale = 1 - Math.abs(clamped) * 0.1;
        }

        // ── AMBIENT MOUSE PARALLAX & TILT ──
        const depth = 1 + (index % 3) * 0.3;
        let mX = ((globalMouseX - cx) / cx) * -15 * depth;
        let mY = ((globalMouseY - cy) / cy) * -15 * depth;
        let mRotX = ((globalMouseY - cy) / cy) * 3;
        let mRotY = ((globalMouseX - cx) / cx) * 3;
        let mTScale = 1;

        if (data.isHovered) {
            // Intense precision tilt and "pop" on active hover
            mRotX = data.hY * -10;
            mRotY = data.hX * 10;
            mY -= 12;
            mTScale = 1.025;
            data.el.style.zIndex = '20';
        } else {
            data.el.style.zIndex = '1';
        }

        // ── COMBINE & LERP PHYSICS ENGINE ──
        const targetX = sTranslateX + mX;
        const targetY = sParallaxY + mY;
        const targetRotX = sRotateX + mRotX;
        const targetRotY = sRotateY + mRotY;
        const targetScale = sScale * mTScale;

        const ease = data.isHovered ? 0.15 : 0.08;
        const dX = targetX - data.cX;
        const dY = targetY - data.cY;
        const dRotX = targetRotX - data.cRotX;
        const dRotY = targetRotY - data.cRotY;
        const dScale = targetScale - data.cScale;
        const targetOpacity = Math.max(0, sOpacity);
        const dOpacity = targetOpacity - data.cOpacity;

        // Apply pure 3D hardware accelerated transform safely, checking delta threshold (Massive FPS saver)
        if (Math.abs(dX) > 0.01 || Math.abs(dY) > 0.01 || Math.abs(dRotX) > 0.01 || Math.abs(dRotY) > 0.01 || Math.abs(dScale) > 0.001 || Math.abs(dOpacity) > 0.005) {
            data.cX += dX * ease;
            data.cY += dY * ease;
            data.cRotX += dRotX * ease;
            data.cRotY += dRotY * ease;
            data.cScale += dScale * ease;
            data.cOpacity += dOpacity * 0.12;

            data.el.style.opacity = data.cOpacity.toFixed(3);
            data.el.style.transform = `perspective(1200px) translate3d(${data.cX.toFixed(2)}px, ${data.cY.toFixed(2)}px, 0) rotateX(${data.cRotX.toFixed(2)}deg) rotateY(${data.cRotY.toFixed(2)}deg) scale(${data.cScale.toFixed(3)})`;
        }
    });

    requestAnimationFrame(renderPremiumPhysics);
}
renderPremiumPhysics();

/* ══════════════════════════════════════════════════════
   7. MAGNETIC BUTTONS
══════════════════════════════════════════════════════ */
const magnetics = $$('.btn-primary, .btn-ghost, .btn-start-project, .btn-submit, .nav-resume-btn, .proj-tag');
magnetics.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        el.style.transform = `translate(${dx * 0.22}px, ${dy * 0.22}px)`;
        el.style.transition = 'transform 0.05s';
    });
    el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0,0)';
        el.style.transition = 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
    });
});

/* ══════════════════════════════════════════════════════
   8. HERO CANVAS — High Performance Cached Gradients
══════════════════════════════════════════════════════ */
const canvas = $('#hero-canvas');
// GPU Hint: Context is opaque, massive performance gain
const ctx = canvas.getContext('2d', { alpha: false });
let t = 0;

const bgOrbs = [];
function initCachedOrbs() {
    // Ethereal Fluid / Liquid Chrome Palette
    const orbColors = [
        ['rgba(25, 25, 30, 0.95)', 'rgba(25, 25, 30, 0)'],       // Dark liquid metal Base
        ['rgba(40, 40, 48, 0.8)', 'rgba(40, 40, 48, 0)'],        // Mid Silver
        ['rgba(120, 120, 140, 0.25)', 'rgba(120, 120, 140, 0)'], // Bright Chrome highlight
        ['rgba(255, 0, 255, 0.9)', 'rgba(255, 0, 255, 0)'],      // Sharp Neon Magenta (#FF00FF)
        ['rgba(255, 20, 147, 0.8)', 'rgba(255, 20, 147, 0)']     // Hot Pink 
    ];
    bgOrbs.length = 0;
    orbColors.forEach(c => {
        const oc = document.createElement('canvas');
        oc.width = 400; oc.height = 400;
        const oCtx = oc.getContext('2d', { willReadFrequently: false });
        const g = oCtx.createRadialGradient(200, 200, 0, 200, 200, 200);
        g.addColorStop(0, c[0]);
        g.addColorStop(1, c[1]);
        oCtx.fillStyle = g;
        oCtx.fillRect(0, 0, 400, 400);
        bgOrbs.push(oc);
    });
}
initCachedOrbs();

function resize() {
    canvas.width = window.innerWidth * 0.35;
    canvas.height = window.innerHeight * 0.35;

    pCanvas.width = window.innerWidth;
    pCanvas.height = window.innerHeight;
    initParticles();
}

// Browser Visibility State for suspending massive background math
let isPageActive = true;
document.addEventListener('visibilitychange', () => { isPageActive = document.visibilityState === 'visible'; });

function drawBackground() {
    if (!isPageActive) {
        requestAnimationFrame(drawBackground);
        return;
    }

    const w = canvas.width, h = canvas.height;
    // Pure Black matching exact prompt requirement
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    // Dark liquid / scrolling flow mechanics: "Fluid and Heavy"
    const scrollPhase = currentScrollY * 0.15; // Slow vertical floating
    const timePhase = t * 0.0008; // Extremely slow "breathing" phase
    const wrapHeight = h * 1.5;

    // Helper: Floating upward while content scrolls down + Wrapping
    const getY = (baseYOffset) => {
        let rawY = baseYOffset - scrollPhase;
        return ((rawY % wrapHeight) + wrapHeight) % wrapHeight - (h * 0.25);
    };

    // ── PLACEMENT OPTION 2: Deep Background Layer (Droplets) ──
    ctx.globalAlpha = 0.75; // 70-80% opacity requirement
    ctx.globalCompositeOperation = 'screen';
    const dropScale = Math.max(w, h) * 0.8;
    const dropOffset = dropScale / 2;

    if (bgOrbs.length === 5) {
        // Droplets merging and pulling apart (abstract swirl shapes)
        for (let i = 0; i < 4; i++) {
            const shiftX = Math.sin(timePhase * 0.5 + i) * (w * 0.25);
            const shiftY = Math.cos(timePhase * 0.4 + i * 2) * (h * 0.15);
            const dropletY = getY(h * (i * 0.3) + shiftY);

            // Alternating dark metal and chrome highlights
            ctx.drawImage(bgOrbs[i % 3],
                (w * 0.5) + shiftX - dropOffset,
                dropletY,
                dropScale, dropScale);
        }

        // Soft, breathing neon magenta glow from behind the droplets
        const glowScale = Math.max(w, h) * 1.8;
        const glowY = getY(h * 0.5 + Math.sin(timePhase * 0.3) * 100);
        ctx.globalAlpha = 0.6;
        ctx.drawImage(bgOrbs[3], (w * 0.5) - glowScale / 2, glowY - glowScale / 2, glowScale, glowScale);

        // ── PLACEMENT OPTION 1: Parallax Side-Rails (Filigree) ──
        ctx.globalAlpha = 0.8;
        const numNodes = 7;
        const railSpacing = h * 0.3; // Distance between filigree nodes

        // Left and Right rails matching butterfly / deep sea organic rotation
        for (let j = 0; j < numNodes; j++) {
            const baseY = j * railSpacing;
            const nodeY = getY(baseY);

            // Expansion and rotation physics
            const nodeExpansion = 1 + Math.sin(timePhase * 2 + j) * 0.2;
            const nodeRotation = Math.PI * 0.25 * Math.cos(timePhase * 1.5 + j);
            const nodeScaleX = 200 * nodeExpansion;
            const nodeScaleY = 50 * nodeExpansion;

            // DRAW LEFT RAIL (mirrored inward)
            ctx.save();
            ctx.translate(w * 0.05, nodeY);
            // Flip x for symmetry
            ctx.scale(-1, 1);
            ctx.rotate(nodeRotation);
            // Liquid mercury / magenta glass filigree
            ctx.drawImage(bgOrbs[4], -nodeScaleX, -nodeScaleY, nodeScaleX * 2, nodeScaleY * 2);
            ctx.drawImage(bgOrbs[2], -nodeScaleX * 0.5, -nodeScaleY * 0.5, nodeScaleX, nodeScaleY);
            ctx.restore();

            // DRAW RIGHT RAIL
            ctx.save();
            ctx.translate(w * 0.95, nodeY);
            ctx.rotate(nodeRotation);
            ctx.drawImage(bgOrbs[4], -nodeScaleX, -nodeScaleY, nodeScaleX * 2, nodeScaleY * 2);
            ctx.drawImage(bgOrbs[2], -nodeScaleX * 0.5, -nodeScaleY * 0.5, nodeScaleX, nodeScaleY);
            ctx.restore();
        }
    }

    ctx.globalAlpha = 1.0;
    ctx.globalCompositeOperation = 'source-over';
    t++;
    requestAnimationFrame(drawBackground);
}

/* ══════════════════════════════════════════════════════
   9. PARTICLE FIELD — light-airy version
══════════════════════════════════════════════════════ */
const pCanvas = $('#particle-canvas');
const pCtx = pCanvas.getContext('2d');
let particles = [];

const mouse = { x: undefined, y: undefined, r: 240 };
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
window.addEventListener('mouseout', () => { mouse.x = undefined; mouse.y = undefined; });

const PARTICLE_COLORS = [
    'rgba(255, 0, 255, 0.45)',    // Deep Magenta
    'rgba(255, 20, 147, 0.40)',   // Neon Pink
    'rgba(200, 200, 220, 0.35)',  // Silver/Chrome
    'rgba(180, 180, 200, 0.30)',  // Gray
];

const particleTemplates = [];
function initCachedParticles() {
    particleTemplates.length = 0;
    PARTICLE_COLORS.forEach(color => {
        const pc = document.createElement('canvas');
        pc.width = 60; pc.height = 60;
        const pt = pc.getContext('2d', { willReadFrequently: false });

        const radius = 14;

        pt.translate(30, 30);
        pt.beginPath();
        // True circle geometry matching original look but heavily optimized
        pt.arc(0, 0, radius, 0, Math.PI * 2);

        pt.fillStyle = color;
        pt.fill();
        pt.lineWidth = 1.0;
        pt.strokeStyle = 'rgba(255,255,255,0.4)';
        pt.stroke();
        particleTemplates.push(pc);
    });
}
initCachedParticles();

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * pCanvas.width;
        this.y = Math.random() * pCanvas.height;
        this.bx = this.x; this.by = this.y;
        this.baseSize = Math.random() * 2.5 + 1.2;
        this.size = this.baseSize;
        this.cIdx = Math.floor(Math.random() * PARTICLE_COLORS.length);
        this.density = Math.random() * 15 + 5;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.3 + 0.1;

        this.rot = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.03;
        this.vx = 0;
        this.vy = 0;
    }
    draw() {
        if (!particleTemplates[this.cIdx]) return;
        pCtx.save();
        pCtx.translate(this.x, this.y);
        pCtx.rotate(this.rot);

        // Cache read — bypasses quadratic curves for massive FPS bounds
        const scale = this.size / 15;
        pCtx.scale(scale, scale);
        pCtx.drawImage(particleTemplates[this.cIdx], -30, -30);

        pCtx.restore();
    }
    update() {
        this.rot += this.rotSpeed;

        this.bx += Math.cos(this.angle) * this.speed;
        this.by += Math.sin(this.angle) * this.speed;
        if (this.bx < -20) this.bx = pCanvas.width + 20;
        if (this.bx > pCanvas.width + 20) this.bx = -20;
        if (this.by < -20) this.by = pCanvas.height + 20;
        if (this.by > pCanvas.height + 20) this.by = -20;

        let targetSize = this.baseSize;

        if (mouse.x !== undefined) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distSq = dx * dx + dy * dy;
            const rSq = mouse.r * mouse.r;
            
            if (distSq < rSq) {
                const dist = Math.sqrt(distSq);
                // Vector math instead of trigonometric (Math.atan2, sin, cos) functions for massive FPS gain
                const normDist = (mouse.r - dist) / mouse.r;
                const force = normDist * Math.sqrt(normDist); 
                const nx = dx / dist;
                const ny = dy / dist;

                this.vx -= nx * force * (this.density * 0.7);
                this.vy -= ny * force * (this.density * 0.7);

                // Math.cos(angle + PI/2) === -sin(angle) === -ny
                // Math.sin(angle + PI/2) === cos(angle) === nx
                this.vx -= -ny * force * (this.density * 0.5);
                this.vy -= nx * force * (this.density * 0.5);

                targetSize = this.baseSize * 4.0;
                this.rotSpeed += force * 0.015;
            }
        }

        const dxBase = this.bx - this.x;
        const dyBase = this.by - this.y;
        this.vx += dxBase * 0.02;
        this.vy += dyBase * 0.02;

        this.vx *= 0.88;
        this.vy *= 0.88;
        this.rotSpeed *= 0.98;

        this.x += this.vx;
        this.y += this.vy;

        this.size += (targetSize - this.size) * 0.15;
    }
}

function initParticles() {
    particles = [];
    // Lowered density cap significantly for immediate performance gains
    const count = Math.min(Math.floor((pCanvas.width * pCanvas.height) / 30000), 40);
    for (let i = 0; i < count; i++) particles.push(new Particle());
}

function animateParticles() {
    if (!isPageActive) {
        requestAnimationFrame(animateParticles);
        return;
    }
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    pCtx.globalCompositeOperation = 'screen';

    // Draw and update dots
    particles.forEach(p => { p.update(); p.draw(); });

    // Magnetic constellation network
    if (mouse.x !== undefined) {
        const rSq = mouse.r * mouse.r;
        for (let i = 0; i < particles.length; i++) {
            const p1 = particles[i];
            const dxMouse = mouse.x - p1.x;
            const dyMouse = mouse.y - p1.y;
            const distMouseSq = dxMouse * dxMouse + dyMouse * dyMouse;

            if (distMouseSq < rSq) {
                const distMouse = Math.sqrt(distMouseSq);
                pCtx.beginPath();
                pCtx.moveTo(p1.x, p1.y);
                pCtx.lineTo(mouse.x, mouse.y);
                const alphaMouse = (1 - (distMouse / mouse.r)) * 0.35;
                // Magenta for primary mouse constellation lines
                pCtx.strokeStyle = `rgba(255, 0, 255, ${alphaMouse})`;
                pCtx.lineWidth = 1.5;
                pCtx.stroke();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    
                    // Hardware-level optimization: skip Math.pow completely
                    const dxM2 = mouse.x - p2.x;
                    const dyM2 = mouse.y - p2.y;
                    const distMouse2Sq = dxM2 * dxM2 + dyM2 * dyM2;
                    
                    // First bypass check: Ensure particle 2 is even in range of mouse!
                    if (distMouse2Sq < rSq) {
                        const dx = p1.x - p2.x;
                        const dy = p1.y - p2.y;
                        const distSq = dx * dx + dy * dy;

                        if (distSq < 14400) { // 120 * 120
                            const dist = Math.sqrt(distSq);
                            const distMouse2 = Math.sqrt(distMouse2Sq);
                            pCtx.beginPath();
                            pCtx.moveTo(p1.x, p1.y);
                            pCtx.lineTo(p2.x, p2.y);
                            const alpha = (1 - (dist / 120)) * (1 - (distMouse2 / mouse.r)) * 0.45;
                            // Pink / Silver for internode web
                            pCtx.strokeStyle = `rgba(255, 20, 147, ${alpha})`;
                            pCtx.stroke();
                        }
                    }
                }
            }
        }
    }

    pCtx.globalCompositeOperation = 'screen';
    requestAnimationFrame(animateParticles);
}

/* ══════════════════════════════════════════════════════
   9.5 WARP SPEED OVERLAY Engine
══════════════════════════════════════════════════════ */
const warpCanvas = $('#dark-overlay');
let wCtx = null;
if (warpCanvas && warpCanvas.getContext) {
    wCtx = warpCanvas.getContext('2d', { alpha: false });
}
const stars = [];

function initWarp() {
    for (let i = 0; i < 200; i++) {
        stars.push({
            x: Math.random() * 3000 - 1500,
            y: Math.random() * 3000 - 1500,
            z: Math.random() * 2000 + 10 // avoid exactly 0
        });
    }
}
initWarp();

function animateWarp() {
    if (!wCtx || !isPageActive) {
        if (wCtx) requestAnimationFrame(animateWarp);
        return;
    }
    if (warpCanvas.width !== window.innerWidth || warpCanvas.height !== window.innerHeight) {
        warpCanvas.width = window.innerWidth;
        warpCanvas.height = window.innerHeight;
    }
    const w = warpCanvas.width;
    const h = warpCanvas.height;

    // Draw deeply colored shifting portal gradient
    let grad = wCtx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.7);
    grad.addColorStop(0, '#10162a');
    grad.addColorStop(1, '#020408');
    wCtx.fillStyle = grad;
    wCtx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    // Speed increases dynamically based on scroll zooming phase
    let extraSpeed = 0;
    if (currentScrollY > 400 && currentScrollY < 1200) {
        // peak explosion speed around 800-900 marks
        const factor = 1 - Math.abs(currentScrollY - 800) / 400;
        extraSpeed = Math.max(0, factor) * 80;
    }
    const speed = 2 + extraSpeed;

    wCtx.fillStyle = '#ffffff';
    stars.forEach(s => {
        s.z -= speed;
        if (s.z <= 0) {
            s.z = 2000;
            s.x = Math.random() * 3000 - 1500;
            s.y = Math.random() * 3000 - 1500;
        }

        const sx = cx + (s.x / s.z) * w;
        const sy = cy + (s.y / s.z) * h;
        const size = Math.max(0.2, (2000 - s.z) / 1000);

        if (sx > 0 && sx < w && sy > 0 && sy < h) {
            const opacity = Math.min(1, Math.max(0.1, (2000 - s.z) / 1000));
            wCtx.globalAlpha = opacity;
            wCtx.beginPath();

            if (extraSpeed > 10) {
                // Draw dynamic light streaks towards observer
                const oldX = cx + (s.x / (s.z + speed * 1.8)) * w;
                const oldY = cy + (s.y / (s.z + speed * 1.8)) * h;
                wCtx.moveTo(oldX, oldY);
                wCtx.lineTo(sx, sy);
                wCtx.strokeStyle = `rgba(200, 220, 255, ${opacity})`;
                wCtx.lineWidth = size * 1.5;
                wCtx.stroke();
            } else {
                wCtx.arc(sx, sy, size, 0, Math.PI * 2);
                wCtx.fill();
            }
        }
    });

    wCtx.globalAlpha = 1;
    requestAnimationFrame(animateWarp);
}

/* ══════════════════════════════════════════════════════
   10. PIONEER SCATTER TEXT EFFECT (Granular Sand)
══════════════════════════════════════════════════════ */
class TextScatterCanvas {
    constructor(el) {
        this.el = el;
        this.text = el.textContent.trim();
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');

        this.canvas.style.position = 'absolute';
        this.canvas.style.pointerEvents = 'none';

        const pos = window.getComputedStyle(this.el).position;
        if (pos === 'static') this.el.style.position = 'relative';

        // Hide the DOM text natively, Canvas will perfect-render it
        this.el.style.color = 'transparent';
        this.el.style.webkitTextFillColor = 'transparent';
        this.el.style.background = 'none';

        this.el.appendChild(this.canvas);

        this.particles = [];
        this.mouse = { x: -1000, y: -1000, r: 100 }; // Increased interaction radius

        // LAZY LOAD OPTIMIZATION: Track when text is fully off-screen locally
        this.isActive = true;
        this.observer = new IntersectionObserver(entries => {
            entries.forEach(e => this.isActive = e.isIntersecting);
        });
        this.observer.observe(this.el);

        // Layout Cache Variables to prevent DOM thrashing
        this.lastMouseX = -1000;
        this.lastMouseY = -1000;
        this.lastScrollY = -1000;
        this.canvasRectCache = null;
        this.elRectCache = null;

        document.fonts.ready.then(() => {
            setTimeout(() => {
                this.init();
                this.animate();
            }, 150);
        });
        window.addEventListener('resize', () => {
            clearTimeout(this.resizeTimeout);
            this.resizeTimeout = setTimeout(() => this.init(), 200);
        });
    }

    init() {
        // Critical Fix: Temporarily remove active scroll/physics transforms 
        // to retrieve the pure, unscaled native text bounding box!
        const prevTransform = this.el.style.transform;
        this.el.style.transform = 'none';
        const rect = this.el.getBoundingClientRect();
        this.el.style.transform = prevTransform;

        const pad = 60; // Reduced canvas padding to lower memory and rendering overhead

        // Critical Fix: Align BOTH internal resolution and CSS scaling sizes perfectly
        const internalWidth = rect.width + pad * 2;
        const internalHeight = rect.height + pad * 2;

        this.canvas.width = internalWidth;
        this.canvas.height = internalHeight;
        this.canvas.style.width = internalWidth + 'px';
        this.canvas.style.height = internalHeight + 'px';
        this.canvas.style.left = `-${pad}px`;
        this.canvas.style.top = `-${pad}px`;

        const w = this.canvas.width;
        const h = this.canvas.height;
        if (w === 0 || h === 0) return;

        const computed = window.getComputedStyle(this.el);
        this.ctx.font = `${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
        this.ctx.letterSpacing = computed.letterSpacing;
        this.ctx.textBaseline = 'middle';
        this.ctx.textAlign = 'center';

        // Emulate the exact CSS linear gradient cleanly
        this.grad = this.ctx.createLinearGradient(0, 0, w, h);
        this.grad.addColorStop(0, '#f5f5f5');
        this.grad.addColorStop(0.6, '#aaabb0');
        this.grad.addColorStop(1, '#FF00FF');

        this.ctx.fillStyle = this.grad;
        this.ctx.fillText(this.text, w / 2, h / 2);

        const data = this.ctx.getImageData(0, 0, w, h).data;
        this.ctx.clearRect(0, 0, w, h);

        this.particles = [];
        const stride = 5; // Aggressive throttling to cut processing overhead during initialization and animation
        for (let y = 0; y < h; y += stride) {
            for (let x = 0; x < w; x += stride) {
                const index = (y * w + x) * 4;
                const alpha = data[index + 3];
                if (alpha > 40) {
                    this.particles.push({
                        bx: x,
                        by: y,
                        x: x,
                        y: y,
                        vx: 0,
                        vy: 0,
                        color: `rgba(${data[index]}, ${data[index + 1]}, ${data[index + 2]}, ${alpha / 255})`
                    });
                }
            }
        }
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        // Lazy-Load Suspend Render: Skip EVERYTHING if offscreen or inactive
        if (!this.isActive || !isPageActive || this.particles.length === 0) return;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // REDUCE PAINT CYCLES: Throttle layout thrashing by ONLY querying getBoundingClientRect
        // when the mouse physically moves or the user scrolls. Otherwise, reuse cache!
        const needsLayoutUpdate =
            !this.canvasRectCache ||
            Math.abs(globalMouseX - this.lastMouseX) > 1 ||
            Math.abs(globalMouseY - this.lastMouseY) > 1 ||
            Math.abs(currentScrollY - this.lastScrollY) > 1;

        if (needsLayoutUpdate) {
            this.canvasRectCache = this.canvas.getBoundingClientRect();
            this.elRectCache = this.el.getBoundingClientRect();
            this.lastMouseX = globalMouseX;
            this.lastMouseY = globalMouseY;
            this.lastScrollY = currentScrollY;
        }

        const rect = this.canvasRectCache;
        const elRect = this.elRectCache;

        if (typeof globalMouseX !== 'undefined' &&
            globalMouseX >= elRect.left - 40 && globalMouseX <= elRect.right + 40 &&
            globalMouseY >= elRect.top - 40 && globalMouseY <= elRect.bottom + 40) {
            this.mouse.x = (globalMouseX - rect.left) * (this.canvas.width / rect.width);
            this.mouse.y = (globalMouseY - rect.top) * (this.canvas.height / rect.height);
        } else {
            this.mouse.x = -1000;
        }

        // 1. Draw solid, perfect readable text
        this.ctx.globalCompositeOperation = 'source-over';
        this.ctx.fillStyle = this.grad;
        this.ctx.fillText(this.text, this.canvas.width / 2, this.canvas.height / 2);

        // Array to securely track grains that are actively flying
        const movingParticles = [];

        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];

            const dx = this.mouse.x - p.x;
            const dy = this.mouse.y - p.y;
            const distSq = dx * dx + dy * dy;
            const rSq = this.mouse.r * this.mouse.r;

            // CORE FPS FIX: Skip all trigonometric math unconditionally if particle is asleep
            const isMoving = Math.abs(p.x - p.bx) > 0.2 || Math.abs(p.y - p.by) > 0.2 || Math.abs(p.vx) > 0.1 || Math.abs(p.vy) > 0.1;
            if (!isMoving && distSq > rSq) {
                // Snap to absolute zero layout and skip
                p.x = p.bx; p.y = p.by; p.vx = 0; p.vy = 0;
                continue;
            }

            // Gravity explosion
            if (distSq < rSq) {
                const dist = Math.sqrt(distSq);
                const force = (this.mouse.r - dist) / this.mouse.r;

                // PERFORMANCE PARADIGM SHIFT: Replace heavy trigonometric Math.atan2/sin/cos
                // with ultra-fast raw algebraic vectors. 
                const nX = dx / dist; // Analogous to cos(angle)
                const nY = dy / dist; // Analogous to sin(angle)

                // "More Spreadness": Massive outward push and aggressive swirl (orthogonal vector)
                p.vx -= nX * force * 5.0;
                p.vy -= nY * force * 5.0;
                // Swirl vectors (-nY, nX)
                p.vx -= nY * force * 3.5;
                p.vy += nX * force * 3.5;
            }

            // Snappy spring return (softened so particles travel extremely far out before pulling back in)
            p.vx += (p.bx - p.x) * 0.05;
            p.vy += (p.by - p.y) * 0.05;

            // Float anti-gravity lift (enhanced)
            if (distSq < rSq * 3) {
                p.vy -= 1.2;
            }

            p.vx *= 0.88; // Lowered friction provides an airy, frictionless spread
            p.vy *= 0.88;

            p.x += p.vx;
            p.y += p.vy;

            // Only track particles that have actively detached from the base structure
            if (Math.abs(p.x - p.bx) > 0.5 || Math.abs(p.y - p.by) > 0.5) {
                movingParticles.push(p);
            }
        }

        // 2. Seamlessly erase only the EXACT origin pixels of the flying sand
        // This universally destroys the "ghost" text shadow effect!
        if (movingParticles.length > 0) {
            this.ctx.globalCompositeOperation = 'destination-out';
            this.ctx.fillStyle = 'rgba(0,0,0,1)';
            this.ctx.beginPath();
            for (let i = 0; i < movingParticles.length; i++) {
                // Match the new stride spacing for precise cutouts
                this.ctx.rect(movingParticles[i].bx - 0.5, movingParticles[i].by - 0.5, 6, 6);
            }
            this.ctx.fill();

            // 3. Draw the flying sand grains over the cleanly punched out holes!
            // PERFORMANCE PARADIGM SHIFT: Eliminated O(N) canvas state changes inside the loop.
            // All particles are batched into a single hardware geometry path and colored 
            // dynamically by the gradient of the space they fly through!
            this.ctx.globalCompositeOperation = 'source-over';
            this.ctx.fillStyle = this.grad;
            this.ctx.beginPath();
            for (let i = 0; i < movingParticles.length; i++) {
                const p = movingParticles[i];
                this.ctx.rect(p.x, p.y, 4, 4);
            }
            this.ctx.fill();
        }
    }
}

/* ══════════════════════════════════════════════════════
   11. PREMIUM LOADER ENGINE
══════════════════════════════════════════════════════ */
const loader = $('#ethereal-loader');

if (loader) {
    // Sync with true window load and font engine initialization
    window.addEventListener('load', () => {
        document.fonts.ready.then(() => {
            // Keep the loading screen active for 5.5 seconds total 
            // to seamlessly sync with sweeping CSS color animation
            setTimeout(() => {
                loader.classList.add('loader-hidden');
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 1200); // Overlay CSS transition phase
            }, 5500);
        });
    });
}

/* ══════════════════════════════════════════════════════
   12. BOOT
══════════════════════════════════════════════════════ */
window.addEventListener('resize', resize, { passive: true });
resize();
drawBackground();
animateParticles();
animateWarp();

if (heroFahad) new TextScatterCanvas(heroFahad);
if (heroPortfolio) new TextScatterCanvas(heroPortfolio);

// Smooth anchor scroll with navbar offset compensation
$$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = $(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offset, behavior: 'smooth' });
    });
});
