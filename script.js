// ❄️ SNOWFLAKE EFFECT
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    const icons = ['❄️', '✨', '💜', '⭐', '✧'];
    snowflake.innerHTML = icons[Math.floor(Math.random() * icons.length)];
    snowflake.style.left = Math.random() * 100 + '%';
    snowflake.style.fontSize = Math.random() * 22 + 8 + 'px';
    snowflake.style.animationDuration = Math.random() * 5 + 4 + 's';
    snowflake.style.opacity = Math.random() * 0.7 + 0.3;
    document.querySelector('.snowflakes').appendChild(snowflake);

    setTimeout(() => snowflake.remove(), 8500);
}
setInterval(createSnowflake, 220);

// ✨ PARTICLE BACKGROUND (Purple galaxy)
const canvas = document.getElementById('particlesCanvas');
const ctx = canvas.getContext('2d');
let width = window.innerWidth;
let height = window.innerHeight;
let particles = [];

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 3 + 0.8;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.3 + 0.2;
        this.color = `rgba(168, 85, 247, ${Math.random() * 0.6 + 0.2})`;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.y > height) this.y = 0;
        if (this.x > width) this.x = 0;
        if (this.x < 0) this.x = width;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

function initParticles(count = 150) {
    particles = [];
    for (let i = 0; i < count; i++) particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles(150);
});

resizeCanvas();
initParticles(150);
animateParticles();

console.log('%c🚀 PlanetHosting | Ultimate Edition | Ceo BOUCHKARA & F4lc0n', 'color: #c084fc; font-size: 14px; font-weight: bold;');