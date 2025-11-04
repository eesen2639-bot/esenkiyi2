// js/kurucumuz-animasyon.js

document.addEventListener('DOMContentLoaded', function() {
    // ScrollReveal'ı başlat
    const sr = ScrollReveal({
        distance: '50px', // Ne kadar yukarıdan/yandan geleceği
        duration: 800,    // Animasyon süresi (ms)
        easing: 'ease-out',
        reset: false      // Sadece bir kere animasyonun çalışmasını sağla
    });

    // Ana Başlık için basit bir belirme efekti
    sr.reveal('.timeline-section h2', {
        origin: 'top', // Yukarıdan gelsin
        delay: 200     // 200ms gecikme
    });

    // Zaman Çizelgesi Maddeleri İçin Sıralı Animasyon
    // Her bir .timeline-item, farklı bir kaynaktan (sağ/sol) gelsin
    
    // Tek sıradaki (Soldaki) maddeler sağdan gelsin
    sr.reveal('.timeline-item:nth-child(odd)', {
        origin: 'right', 
        interval: 100, // Her birine 100ms ek gecikme ekle
        delay: 300
    });
    
    // Çift sıradaki (Sağdaki) maddeler soldan gelsin
    sr.reveal('.timeline-item:nth-child(even)', {
        origin: 'left',
        interval: 100, // Her birine 100ms ek gecikme ekle
        delay: 300
    });
});
// js/kurucumuz-animasyon.js (GÜNCELLENMİŞ)

document.addEventListener('DOMContentLoaded', function() {
    const sr = ScrollReveal({
        distance: '50px', 
        duration: 800,   
        easing: 'ease-out',
        reset: false     
    });

    /* --- KURUCUMUZ HERO BÖLÜMÜ ANİMASYONLARI --- */
// Bu section için benzersiz bir sınıf: .about-hero'dan farklı bir selector kullanın 
// (ya da bu sayfaya özel bir sınıf ekleyin, örn: .kurucumuz-hero).
// Eğer bu sayfa için about-hero sınıfını kullanıyorsanız, çakışmayı önlemek için 
// bu selector'ü daha spesifik yapalım:



sr.reveal('.hero-section.about-hero .hero-main-heading', { 
    origin: 'bottom', 
    distance: '40px', 
    delay: 400 // Ana başlık için gecikme
});

sr.reveal('.hero-section.about-hero .lead-text-light', { 
    origin: 'bottom', 
    distance: '30px', 
    delay: 700 // Paragraf için gecikme (ana başlıktan sonra)
});

// Not: HTML'de buton olmadığı için '.hero-section .btn' satırı eklenmemiştir.

    /* --- KURUCU HERO BÖLÜMÜ ANİMASYONLARI --- */

    // Resim sağdan kayarak gelsin
    sr.reveal('.kurucu-hero .kurucu-foto', {
        origin: 'right', 
        delay: 200
    });

    // Metin bloğu soldan kayarak gelsin
    sr.reveal('.kurucu-hero .kurucu-bilgi', {
        origin: 'left', 
        delay: 200
    });
/* --- LİDERLİK VİZYON BÖLÜMÜ (Yan Yana Gelme) ANİMASYONLARI --- */

// Resim Sütunu: Soldan içeri gelsin
sr.reveal('.vizyon-section .vizyon-foto', { 
    origin: 'left', 
    distance: '60px', 
    delay: 300 
}); 

// Metin Sütunu: Sağdan içeri gelsin
sr.reveal('.vizyon-section .vizyon-bilgi', { 
    origin: 'right', 
    distance: '60px', 
    delay: 300 
}); 

// Not: Eğer metin içindeki elemanları da sırayla getirmek isterseniz:
/*
sr.reveal('.vizyon-section h2', { origin: 'right', distance: '40px', delay: 500 });
sr.reveal('.vizyon-section p:nth-of-type(1)', { origin: 'right', distance: '40px', delay: 700 });
sr.reveal('.vizyon-section p:nth-of-type(2)', { origin: 'right', distance: '40px', delay: 900 });
sr.reveal('.vizyon-section .btn', { origin: 'bottom', delay: 1100 });
*/

    /* --- ZAMAN ÇİZELGESİ (TIMELINE) ANİMASYONLARI --- */
    
    // Ana Başlık
    sr.reveal('.timeline-section h2', {
        origin: 'top', 
        delay: 200    
    });

    // Zaman Çizelgesi Maddeleri (Fermuar Etkisi)
    sr.reveal('.timeline-item:nth-child(odd)', {
        origin: 'right', 
        interval: 100, 
        delay: 300
    });
    
    sr.reveal('.timeline-item:nth-child(even)', {
        origin: 'left',
        interval: 100, 
        delay: 300
    });
});
