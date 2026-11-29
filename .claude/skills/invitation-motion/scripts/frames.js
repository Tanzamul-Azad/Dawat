// Paste into the reference page with javascript_tool. Reads frames of the page's <video> into a
// contact sheet pinned over the page as an <img>, ready for a screenshot. Nothing is downloaded.
(() => {
  const video = document.querySelector('video');
  if (!video) return 'No <video> on this page yet — press play once, then run again.';
  video.muted = true;
  video.pause();
  // A video that is display:none or off screen draws black frames, so keep it painted underneath.
  video.style.cssText = 'position:fixed;left:0;top:0;width:540px;height:960px;z-index:1';
  const seek = (t) =>
    new Promise((resolve) => {
      video.addEventListener('seeked', resolve, { once: true });
      video.currentTime = t;
    });
  /** times: seconds; cols: per row; width: px per frame; crop: [sx, sy, sw, sh] in video pixels. */
  window.__sheet = async (times, cols, width, crop) => {
    const [sx, sy, sw, sh] = crop ?? [0, 0, video.videoWidth, video.videoHeight];
    const height = Math.round((width * sh) / sw);
    const canvas = document.createElement('canvas');
    canvas.width = cols * width;
    canvas.height = Math.ceil(times.length / cols) * (height + 16);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = '13px Arial';
    for (let i = 0; i < times.length; i++) {
      await seek(times[i]);
      await new Promise((r) => setTimeout(r, 120));
      const x = (i % cols) * width;
      const y = Math.floor(i / cols) * (height + 16);
      ctx.drawImage(video, sx, sy, sw, sh, x, y, width, height);
      ctx.fillStyle = '#ff0';
      ctx.fillText(`${times[i]}s`, x + 4, y + height + 12);
    }
    document.getElementById('__sheet')?.remove();
    const img = new Image();
    img.id = '__sheet';
    img.src = canvas.toDataURL('image/jpeg', 0.9);
    img.style.cssText = `position:fixed;left:0;top:0;z-index:2147483647;width:${canvas.width}px`;
    document.body.appendChild(img);
    return { duration: video.duration, size: [video.videoWidth, video.videoHeight] };
  };
  return { duration: video.duration, size: [video.videoWidth, video.videoHeight] };
})();
