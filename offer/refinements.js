'use strict';
const wechatPreview = document.querySelector('.wechat-preview');
wechatPreview.addEventListener('pointerenter', () => wechatPreview.classList.remove('is-dismissed'));
wechatPreview.addEventListener('focusin', () => wechatPreview.classList.remove('is-dismissed'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') wechatPreview.classList.add('is-dismissed');
});

const filmCover = document.getElementById('film-play');
const filmPlayer = document.querySelector('.film-player');
const filmVideo = document.getElementById('product-video');
const filmReset = document.getElementById('film-reset');
const filmChapters = document.getElementById('film-chapters');
function revealFilm() {
  filmCover.hidden = true;
  filmPlayer.hidden = false;
  filmReset.hidden = false;
  filmChapters.hidden = false;
}
filmCover.addEventListener('click', () => {
  revealFilm();
  filmVideo.play().catch(() => { filmVideo.controls = true; });
  filmVideo.focus();
});
filmVideo.addEventListener('play', revealFilm);
filmReset.addEventListener('click', () => {
  filmVideo.pause();
  filmCover.hidden = false;
  filmPlayer.hidden = true;
  filmReset.hidden = true;
  filmChapters.hidden = true;
  filmCover.focus();
});
