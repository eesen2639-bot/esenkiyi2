// js/gemi-kurtarma-animasyon.js

document.addEventListener('DOMContentLoaded', function() {
    // ScrollReveal'ı başlat
    const sr = ScrollReveal({
        distance: '50px', 
        duration: 1000, 
        easing: 'ease-out',
        reset: false 
    });

    /* --- GEMİ KURTARMA HERO BÖLÜMÜ ANİMASYONLARI --- */

// Overline başlık ("Gemi Kurtarma") yukarıdan hafifçe belirsin


// Ana Başlık ("Denizde Güvenliğiniz Bizimle Sağlam Ellerde") alttan kayarak gelsin
sr.reveal('.hero-section.about-hero .hero-main-heading', { 
    origin: 'bottom', 
    distance: '40px', 
    delay: 400 // Ana başlık gecikmesi
});

// Açıklama Metni (lead-text-light) alttan kayarak gelsin
sr.reveal('.hero-section.about-hero .lead-text-light', { 
    origin: 'bottom', 
    distance: '30px', 
    delay: 700 // Paragraf gecikmesi
});
    /* --- 2. HİZMET KARTLARI --- */
    // Başlık ve ardından kartların sırayla sağdan gelmesi
    sr.reveal('.services-grid', { 
        origin: 'top', 
        delay: 100 
    });
    sr.reveal('.service-card', {
        interval: 150, // Her bir karta 150ms gecikme ekle
        origin: 'bottom',
        delay: 300 
    });

    /* --- 3. MÜDAHALE SÜRECİ (Timeline) --- */
    // Süreç adımları sol taraftan kontrollü bir şekilde gelsin
    sr.reveal('.process-item', {
        interval: 200, // Her adıma 200ms gecikme
        origin: 'left',
        distance: '40px'
    });
    /* --- VAKA ÇALIŞMASI (CASE STUDY) KARTLARI ANİMASYONLARI --- */

// Başlık (BAŞARIYLA TAMAMLADIĞIMIZ OPERASYONLAR)
sr.reveal('.casestudy-group .casestudy-heading-btn', { 
    origin: 'top', 
    delay: 100 
});

// Vaka Çalışması Kartları: Sıralı (Interval) olarak alttan gelsinler
sr.reveal('.casestudy-group .casestudy-card', {
    interval: 150, // Her bir kart arasında 150ms gecikme
    origin: 'bottom',
    distance: '40px',
    delay: 300 // İlk kartın başlama gecikmesi
});

    /* --- 4. CTA BÖLÜMÜ --- */
    // Acil durum CTA (Call to Action) bölümü hafifçe yukarı gelsin
    sr.reveal('.cta-salvage h2', { origin: 'bottom', delay: 100 });
    sr.reveal('.cta-salvage a', { origin: 'bottom', delay: 200, distance: '20px' });
});