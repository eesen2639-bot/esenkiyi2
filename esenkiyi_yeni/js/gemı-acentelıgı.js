/**
 * ESENKIYI Denizcilik - Gemi Acenteliği Sayfası Özel JavaScript'i
 * ScrollReveal kütüphanesi ile görsel etkileşimler ekler.
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // Kütüphanenin var olup olmadığını kontrol eder
    if (typeof ScrollReveal !== 'undefined') {
        
        // SCROLLREVEAL'I MANUEL OLARAK BAŞLATMA VE KONFİGÜRASYON
        // Bu, ScrollReveal() fonksiyonunu çağırarak reveal metodunu etkinleştirir.
        const sr = ScrollReveal({
            reset: false, // Sayfayı her yenilediğinde animasyonun tekrarlanması ayarı
            distance: '40px',
            duration: 900,
            easing: 'ease-out'
        });
        
        // 1. GENEL BAŞLIKLAR
        sr.reveal('.bg-section h2', {
            origin: 'bottom',
            delay: 150,
        });

        // 2. HERO Alanı
        sr.reveal('.hero-acente .hero-inner h1, .hero-acente .hero-inner p, .hero-acente .hero-inner .btn-primary', {
            distance: '20px',
            origin: 'top',
            interval: 100, 
            duration: 800
        });

        // 3. Kısa Giriş Bölümü (Intro)
        sr.reveal('.intro-section .col-2:first-child', {
            origin: 'left',
            delay: 400
        });
        
        sr.reveal('.intro-section .col-2:last-child', {
            origin: 'right',
            delay: 400
        });

        // 4. Hizmet ve Avantaj Kartları
        sr.reveal('.services .card, .advantages .card', {
            origin: 'bottom',
            interval: 150, 
            scale: 0.95 
        });

        // 5. Operasyonel Akışımız (Workflow)
        // Adımların kapsayıcısı olan .col-2 elementlerini hedef alıyoruz.
        const workflowSteps = document.querySelectorAll('.workflow .steps-row .col-2'); 
        
        workflowSteps.forEach((step, index) => {
            const originDirection = index % 2 === 0 ? 'left' : 'right';
            
            sr.reveal(step, {
                origin: originDirection,
                delay: 200 + (index * 250), 
            });
        });

        // 6. Lokasyon ve Harita Bölümü
        sr.reveal('.locations .map-image', {
            origin: 'top',
            delay: 350,
            scale: 0.95,
            duration: 1000
        });

        sr.reveal('.location-content h2, .locations p, .locations .btn-primary', {
            origin: 'bottom',
            delay: 500,
            interval: 100
        });


    } else {
        // Bu uyarıyı kaldırabiliriz, ama hata izleme için şimdilik kalsın.
        console.warn("ScrollReveal kütüphanesi (unpkg.com) henüz yüklenemedi. Ağ bağlantısını veya dosya sırasını kontrol edin.");
    }

});