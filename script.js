// Main JavaScript for Enhanced Visual Effects
document.addEventListener('DOMContentLoaded', function() {
    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger, TextPlugin);

    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: false,
        mirror: true,
        offset: 100
    });

    // Initialize Custom Particles (only if not already initialized)
    if (!document.querySelector('canvas[style*="position: fixed"]')) {
        createParticleBackground();
    }

    // Show Welcome Toast
    setTimeout(() => {
        showToast('Welcome to RailRise Transportation!', 'info');
    }, 1500);

    // Loading Screen Animation
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingProgress = document.querySelector('.loading-progress');
    const loadingStatus = document.querySelector('.loading-status');
    const progressFill = document.querySelector('.progress-fill');
    const chars = document.querySelectorAll('.char');
    
    // Animate characters
    chars.forEach((char, index) => {
        setTimeout(() => {
            char.style.animation = 'charAppear 0.5s forwards';
        }, index * 100);
    });
    
    // Simulate loading process
    const loadingPhases = [
        { progress: 20, text: "Initializing systems..." },
        { progress: 40, text: "Loading 3D models..." },
        { progress: 60, text: "Building interface..." },
        { progress: 80, text: "Connecting to database..." },
        { progress: 100, text: "Launching application..." }
    ];
    
    let currentPhase = 0;
    const loadingInterval = setInterval(() => {
        if (currentPhase < loadingPhases.length) {
            const phase = loadingPhases[currentPhase];
            progressFill.style.width = `${phase.progress}%`;
            loadingStatus.textContent = phase.text;
            currentPhase++;
        } else {
            clearInterval(loadingInterval);
            
            // Fade out loading screen
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    
                    // Start GSAP animations
                    initGSAPAnimations();
                    // Refresh ScrollTrigger to ensure positions are correct after loading screen removal
                    ScrollTrigger.refresh();
                }, 500);
            }, 500);
        }
    }, 600);

    // GSAP Animations
    function initGSAPAnimations() {
        // Hero title animation
        gsap.from('.hero-title .word', {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.3,
            ease: "power3.out"
        });
        
        // Ensure project cards are visible before animating
        gsap.set('.project-card-3d', {
            visibility: 'visible',
            display: 'block'
        });

        // Typewriter effect
        const typewriterText = "Revolutionizing rail transportation with AI-powered infrastructure solutions and sustainable technology.";
        const typewriterElement = document.getElementById('typewriter');
        let charIndex = 0;
        
        function typeWriter() {
            if (charIndex < typewriterText.length) {
                typewriterElement.textContent += typewriterText.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 50);
            }
        }
        
        setTimeout(typeWriter, 1500);

        // Animated stats counting
        gsap.to('#stat1', {
            textContent: 147,
            duration: 2,
            ease: "power2.out",
            snap: { textContent: 1 },
            stagger: 1
        });

        gsap.to('#stat2', {
            textContent: 36,
            duration: 2,
            ease: "power2.out",
            snap: { textContent: 1 },
            delay: 0.5
        });

        gsap.to('#stat3', {
            textContent: 85,
            duration: 2,
            ease: "power2.out",
            snap: { textContent: 1 },
            delay: 1,
            onUpdate: function() {
                document.getElementById('stat3').textContent = Math.floor(this.targets()[0].textContent) + '%';
            }
        });

        // 3D Train animation
        gsap.to('.train-3d', {
            rotationY: 360,
            duration: 20,
            repeat: -1,
            ease: "none"
        });

        // Parallax effect
        gsap.to('.layer-1', {
            y: '+=50',
            duration: 20,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        gsap.to('.layer-2', {
            x: '+=100',
            duration: 30,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Scroll-triggered animations - Fixed to ensure cards are visible
        gsap.utils.toArray('.project-card-3d').forEach((card, i) => {
            // Set initial state but ensure visibility
            gsap.set(card, { 
                y: 100, 
                opacity: 0.3,  // Changed from 0 to 0.3 to ensure visibility
                rotationY: -30,
                visibility: 'visible',
                display: 'block'
            });
            
            gsap.to(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 80%",
                    end: "top 20%",
                    scrub: 1,
                    markers: false,
                    toggleActions: "play none none reverse"
                },
                y: 0,
                opacity: 1,
                rotationY: 0,
                duration: 1,
                delay: i * 0.2,
                ease: "power2.out"
            });
        });

        // Timeline animation
        gsap.from('.timeline-item', {
            scrollTrigger: {
                trigger: '.timeline-3d',
                start: "top 70%",
                toggleActions: "play none none reverse"
            },
            scale: 0,
            opacity: 0,
            duration: 0.5,
            stagger: 0.3,
            ease: "back.out(1.7)"
        });
    }

    // Interactive 3D Card Tilt
    VanillaTilt.init(document.querySelectorAll('.company-card-3d'), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.5
    });

    // Custom Cursor
    const cursorDot = document.createElement('div');
    const cursorOutline = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    cursorOutline.className = 'cursor-outline';
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorOutline);

    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;
    let outlineX = 0;
    let outlineY = 0;
    let isPointer = false;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Check if element is interactive
        const target = e.target;
        isPointer = window.getComputedStyle(target).cursor === 'pointer' ||
                   target.tagName === 'BUTTON' ||
                   target.tagName === 'A';
    });

    function animateCursor() {
        // Dot follows instantly
        dotX += (mouseX - dotX) * 0.7;
        dotY += (mouseY - dotY) * 0.7;
        
        // Outline follows with delay
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;
        
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';
        
        // Adjust for interactive elements
        if (isPointer) {
            cursorDot.style.width = '16px';
            cursorDot.style.height = '16px';
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.borderColor = '#ff00ff';
        } else {
            cursorDot.style.width = '8px';
            cursorDot.style.height = '8px';
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.borderColor = '#00ffff';
        }
        
        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Particle Button Effects
    document.querySelectorAll('.btn-hero').forEach(btn => {
        btn.addEventListener('mouseenter', (e) => {
            const rect = btn.getBoundingClientRect();
            const particles = 10;
            
            for (let i = 0; i < particles; i++) {
                const particle = document.createElement('div');
                particle.className = 'btn-particle';
                particle.style.setProperty('--tx', `${(Math.random() - 0.5) * 100}px`);
                particle.style.setProperty('--ty', `${(Math.random() - 0.5) * 100}px`);
                btn.appendChild(particle);
                
                setTimeout(() => particle.remove(), 600);
            }
        });
    });

    // Interactive Map Drawing
    function drawMap() {
        const mapBase = document.querySelector('.map-base');
        const ctx = createCanvas(mapBase);
        
        if (!ctx) return;
        
        const width = mapBase.offsetWidth;
        const height = mapBase.offsetHeight;
        
        // Draw railway network
        const stations = [
            { x: width * 0.2, y: height * 0.3, name: "Valenzuela" },
            { x: width * 0.4, y: height * 0.5, name: "Quezon City" },
            { x: width * 0.6, y: height * 0.4, name: "Makati" },
            { x: width * 0.8, y: height * 0.6, name: "Pasay" }
        ];
        
        function animate() {
            ctx.clearRect(0, 0, width, height);
            
            // Draw connections
            ctx.strokeStyle = '#00ffff';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            
            for (let i = 0; i < stations.length - 1; i++) {
                ctx.beginPath();
                ctx.moveTo(stations[i].x, stations[i].y);
                ctx.lineTo(stations[i + 1].x, stations[i + 1].y);
                ctx.stroke();
                
                // Animated train
                const progress = (Date.now() * 0.001) % 1;
                const x = stations[i].x + (stations[i + 1].x - stations[i].x) * progress;
                const y = stations[i].y + (stations[i + 1].y - stations[i].y) * progress;
                
                ctx.fillStyle = '#ff00ff';
                ctx.beginPath();
                ctx.arc(x, y, 8, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 15;
                ctx.shadowColor = '#ff00ff';
            }
            
            // Draw stations
            stations.forEach(station => {
                ctx.fillStyle = '#00ffff';
                ctx.beginPath();
                ctx.arc(station.x, station.y, 6, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#00ffff';
                
                // Station labels
                ctx.fillStyle = '#ffffff';
                ctx.font = '12px Orbitron';
                ctx.textAlign = 'center';
                ctx.fillText(station.name, station.x, station.y - 15);
            });
            
            requestAnimationFrame(animate);
        }
        
        animate();
    }

    function createCanvas(container) {
        const canvas = document.createElement('canvas');
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        container.appendChild(canvas);
        
        return canvas.getContext('2d');
    }

    // Initialize map when section is in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                drawMap();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const mapSection = document.getElementById('interactiveMap');
    if (mapSection) {
        observer.observe(mapSection);
    }

    // Collapse Panel Interactions
    const collapsePanel = document.getElementById('navbarToggleExternalContent');
    const toggleBtn = document.querySelector('[data-bs-target="#navbarToggleExternalContent"]');
    
    if (collapsePanel && toggleBtn) {
        // Add panel animations
        collapsePanel.addEventListener('show.bs.collapse', () => {
            gsap.from('.panel-container', {
                y: -100,
                opacity: 0,
                duration: 0.5,
                ease: "power3.out"
            });
            
            // Animate menu items
            gsap.from('.menu-item', {
                x: -50,
                opacity: 0,
                duration: 0.5,
                stagger: 0.1,
                delay: 0.2
            });
        });
        
        // Update toggle button state
        collapsePanel.addEventListener('shown.bs.collapse', () => {
            toggleBtn.classList.add('active');
        });
        
        collapsePanel.addEventListener('hidden.bs.collapse', () => {
            toggleBtn.classList.remove('active');
        });
    }

    // Progress Bar Animation
    document.querySelectorAll('.progress[data-progress]').forEach(progress => {
        const value = progress.getAttribute('data-progress');
        const bar = progress.querySelector('.progress-bar') || progress;
        
        setTimeout(() => {
            bar.style.width = `${value}%`;
        }, 1000);
    });

    // Sound Effects (optional)
    const sounds = {
        hover: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3'),
        click: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-plastic-bubble-click-1124.mp3')
    };

    // Add sound to interactive elements
    document.querySelectorAll('button, .nav-item-3d, .project-card-3d').forEach(el => {
        el.addEventListener('mouseenter', () => {
            sounds.hover.currentTime = 0;
            sounds.hover.play();
        });
        
        el.addEventListener('click', () => {
            sounds.click.currentTime = 0;
            sounds.click.play();
        });
    });

    // Real-time Clock
    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        const clockElement = document.getElementById('liveClock');
        if (clockElement) {
            clockElement.textContent = timeString;
        }
    }
    
    setInterval(updateClock, 1000);
    updateClock();

    // Dynamic Background Color Shift
    function shiftBackground() {
        const hue = (Date.now() * 0.001) % 360;
        document.documentElement.style.setProperty('--accent', `hsl(${hue}, 100%, 50%)`);
        document.documentElement.style.setProperty('--accent-glow', `hsla(${hue}, 100%, 50%, 0.3)`);
    }
    
    setInterval(shiftBackground, 10000);

    // Scroll Progress Indicator (Using particle.js logic mostly, but keep simple)
    // The previous code had a loading-bar. effects.css has progress-bar.
    // I'll keep the existing one but rename class if needed, or use effects.css style.
    // effects.css uses .progress-bar fixed top.
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar'; // Changed from loading-bar to match effects.css
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
        // Toggle info panel with 'i'
        if (e.key === 'i' || e.key === 'I') {
            e.preventDefault();
            if (collapsePanel && toggleBtn) {
                const bsCollapse = new bootstrap.Collapse(collapsePanel);
                bsCollapse.toggle();
            }
        }
        
        // Navigate with arrow keys
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            window.scrollBy({ top: 100, behavior: 'smooth' });
        }
        
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            window.scrollBy({ top: -100, behavior: 'smooth' });
        }
    });

    // Mouse Trail Effect
    const trail = document.querySelector('.nav-trail');
    if (trail) {
        let trailPoints = [];
        const maxTrailPoints = 20;
        
        document.addEventListener('mousemove', (e) => {
            trailPoints.push({ x: e.clientX, y: e.clientY });
            
            if (trailPoints.length > maxTrailPoints) {
                trailPoints.shift();
            }
            
            let trailHTML = '';
            trailPoints.forEach((point, i) => {
                const opacity = i / trailPoints.length;
                const size = 10 * opacity;
                trailHTML += `
                    <div class="trail-point" style="
                        left: ${point.x}px;
                        top: ${point.y}px;
                        width: ${size}px;
                        height: ${size}px;
                        opacity: ${opacity * 0.5};
                    "></div>
                `;
            });
            
            trail.innerHTML = trailHTML;
        });
    }

    // Performance Optimization
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
           // No need to resize particlesJS as we removed it
        }, 250);
    });

    // Initialize all interactive elements
    initializeInteractions();
});

