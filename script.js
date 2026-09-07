// Rahit Biswas Portfolio - Canvas Scrollytelling Engine

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    } 

    const TOTAL_FRAMES = 75;
    const images = [];
    let loadedCount = 0;
    let currentFrameIndex = 0;
    let ticking = false;

    // DOM Elements
    const canvas = document.getElementById('scrolly-canvas');
    const ctx = canvas.getContext('2d');
    const container = document.getElementById('scrolly-container');
    const loader = document.getElementById('preloader');
    const loaderBar = document.getElementById('loader-bar');
    const loaderText = document.getElementById('loader-text');
    const frameNumEl = document.getElementById('frame-num');
    const scrollProgressBar = document.getElementById('scroll-progress-bar');

    // Overlays
    const overlay1 = document.getElementById('overlay-1');
    const overlay2 = document.getElementById('overlay-2');
    const overlay3 = document.getElementById('overlay-3');
    const overlay4 = document.getElementById('overlay-4');

    // Canvas Resize & Cover Scaling Logic
    function resizeCanvas() {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        renderFrame(currentFrameIndex);
    }

    window.addEventListener('resize', resizeCanvas);

    // Draw single image frame with object-fit: cover logic
    function renderFrame(index) {
        if (!images[index] || !images[index].complete) return;

        const img = images[index];
        const dpr = window.devicePixelRatio || 1;
        const cw = canvas.width;
        const ch = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, cw, ch);

        // Fill background color matching dark theme
        ctx.fillStyle = '#090a0f';
        ctx.fillRect(0, 0, cw, ch);

        // Object-fit: cover math
        const imgRatio = img.width / img.height;
        const canvasRatio = cw / ch;

        let renderWidth, renderHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            renderWidth = cw;
            renderHeight = cw / imgRatio;
            offsetX = 0;
            offsetY = (ch - renderHeight) / 2;
        } else {
            renderWidth = ch * imgRatio;
            renderHeight = ch;
            offsetX = (cw - renderWidth) / 2;
            offsetY = 0;
        }

        ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
    }

    // Preloader Logic for 120 PNG Frames
    function preloadImages() {
        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const formattedIndex = String(i).padStart(2, '0');
            const img = new Image();
            // Path pointing to sequance folder in D:\Protfolio
            img.src = `frames-img/frame_${formattedIndex}_delay-0.067s.png`;

            img.onload = () => {
                loadedCount++;
                updateLoaderProgress();
            };

            img.onerror = () => {
                console.warn(`Failed to load frame ${i}, retrying...`);
                loadedCount++;
                updateLoaderProgress();
            };

            images.push(img);
        }
    }

    function updateLoaderProgress() {
        const percent = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
        if (loaderBar) loaderBar.style.width = `${percent}%`;
        if (loaderText) loaderText.textContent = `Loading frames (${loadedCount}/${TOTAL_FRAMES})... ${percent}%`;

        if (loadedCount >= TOTAL_FRAMES) {
            setTimeout(() => {
                if (loader) loader.classList.add('preloader-hidden');
                resizeCanvas();
                updateScrollState();
            }, 300);
        }
    }

    // Fallback if loading takes too long
    setTimeout(() => {
        if (loader && !loader.classList.contains('preloader-hidden')) {
            loader.classList.add('preloader-hidden');
            resizeCanvas();
            updateScrollState();
        }
    }, 4000);

    // Scroll Scrubbing & Parallax Update
    function updateScrollState() {
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const totalHeight = container.offsetHeight - window.innerHeight;
        const currentScroll = Math.max(0, -rect.top);

        // Scroll Progress: 0.0 to 1.0
        let progress = currentScroll / totalHeight;
        progress = Math.min(Math.max(progress, 0), 1);

        // Frame calculation (0 to 74)
        const frameIndex = Math.min(
            TOTAL_FRAMES - 1,
            Math.floor(progress * (TOTAL_FRAMES - 1))
        );

        if (frameIndex !== currentFrameIndex) {
            currentFrameIndex = frameIndex;
            renderFrame(currentFrameIndex);
        }

        // Update Frame Counter & Progress Bar
        if (frameNumEl) {
            frameNumEl.textContent = String(currentFrameIndex + 1).padStart(3, '0');
        }
        if (scrollProgressBar) {
            scrollProgressBar.style.width = `${Math.floor(progress * 100)}%`;
        }

        // Parallax Overlay Transitions based on Scroll Progress
        updateOverlays(progress);

        ticking = false;
    }

    function updateOverlays(progress) {
        // Overlay 1: 0% to 20%
        if (overlay1) {
            if (progress <= 0.20) {
                const opacity = 1 - (progress / 0.20);
                overlay1.style.opacity = opacity.toFixed(2);
                overlay1.style.transform = `translateY(${(-progress * 100)}px) scale(${1 - progress * 0.2})`;
                overlay1.style.pointerEvents = opacity > 0.1 ? 'auto' : 'none';
            } else {
                overlay1.style.opacity = '0';
                overlay1.style.pointerEvents = 'none';
            }
        }

        // Overlay 2: 23% to 48%
        if (overlay2) {
            if (progress >= 0.22 && progress <= 0.48) {
                let opacity = 1;
                if (progress < 0.28) {
                    opacity = (progress - 0.22) / 0.06;
                } else if (progress > 0.42) {
                    opacity = 1 - ((progress - 0.42) / 0.06);
                }
                overlay2.style.opacity = opacity.toFixed(2);
                overlay2.style.transform = `translateY(${-50 + (progress - 0.22) * 40}%)`;
                overlay2.style.pointerEvents = opacity > 0.1 ? 'auto' : 'none';
            } else {
                overlay2.style.opacity = '0';
                overlay2.style.pointerEvents = 'none';
            }
        }

        // Overlay 3: 50% to 75%
        if (overlay3) {
            if (progress >= 0.49 && progress <= 0.76) {
                let opacity = 1;
                if (progress < 0.55) {
                    opacity = (progress - 0.49) / 0.06;
                } else if (progress > 0.70) {
                    opacity = 1 - ((progress - 0.70) / 0.06);
                }
                overlay3.style.opacity = opacity.toFixed(2);
                overlay3.style.transform = `translateY(${-50 + (progress - 0.49) * 40}%)`;
                overlay3.style.pointerEvents = opacity > 0.1 ? 'auto' : 'none';
            } else {
                overlay3.style.opacity = '0';
                overlay3.style.pointerEvents = 'none';
            }
        }

        // Overlay 4: 78% to 100%
        if (overlay4) {
            if (progress >= 0.78) {
                const opacity = Math.min(1, (progress - 0.78) / 0.10);
                overlay4.style.opacity = opacity.toFixed(2);
                overlay4.style.transform = `translateY(${-50 + (progress - 0.78) * 30}%)`;
                overlay4.style.pointerEvents = opacity > 0.1 ? 'auto' : 'none';
            } else {
                overlay4.style.opacity = '0';
                overlay4.style.pointerEvents = 'none';
            }
        }
    }

    // Scroll Event Listener with requestAnimationFrame
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateScrollState);
            ticking = true;
        }
    }, { passive: true });

    // Kickoff Preloading
    preloadImages();
});
// Projects Carousel
(function () {
    const track = document.getElementById('projects-carousel');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsWrap = document.getElementById('carousel-dots');
    if (!track) return;

    const cards = Array.from(track.querySelectorAll('.carousel-card'));

    // Dynamic Live Projects Counter
    const liveProjectsCountEl = document.getElementById('live-projects-count');
    if (liveProjectsCountEl && cards.length > 0) {
        liveProjectsCountEl.textContent = `${cards.length}+`;
    }

    // Build dots
    cards.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Go to project ${i + 1}`);
        dot.addEventListener('click', () => {
            cards[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        });
        dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    function updateActiveDot() {
        const trackCenter = track.scrollLeft + track.clientWidth / 2;
        let closestIndex = 0;
        let closestDist = Infinity;
        cards.forEach((card, i) => {
            const cardCenter = card.offsetLeft + card.clientWidth / 2;
            const dist = Math.abs(cardCenter - trackCenter);
            if (dist < closestDist) {
                closestDist = dist;
                closestIndex = i;
            }
        });
        dots.forEach((d, i) => d.classList.toggle('active', i === closestIndex));
    }

    let scrollTimeout;
    track.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(updateActiveDot, 80);
    }, { passive: true });

    prevBtn?.addEventListener('click', () => {
        track.scrollBy({ left: -(cards[0].clientWidth + 24), behavior: 'smooth' });
    });
    nextBtn?.addEventListener('click', () => {
        track.scrollBy({ left: cards[0].clientWidth + 24, behavior: 'smooth' });
    });

    window.addEventListener('resize', () => updateActiveDot());
    updateActiveDot();
})();