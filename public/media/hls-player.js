// Plays every <video data-hls="…/master.m3u8">: native HLS on Safari/iOS, hls.js elsewhere.
(function () {
  document.querySelectorAll('video[data-hls]').forEach(function (v) {
    var src = v.dataset.hls;
    if (v.canPlayType('application/vnd.apple.mpegurl')) {
      v.src = src;
    } else if (window.Hls && Hls.isSupported()) {
      // Nothing is downloaded until the visitor presses play.
      var hls = new Hls({ capLevelToPlayerSize: true, autoStartLoad: false });
      hls.loadSource(src);
      hls.attachMedia(v);
      v.addEventListener('play', function () { hls.startLoad(); }, { once: true });
    }
  });
})();
