document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('heroVideo');
  if (!video) return;
  const scenes = [{id:'space',name:'太空 · 星海远行'},{id:'field',name:'麦田 · 风与丰收'},{id:'city',name:'港口 · 城市之光'},{id:'ocean',name:'海洋 · 深蓝之境'}];
  const index = Math.floor(Math.random() * scenes.length);
  let attempts = 0;
  const play = () => { if (!document.hidden) video.play().catch(() => {}); };
  const load = () => {
    const scene = scenes[(index + attempts) % scenes.length];
    document.getElementById('heroSceneName').textContent = scene.name;
    video.poster = `images/promo/${scene.id}.jpg?v=full-flow-1`;
    video.src = `images/promo/${scene.id}.mp4?v=full-flow-1`;
    video.muted = true; video.autoplay = true;
    video.defaultPlaybackRate = 1; video.playbackRate = 1;
    video.load(); play();
  };
  video.addEventListener('error', () => { if (++attempts < scenes.length) load(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); else play(); });
  load();
});
