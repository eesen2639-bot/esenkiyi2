// js/hakkimizda-animasyon.js

/* --- 1. HERO BAŞLIK BÖLÜMÜ ANİMASYONLARI --- */

document.addEventListener('DOMContentLoaded', function() {
    const sr = ScrollReveal({
        distance: '60px',  
        duration: 900,     
        easing: 'ease-out',
        reset: false       
    });

    // "BİZ KİMİZ?" (Overline) yazısı yukarıdan hafifçe belirsin
    sr.reveal('.about-hero .overline-text', { 
        origin: 'top', 
        delay: 200,
        distance: '20px' // Daha az mesafe kaydır
    });

    // Ana Başlık (h1) alttan belirsin
    sr.reveal('.about-hero h1', { 
        origin: 'bottom', 
        delay: 400 // Overline'dan sonra gelsin
    });

    // Açıklama Metni (lead-text-light) sade bir belirme (fade-in) yapsın
    sr.reveal('.about-hero .lead-text-light', { 
        origin: 'top', 
        delay: 800, // Başlıktan sonra gelsin
        distance: '0px', // Kayma olmasın, sadece belirsin
        opacity: 0 
    });
    
    /* --- 2. VİZYON/SÖZ BÖLÜMÜ ANİMASYONLARI --- */
    sr.reveal('.vision-section .vision-img-col', { origin: 'left', delay: 200 });
    sr.reveal('.vision-section .vision-text-col', { origin: 'right', delay: 200 });
    
    /* --- 3. DEĞERLER KARTLARI (SIRALI GELME) ANİMASYONLARI --- */
    sr.reveal('.values-section h2', { origin: 'top' });
    sr.reveal('.value-card', {
        interval: 150, // Her bir karta 150ms gecikme ekle
        origin: 'bottom',
        delay: 300
    });

    /* --- ŞİRKET PROFİLİ BAŞLIK ÇİZGİSİ ANİMASYONU --- */
    const profileSection = document.querySelector('.company-profile-section');
    const headerUnderline = document.querySelector('.header-underline');

    if (profileSection && headerUnderline) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    headerUnderline.classList.add('animate-underline');
                    observer.unobserve(entry.target); // Animasyon bir kere çalışsın
                }
            });
        }, {
            threshold: 0.6 // Bölümün %50'si göründüğünde tetikle
        });

        observer.observe(profileSection);
    }

    /* --- 6. ŞİRKET PROFİLİ KARTLARI (SIRALI GELME) ANİMASYONLARI --- */

// Ana Başlık (Şirket Profili)
sr.reveal('.company-profile-section .profile-header h1', { 
    origin: 'top', 
    delay: 100 
});

// Ardışık Kart Animasyonu
sr.reveal('.company-profile-section .profile-card', {
    interval: 200, // Her bir kart arasında 200ms gecikme
    origin: 'bottom',
    distance: '40px',
    delay: 300 // İlk kartın başlama gecikmesi
});
/* --- YENİ VİZYON HERO BÖLÜMÜ ANİMASYONLARI (Kaptan Sözü Dahil) --- */

// Overline başlık ("VİZYON") yukarıdan hafifçe belirsin
sr.reveal('.vision-section .hero-overline-title', { 
    origin: 'top', 
    delay: 200,
    distance: '20px'
});

// Ana Başlık ("Bir Vizyonla Başlayan Yolculuk") alttan belirsin
sr.reveal('.vision-section .hero-main-heading', { 
    origin: 'bottom', 
    delay: 400 
});

// Açıklama Metni (lead-text-light) sade bir belirme (fade-in) yapsın
sr.reveal('.vision-section .lead-text-light', { 
    origin: 'bottom', 
    delay: 700,
    distance: '30px'
});

// Kaptan alıntısı (blockquote) daha belirgin ve hafif gecikmeli bir giriş yapsın
sr.reveal('.vision-section .kaptan-quote', { 
    origin: 'left', 
    delay: 1000, 
    distance: '20px',
    scale: 0.95 // Hafif bir zoom efekti katmak için
});

    /* --- 4. MİSYON VE VİZYON KARTLARI ANİMASYONLARI --- */
    sr.reveal('.vision-card', { origin: 'left', distance: '100px', delay: 200 });
    sr.reveal('.mission-card', { origin: 'right', distance: '100px', delay: 350 });

    /* --- 5. GÜCÜMÜZ: FİLO VE KADRO (YAN YANA GELME) ANİMASYONLARI --- */
    sr.reveal('.strength-section h2', { origin: 'top' });
    sr.reveal('.strength-item:nth-child(1)', { origin: 'left', distance: '80px', delay: 300 });
    sr.reveal('.strength-item:nth-child(2)', { origin: 'right', distance: '80px', delay: 450 });

    // MENU TOGGLE (defensive: eleman yoksa hata verme)
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('is-open');
            menuToggle.classList.toggle('is-active');
            body.classList.toggle('menu-open-body');
        });
    }

    // MOBİL DROPDOWN (defensive)
    const dropdownToggles = document.querySelectorAll('.dropdown > a');
    if (dropdownToggles && dropdownToggles.length) {
        dropdownToggles.forEach(toggle => {
            toggle.addEventListener('click', function(e) {
                if (window.innerWidth <= 1024) {
                    e.preventDefault();
                    const parentLi = this.closest('.dropdown');
                    if (!parentLi) return;
                    parentLi.classList.toggle('active');
                    const dropdownMenu = parentLi.querySelector('.dropdown-menu');
                    if (!dropdownMenu) return;
                    if (parentLi.classList.contains('active')) {
                        dropdownMenu.style.display = 'block';
                    } else {
                        dropdownMenu.style.display = 'none';
                    }
                }
            });
        });
    }
});