document.addEventListener('DOMContentLoaded', function() {
    var scrollTopButton = document.getElementById('scroll-to-top');

    // 1. Görünürlüğü Yönetme Fonksiyonu
    window.onscroll = function() {
        // Kullanıcı 400 pikselden daha fazla kaydırınca göster
        if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
            scrollTopButton.classList.add("show");
        } else {
            scrollTopButton.classList.remove("show");
        }
    };

    // 2. Tıklama Olayı ve Yumuşak Kaydırma (Smooth Scroll)
    scrollTopButton.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Sayfanın en üstüne yumuşak animasyon ile kaydır
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});