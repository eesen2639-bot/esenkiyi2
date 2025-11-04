// js/global.js
// Tüm sayfalarda çalışan genel navigasyon ve menü mantığı

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const body = document.querySelector('body');
    let scrollPosition = 0; // Kaydırma konumunu saklayacak değişken

    // ===============================================
    // 1. MOBİL MENÜ KAYDIRMA SABİTLEME MANTIĞI
    // ===============================================

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('is-open');
        menuToggle.classList.toggle('is-active');

        if (body.classList.contains('menu-open-body')) {
            // MENÜ KAPANIYOR
            body.classList.remove('menu-open-body');
            
            // Fixed pozisyonundan çık ve stil ayarlarını temizle
            body.style.position = ''; 
            body.style.top = ''; 
            body.style.width = ''; 

            // Saklanan kaydırma konumuna geri dön
            window.scrollTo(0, scrollPosition); 

        } else {
            // MENÜ AÇILIYOR
            scrollPosition = window.pageYOffset; // Mevcut konumu sakla
            body.classList.add('menu-open-body');
            
            // Body'yi dondur ve konumunu koru
            body.style.top = `-${scrollPosition}px`; 
            body.style.position = 'fixed'; 
            body.style.width = '100%'; 
        }
    });
    
    // ===============================================
    // 2. MOBİL DROPDOWN AÇMA/KAPAMA MANTIĞI
    // ===============================================

    const dropdownToggles = document.querySelectorAll('.dropdown > a');

    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                const parentLi = this.closest('.dropdown');
                parentLi.classList.toggle('active');
                const dropdownMenu = parentLi.querySelector('.dropdown-menu');
                
                if (parentLi.classList.contains('active')) {
                    dropdownMenu.style.display = 'block';
                } else {
                    dropdownMenu.style.display = 'none';
                }
            }
        });
    });
});