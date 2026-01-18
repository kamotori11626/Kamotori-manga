import './style.css'

console.log('Yamada Shohei site loaded.');

// Parallax effect for hero
const heroBg = document.querySelector('.hero-bg img');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    // Only apply parallax on larger screens to avoid mobile jank
    if (window.innerWidth > 768 && heroBg && scrollY < 1000) {
        heroBg.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up').forEach(el => {
    observer.observe(el);
});

// Game Init
import { SnowballGame } from './game.js';
const game = new SnowballGame('gameCanvas');
document.getElementById('startGameBtn').addEventListener('click', () => {
    game.start();
    document.getElementById('startGameBtn').style.display = 'none';
});
