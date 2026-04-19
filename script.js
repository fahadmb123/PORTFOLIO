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
        let sOpacity = 1 - Math.pow(Math.abs(clamped), 3.5);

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
        data.cX += (targetX - data.cX) * ease;
        data.cY += (targetY - data.cY) * ease;
        data.cRotX += (targetRotX - data.cRotX) * ease;
        data.cRotY += (targetRotY - data.cRotY) * ease;
        data.cScale += (targetScale - data.cScale) * ease;
        data.cOpacity += (Math.max(0, sOpacity) - data.cOpacity) * 0.12;

        // Apply pure 3D hardware accelerated transform safely
        data.el.style.transition = 'border-color 0.3s ease, box-shadow 0.35s ease';
        data.el.style.opacity = data.cOpacity;
        data.el.style.transform = `perspective(1200px) translate3d(${data.cX}px, ${data.cY}px, 0) rotateX(${data.cRotX}deg) rotateY(${data.cRotY}deg) scale(${data.cScale})`;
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
    const orbColors = [
        ['rgba(240, 150, 30, 0.60)', 'rgba(240, 150, 30, 0)'],   // Deep Gold
        ['rgba(30, 75, 230, 0.50)', 'rgba(30, 75, 230, 0)'],     // Deep Blue
        ['rgba(210, 30, 60, 0.45)', 'rgba(210, 30, 60, 0)']      // Deep Crimson
    ];
    bgOrbs.length = 0;
    orbColors.forEach(c => {
        const oc = document.createElement('canvas');
        // Low resolution buffer for massive performance; gradients scale up effortlessly
        oc.width = 300; oc.height = 300; 
        const oCtx = oc.getContext('2d', { willReadFrequently: false });
        const g = oCtx.createRadialGradient(150, 150, 0, 150, 150, 150);
        g.addColorStop(0, c[0]);
        g.addColorStop(1, c[1]);
        oCtx.fillStyle = g;
        oCtx.fillRect(0, 0, 300, 300);
        bgOrbs.push(oc);
    });
}
initCachedOrbs();

function resize() {
    // Huge performance gain: calculate ambient rendering at 25% resolution then up-scale via CSS
    canvas.width = window.innerWidth * 0.25;
    canvas.height = window.innerHeight * 0.25;
    
    // Draw particles at full resolution to keep them crisp
    pCanvas.width = window.innerWidth;
    pCanvas.height = window.innerHeight;
    initParticles();
}

function drawBackground() {
    const w = canvas.width, h = canvas.height;
    // Fill background with a darker warm stone base
    ctx.fillStyle = '#e5e1da';
    ctx.fillRect(0, 0, w, h);

    // Scroll-driven phase for intense color shifting (scrubs through color mixes like a DJ)
    const scrollPhase = currentScrollY * 0.0015; 
    const timePhase = t * 0.0004; // Gentle ambient breathing

    // Deep orbit mathematical mixing leveraging both ambient time and physical scroll force
    const shiftX1 = Math.sin(timePhase + scrollPhase) * (w * 0.4);
    const shiftY1 = Math.cos(timePhase + scrollPhase) * (h * 0.4);
    
    // Blue orb moves at inverse speed, creating massive color collisions on scroll
    const shiftX2 = Math.cos(timePhase * 1.2 + 1 - scrollPhase * 1.5) * (w * 0.35);
    const shiftY2 = Math.sin(timePhase * 0.8 + 2 - scrollPhase * 0.8) * (h * 0.35);
    
    // Crimson acts as the chaotic variable
    const shiftX3 = Math.sin(timePhase * 0.9 + 3 + scrollPhase * 2) * (w * 0.3);
    const shiftY3 = Math.cos(timePhase * 1.1 + 4 + scrollPhase * 1.3) * (h * 0.35);

    // Massive scaling so the gradients act like a unified mesh
    const orbScale = Math.max(w, h) * 1.8; // Further increased size for smoother blending across entire viewport
    const offset = orbScale / 2;
    
    // Use multiply blending for richer, darker intersections on white
    ctx.globalCompositeOperation = 'multiply';

    if (bgOrbs.length === 3) {
        // Gold (Top Right)
        ctx.drawImage(bgOrbs[0], (w * 0.7) + shiftX1 - offset, (h * 0.2) + shiftY1 - offset, orbScale, orbScale);
        // Blue (Bottom Left)
        ctx.drawImage(bgOrbs[1], (w * 0.2) + shiftX2 - offset, (h * 0.8) + shiftY2 - offset, orbScale, orbScale);
        // Red (Center / Offset)
        ctx.drawImage(bgOrbs[2], (w * 0.5) + shiftX3 - offset, (h * 0.5) + shiftY3 - offset, orbScale, orbScale);
    }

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
    'rgba(240, 150, 30, 0.65)',   // Deep Gold
    'rgba(30, 75, 230, 0.60)',    // Sapphire Blue
    'rgba(210, 30, 60, 0.55)',    // Deep Crimson
    'rgba(255, 180, 50, 0.50)',   // Bright Gold
    'rgba(50, 30, 160, 0.45)',    // Deep Purple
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
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < mouse.r) {
                const force = Math.pow((mouse.r - dist) / mouse.r, 1.5);
                const angle = Math.atan2(dy, dx);
                
                this.vx -= Math.cos(angle) * force * (this.density * 0.7);
                this.vy -= Math.sin(angle) * force * (this.density * 0.7);
                
                this.vx -= Math.cos(angle + Math.PI/2) * force * (this.density * 0.5);
                this.vy -= Math.sin(angle + Math.PI/2) * force * (this.density * 0.5);
                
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
    // Lowered density cap from 200 to 75 to eliminate O(N^2) math stutter on low-end devices
    const count = Math.min(Math.floor((pCanvas.width * pCanvas.height) / 20000), 75);
    for (let i = 0; i < count; i++) particles.push(new Particle());
}

function animateParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    pCtx.globalCompositeOperation = 'multiply';

    // Draw and update dots
    particles.forEach(p => { p.update(); p.draw(); });

    // Magnetic constellation network
    if (mouse.x !== undefined) {
        for (let i = 0; i < particles.length; i++) {
            const p1 = particles[i];
            const dxMouse = mouse.x - p1.x;
            const dyMouse = mouse.y - p1.y;
            const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

            if (distMouse < mouse.r) {
                pCtx.beginPath();
                pCtx.moveTo(p1.x, p1.y);
                pCtx.lineTo(mouse.x, mouse.y);
                const alphaMouse = (1 - (distMouse / mouse.r)) * 0.35;
                // Rich Gold for primary mouse constellation lines
                pCtx.strokeStyle = `rgba(240, 150, 30, ${alphaMouse})`;
                pCtx.lineWidth = 1.5;
                pCtx.stroke();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        const distMouse2 = Math.sqrt(Math.pow(mouse.x - p2.x, 2) + Math.pow(mouse.y - p2.y, 2));
                        if (distMouse2 < mouse.r) {
                            pCtx.beginPath();
                            pCtx.moveTo(p1.x, p1.y);
                            pCtx.lineTo(p2.x, p2.y);
                            const alpha = (1 - (dist / 120)) * (1 - (distMouse / mouse.r)) * 0.45;
                            // Deep Crimson / Purple for internode web
                            pCtx.strokeStyle = `rgba(210, 30, 80, ${alpha})`;
                            pCtx.stroke();
                        }
                    }
                }
            }
        }
    }

    pCtx.globalCompositeOperation = 'source-over';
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
    for (let i=0; i<450; i++) {
        stars.push({
            x: Math.random() * 3000 - 1500,
            y: Math.random() * 3000 - 1500,
            z: Math.random() * 2000 + 10 // avoid exactly 0
        });
    }
}
initWarp();

function animateWarp() {
    if (!wCtx) return;
    if (warpCanvas.width !== window.innerWidth || warpCanvas.height !== window.innerHeight) {
        warpCanvas.width = window.innerWidth;
        warpCanvas.height = window.innerHeight;
    }
    const w = warpCanvas.width;
    const h = warpCanvas.height;

    // Draw deeply colored shifting portal gradient
    let grad = wCtx.createRadialGradient(w/2, h/2, 0, w/2, h/2, w * 0.7);
    grad.addColorStop(0, '#10162a');
    grad.addColorStop(1, '#020408');
    wCtx.fillStyle = grad;
    wCtx.fillRect(0, 0, w, h);

    const cx = w/2;
    const cy = h/2;
    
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
   10. BOOT
══════════════════════════════════════════════════════ */
window.addEventListener('resize', resize, { passive: true });
resize();
drawBackground();
animateParticles();
animateWarp();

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
