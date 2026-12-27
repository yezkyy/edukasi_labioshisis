import gsap from 'gsap';

export function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  // 1. Hero entrance animation
  const heroItems = document.querySelectorAll('.hero-stagger');
  if (heroItems.length > 0) {
    gsap.from(heroItems, {
      y: 26,
      opacity: 0,
      scale: 0.97,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  // 1b. Hero continuous looping float animations
  gsap.to('.hero-float-slow', {
    y: -10,
    rotation: 2,
    duration: 3.2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });

  gsap.to('.hero-float-medium', {
    y: 10,
    rotation: -2,
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });

  gsap.to('.hero-float-reverse', {
    y: -8,
    x: 5,
    duration: 2.9,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });

  // 2. Material cards stagger
  const cards = document.querySelectorAll('.material-card');
  if (cards.length > 0) {
    gsap.from(cards, {
      y: 16,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    });
  }

  // 3. Lightweight IntersectionObserver reveal for sections
  const sections = document.querySelectorAll<HTMLElement>('.reveal-section');
  if (sections.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              entry.target,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              }
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // 4. Subtle Scroll Parallax & Top Scroll Progress Bar
  const parallaxEls = document.querySelectorAll<HTMLElement>('[data-parallax]');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');

  if (parallaxEls.length > 0 || scrollProgressBar) {
    let ticking = false;
    const updateScrollEffects = () => {
      const scrollY = window.scrollY;

      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.1');
        const offset = scrollY * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });

      if (scrollProgressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;
        scrollProgressBar.style.width = `${progress.toFixed(1)}%`;
      }

      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateScrollEffects);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // 5. Subtle 3D Tilt Micro-interaction on [data-tilt-card]
  document.querySelectorAll<HTMLElement>('[data-tilt-card]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        rotateY: x * 5,
        rotateX: -y * 5,
        transformPerspective: 900,
        duration: 0.35,
        ease: 'power2.out',
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.45,
        ease: 'power2.out',
      });
    });
  });
}
