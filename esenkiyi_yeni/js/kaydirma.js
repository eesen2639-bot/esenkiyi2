// scrollSections.js
// Profesyonel - JS-only tam ekran / ortala scroll kontrolü
// Özellikler: wheel, touch, keyboard; smooth ease-in-out; direction-sensitive

(function () {
  "use strict";

  const DURATION = 900; // ms - geçiş süresi (daha yavaş istersen artır)
  const SENSITIVITY = 40; // touch / wheel eşik değeri
  const sections = Array.from(document.querySelectorAll("section"));
  if (!sections.length) return;

  let isAnimating = false;
  let rafId = null;

  // Kullanıcının viewport yüksekliğini al
  function vh() {
    return window.innerHeight || document.documentElement.clientHeight;
  }

  // Verilen section index için hedef scrollY (sayfa üstünden) hesapla
  function targetForIndex(i) {
    const sec = sections[i];
    const rect = sec.getBoundingClientRect();
    const secTop = window.scrollY + rect.top;
    const secHeight = rect.height;
    // Section'un orta noktasını viewport orta noktasına getir
    const target = secTop + secHeight / 2 - vh() / 2;
    // sayfa sınırlarını aşmamak için clamp
    const maxScroll = Math.max(document.documentElement.scrollHeight - vh(), 0);
    return Math.min(Math.max(target, 0), maxScroll);
  }

  // Geçerli (en yakın) section index'ini belirle (viewport ortasına göre)
  function getNearestSectionIndex() {
    const centerY = vh() / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    sections.forEach((sec, idx) => {
      const rect = sec.getBoundingClientRect();
      const secCenter = rect.top + rect.height / 2;
      const dist = Math.abs(secCenter - centerY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }

  // Ease function (easeInOutQuad)
  function ease(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  // Smooth scroll animation (requestAnimationFrame)
  function smoothScrollTo(targetY, duration = DURATION) {
    if (isAnimating) return Promise.resolve();
    isAnimating = true;
    const startY = window.scrollY;
    const delta = targetY - startY;
    const startTime = performance.now();

    return new Promise((resolve) => {
      function step(now) {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        const eased = ease(t);
        window.scrollTo(0, startY + delta * eased);

        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          isAnimating = false;
          rafId = null;
          resolve();
        }
      }
      rafId = requestAnimationFrame(step);
    });
  }

  // Kullanıcı girişlerini geçersiz kılma (animasyon sırasında)
  function tryScrollToIndex(i) {
    const idx = Math.max(0, Math.min(sections.length - 1, i));
    const tgt = targetForIndex(idx);
    return smoothScrollTo(tgt);
  }

  // Wheel handling (passive:false required)
  function onWheel(e) {
    if (isAnimating) {
      e.preventDefault();
      return;
    }
    // deltaY pozitif -> aşağı kaydırma; negatif -> yukarı
    const dir = e.deltaY;
    if (Math.abs(dir) < 2) return; // çok küçük hareketleri yok say

    e.preventDefault();

    const current = getNearestSectionIndex();
    const nextIndex = dir > 0 ? Math.min(current + 1, sections.length - 1) : Math.max(current - 1, 0);
    if (nextIndex === current) return;
    tryScrollToIndex(nextIndex);
  }

  // Keyboard handler
  function onKey(e) {
    if (isAnimating) {
      e.preventDefault();
      return;
    }
    if (e.key === "ArrowDown" || e.key === "PageDown") {
      e.preventDefault();
      const cur = getNearestSectionIndex();
      tryScrollToIndex(Math.min(cur + 1, sections.length - 1));
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      const cur = getNearestSectionIndex();
      tryScrollToIndex(Math.max(cur - 1, 0));
    } else if (e.key === "Home") {
      e.preventDefault();
      tryScrollToIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      tryScrollToIndex(sections.length - 1);
    }
  }

  // Touch handling (basit)
  let touchStartY = null;
  function onTouchStart(e) {
    if (e.touches && e.touches.length) {
      touchStartY = e.touches[0].clientY;
    }
  }
  function onTouchEnd(e) {
    if (touchStartY === null) return;
    const endY = (e.changedTouches && e.changedTouches[0] && e.changedTouches[0].clientY) || touchStartY;
    const diff = touchStartY - endY;
    if (Math.abs(diff) < SENSITIVITY) {
      touchStartY = null;
      return;
    }
    if (isAnimating) {
      touchStartY = null;
      return;
    }
    const current = getNearestSectionIndex();
    const nextIndex = diff > 0 ? Math.min(current + 1, sections.length - 1) : Math.max(current - 1, 0);
    if (nextIndex !== current) tryScrollToIndex(nextIndex);
    touchStartY = null;
  }

  // Resize sırasında hedefleri yeniden hizalamak için: animasyon yoksa mevcut sektion'ı ortala
  function onResize() {
    if (isAnimating) return;
    const cur = getNearestSectionIndex();
    const tgt = targetForIndex(cur);
    // ani teleport yerine kısa yumuşak hizalama
    smoothScrollTo(tgt, 350);
  }

  // Başlangıçta mevcut en yakın section'ı tam ortala (sayfa yüklenince)
  function initAlign() {
    const cur = getNearestSectionIndex();
    const tgt = targetForIndex(cur);
    // küçük gecikme ile başlat (kullanıcı hızlı açıyorsa daha stabil)
    setTimeout(() => {
      smoothScrollTo(tgt, 500);
    }, 80);
  }

  // Event listener'ları ekle
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKey, { passive: false });
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchend", onTouchEnd, { passive: true });
  window.addEventListener("resize", onResize);

  // Eğer kullanıcı manuel olarak fareyi sürükleyip bırakırsa (scroll), bitince nearest'e yapıştır
  // "scroll" boyunca animasyon başlamasın, scroll bittiğinde hizala
 // let scrollTimeout = null;
  //window.addEventListener(
    //"scroll",
   // () => {
   //   if (isAnimating) return;
    //  if (scrollTimeout) clearTimeout(scrollTimeout);
     // scrollTimeout = setTimeout(() => {
      //  const cur = getNearestSectionIndex();
      //  tryScrollToIndex(cur);
     // }, 120); // kullanıcı scroll'u bıraktıktan sonra 120ms içinde hizala
   // },
    //{ passive: true }
  //);

  // İlk hizalama
  if (document.readyState === "complete" || document.readyState === "interactive") {
    initAlign();
  } else {
    document.addEventListener("DOMContentLoaded", initAlign);
  }

  // Temizlik fonksiyonu (gerekirse konsoldan çağırabilirsin)
  window.__destroyScrollSections = function () {
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchend", onTouchEnd);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("scroll", () => {});
    if (rafId) cancelAnimationFrame(rafId);
  };
})();
