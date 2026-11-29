// 角色參考圖:給 AI 影片模型(例如 Seedance)看「阿樹、陳師傅長這樣」。
// 沒有配音也沒有音樂,這裡的「時間」只用來選要畫哪一張:
//   @shu     阿樹(用 --format 1:1 算)
//   @master  陳師傅(用 --format 1:1 算)
//   @pair    兩人並排(16:9)
// 實際的算圖指令在 build.sh。
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const FPS = 30;
  const FORMAT = U.pickFormat('16:9');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const DURATION = 3;
  const PIECES = { shu: [0, 1], master: [1, 2], pair: [2, 3] };
  const markers = { shu: 0.5, master: 1.5, pair: 2.5 };
  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, PIECES, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
