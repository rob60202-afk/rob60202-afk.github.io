// 角色參考圖:給 AI 影片模型(例如 Seedance)看「阿樹、陳師傅長這樣」,讓生成的畫面跟各集的角色一致。
// 每一張都是時間 t 的純函式(t 只用來選要畫哪一張)。
// 規則:
//   - 全身、正面站姿、表情自然,手放兩側(模型才看得到完整的衣服與比例)
//   - 工地造型:KIT.onSite(安全帽扣好頤帶、反光背心),跟第 8 集以後與長片一致
//   - 素色背景、沒有任何文字(參考圖裡的字,模型會照抄進畫面)
(function () {
  const G = globalThis.G, Studio = globalThis.Studio, KIT = globalThis.KIT, S = globalThis.SCORE;
  const W = G.W, H = G.H;
  const BG = '#F4F2ED';
  const CAST = { shu: KIT.CAST.shuSite, master: KIT.CAST.masterSite };
  globalThis.CAST = CAST;

  const SCALE = 1.72;      // 角色大小:全身剛好放進 1080 高的畫面
  const FEET = () => H - 72; // 腳底線

  function backdrop(ctx) {
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, W, H);
  }
  // 腳下一團淡淡的影子,人才站得住
  function shadow(ctx, x, y, rx) {
    ctx.save();
    ctx.fillStyle = 'rgba(58,42,32,0.16)';
    ctx.beginPath();
    ctx.ellipse(x, y + 6, rx, rx * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const shu = (x, y, s) => ({ x, y, s, pose: 'stand', style: CAST.shu, seed: 400, eyes: 'normal', mouth: 'smile', brows: 'neutral', blush: 0.35, look: 0 });
  const master = (x, y, s) => ({ x, y, s, pose: 'stand', style: CAST.master, seed: 440, eyes: 'normal', mouth: 'smile', brows: 'neutral', blush: 0.3, look: 0 });

  function single(ctx, make, shadowW) {
    backdrop(ctx);
    const feet = FEET();
    shadow(ctx, W / 2, feet, shadowW);
    KIT.person(ctx, make(W / 2, feet, SCALE));
  }
  function pair(ctx) {
    backdrop(ctx);
    const feet = FEET(), gap = 260;
    shadow(ctx, W / 2 - gap, feet, 210);
    shadow(ctx, W / 2 + gap, feet, 170);
    KIT.person(ctx, master(W / 2 - gap, feet, SCALE));
    KIT.person(ctx, shu(W / 2 + gap, feet, SCALE));
  }

  const P = S.PIECES;
  const which = (t) => (t < P.shu[1] ? 'shu' : t < P.master[1] ? 'master' : 'pair');
  Studio.film({
    post: () => ({ vignette: 0, grain: 0, paper: 0.12 }),
    fadeOut: 0,
    draw(ctx, t) {
      const k = which(t);
      if (k === 'shu') single(ctx, shu, 170);
      else if (k === 'master') single(ctx, master, 210);
      else pair(ctx);
    },
  });
})();
