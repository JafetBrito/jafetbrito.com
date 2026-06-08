/* ==============================================
   JAFET BRITO — Portfolio Hub Script
   ============================================== */

// ---- STATE ----
let currentLang = 'es';

const texts = {
    es: {
        label: 'EN',
        name: 'Jafet Brito',
        title: 'Especialista en Cyberseguridad e Ingeniero de Software',
        portal: 'Portal de Enlaces',
        tools: 'Herramientas Organizadas',
        sites: 'Sitios Web Recién Realizados',
        blog: 'Blog & Publicaciones',
        gallery: 'Galería',
        cyber: 'Cyberseguridad',
        status: 'System Status: Óptimo. Encriptación de realidad activa. 🛡️',
        badge: 'Disponible para proyectos'
    },
    en: {
        label: 'ES',
        name: 'Jafet Brito',
        title: 'Cybersecurity Specialist & Software Engineer',
        portal: 'Link Portal',
        tools: 'Organized Tools',
        sites: 'Recently Built Websites',
        blog: 'Blog & Thoughts',
        gallery: 'Gallery',
        cyber: 'Cybersecurity',
        status: 'System Status: Optimal. Reality encryption active. 🛡️',
        badge: 'Available for projects'
    }
};

// ---- LOADER ----
const loaderMessages = [
    'Initializing systems...',
    'Encrypting reality...',
    'Loading portfolio...',
    'Deploying experience...',
    'System online.'
];

function runLoader() {
    const bar = document.getElementById('loader-bar');
    const text = document.getElementById('loader-text');
    const loader = document.getElementById('loader');
    let progress = 0;
    let msgIndex = 0;

    const interval = setInterval(() => {
        progress += Math.random() * 18 + 5;
        if (progress >= 100) progress = 100;

        bar.style.width = progress + '%';

        const newIndex = Math.floor((progress / 100) * loaderMessages.length);
        if (newIndex !== msgIndex && newIndex < loaderMessages.length) {
            msgIndex = newIndex;
            text.textContent = loaderMessages[msgIndex];
        }

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add('hidden');
                setTimeout(() => loader.remove(), 600);
                revealElements();
            }, 300);
        }
    }, 80);
}

// ---- CUSTOM CURSOR ----
function initCursor() {
    const dot = document.getElementById('cursor');
    const outline = document.getElementById('cursor-outline');
    if (!dot || !outline) return;

    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });

    // Smooth outline follow
    function animateOutline() {
        outlineX += (mouseX - outlineX) * 0.12;
        outlineY += (mouseY - outlineY) * 0.12;
        outline.style.left = outlineX + 'px';
        outline.style.top = outlineY + 'px';
        requestAnimationFrame(animateOutline);
    }
    animateOutline();

    // Hover effects on interactive elements
    const hoverables = document.querySelectorAll('a, button, .tilt-card, .cursor-pointer');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => outline.classList.add('hover'));
        el.addEventListener('mouseleave', () => outline.classList.remove('hover'));
    });
}

