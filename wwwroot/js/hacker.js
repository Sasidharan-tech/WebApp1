/* =============================================
   HACKER PORTFOLIO — hacker.js
   ============================================= */

/* ---- Custom Cursor — Sniper Scope ---- */
(function () {
    const scope = document.getElementById('cursor-scope');
    if (!scope) return;

    document.addEventListener('mousemove', e => {
        scope.style.left = e.clientX + 'px';
        scope.style.top  = e.clientY + 'px';
    }, { passive: true });

    const hoverEls = 'a, button, input, textarea, .btn-hack, .project-card, .cert-card, .nav-links a, .contact-item';
    document.querySelectorAll(hoverEls).forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
    document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-click'));

    document.addEventListener('mouseleave', () => { scope.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { scope.style.opacity = ''; });
})();


/* ---- Page Loader ---- */
(function () {
    const loader   = document.getElementById('page-loader');
    const fill     = loader && loader.querySelector('.loader-fill');
    const pctEl    = document.getElementById('loader-pct');
    const statusEl = document.getElementById('loader-status');
    if (!loader) return;

    document.body.classList.add('loading');

    const steps = [
        { pct: 15,  msg: 'Loading kernel modules...' },
        { pct: 32,  msg: 'Mounting file systems...' },
        { pct: 48,  msg: 'Initializing matrix rain...' },
        { pct: 63,  msg: 'Decrypting portfolio data...' },
        { pct: 79,  msg: 'Compiling skill tree...' },
        { pct: 91,  msg: 'Establishing secure connection...' },
        { pct: 100, msg: 'Access granted. Welcome.' },
    ];

    let current = 0;
    function tick() {
        if (current >= steps.length) return;
        const { pct, msg } = steps[current++];
        if (fill)     fill.style.width   = pct + '%';
        if (pctEl)    pctEl.textContent  = pct + '%';
        if (statusEl) statusEl.textContent = msg;
        if (pct < 100) {
            setTimeout(tick, 180 + Math.random() * 220);
        } else {
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.classList.remove('loading');
            }, 520);
        }
    }
    tick();
})();

/* ---- Matrix Rain ---- */
(function () {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノABCDEFGHIJKLMNOPQRSTUVWXYZ<>{}[]()#$%&@!?';
    const fontSize = 14;
    let cols, drops;

    function resize() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
        cols  = Math.floor(canvas.width / fontSize);
        drops = Array(cols).fill(1);
    }

    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#00ff41';
        ctx.font = fontSize + 'px Fira Code, monospace';

        for (let i = 0; i < drops.length; i++) {
            const char = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(char, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    resize();
    window.addEventListener('resize', resize);
    setInterval(draw, 45);
})();


/* ---- Typewriter Effect ---- */
(function () {
    const el = document.getElementById('typewriter');
    if (!el) return;

    const roles = [
        'Full Stack Developer',
        'Python Developer',
        'M.Sc. CS @ Periyar University',
        'Flask & React Developer',
        'Open Source Contributor',
        'Problem Solver 🚀'
    ];

    let roleIdx = 0, charIdx = 0, deleting = false;

    function type() {
        const current = roles[roleIdx];
        if (!deleting) {
            el.textContent = current.substring(0, charIdx + 1);
            charIdx++;
            if (charIdx === current.length) {
                deleting = true;
                setTimeout(type, 1800);
                return;
            }
        } else {
            el.textContent = current.substring(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                deleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
            }
        }
        setTimeout(type, deleting ? 45 : 85);
    }

    type();
})();


/* ---- Skill Bars on Scroll ---- */
(function () {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-fill').forEach(bar => observer.observe(bar));
})();


/* ---- Fade-in on Scroll ---- */
(function () {
    const sections = document.querySelectorAll('.section, .hero-content, .hero-ascii');
    sections.forEach(el => el.classList.add('fade-in'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(el => observer.observe(el));
})();


/* ---- Mobile Nav Toggle ---- */
(function () {
    const toggle = document.getElementById('navToggle');
    const links  = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => links.classList.toggle('open'));

    links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => links.classList.remove('open'));
    });
})();


/* ---- Contact Form ---- */
function sendMessage(e) {
    e.preventDefault();
    const status = document.getElementById('form-status');
    status.textContent = '> Sending...';
    setTimeout(() => {
        status.textContent = '> Message transmitted successfully. ✓';
        e.target.reset();
        setTimeout(() => { status.textContent = ''; }, 4000);
    }, 1200);
}


/* ---- Active Nav Highlight on Scroll ---- */
(function () {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 120) {
                current = sec.getAttribute('id');
            }
        });
        navLinks.forEach(a => {
            a.style.color = a.getAttribute('href') === '#' + current ? 'var(--green)' : '';
        });
    }, { passive: true });
})();


/* ---- Counter Animation for Stats ---- */
(function () {
    const stats = document.querySelectorAll('.stat-num');
    if (!stats.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const raw = el.textContent.trim();
            const num = parseInt(raw);
            if (isNaN(num)) return;
            const suffix = raw.replace(String(num), '');
            let start = 0;
            const duration = 1000;
            const interval = Math.ceil(duration / num);
            el.textContent = '0' + suffix;
            const timer = setInterval(() => {
                start++;
                el.textContent = start + suffix;
                if (start >= num) {
                    clearInterval(timer);
                    el.classList.add('popped');
                    setTimeout(() => el.classList.remove('popped'), 500);
                }
            }, interval);
            // Animate stat labels
            const row = el.closest('.stats-row');
            if (row) row.classList.add('animated');
            observer.unobserve(el);
        });
    }, { threshold: 0.6 });

    stats.forEach(el => observer.observe(el));
})();


