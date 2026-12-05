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
   1. PREMIUM SCROLL ENGINE (Lenis)
   ══════════════════════════════════════════════════════ */
const lenis = typeof Lenis !== 'undefined' ? new Lenis({
    duration: 2.2, // Significantly longer duration for a "heavy", luxurious feel
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.9, // Slightly reduced to encourage slow, cinematic exploration
    smoothTouch: false,
    touchMultiplier: 1.5,
    infinite: false,
}) : null;

function scrollUpdate(time) {
    if (lenis) lenis.raf(time);
    requestAnimationFrame(scrollUpdate);
}
requestAnimationFrame(scrollUpdate);

const navbar = $('#navbar');
const navLinks = $$('.nav-link');
const sections = $$('section[id]');

function updateScrollProgress(scroll) {
    if (!navbar) return;
    
    // Frosted glass effect on scroll
    if (scroll > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active link based on visible section
    let current = '';
    sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        if (scroll >= top) current = sec.id;
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        const page = link.dataset.page;
        const map = { work: 'hero', stack: 'stack', systems: 'systems', contact: 'contact' };
        if (map[page] === current || page === current) {
            link.classList.add('active');
        }
    });
    
    targetScrollY = scroll;
}

if (lenis) {
    lenis.on('scroll', ({ scroll }) => updateScrollProgress(scroll));
} else {
    window.addEventListener('scroll', () => updateScrollProgress(window.scrollY), { passive: true });
}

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
        offsetTop: 0, height: 0, width: 0, left: 0,
        cX: 0, cY: 0, cRotX: 0, cRotY: 0, cScale: 1, cOpacity: 0,
        hX: 0, hY: 0,
        isHovered: false,
        isVisible: false // TRACK VISIBILITY
    };
});

// Use IntersectionObserver to cull off-screen physics
const widgetObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const data = widgetData.find(d => d.el === entry.target);
        if (data) data.isVisible = entry.isIntersecting;
    });
}, { threshold: 0, rootMargin: '100px' }); // Margin to start physics slightly before element enters

