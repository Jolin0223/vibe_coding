/* A silent welcome, independent of the case-study video controls. */
(() => {
  const video = document.getElementById('hero-video');
  if (!video) return;
  const artwork = video.closest('.buddy-button');
  let visible = false;
  let failed = false;
  let holding = false;
  let replayTimer;
  const connection = navigator.connection;
  const allowed = () => visible && !document.hidden && !failed &&
    !connection?.saveData && !document.documentElement.classList.contains('motion-off');

  function cancelReplay() {
    clearTimeout(replayTimer);
    replayTimer = undefined;
  }
  function play() {
    if (!allowed()) return;
    if (!video.hasAttribute('src')) video.src = video.dataset.src;
    video.muted = true;
    video.play().catch(error => {
      // A pause while a play request is pending is normal when scrolling away.
      if (error.name === 'AbortError') return;
      artwork.classList.remove('hero-video-ready');
    });
  }
  function scheduleReplay() {
    cancelReplay();
    if (!allowed()) return;
    replayTimer = setTimeout(() => {
      holding = false;
      if (!allowed()) return;
      video.currentTime = 0;
      play();
    }, 3000);
  }
  function sync() {
    if (!allowed()) {
      cancelReplay();
      video.pause();
      if (failed || connection?.saveData || document.documentElement.classList.contains('motion-off')) {
        artwork.classList.remove('hero-video-ready');
      }
      return;
    }
    if (holding || video.ended) scheduleReplay();
    else play();
  }
  video.addEventListener('playing', () => {
    if (!allowed()) { video.pause(); return; }
    artwork.classList.add('hero-video-ready');
  });
  video.addEventListener('ended', () => { holding = true; scheduleReplay(); });
  video.addEventListener('error', () => { failed = true; sync(); });
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.15;
    sync();
  }, { threshold: [0, 0.15] });
  observer.observe(artwork);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('portfolio-motion-change', sync);
  connection?.addEventListener('change', sync);
  // A direct greeting also retries playback if the browser blocked autoplay.
  artwork.addEventListener('click', sync);
  window.addEventListener('pagehide', () => { cancelReplay(); video.pause(); });
  window.addEventListener('pageshow', sync);
})();
