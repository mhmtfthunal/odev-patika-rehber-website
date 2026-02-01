document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            // Menüyü aç/kapa
            navLinks.classList.toggle('active');
            
            // Hamburger ikonunu animasyonla (opsiyonel basit efekt)
            hamburger.style.opacity = navLinks.classList.contains('active') ? '0.7' : '1';
        });
    }
});
