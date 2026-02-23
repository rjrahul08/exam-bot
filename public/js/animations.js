(function initGsapMotion() {
  if (!window.gsap) return;
  gsap.from('.topbar', { y: -24, opacity: 0, duration: 0.7, ease: 'power2.out' });
  gsap.from('.card', { y: 20, opacity: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out' });

  const orbs = document.querySelectorAll('.orb');
  orbs.forEach((orb, index) => {
    gsap.to(orb, {
      x: index % 2 ? 14 : -14,
      y: index % 2 ? -10 : 10,
      repeat: -1,
      yoyo: true,
      duration: 3 + index,
      ease: 'sine.inOut'
    });
  });
})();
