// Menu Mobile Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Anima os spans do hamburger
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Efeito de digitação no hero (opcional)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Inicializar efeitos quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    // Adiciona delay sequencial para as animações fade-in
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((el, index) => {
        el.style.animationDelay = `${(index + 1) * 0.2}s`;
    });
    
    // Opcional: Efeito de digitação no hero
    const heroTitle = document.querySelector('.hero h2');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        // typeWriter(heroTitle, originalText, 80);
    }
});

// Smooth scroll para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Copiar Discord com feedback melhorado
function copiarDiscord() {
    navigator.clipboard.writeText("@jiraya113");
    
    // Efeito visual de cópia
    const btn = event.target;
    const originalText = btn.innerHTML;
    const originalBg = btn.style.background;
    const originalShadow = btn.style.boxShadow;
    
    btn.innerHTML = "✅ Nick Copiado!";
    btn.style.background = "#00ff88";
    btn.style.boxShadow = "0 0 25px #00ff88";
    btn.style.transform = "scale(1.05)";
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = originalBg;
        btn.style.boxShadow = originalShadow;
        btn.style.transform = "scale(1)";
    }, 2000);
    
    window.open("https://discord.com/app", "_blank");
}

// Prevenir comportamento padrão de forms
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => e.preventDefault());
});