// Helper functions (Toast, Particles)
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    const colors = {
        info: 'var(--primary-light)',
        success: 'var(--accent)',
        error: '#ff4444'
    };
    
    toast.style.borderColor = colors[type] || colors.info;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function createParticleBackground() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const particles = [];
    
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-1';
    // Ensure it's behind content but visible (original particles-js was z-index: -3)
    // effects.css has .particle-bg z-index: -1.
    document.body.appendChild(canvas);
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.color = `rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 155}, ${Math.random() * 100 + 155}, 0.1)`;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            else if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            else if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    function init() {
        for (let i = 0; i < 100; i++) {
            particles.push(new Particle());
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let particle of particles) {
            particle.update();
            particle.draw();
        }
        
        requestAnimationFrame(animate);
    }
    
    window.addEventListener('resize', resize);
    resize();
    init();
    animate();
}

function initializeInteractions() {
    // Project card flip on click
    document.querySelectorAll('.project-card-3d').forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
    });

    // Timeline interaction
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.addEventListener('click', function() {
            const year = this.getAttribute('data-year');
            alert(`Project milestone for ${year}`);
        });
    });

    // Model controls
    document.querySelectorAll('.model-control').forEach(control => {
        control.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            const model = document.querySelector('.train-3d');
            
            switch(action) {
                case 'rotate':
                    model.style.animation = model.style.animation ? '' : 'spin 10s linear infinite';
                    break;
                case 'zoom-in':
                    model.style.transform = model.style.transform === 'scale(1.2)' ? '' : 'scale(1.2)';
                    break;
                case 'zoom-out':
                    model.style.transform = model.style.transform === 'scale(0.8)' ? '' : 'scale(0.8)';
                    break;
            }
        });
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export for modules (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        debounce,
        throttle,
        initializeInteractions
    };
}