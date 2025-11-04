// js/romorkorculuk-animasyon.js

document.addEventListener('DOMContentLoaded', function() {
    const sr = ScrollReveal({
        distance: '60px',  
        duration: 900,     
        easing: 'ease-out',
        reset: false       
    });

    /* --- RÖMORKÖRCÜLÜK HERO BÖLÜMÜ ANİMASYONLARI --- */

// Overline başlık ("RÖMORKÖRCÜLÜK") yukarıdan hafifçe belirsin


// Ana Başlık ("Deniz Operasyonlarının Güçlü Çekirdeği") alttan kayarak gelsin
sr.reveal('.hero-section.about-hero .hero-main-heading', { 
    origin: 'bottom', 
    distance: '40px', 
    delay: 400 // Ana başlık gecikmesi
});

// Açıklama Metni (lead-text-light) alttan kayarak gelsin
sr.reveal('.hero-section.about-hero .lead-text-light', { 
    origin: 'bottom', 
    distance: '30px', 
    delay: 700 // Paragraf gecikmesi (ana başlıktan sonra)
});

    /* --- 2. OPERASYONEL MÜKEMMELLİK --- */
    sr.reveal('.excellence-img-col', { origin: 'left', delay: 300 });
    sr.reveal('.excellence-text-col h2', { origin: 'top', delay: 200 });
    sr.reveal('.excellence-text-col p', { interval: 150, delay: 400 });
    sr.reveal('.experience-badge', { origin: 'right', distance: '30px', delay: 600 });
    sr.reveal('.btn.btn-primary', { 
    origin: 'bottom', 
    distance: '20px', 
    delay: 500, // Orta hızda bir gecikme
    duration: 800,
    // Ekstra dikkat çekicilik için hafif bir zoom ve sallanma (roll) efekti ekleyebiliriz:
    rotate: { x: 0, y: 0, z: 0 }, 
    scale: 1.05 // Butonun hafifçe büyümesi
});
    
    /* --- 3. HİZMET KARTLARI --- */
    sr.reveal('.services-section h2', { origin: 'top' });
    sr.reveal('.service-card', {
        interval: 150, 
        origin: 'bottom',
        delay: 300
    });
    
    /* --- 4. FİLO GÜCÜ BÖLÜMÜ --- */
    sr.reveal('.fleet-stats h2', { origin: 'left', distance: '40px' });
    sr.reveal('.fleet-stats .lead-text', { origin: 'left', delay: 200 });
    sr.reveal('.stat-item', { interval: 100, origin: 'bottom', delay: 400 });
    sr.reveal('.fleet-img', { origin: 'right', delay: 300 });

    /* --- 5. GÜVENLİK VE SERTİFİKALAR --- */
    sr.reveal('.security-section h2', { origin: 'top' });
    sr.reveal('.security-section .lead-text', { origin: 'top', delay: 200 });
    sr.reveal('.certificate-grid > div', { interval: 150, origin: 'bottom', delay: 400 });

    /* --- 6. HAREKETE GEÇİRME (CTA) --- */
    sr.reveal('.cta-section h2', { origin: 'top' });
    sr.reveal('.cta-section .lead-text-light', { origin: 'top', delay: 200 });
    sr.reveal('.cta-section .btn', { origin: 'bottom', delay: 400 });
});