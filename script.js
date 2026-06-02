/* ==========================================================================
   Poonam & Saubhagya Engagement Website Script
   Powering: Portal Entrance, Peacock Cursor Trail, 3D Tilts, Music Synth,
             Persistent Guestbook Board, and RSVP workflows
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initPortalEntrance();
    initCanvasParticles();
    init3DTilt();
    initScrollReveal();
    initCountdown();
    initTheme();
    initGuestbook();
    initMemoriesCarousel();
    initAudioPlayer();
    initMobileNav();
});

/* ==========================================================================
   1. Interactive Portal Entrance (Lord Ganesha / Swastik Split Doors)
   ========================================================================== */
function initPortalEntrance() {
    const portal = document.getElementById('intro-portal');
    const ganeshaHub = document.getElementById('ganesha-hub');
    const header = document.querySelector('header');
    const mainContent = document.getElementById('main-content');
    const innerRing = document.querySelector('.cosmic-portal-ring');
    const outerRing = document.querySelector('.cosmic-portal-ring-outer');

    let entered = false;

    // 3D Tilt effect directly on the Ganesha circular hub for tactical responsiveness
    ganeshaHub.addEventListener('mousemove', (e) => {
        if (entered) return;
        const rect = ganeshaHub.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const xPercent = (x / rect.width) - 0.5;
        const yPercent = (y / rect.height) - 0.5;

        // Subtle 3D tilt
        const rotateX = -yPercent * 15;
        const rotateY = xPercent * 15;
        
        ganeshaHub.style.transform = `translate(-50%, -50%) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    ganeshaHub.addEventListener('mouseleave', () => {
        if (entered) return;
        ganeshaHub.style.transform = 'translate(-50%, -50%) rotateX(0deg) rotateY(0deg) scale(1)';
    });

    function enterPortal() {
        if (entered) return;
        entered = true;
        
        // Spin the rings rapidly on click to show power charging up
        if (innerRing) innerRing.style.animation = 'rotateRing 0.8s infinite linear';
        if (outerRing) outerRing.style.animation = 'rotateRing 1.2s infinite linear reverse';

        // Make the music button visible and simulate play trigger
        const musicBtn = document.getElementById('music-btn');
        if (musicBtn) {
            musicBtn.classList.add('visible-widget');
            // Play immediately (synchronously) to bypass browser autoplay security restrictions
            if (!musicBtn.classList.contains('playing')) {
                musicBtn.click();
            }
        }

        // Add class to trigger door split animations in CSS with Ganesha massive zoom
        setTimeout(() => {
            portal.classList.add('portal-open');
            mainContent.classList.remove('hidden-content');
            
            // Trigger zoom-in reveal of the main content
            setTimeout(() => {
                mainContent.classList.add('revealed-content');
                header.classList.remove('hidden-header');
            }, 100);
        }, 300);

        // Clean up intro portal once animations complete (2.2s cinematic transition)
        setTimeout(() => {
            portal.style.display = 'none';
        }, 2500);
    }

    // Clicking anywhere on the entire Ganesha hub enters the portal!
    ganeshaHub.addEventListener('click', enterPortal);
}

/* ==========================================================================
   2. Golden-Brown Sparkler Cursor Trail & Ambient Cosmic Stars System
   ========================================================================== */
function initCanvasParticles() {
    const canvas = document.getElementById('ambient-particles');
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const ambientStars = [];
    const trailParticles = [];
    const maxStars = 80;
    
    // Mouse tracker
    let mouse = { x: null, y: null, lastX: null, lastY: null };
    
    window.addEventListener('mousemove', (e) => {
        mouse.lastX = mouse.x;
        mouse.lastY = mouse.y;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        
        // Generate sparkler trail particles on move
        if (mouse.lastX !== null) {
            const distance = Math.hypot(mouse.x - mouse.lastX, mouse.y - mouse.lastY);
            const count = Math.min(Math.floor(distance / 3) + 1, 8);
            for (let i = 0; i < count; i++) {
                trailParticles.push(new TrailParticle(mouse.x, mouse.y));
            }
        }
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class TrailParticle {
        constructor(x, y) {
            this.x = x + (Math.random() * 10 - 5);
            this.y = y + (Math.random() * 10 - 5);
            this.size = Math.random() * 3 + 1;
            
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 2.5 + 0.5;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed + 0.4; // Downward gravitation gravity
            
            this.life = 1.0;
            this.decay = Math.random() * 0.025 + 0.012;

            // Choose particle color dynamically based on current color scheme
            const isBlueScheme = document.documentElement.getAttribute('data-color-scheme') === 'blue';
            const colors = isBlueScheme ? [
                'rgba(0, 242, 254, ',  /* Peacock Cyan */
                'rgba(79, 172, 254, ', /* Electric Blue */
                'rgba(59, 130, 246, ',  /* Bright Blue */
                'rgba(147, 51, 234, ',  /* Indigo/Purple */
                'rgba(224, 242, 254, '  /* Stardust Icy Blue */
            ] : [
                'rgba(229, 193, 88, ',  /* Rich Gold */
                'rgba(249, 222, 150, ', /* Bright Gold */
                'rgba(211, 126, 47, ',  /* Copper Bronze */
                'rgba(148, 93, 38, ',   /* Amber Brown */
                'rgba(255, 235, 185, '  /* Stardust White-Gold */
            ];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.vy += 0.025; // Gravity
            this.life -= this.decay;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * this.life, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.life + ')';
            
            ctx.shadowBlur = this.size * 4;
            const isBlueScheme = document.documentElement.getAttribute('data-color-scheme') === 'blue';
            ctx.shadowColor = isBlueScheme ? 'rgba(0, 242, 254, 0.6)' : 'rgba(229, 193, 88, 0.6)';
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    // Twinkling cosmic stars in background
    class CosmicStar {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2.0 + 0.4;
            this.alpha = Math.random() * 0.8 + 0.2;
            this.twinkleSpeed = Math.random() * 0.03 + 0.005;
            this.twinkleDirection = Math.random() > 0.5 ? 1 : -1;
            
            // Slow orbital drift
            this.speedX = (Math.random() * 0.2 - 0.1);
            this.speedY = -(Math.random() * 0.3 + 0.05); // Slow rising

            // Store index to choose theme color dynamically in draw()
            this.colorIndex = Math.floor(Math.random() * 5);
        }

        update() {
            // Twinkle logic
            this.alpha += this.twinkleSpeed * this.twinkleDirection;
            if (this.alpha > 0.95) {
                this.alpha = 0.95;
                this.twinkleDirection = -1;
            } else if (this.alpha < 0.05) {
                this.alpha = 0.05;
                this.twinkleDirection = 1;
            }

            this.x += this.speedX;
            this.y += this.speedY;

            // Boundaries
            if (this.y < -10) {
                this.y = height + 10;
                this.x = Math.random() * width;
            }
            if (this.x < -10 || this.x > width + 10) {
                this.x = Math.random() * width;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            
            const isBlueScheme = document.documentElement.getAttribute('data-color-scheme') === 'blue';
            const goldShades = [
                'rgba(255, 215, 0, ',   /* Bright Pure Gold */
                'rgba(243, 231, 196, ', /* Champagne White-Gold */
                'rgba(229, 193, 88, ',  /* Metallic Warm Gold */
                'rgba(201, 153, 44, ',  /* Deep Bronze Gold */
                'rgba(255, 235, 185, '  /* Bright Sparkle Gold */
            ];
            const blueShades = [
                'rgba(0, 242, 254, ',   /* Vibrant Peacock Cyan */
                'rgba(186, 230, 253, ', /* Icy Sky Blue */
                'rgba(14, 165, 233, ',  /* Deep Sky Blue */
                'rgba(56, 189, 248, ',  /* Neon Cyan */
                'rgba(224, 242, 254, '  /* Stardust Bright Blue */
            ];
            
            const colorPrefix = isBlueScheme ? blueShades[this.colorIndex] : goldShades[this.colorIndex];
            ctx.fillStyle = colorPrefix + this.alpha + ')';
            
            // Sparkle effect for bright stars (theme-aware to ensure high visibility)
            if (this.size > 1.0) {
                ctx.shadowBlur = this.size * 5;
                const isLightTheme = document.documentElement.getAttribute('data-theme') === 'light';
                if (isBlueScheme) {
                    ctx.shadowColor = isLightTheme ? 'rgba(29, 78, 216, 0.4)' : 'rgba(0, 242, 254, 0.5)';
                } else {
                    ctx.shadowColor = isLightTheme ? 'rgba(168, 129, 44, 0.4)' : 'rgba(255, 215, 0, 0.5)';
                }
            }
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    // Populate cosmic stars
    for (let i = 0; i < maxStars; i++) {
        const s = new CosmicStar();
        s.y = Math.random() * height; // Distribute on start
        ambientStars.push(s);
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // 1. Draw cosmic background stars
        ambientStars.forEach(s => {
            s.update();
            s.draw();
        });

        // 2. Draw sparkler trail
        for (let i = trailParticles.length - 1; i >= 0; i--) {
            const tp = trailParticles[i];
            tp.update();
            if (tp.life <= 0) {
                trailParticles.splice(i, 1);
            } else {
                tp.draw();
            }
        }
        
        requestAnimationFrame(animate);
    }
    animate();
}

/* ==========================================================================
   3. Interactive 3D Card Tilt Effect
   ========================================================================== */
function init3DTilt() {
    const card = document.getElementById('invitation-card');
    const container = card.parentElement;

    container.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const xPercent = (x / rect.width) - 0.5;
        const yPercent = (y / rect.height) - 0.5;

        const rotateX = -yPercent * 20;
        const rotateY = xPercent * 20;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        
        card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
        card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
    });

    container.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
}

/* ==========================================================================
   4. Scroll Reveal Animations (Intersection Observer)
   ========================================================================== */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    reveals.forEach(el => observer.observe(el));
}

/* ==========================================================================
   5. Event Countdown Clock
   ========================================================================== */
function initCountdown() {
    // Engagement Date: July 11, 2026, 12:00 PM
    const targetDate = new Date('July 11, 2026 12:00:00').getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function update() {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference < 0) {
            document.getElementById('countdown').innerHTML = `<h3 class="gold-engraved" style="grid-column: 1 / -1; font-size: 2rem;">The Celebration is Underway!</h3>`;
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
}



/* ==========================================================================
   7. Theme Control (Light / Dark Mode transition)
   ========================================================================== */
function initTheme() {
    // 1. Light/Dark Theme Toggle
    const toggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (toggle) {
        toggle.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            let newTheme = (theme === 'dark') ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // 2. Gold/Blue Color Scheme Toggle
    const colorToggle = document.getElementById('color-toggle');
    const currentScheme = localStorage.getItem('color-scheme') || 'gold';
    document.documentElement.setAttribute('data-color-scheme', currentScheme);

    if (colorToggle) {
        colorToggle.addEventListener('click', () => {
            let scheme = document.documentElement.getAttribute('data-color-scheme');
            let newScheme = (scheme === 'blue') ? 'gold' : 'blue';
            
            document.documentElement.setAttribute('data-color-scheme', newScheme);
            localStorage.setItem('color-scheme', newScheme);
        });
    }
}



/* ==========================================================================
   9. Wish Board Database (Local Storage Persistent polaroids)
   ========================================================================== */
function initGuestbook() {
    const form = document.getElementById('guestbook-form');
    const board = document.getElementById('wishes-board');

    const defaultBlessings = [];

    let blessings = JSON.parse(localStorage.getItem('ps_engagement_wishes'));
    if (!blessings) {
        blessings = defaultBlessings;
        localStorage.setItem('ps_engagement_wishes', JSON.stringify(blessings));
    }

    function renderBlessings() {
        board.innerHTML = '';
        if (blessings.length === 0) {
            board.innerHTML = `
                <div class="no-wishes-placeholder" style="grid-column: 1 / -1; display: flex; align-items: center; justify-content: center; min-height: 200px; border: 1px dashed rgba(229, 193, 88, 0.2); border-radius: 12px; color: var(--text-secondary); font-family: var(--font-serif); font-style: italic; font-size: 1.1rem; text-align: center; padding: 20px; background: rgba(229, 193, 88, 0.02);">
                    No blessings left yet. Be the first to leave a wish!
                </div>
            `;
            return;
        }
        blessings.forEach((b) => {
            const card = document.createElement('div');
            card.className = 'wish-card';
            
            const rotation = (Math.random() * 8) - 4;
            card.style.setProperty('--rotation', `${rotation}deg`);
            
            let msg = b.msg;
            if (msg.length > 180) {
                msg = msg.substring(0, 177) + '...';
            }

            card.innerHTML = `
                <p>"${escapeHTML(msg)}"</p>
                <div class="meta">
                    <span class="name">— ${escapeHTML(b.name)}</span>
                    ${b.song ? `
                        <span class="song">
                            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                            </svg>
                            ${escapeHTML(b.song)}
                        </span>` : ''}
                </div>
            `;
            board.appendChild(card);
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('wish-name');
        const msgInput = document.getElementById('wish-msg');
        const songInput = document.getElementById('wish-song');

        const newBlessing = {
            name: nameInput.value,
            msg: msgInput.value,
            song: songInput.value
        };

        blessings.unshift(newBlessing);
        localStorage.setItem('ps_engagement_wishes', JSON.stringify(blessings));

        renderBlessings();
        form.reset();

        board.firstElementChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    renderBlessings();
}

/* ==========================================================================
   10. Interactive Memories Lane Carousel (Touch/Swipe & Drag support)
   ========================================================================== */
function initMemoriesCarousel() {
    const track = document.getElementById('carousel-track');
    const wrapper = document.querySelector('.carousel-track-wrapper');
    const cards = Array.from(document.querySelectorAll('.carousel-card'));
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsContainer = document.getElementById('carousel-dots');

    if (!track || !wrapper || cards.length === 0) return;

    let isDragging = false;
    let startX = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let currentIndex = 0;
    let startTranslate = 0;

    let cardWidth = cards[0].offsetWidth;
    let gap = parseFloat(window.getComputedStyle(track).gap) || 28;
    let cardStep = cardWidth + gap;
    let wrapperWidth = wrapper.offsetWidth;
    let trackWidth = track.scrollWidth;
    let maxTranslate = Math.min(0, wrapperWidth - trackWidth);
    let maxIndex = Math.max(0, Math.ceil((trackWidth - wrapperWidth) / cardStep));

    function updateSizes() {
        cardWidth = cards[0].offsetWidth;
        gap = parseFloat(window.getComputedStyle(track).gap) || 28;
        cardStep = cardWidth + gap;
        wrapperWidth = wrapper.offsetWidth;
        
        // Reset transformation temporary to measure true scrollWidth
        const currentTransform = track.style.transform;
        track.style.transform = 'none';
        trackWidth = track.scrollWidth;
        track.style.transform = currentTransform;
        
        maxTranslate = Math.min(0, wrapperWidth - trackWidth);
        maxIndex = Math.max(0, Math.ceil((trackWidth - wrapperWidth) / cardStep));
        
        createDots();
        slideToIndex(currentIndex);
    }

    function createDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        const numDots = maxIndex + 1;
        for (let i = 0; i < numDots; i++) {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            dot.addEventListener('click', () => slideToIndex(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        if (!dotsContainer) return;
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function updateButtons() {
        if (prevBtn) {
            if (currentIndex === 0) {
                prevBtn.style.opacity = '0.4';
                prevBtn.style.pointerEvents = 'none';
            } else {
                prevBtn.style.opacity = '1';
                prevBtn.style.pointerEvents = 'all';
            }
        }
        if (nextBtn) {
            if (currentIndex >= maxIndex) {
                nextBtn.style.opacity = '0.4';
                nextBtn.style.pointerEvents = 'none';
            } else {
                nextBtn.style.opacity = '1';
                nextBtn.style.pointerEvents = 'all';
            }
        }
    }

    // Center layout if track fits in wrapper
    function setTrackPosition(translate) {
        track.style.transform = `translateX(${translate}px)`;
        currentTranslate = translate;
    }

    function slideToIndex(index) {
        currentIndex = Math.max(0, Math.min(maxIndex, index));
        let targetTranslate = -currentIndex * cardStep;
        
        // Clamp target translate within bounds
        targetTranslate = Math.max(maxTranslate, Math.min(0, targetTranslate));
        currentTranslate = targetTranslate;
        prevTranslate = currentTranslate;
        
        track.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
        setTrackPosition(currentTranslate);
        updateDots();
        updateButtons();
    }

    // Touch Gestures
    wrapper.addEventListener('touchstart', dragStart, { passive: true });
    wrapper.addEventListener('touchmove', dragMove, { passive: false });
    wrapper.addEventListener('touchend', dragEnd);

    // Mouse Drags
    wrapper.addEventListener('mousedown', dragStart);
    wrapper.addEventListener('mousemove', dragMove);
    wrapper.addEventListener('mouseup', dragEnd);
    wrapper.addEventListener('mouseleave', dragEnd);

    function dragStart(e) {
        isDragging = true;
        startX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        startTranslate = currentTranslate;
        track.style.transition = 'none';
    }

    function dragMove(e) {
        if (!isDragging) return;
        
        const currentX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const deltaX = currentX - startX;
        let nextTranslate = prevTranslate + deltaX;

        // Visual bounce elastic resistance outside limits
        if (nextTranslate > 0) {
            nextTranslate = nextTranslate * 0.35;
        } else if (nextTranslate < maxTranslate) {
            const overscroll = nextTranslate - maxTranslate;
            nextTranslate = maxTranslate + overscroll * 0.35;
        }

        setTrackPosition(nextTranslate);

        // Block page scrolling during active carousel swiping
        if (e.type.includes('touch') && Math.abs(deltaX) > 6) {
            if (e.cancelable) e.preventDefault();
        }
    }

    function dragEnd() {
        if (!isDragging) return;
        isDragging = false;
        
        const dragDistance = currentTranslate - startTranslate;
        
        // Snapping decision (minimum drag distance to trigger a card shift)
        if (dragDistance < -60) {
            slideToIndex(currentIndex + 1);
        } else if (dragDistance > 60) {
            slideToIndex(currentIndex - 1);
        } else {
            slideToIndex(currentIndex);
        }
    }

    // Navigation buttons binding
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            slideToIndex(currentIndex - 1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            slideToIndex(currentIndex + 1);
        });
    }

    // Re-adjust layouts on screen adjustments
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(updateSizes, 150);
    });

    // Make sure heights / dimensions are recalculated when resources load
    window.addEventListener('load', updateSizes);
    
    // Initial triggers
    updateSizes();
}

/* ==========================================================================
   11. Background Music Player (HTML5 Audio with Fallback & Toggle)
   ========================================================================== */
function initAudioPlayer() {
    const musicBtn = document.getElementById('music-btn');
    if (!musicBtn) return;
    const musicText = musicBtn.querySelector('.music-text');
    
    // Create audio instance - defaulting to the actual file present: music.mp3.mp3
    let audio = new Audio('music.mp3.mp3');
    audio.loop = true;
    
    let isPlaying = false;
    let fallbackTried = false;

    // Robust error fallback for windows/hidden extensions where file could be music.mp3 instead
    audio.addEventListener('error', (e) => {
        const srcLower = audio.src.toLowerCase();
        if (!fallbackTried && srcLower.includes('music.mp3.mp3')) {
            console.log("music.mp3.mp3 not found, attempting fallback to music.mp3...");
            fallbackTried = true;
            audio.src = 'music.mp3';
            audio.load();
            playAudio();
        } else if (!fallbackTried && srcLower.includes('music.mp3')) {
            console.log("music.mp3 not found, attempting fallback to music.mp3.mp3...");
            fallbackTried = true;
            audio.src = 'music.mp3.mp3';
            audio.load();
            playAudio();
        } else {
            console.warn("Audio failed to load or play:", e);
            musicBtn.classList.remove('playing');
            if (musicText) musicText.textContent = 'PLAY MUSIC';
            isPlaying = false;
        }
    });

    function playAudio() {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                musicBtn.classList.add('playing');
                if (musicText) musicText.textContent = 'PAUSE MUSIC';
                isPlaying = true;
            }).catch(error => {
                console.warn("Audio playback prevented or missing file:", error);
                musicBtn.classList.remove('playing');
                if (musicText) musicText.textContent = 'PLAY MUSIC';
                isPlaying = false;
            });
        }
    }

    function pauseAudio() {
        audio.pause();
        musicBtn.classList.remove('playing');
        if (musicText) musicText.textContent = 'PLAY MUSIC';
        isPlaying = false;
    }

    // Toggle click listener
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            pauseAudio();
        } else {
            playAudio();
        }
    });
}

/* ==========================================================================
   12. Mobile Responsive Navigation Hamburger Menu Overlay
   ========================================================================== */
function initMobileNav() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.querySelector('header nav');
    const navLinks = document.querySelectorAll('header nav a');

    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile nav when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}
