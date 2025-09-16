// --- Image Upload & 3D Rotation ---
const slides = document.getElementById('slides');
const imageUpload = document.getElementById('imageUpload');
let images = [];

imageUpload.addEventListener('change', (e) => {
    const files = e.target.files;
    for (let i = 0; i < files.length; i++) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const img = document.createElement('img');
            img.src = event.target.result;
            slides.appendChild(img);
            images.push(img);
            arrangeImages();
        }
        reader.readAsDataURL(files[i]);
    }
});

function arrangeImages() {
    const n = images.length;
    images.forEach((img, i) => {
        const angle = (360 / n) * i;
        img.style.transform = `rotateY(${angle}deg) translateZ(400px)`;
    });
}

// --- Floating Particle Effect ---
const particleCanvas = document.getElementById('particleCanvas');
const pCtx = particleCanvas.getContext('2d');
particleCanvas.width = window.innerWidth;
particleCanvas.height = window.innerHeight;

const particles = [];
for (let i = 0; i < 150; i++) {
    particles.push({
        x: Math.random() * particleCanvas.width,
        y: Math.random() * particleCanvas.height,
        r: Math.random() * 3 + 1,
        dx: (Math.random() - 0.5) * 1,
        dy: (Math.random() - 0.5) * 1
    });
}

function animateParticles() {
    pCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    particles.forEach(p => {
        pCtx.beginPath();
        pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        pCtx.fillStyle = 'rgba(255,255,255,0.7)';
        pCtx.fill();
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > particleCanvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > particleCanvas.height) p.dy *= -1;
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// --- Confetti Effect ---
const confettiCanvas = document.getElementById('confettiCanvas');
const cCtx = confettiCanvas.getContext('2d');
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

const confetti = [];
const colors = ['#ff0', '#f0f', '#0ff', '#fff', '#ff6f91', '#00ffcc', '#ff6600'];
for (let i = 0; i < 200; i++) {
    confetti.push({
        x: Math.random() * confettiCanvas.width,
        y: Math.random() * confettiCanvas.height - confettiCanvas.height,
        r: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        dx: (Math.random() - 0.5) * 2,
        dy: Math.random() * 3 + 2
    });
}

function animateConfetti() {
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confetti.forEach(f => {
        cCtx.beginPath();
        cCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        cCtx.fillStyle = f.color;
        cCtx.fill();
        f.x += f.dx;
        f.y += f.dy;
        if (f.y > confettiCanvas.height) f.y = -f.r;
        if (f.x > confettiCanvas.width) f.x = 0;
        if (f.x < 0) f.x = confettiCanvas.width;
    });
    requestAnimationFrame(animateConfetti);
}
animateConfetti();

// --- Sparkling Text Particles ---
const textCanvas = document.createElement('canvas');
document.body.appendChild(textCanvas);
textCanvas.style.position = 'fixed';
textCanvas.style.top = 0;
textCanvas.style.left = 0;
textCanvas.style.width = '100%';
textCanvas.style.height = '100%';
textCanvas.style.zIndex = 2;
textCanvas.style.pointerEvents = 'none';
const tCtx = textCanvas.getContext('2d');
textCanvas.width = window.innerWidth;
textCanvas.height = window.innerHeight;

const textParticles = [];
for (let i = 0; i < 100; i++) {
    textParticles.push({
        x: Math.random() * textCanvas.width,
        y: Math.random() * textCanvas.height,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5
    });
}

function animateTextParticles() {
    tCtx.clearRect(0, 0, textCanvas.width, textCanvas.height);
    tCtx.fillStyle = 'rgba(255,255,255,0.8)';
    textParticles.forEach(p => {
        tCtx.beginPath();
        tCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        tCtx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0) p.x = textCanvas.width;
        if (p.x > textCanvas.width) p.x = 0;
        if (p.y < 0) p.y = textCanvas.height;
        if (p.y > textCanvas.height) p.y = 0;
    });
    requestAnimationFrame(animateTextParticles);
}
animateTextParticles();
// Remove duplicate code block. The original image upload and arrangeImages logic is already present above.
// If you want to preload images, use only one block and avoid redeclaring variables and functions.
// The floating particle and confetti effect code is also already present above.
// No replacement needed here; just remove this entire duplicate block.