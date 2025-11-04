// counter-script.js
document.addEventListener('DOMContentLoaded', function() {
    const numberElement = document.querySelector('.hero-number-text');

    // Hedef sayı: '+' işaretini kaldırıp sayıya çevir
    const targetNumberText = numberElement.textContent.replace('+', '');
    const targetNumber = parseInt(targetNumberText, 10);

    // Sayım süresi (milisaniye) - Önceki ayarladığınız 9000 (9 saniye) değeri
    const DURATION = 1500; 
    
    // Animasyonun başlangıç zamanını tutacak değişken
    let startTime;

    // Sayım başlamadan önce, elementin içeriğini '0' yerine '+0' olarak ayarlayalım
    // Böylece kullanıcı en baştan '+' işaretini görür.
    numberElement.textContent = `+0`; 

    function countUp(timestamp) {
        if (!startTime) {
            startTime = timestamp;
        }

        const elapsedTime = timestamp - startTime;
        const progress = Math.min(elapsedTime / DURATION, 1);

        // O anki sayı değeri (hedef sayıya doğru ilerleme)
        const currentNumber = Math.floor(progress * targetNumber);

        // 🎯 GÜNCELLENEN KISIM BURASI 🎯
        // Element içeriğini güncelle: Sayının önüne daima '+' işaretini ekle
        numberElement.textContent = `+${currentNumber}`;

        if (progress < 1) {
            // Eğer sayım bitmediyse, bir sonraki karede tekrar çalıştır
            requestAnimationFrame(countUp);
        } else {
            // Sayım bitti, final sayısını (+16) zaten göstermiş olduk, 
            // ama yine de garanti olsun diye son kez güncelleyelim.
            numberElement.textContent = `+${targetNumber}`;
        }
    }

    // Sayma işlemini başlat
    requestAnimationFrame(countUp);
});