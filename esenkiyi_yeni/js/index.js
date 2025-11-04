// js/home-animasyon.js

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // SCROLL REVEAL (Kaydırma Animasyonları)
    // ===================================

    const sr = ScrollReveal({
        distance: '50px',
        duration: 900,
        easing: 'ease-out',
        reset: false 
    });

    // 1. HERO BÖLÜMÜ
    // ESENKIYI başlığı sabit kalsın (hareket etmeyecek) -> .hero-overline-title hedeflenmiyor
    // Ana başlık ve paragraf için şirket profiliyle uyumlu hareketler:
    sr.reveal('.hero-section .hero-main-heading', { origin: 'bottom', distance: '40px', delay: 400 });
    sr.reveal('.hero-section .lead-text-light', { origin: 'bottom', distance: '30px', delay: 800 });
    sr.reveal('.hero-section .btn', { origin: 'bottom', delay: 600 });

    
sr.reveal('.about-section .row > .col-md-6:nth-child(1)', { origin: 'left', distance: '50px', delay: 300 }); 

// Metin Sütunu: Sağ'dan içeri gelsin
sr.reveal('.about-section .row > .col-md-6:nth-child(2)', { origin: 'right', distance: '50px', delay: 300 }); 

// Hakkımızda başlığı ve metinleri (H2, P, Buton) için farklı bir hareket
sr.reveal('.about-section .section-heading', { origin: 'top', delay: 500 });
sr.reveal('.about-section p', { origin: 'bottom', delay: 600 });
sr.reveal('.about-section .cta-button', { origin: 'bottom', delay: 800 });

    // 3. HİZMET KARTLARI (Sıralı Gelme)
    sr.reveal('.bg-light h2', { origin: 'top' });
    sr.reveal('.bg-light .col-3', {
        interval: 150, 
        origin: 'bottom',
        delay: 300
    });
    
    // 4. NEDEN ESENKIYI KARTLARI (Sıralı Gelme)
    sr.reveal('.bg-secondary h2', { origin: 'top' });
    sr.reveal('.bg-secondary .col-4', {
        interval: 100, 
        origin: 'bottom',
        delay: 300
    });

    // 7. İLETİŞİM BÖLÜMÜ
    sr.reveal('.bg-section:last-of-type h2', { origin: 'top' });
    sr.reveal('.bg-section:last-of-type .btn', { origin: 'bottom', delay: 200 });
    
    
    // ===================================
    // SAYIM EFEKTİ (Stats Counter)
    // ===================================
    
    const statsSection = document.querySelector('.stats-section');
    let hasCounted = false;

    // Rakamların görünüp görünmediğini kontrol eden gözlemci
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                animateCounters();
                hasCounted = true;
                observer.unobserve(entry.target); // Animasyon 1 kez çalışır
            }
        });
    }, { threshold: 0.5 }); // %50'si görünür olduğunda tetikle

    if (statsSection) {
        observer.observe(statsSection);
    }
    
    // Sayım Animasyonu Fonksiyonu
    function animateCounters() {
        document.querySelectorAll('.counter').forEach(counter => {
            const target = +counter.getAttribute('data-count');
            let current = 0;
            const increment = target / 100; // 100 adımda bitir

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    setTimeout(updateCounter, 30); // Hızı ayarlar
                } else {
                    counter.innerText = target;
                }
            };

            updateCounter();
        });
    }

});