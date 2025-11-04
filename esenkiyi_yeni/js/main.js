// Sayfa yüklendiğinde çalışacak işlev
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sayfa yüklendiğinde pencereyi en üste kaydır
    window.scrollTo(0, 0);
    
    // 2. Tarayıcının yenileme sonrası kaydırma konumunu hatırlama özelliğini devre dışı bırak
    // Böylece her zaman en üste dönülmesi garanti edilir
    if (history.scrollRestoration) {
        history.scrollRestoration = 'manual';
    }
});