function calculateWidgetBounds() {
    widgetData.forEach(d => {
        d.el.style.transform = 'none';
        const rect = d.el.getBoundingClientRect();
        d.offsetTop = rect.top + window.scrollY;
        d.height = rect.height;
        d.width = rect.width;
        d.left = rect.left;
        
        // Start observing for culling
        widgetObserver.observe(d.el);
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

    data.el.addEventListener('mousemove', (e) => {
        // GPU-Optimized: Use cached bounds to avoid layout thrashing (no getBoundingClientRect!)
        const x = e.clientX - data.left;
        const y = e.clientY - (data.offsetTop - currentScrollY);
        
        data.hX = (x / data.width) * 2 - 1;
        data.hY = (y / data.height) * 2 - 1;
        
        data.el.style.setProperty('--mouse-x', `${x}px`);
        data.el.style.setProperty('--mouse-y', `${y}px`);
    }, { passive: true });
});

const heroFahad = $('#hero-fahad');
const heroPortfolio = $('#hero-portfolio');
const darkOverlay = $('#dark-overlay');
const heroExtras = $$('.hero-eyebrow, .hero-desc, .hero-btns');
const screenEdgeGradient = $('#screen-edge-gradient');
const screenShadeGradient = $('#screen-shade-gradient');
const screenEdgeContainer = $('#screen-edge-container');

let lastScrollVelocity = 0;
let scrollInertia = 0;

function renderPremiumPhysics() {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const winH = window.innerHeight;

    // Ultra smooth scroll lerp
    currentScrollY += (targetScrollY - currentScrollY) * 0.08; // Slower lerp for more "mass"
    
    // Calculate scroll velocity and inertia (acceleration)
    scrollVelocity = currentScrollY - lastScrollY;
    scrollInertia = scrollVelocity - lastScrollVelocity;
    lastScrollY = currentScrollY;
    lastScrollVelocity = scrollVelocity;

    if (screenEdgeGradient) {
        screenEdgeGradient.style.transform = `rotate(${currentScrollY * 0.35}deg)`;
        if (screenShadeGradient) {
            screenShadeGradient.style.transform = `rotate(${currentScrollY * 0.35}deg)`;
        }
    }

    if (heroFahad && heroPortfolio) {
        const phase1Progress = Math.min(Math.max(currentScrollY / 500, 0), 1);
        const easePhase1 = 1 - Math.pow(1 - phase1Progress, 4); // Smoother quartic ease

        const phase2Progress = Math.min(Math.max((currentScrollY - 500) / 500, 0), 1);
        const easePhase2 = Math.pow(phase2Progress, 4);

        const vImpact = Math.abs(scrollVelocity) * 0.0008;

        // FAHAD MB
        const fX = easePhase1 * -45;
        const fOpacity = 1 - (easePhase1 * 1.5);
        heroFahad.style.transform = `translate3d(${fX}vw, 0, 0) scale(${1 - easePhase1 * 0.1 - vImpact}) skewX(${scrollVelocity * -0.05}deg)`;
        heroFahad.style.opacity = Math.max(0, fOpacity);

        // It's My PORTFOLIO
        const pX = (1 - easePhase1) * 35;
        let pScale = 0.8 + (easePhase1 * 0.2);
        pScale += easePhase2 * 14;
        pScale += vImpact * 1.5;

        let pOpacity = (easePhase1 - 0.1) * 1.5;
        if (easePhase2 > 0.3) {
            pOpacity = 1 - ((easePhase2 - 0.3) * 2);
        }

        if (screenEdgeContainer) {
            if (phase2Progress > 0 && phase2Progress < 1) {
                const virusIntensity = Math.sin(phase2Progress * Math.PI);
                screenEdgeContainer.style.opacity = virusIntensity * 1.2;
            } else {
                screenEdgeContainer.style.opacity = 0;
            }
        }

        heroPortfolio.style.transform = `translate3d(${pX}vw, 0, 0) scale(${pScale}) skewX(${scrollVelocity * 0.05}deg)`;
        heroPortfolio.style.opacity = Math.min(1, Math.max(0, pOpacity));

        // Let the surrounding sub-text elegantly fade out
        heroExtras.forEach(el => {
            el.style.opacity = Math.max(0, fOpacity);
            el.style.transform = `translate3d(0, ${easePhase1 * -40}px, 0)`;
        });

        if (darkOverlay) {
            let overlayOpacity = 0;
            if (currentScrollY > 500 && currentScrollY <= 1000) {
                overlayOpacity = Math.pow(phase2Progress, 1.2) * 0.98;
            } else if (currentScrollY > 1000) {
                const phase3Progress = Math.min((currentScrollY - 1000) / 500, 1);
                overlayOpacity = 0.98 * (1 - phase3Progress);
            }
            darkOverlay.style.opacity = overlayOpacity;
        }
    }

    widgetData.forEach((data, index) => {
        if (!data.height || !data.isVisible) return;

        const widgetCenterY = (data.offsetTop - currentScrollY) + (data.height / 2);
        const distFromCenter = widgetCenterY - cy;
        const normalized = distFromCenter / (winH * 0.8);
        const clamped = Math.max(-1.5, Math.min(1.5, normalized));

        let sParallaxY = 0, sRotateX = 0, sRotateY = 0, sScale = 1, sTranslateX = 0;
        const absClamped = Math.abs(clamped);
        let sOpacity = 1 - (absClamped * absClamped * absClamped);

        // Individualized "Mass" and "Depth" based on bento index
        const itemMass = 1 + (index % 4) * 0.25;
        const velocityTilt = scrollVelocity * 0.015 * itemMass;
        const inertiaTilt = scrollInertia * 0.05 * itemMass;

        if (data.animType === 'slide-right') {
            sTranslateX = clamped * 150;
            sRotateX = clamped * -15 + velocityTilt;
            sScale = 1 - Math.abs(clamped) * 0.2;
            sParallaxY = clamped * 50;
        } else if (data.animType === 'slide-left') {
            sTranslateX = clamped * -150;
            sRotateX = clamped * -15 - velocityTilt;
            sScale = 1 - Math.abs(clamped) * 0.2;
            sParallaxY = clamped * 50;
        } else if (data.animType === 'zoom-out') {
            sScale = 1 + Math.abs(clamped) * 0.5 + Math.abs(scrollVelocity) * 0.0015;
            sParallaxY = clamped * 100;
        } else {
            sParallaxY = clamped * 150;
            sRotateX = clamped * -12 + velocityTilt + inertiaTilt;
            sScale = 1 - Math.abs(clamped) * 0.15;
        }

        const depth = 1 + (index % 5) * 0.4;
        let mX = ((globalMouseX - cx) / cx) * -20 * depth;
        let mY = ((globalMouseY - cy) / cy) * -20 * depth;
        let mRotX = ((globalMouseY - cy) / cy) * 4;
        let mRotY = ((globalMouseX - cx) / cx) * 4;
        let mTScale = 1;

        if (data.isHovered) {
            mRotX = data.hY * -15;
            mRotY = data.hX * 15;
            mY -= 20;
            mTScale = 1.05;
            data.el.style.zIndex = '30';
        } else {
            data.el.style.zIndex = '1';
        }

        // LERP PHYSICS with individualized ease (heavier elements lerp slower)
        const targetX = sTranslateX + mX;
        const targetY = sParallaxY + mY;
        const targetRotX = sRotateX + mRotX;
        const targetRotY = sRotateY + mRotY;
        const targetScale = sScale * mTScale;

        const baseEase = data.isHovered ? 0.15 : 0.06;
        const ease = baseEase / itemMass; 

        const dX = targetX - data.cX;
        const dY = targetY - data.cY;
        const dRotX = targetRotX - data.cRotX;
        const dRotY = targetRotY - data.cRotY;
        const dScale = targetScale - data.cScale;
        const targetOpacity = Math.max(0, sOpacity);
        const dOpacity = targetOpacity - data.cOpacity;

        if (Math.abs(dX) > 0.01 || Math.abs(dY) > 0.01 || Math.abs(dRotX) > 0.01 || Math.abs(dRotY) > 0.01 || Math.abs(dScale) > 0.0005 || Math.abs(dOpacity) > 0.002) {
            data.cX += dX * ease;
            data.cY += dY * ease;
            data.cRotX += dRotX * ease;
            data.cRotY += dRotY * ease;
            data.cScale += dScale * ease;
            data.cOpacity += dOpacity * 0.05;

            data.el.style.opacity = data.cOpacity.toFixed(4);
            data.el.style.transform = `perspective(2000px) translate3d(${data.cX.toFixed(3)}px, ${data.cY.toFixed(3)}px, 0) rotateX(${data.cRotX.toFixed(3)}deg) rotateY(${data.cRotY.toFixed(3)}deg) scale(${data.cScale.toFixed(4)})`;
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
        const isMobile = window.innerWidth < 768;
        const connectionDist = isMobile ? 70 : 120;
        const connectionDistSq = connectionDist * connectionDist;
        const step = isMobile ? 3 : 1; // Process fewer particles on mobile

        for (let i = 0; i < particles.length; i += step) {
            const p1 = particles[i];
            const dxM = mouse.x - p1.x;
            const dyM = mouse.y - p1.y;
            const distMouseSq = dxM * dxM + dyM * dyM;

            if (distMouseSq < rSq) {
                const distMouse = Math.sqrt(distMouseSq);
                pCtx.beginPath();
                pCtx.moveTo(p1.x, p1.y);
                pCtx.lineTo(mouse.x, mouse.y);
                const alphaMouse = (1 - (distMouse / mouse.r)) * 0.35;
                pCtx.strokeStyle = `rgba(255, 0, 255, ${alphaMouse})`;
                pCtx.lineWidth = 1.5;
                pCtx.stroke();

                for (let j = i + step; j < particles.length; j += step) {
                    const p2 = particles[j];
                    const dxM2 = mouse.x - p2.x;
                    const dyM2 = mouse.y - p2.y;
                    const distMouse2Sq = dxM2 * dxM2 + dyM2 * dyM2;

                    if (distMouse2Sq < rSq) {
                        const dx = p1.x - p2.x;
                        const dy = p1.y - p2.y;
                        const distSq = dx * dx + dy * dy;

                        if (distSq < connectionDistSq) {
                            const dist = Math.sqrt(distSq);
                            const distMouse2 = Math.sqrt(distMouse2Sq);
                            pCtx.beginPath();
                            pCtx.moveTo(p1.x, p1.y);
                            pCtx.lineTo(p2.x, p2.y);
                            const alpha = (1 - (dist / connectionDist)) * (1 - (distMouse2 / mouse.r)) * 0.45;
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
        
        // PERFORMANCE OPTIMIZATION: Dynamic stride based on device capability
        const isMobile = window.innerWidth < 768;
        const stride = isMobile ? 8 : 5; // Higher stride = fewer particles = better mobile FPS
        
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

            // Scroll Velocity Impact: Particles blow away based on scroll speed
            p.vy += scrollVelocity * 0.05;
            p.vx += (Math.random() - 0.5) * Math.abs(scrollVelocity) * 0.02;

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
        if (movingParticles.length > 0) {
            this.ctx.globalCompositeOperation = 'destination-out';
            this.ctx.fillStyle = 'rgba(0,0,0,1)';
            this.ctx.beginPath();
            for (let i = 0; i < movingParticles.length; i++) {
                this.ctx.rect(movingParticles[i].bx - 0.5, movingParticles[i].by - 0.5, 6, 6);
            }
            this.ctx.fill();

            // 3. Draw the flying sand grains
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
   11. PREMIUM LOADER & REVEAL ENGINE
   ══════════════════════════════════════════════════════ */
const loader = $('#ethereal-loader');

function hideLoader() {
    if (!loader || loader.classList.contains('loader-hidden')) return;
    
    loader.classList.add('loader-hidden');
    
    // Trigger staggered reveal of all animatable elements
    const anims = $$('[data-anim]');
    anims.forEach((el, i) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 400 + (i * 100));
    });

    setTimeout(() => {
        loader.style.display = 'none';
    }, 1200);
}

if (loader) {
    const startLoader = () => {
        // Fallback timeout to ensure loader ALWAYS disappears after 8 seconds max
        const fallback = setTimeout(hideLoader, 8000);
        
        document.fonts.ready.then(() => {
            // Wait for a minimum time for the cinematic sweep animation
            setTimeout(() => {
                clearTimeout(fallback);
                hideLoader();
            }, 5500);
        }).catch(() => {
            clearTimeout(fallback);
            hideLoader();
        });
    };

    if (document.readyState === 'complete') {
        startLoader();
    } else {
        window.addEventListener('load', startLoader);
    }
}

/* ── Magnetic Interaction ─────────────────────────── */
class MagneticButton {
    constructor(el) {
        this.el = el;
        this.strength = 40;
        this.pos = { x: 0, y: 0 };
        this.targetPos = { x: 0, y: 0 };
        this.init();
    }
    
    init() {
        this.el.addEventListener('mousemove', (e) => {
            const rect = this.el.getBoundingClientRect();
            const x = e.clientX - (rect.left + rect.width / 2);
            const y = e.clientY - (rect.top + rect.height / 2);
            this.targetPos.x = x * 0.4;
            this.targetPos.y = y * 0.4;
        });
        
        this.el.addEventListener('mouseleave', () => {
            this.targetPos.x = 0;
            this.targetPos.y = 0;
        });
        
        this.animate();
    }
    
    animate() {
        this.pos.x += (this.targetPos.x - this.pos.x) * 0.15;
        this.pos.y += (this.targetPos.y - this.pos.y) * 0.15;
        
        this.el.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0)`;
        requestAnimationFrame(this.animate.bind(this));
    }
}

// Apply magnetic effect to primary buttons
$$('.btn-primary, .btn-ghost, .nav-resume-btn, .bento-fab').forEach(btn => new MagneticButton(btn));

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

// Smooth anchor scroll with Lenis optimization
$$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = $(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, {
            offset: -80,
            duration: 1.5,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        });
    });
});

/* ── Cinematic Cursor ────────────────────────────────── */
class CinematicCursor {
    constructor() {
        this.cursor = document.createElement('div');
        this.cursor.className = 'cinematic-cursor';
        document.body.appendChild(this.cursor);
        
        this.cursorOuter = document.createElement('div');
        this.cursorOuter.className = 'cinematic-cursor-outer';
        document.body.appendChild(this.cursorOuter);
        
        this.pos = { x: 0, y: 0 };
        this.outerPos = { x: 0, y: 0 };
        this.targetPos = { x: 0, y: 0 };
        this.velocity = { x: 0, y: 0 };
        
        this.init();
    }
    
    init() {
        window.addEventListener('mousemove', (e) => {
            this.targetPos.x = e.clientX;
            this.targetPos.y = e.clientY;
        });
        
        this.animate();
        this.addInteractions();
    }
    
    animate() {
        // Precise dot follows immediately
        this.pos.x = this.targetPos.x;
        this.pos.y = this.targetPos.y;
        
        // Outer ring follows with fluid spring lag + stretch
        const lastX = this.outerPos.x;
        const lastY = this.outerPos.y;
        
        const speed = 0.12;
        this.outerPos.x += (this.targetPos.x - this.outerPos.x) * speed;
        this.outerPos.y += (this.targetPos.y - this.outerPos.y) * speed;
        
        const dx = this.outerPos.x - lastX;
        const dy = this.outerPos.y - lastY;
        const stretch = Math.sqrt(dx * dx + dy * dy) * 0.05;
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        
        this.cursor.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0)`;
        this.cursorOuter.style.transform = `translate3d(${this.outerPos.x}px, ${this.outerPos.y}px, 0) rotate(${angle}deg) scale(${1 + stretch}, ${1 - stretch * 0.5})`;
        
        requestAnimationFrame(this.animate.bind(this));
    }
    
    addInteractions() {
        const interactables = $$('a, button, .glass-widget, .proj-card, .magnetic-link');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => this.cursorOuter.classList.add('active'));
            el.addEventListener('mouseleave', () => this.cursorOuter.classList.remove('active'));
        });
    }
}

// ── INITIALIZE ──────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
    new CinematicCursor();

    const placeholders = {
        'card-ethereal-os': 'C:/Users/FAHAD MB123/.gemini/antigravity/brain/08de3b6f-99bd-481f-a40a-2c0ef2075dca/cinematic_hero_bg_1778835441076.png',
        'proj-nebula': 'C:/Users/FAHAD MB123/.gemini/antigravity/brain/08de3b6f-99bd-481f-a40a-2c0ef2075dca/project_thumbnail_1_1778835552210.png',
        'proj-lumina': 'C:/Users/FAHAD MB123/.gemini/antigravity/brain/08de3b6f-99bd-481f-a40a-2c0ef2075dca/project_thumbnail_2_1778835578612.png'
    };

    Object.entries(placeholders).forEach(([id, url]) => {
        const el = document.getElementById(id);
        if (el) el.style.backgroundImage = `url("${url}")`;
    });
});