// ---- THREE.JS PARTICLE BACKGROUND ----
function initThreeJS() {
    if (typeof THREE === 'undefined') return;

    const canvas = document.getElementById('three-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 4;

    // Particle geometry
    const count = 1800;
    const positions = new Float32Array(count * 3);
    const velocities = [];

    for (let i = 0; i < count; i++) {
        positions[i * 3]     = (Math.random() - 0.5) * 12;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
        velocities.push({
            x: (Math.random() - 0.5) * 0.002,
            y: (Math.random() - 0.5) * 0.002,
            z: (Math.random() - 0.5) * 0.001
        });
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        size: 0.025,
        color: 0x00f3ff,
        transparent: true,
        opacity: 0.6,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Second layer — purple
    const count2 = 600;
    const pos2 = new Float32Array(count2 * 3);
    for (let i = 0; i < count2; i++) {
        pos2[i * 3]     = (Math.random() - 0.5) * 14;
        pos2[i * 3 + 1] = (Math.random() - 0.5) * 12;
        pos2[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const geo2 = new THREE.BufferGeometry();
    geo2.setAttribute('position', new THREE.BufferAttribute(pos2, 3));
    const mat2 = new THREE.PointsMaterial({
        size: 0.04,
        color: 0xbc13fe,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    const particles2 = new THREE.Points(geo2, mat2);
    scene.add(particles2);

    // Mouse parallax
    let targetX = 0, targetY = 0;
    document.addEventListener('mousemove', (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.5;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.3;
    });

    // Animate
    let frame = 0;
    function animate() {
        requestAnimationFrame(animate);
        frame++;

        // Float particles
        const pos = particles.geometry.attributes.position.array;
        for (let i = 0; i < count; i++) {
            pos[i * 3]     += velocities[i].x;
            pos[i * 3 + 1] += velocities[i].y;
            pos[i * 3 + 2] += velocities[i].z;

            // Wrap around bounds
            if (pos[i * 3]     > 6)  pos[i * 3]     = -6;
            if (pos[i * 3]     < -6) pos[i * 3]     =  6;
            if (pos[i * 3 + 1] > 5)  pos[i * 3 + 1] = -5;
            if (pos[i * 3 + 1] < -5) pos[i * 3 + 1] =  5;
        }
        particles.geometry.attributes.position.needsUpdate = true;

        // Gentle rotation
        particles.rotation.y += 0.0003;
        particles2.rotation.y -= 0.0002;
        particles2.rotation.x += 0.0001;

        // Mouse parallax
        camera.position.x += (targetX - camera.position.x) * 0.04;
        camera.position.y += (-targetY - camera.position.y) * 0.04;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Light mode: mute colors
    function updateColors() {
        const isLight = document.documentElement.classList.contains('light');
        material.opacity = isLight ? 0.15 : 0.6;
        mat2.opacity = isLight ? 0.08 : 0.35;
    }

    const themeObserver = new MutationObserver(updateColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
}

// ---- 3D TILT ON CARDS ----
function initTilt() {
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(600px) rotateY(0deg) rotateX(0deg) scale(1)';
        });
    });
}

// ---- MAGNETIC BUTTONS ----
function initMagnetic() {
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.35;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
            btn.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0,0) scale(1)';
        });
    });
}

// ---- SCROLL REVEAL ----
function revealElements() {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    els.forEach(el => observer.observe(el));
}

// ---- TYPING EFFECT ----
let typingTimeout1, typingTimeout2;

function typeWriter(elementId, text, speed, onComplete) {
    let i = 0;
    const el = document.getElementById(elementId);
    if (!el) return;
    el.innerHTML = '';

    function type() {
        if (i < text.length) {
            el.innerHTML += text.charAt(i++);
            const t = elementId === 'type-name' ? typingTimeout1 : typingTimeout2;
            if (elementId === 'type-name') typingTimeout1 = setTimeout(type, speed);
            else typingTimeout2 = setTimeout(type, speed);
        } else if (onComplete) {
            onComplete();
        }
    }
    type();
}

function typeTexts() {
    clearTimeout(typingTimeout1);
    clearTimeout(typingTimeout2);
    const nameEl = document.getElementById('type-name');
    if (nameEl) nameEl.classList.add('typing-cursor');

    typeWriter('type-name', texts[currentLang].name, 90, () => {
        const nameEl = document.getElementById('type-name');
        if (nameEl) nameEl.classList.remove('typing-cursor');
        typeWriter('type-title', '> ' + texts[currentLang].title, 35);
    });
}

// ---- THEME ----
function initTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (!prefersDark) {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
    }
    updateThemeIcon();
}

function toggleTheme() {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        html.classList.add('light');
    } else {
        html.classList.remove('light');
        html.classList.add('dark');
    }
    updateThemeIcon();
}

function updateThemeIcon() {
    const isLight = document.documentElement.classList.contains('light');
    const sun = document.getElementById('icon-sun');
    const moon = document.getElementById('icon-moon');
    if (sun) sun.classList.toggle('hidden', !isLight);
    if (moon) moon.classList.toggle('hidden', isLight);
}

// ---- LANGUAGE ----
function toggleLanguage() {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    const data = texts[currentLang];

    document.getElementById('lang-label').textContent = data.label;
    document.getElementById('sec-portal').textContent = data.portal;
    document.getElementById('sec-tools').textContent = data.tools;
    document.getElementById('sec-sites').textContent = data.sites;
    document.getElementById('sec-blog').textContent = data.blog;
    document.getElementById('sec-gallery').textContent = data.gallery;
    document.getElementById('link-cyber').textContent = data.cyber;
    document.getElementById('status-content').textContent = data.status;
    document.getElementById('status-badge').textContent = data.badge;

    typeTexts();
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
    runLoader();
    initTheme();
    initCursor();
    initThreeJS();
    initTilt();
    initMagnetic();
    typeTexts();
});
