// ─── Config ─────────────────────────────────────────────────────────────────
const MAX_DOTS = 60;       // max dots alive at once
const SPAWN_RATE = 40;     // spawn a dot every N milliseconds
const FADE_AFTER = 700;    // ms before a dot starts fading
const REMOVE_AFTER = 1400; // ms before a dot is removed from DOM

// Vibrant colour palette (tailored, not plain colours)
const COLORS = [
    '#ff6bbd', // hot pink
    '#b06bff', // violet
    '#6bb5ff', // sky blue
    '#6bffcc', // mint
    '#ffdd6b', // amber
    '#ff8c6b', // coral
    '#6bff82', // lime green
    '#ff6b6b', // red-orange
    '#6be0ff', // cyan
    '#f06bff', // magenta
];

// ─── State ───────────────────────────────────────────────────────────────────
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

// ─── Custom cursor follow ─────────────────────────────────────────────────────
const cursor = document.getElementById('custom-cursor');

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

// ─── Dot factory ─────────────────────────────────────────────────────────────
function createDot() {
    const dot = document.createElement('div');
    dot.classList.add('dot');

    // random size between 5px and 20px
    const size = Math.random() * 15 + 5;
    dot.style.width = size + 'px';
    dot.style.height = size + 'px';

    // random colour from palette
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    dot.style.backgroundColor = color;
    dot.style.boxShadow = `0 0 ${size * 0.6}px ${color}88`; // subtle glow

    // start exactly at cursor
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
    dot.style.opacity = '1';

    document.body.appendChild(dot);

    // ── After spawn: drift a little (random offset) ───────────────────────
    const driftX = (Math.random() - 0.5) * 80; // ± 40 px
    const driftY = (Math.random() - 0.5) * 80;

    // Tiny delay so the initial position is painted first
    requestAnimationFrame(() => {
        dot.style.transition = `
            left   ${0.6 + Math.random() * 0.6}s ease-out,
            top    ${0.6 + Math.random() * 0.6}s ease-out,
            opacity ${0.5}s ease,
            width  0.3s ease,
            height 0.3s ease
        `;
        dot.style.left = (mouseX + driftX) + 'px';
        dot.style.top = (mouseY + driftY) + 'px';
    });

    // ── Fade out ──────────────────────────────────────────────────────────
    setTimeout(() => {
        dot.style.transition += ', opacity 0.7s ease';
        dot.style.opacity = '0';
    }, FADE_AFTER);

    // ── Remove from DOM ───────────────────────────────────────────────────
    setTimeout(() => {
        if (dot.parentNode) dot.parentNode.removeChild(dot);
    }, REMOVE_AFTER);
}

// ─── Spawn loop ───────────────────────────────────────────────────────────────
setInterval(() => {
    // Limit total dots for performance
    const living = document.querySelectorAll('.dot').length;
    if (living < MAX_DOTS) {
        createDot();
    }
}, SPAWN_RATE);
