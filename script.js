/**
 * INVEST QUEST — script.js
 * 기능: 스무스 스크롤, 섹션 등장 애니메이션 (Intersection Observer)
 */

// ── 1. "앱 데모 보기" 버튼 → 데모 섹션으로 스무스 스크롤 ──
document.addEventListener('DOMContentLoaded', () => {

  const demoBtn = document.getElementById('demo-btn');
  if (demoBtn) {
    demoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('demo');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // 헤더 내 모든 앵커도 스무스 스크롤 적용
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── 2. Intersection Observer: 섹션 등장 효과 ──
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // 한 번 등장 후 재관찰 불필요
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,    // 요소의 12%가 보이면 트리거
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => observer.observe(el));

  // ── 3. 헤더 스크롤 시 그림자 강조 ──
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  }, { passive: true });

});


// ── 4. 기능 카드별 영상 팝업 ──
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('videoModal');
  const modalTitle = document.getElementById('videoModalTitle');
  const modalVideo = document.getElementById('featureDemoVideo');
  const modalSource = document.getElementById('featureDemoSource');
  const closeBtn = document.getElementById('videoModalClose');

  if (!modal || !modalTitle || !modalVideo || !modalSource) return;

  const openModal = (title, src) => {
    modalTitle.textContent = title;
    modalSource.src = src;
    modalVideo.load();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    modalVideo.pause();
    modalSource.src = '';
    modalVideo.load();
  };

  document.querySelectorAll('.feature-card__video-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.feature-card');
      if (!card) return;
      const src = card.dataset.video || '';
      const title = card.dataset.title || '기능 시연 영상';
      openModal(title, src);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
});