/* ---- Staggered Card Entrance ---- */
(function () {
    const grids = document.querySelectorAll('.projects-grid, .certs-grid, .skills-categories');
    grids.forEach(grid => {
        Array.from(grid.children).forEach((card, i) => {
            card.style.setProperty('--i', i);
            card.classList.add('card-stagger');
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.card-stagger').forEach(el => observer.observe(el));
})();


/* ---- 3D Tilt on Project & Cert Cards ---- */
(function () {
    document.querySelectorAll('.project-card, .cert-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const { left, top, width, height } = card.getBoundingClientRect();
            const x = e.clientX - left;
            const y = e.clientY - top;
            const rotY =  ((x / width)  - 0.5) * 12;
            const rotX = -((y / height) - 0.5) *  8;
            card.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
})();


/* ---- Terminal Line-by-Line Reveal ---- */
(function () {
    const body = document.querySelector('.terminal-body');
    if (!body) return;
    const lines = Array.from(body.querySelectorAll('p'));
    lines.forEach(line => line.classList.add('t-line'));

    const observer = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        lines.forEach((line, i) => setTimeout(() => line.classList.add('revealed'), i * 130));
        observer.disconnect();
    }, { threshold: 0.25 });

    observer.observe(body);
})();


/* ---- Floating Hex Particles in Hero ---- */
(function () {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const container = document.createElement('div');
    container.id = 'hero-particles';
    hero.prepend(container);

    const hexChars = '0123456789ABCDEF';
    const rand = n => Math.random() * n;

    for (let i = 0; i < 30; i++) {
        const span = document.createElement('span');
        const hex = Array.from({ length: 2 }, () => hexChars[Math.floor(rand(16))]).join('');
        span.textContent = '0x' + hex;
        Object.assign(span.style, {
            position:   'absolute',
            left:       rand(100) + '%',
            top:        rand(100) + '%',
            fontSize:   (0.5 + rand(0.45)) + 'rem',
            color:      'var(--green)',
            opacity:    (0.04 + rand(0.1)).toFixed(2),
            animation:  `floatUp ${5 + rand(9)}s linear ${rand(7)}s infinite`,
            pointerEvents: 'none',
            userSelect: 'none',
            fontFamily: 'var(--font)',
        });
        container.appendChild(span);
    }
})();


/* ---- Background Particles + Code Chars with Cursor Repulsion ---- */
(function () {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = canvas.width  = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    /* Track cursor */
    const mouse = { x: -9999, y: -9999 };
    document.addEventListener('mousemove', e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });
    document.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

    const REPULSE_RADIUS = 130;
    const REPULSE_FORCE  = 6;

    const codePool = '01{}[]<>()#$%@!?=+*&|^~;:/\\0123456789ABCDEFabcdef_=><=!==';

    function rand(min, max) { return min + Math.random() * (max - min); }

    const particles = [];

    /* --- Code-char particles --- */
    for (let i = 0; i < 45; i++) {
        particles.push({
            kind : 'char',
            x    : rand(0, W),
            y    : rand(0, H),
            vx   : rand(-0.3, 0.3),
            vy   : rand(-0.3, 0.3),
            char : codePool[Math.floor(Math.random() * codePool.length)],
            size : rand(10, 20),
            alpha: rand(0.08, 0.35),
            ttl  : Math.floor(rand(60, 200)),  /* frames until char changes */
        });
    }

    function animate() {
        ctx.clearRect(0, 0, W, H);

        particles.forEach(p => {
            /* Natural drift */
            p.x += p.vx;
            p.y += p.vy;

            /* Wrap-around */
            if (p.x < -30) p.x = W + 30;
            if (p.x > W + 30) p.x = -30;
            if (p.y < -30) p.y = H + 30;
            if (p.y > H + 30) p.y = -30;

            /* Cursor repulsion */
            const dx   = p.x - mouse.x;
            const dy   = p.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < REPULSE_RADIUS && dist > 0.5) {
                const strength = (REPULSE_RADIUS - dist) / REPULSE_RADIUS * REPULSE_FORCE;
                p.x += (dx / dist) * strength;
                p.y += (dy / dist) * strength;
            }

            /* Draw */
            /* Occasionally swap character for shimmer effect */
            p.ttl--;
            if (p.ttl <= 0) {
                p.char = codePool[Math.floor(Math.random() * codePool.length)];
                p.ttl  = Math.floor(rand(60, 200));
            }
            ctx.font      = `${p.size}px Fira Code, monospace`;
            ctx.fillStyle = `rgba(0,255,65,${p.alpha})`;
            ctx.fillText(p.char, p.x, p.y);
        });

        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
    });

    animate();
})();


/* ---- Experience Cards Staggered Fade ---- */
(function () {
    const cards = document.querySelectorAll('.exp-card');
    cards.forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(-20px)';
        card.style.transition = `opacity 0.5s ease ${i * 0.18}s, transform 0.5s ease ${i * 0.18}s`;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'none';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    cards.forEach(el => observer.observe(el));
})();
