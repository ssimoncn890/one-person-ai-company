/* =========================================================
 * 2026 打工人年度奖状 · 马内的职场自救指南
 * 参加话题：#年度存档小工具大赏（6b09503e000000002200f665）
 *          #2026值得奖奖（6770997c000000004021147）
 * 说明：纯本地运行。用户照片仅在本机内存中用于绘制奖状图片，
 *       不向开发者自有服务器上传用户照片。
 * 兼容目标：ES2017 / Chrome 61
 * ========================================================= */
'use strict';

/* ---------------- 奖项库（12 个） ---------------- */
var AWARDS = [
  {
    key: 'xbs',
    title: '准时下班挑战者',
    citation: '在全员加班的大环境里，你用一次次卡点背包走证明：下班是一种能力。特发此状，以资鼓励明年继续。'
  },
  {
    key: 'gg',
    title: '需求改稿冠军',
    citation: '这一年你在「再改一版」中反复横跳，改稿无数版、初心从未变。每一版都更好，每一版都还没完，这份坚韧值得一个冠军。'
  },
  {
    key: 'hy',
    title: '会议室生存专家',
    citation: '你在无数次「简单对一下」中全身而退，练就两小时会里精准输出三分钟发言的神功。会议室的空气，因你而清醒。'
  },
  {
    key: 'bx',
    title: '报销单之王',
    citation: '发票贴得比邮票齐，流程追得比快递紧。每一张发票、每一次流程追踪，都值得被认真对待——这是本年度最励志的奇幻故事，恭喜加冕。'
  },
  {
    key: 'yd',
    title: '已读不回忍者',
    citation: '不是不回，是在等一个不加班的时机。你用「稍后回复」守护精神领地，用沉默对抗无效沟通。忍者之名，实至名归。'
  },
  {
    key: 'zw',
    title: '周五最晚走的人',
    citation: '不是舍不得走，是想给一周画上完整的句号。周五傍晚的灯光见过你。辛苦了，下一次也希望你能准时回家。'
  },
  {
    key: 'kq',
    title: '咖啡因研究员',
    citation: '全年实验样本：美式、拿铁、冷萃。研究结论：不是咖啡需要你，是你需要咖啡。恭喜你凭实力续命成功，成果显著。'
  },
  {
    key: 'dy',
    title: '带薪养生大师',
    citation: '你在工位完成了颈椎保养、眼部放松与深呼吸训练，证明打工和养生可以兼得。再忙也没忘记照顾自己，这份自我关照值得表彰。'
  },
  {
    key: 'kd',
    title: '跨部门翻译官',
    citation: '你把「尽快」翻译成「下周三前」，把「简单改改」翻译成「重做一遍」。全公司最稀缺的沟通基建，非你莫属。'
  },
  {
    key: 'yx',
    title: '压线交付艺术家',
    citation: '不是拖，是灵感需要时间发酵。每一次 deadline 前的惊险一跃，都完成了优雅落地。艺术，总是压轴登场。'
  },
  {
    key: 'fq',
    title: '工位氛围组组长',
    citation: '表情包储备全组第一，下午茶风向标，新同事的温暖港湾。你让办公室多了笑声，也让疲惫的同事感受到一点温暖。'
  },
  {
    key: 'jh',
    title: '救火消防员',
    citation: '哪里有「紧急」，哪里就有你。无数次临危受命、完美灭火，你一次次帮团队稳住局面。但也别忘了，解决问题不应该永远只靠你一个人。'
  }
];

/* ---------------- 题目（3 题，选项映射到奖项加分） ---------------- */
var QUESTIONS = [
  {
    text: '今年最值得奖的一件事是？',
    options: [
      { label: '终于准时下过班，还发了朋友圈', scores: { xbs: 3, dy: 1, yx: 1 } },
      { label: '熬大夜改的方案，一次就过了', scores: { gg: 3, yx: 2, kq: 1 } },
      { label: '在会议室舌战群儒，赢了', scores: { hy: 3, kd: 2, jh: 1 } },
      { label: '拖了半年的报销，终于批下来了', scores: { bx: 3, jh: 2, dy: 1 } }
    ]
  },
  {
    text: '今年最常加班到几点？',
    options: [
      { label: '从来不加班，到点就跑', scores: { xbs: 3, dy: 1, fq: 1 } },
      { label: '八九点吧，回家还能追个剧', scores: { kq: 2, zw: 2, gg: 1 } },
      { label: '十点是常态，十一点是惊喜', scores: { jh: 3, kq: 2, zw: 1 } },
      { label: '加班？我在工位养生摸鱼', scores: { dy: 3, fq: 2, yd: 1 } }
    ]
  },
  {
    text: '你觉得自己在团队里更像哪种角色？',
    options: [
      { label: '会议室里的端水大师', scores: { hy: 3, kd: 2, fq: 1 } },
      { label: '改稿改到怀疑人生的那张脸', scores: { gg: 3, yx: 1, kq: 1 } },
      { label: '已读不回，但活儿都干完了', scores: { yd: 3, dy: 1, xbs: 1 } },
      { label: '团队的气氛担当和快乐源泉', scores: { fq: 3, zw: 1, kd: 1 } }
    ]
  }
];

/* ---------------- 常量与状态 ---------------- */
var CERT_W = 1080;
var CERT_H = 1440;
var YEAR_TEXT = '二〇二六';
var TOPIC_TEXT = '#年度存档小工具大赏 · #2026值得奖奖';
var BRAND_TEXT = '马内的职场自救指南';

var state = {
  photoImg: null,   // 用户本地照片（Image 对象，仅内存）
  sceneIdx: 0,      // 未选照片时使用的插画场景序号
  qIdx: 0,
  answers: [],      // 每题选项序号
  rank: [],         // 排序后的奖项 key 列表
  rankIdx: 0
};

/* ---------------- 小工具工具函数 ---------------- */
function $(id) { return document.getElementById(id); }

function showScreen(id) {
  var screens = document.querySelectorAll('.screen');
  for (var i = 0; i < screens.length; i++) {
    if (screens[i].id === id) { screens[i].classList.add('active'); }
    else { screens[i].classList.remove('active'); }
  }
  window.scrollTo(0, 0);
}

var toastTimer = null;
function toast(msg) {
  var el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) { clearTimeout(toastTimer); }
  toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
}

function hasMiniTool() {
  return !!(window.xhs && window.xhs.miniTool);
}

function miniApi(name) {
  if (hasMiniTool() && typeof window.xhs.miniTool[name] === 'function') {
    return window.xhs.miniTool[name];
  }
  return null;
}

/* 中文数字日期 */
var CN_NUM = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
function cnDay(d) {
  if (d < 10) { return CN_NUM[d]; }
  if (d === 10) { return '十'; }
  if (d < 20) { return '十' + CN_NUM[d - 10]; }
  var t = Math.floor(d / 10);
  var r = d % 10;
  return CN_NUM[t] + '十' + (r ? CN_NUM[r] : '');
}
function cnMonth(m) {
  if (m === 10) { return '十月'; }
  if (m === 11) { return '十一月'; }
  if (m === 12) { return '十二月'; }
  return CN_NUM[m] + '月';
}
function cnDate() {
  var now = new Date();
  return YEAR_TEXT + '年' + cnMonth(now.getMonth() + 1) + cnDay(now.getDate()) + '日';
}

/* 文本按像素宽度换行（中文逐字断行，避头尾：行首标点跟随上一行） */
var NO_LINE_START = '，。、；：！？）]」』》…,.!?;:)';
function wrapText(ctx, text, maxWidth) {
  var lines = [];
  var line = '';
  for (var i = 0; i < text.length; i++) {
    var ch = text.charAt(i);
    if (ctx.measureText(line + ch).width > maxWidth && line) {
      if (NO_LINE_START.indexOf(ch) >= 0) {
        line += ch;
        continue;
      }
      lines.push(line);
      line = ch;
    } else {
      line += ch;
    }
  }
  if (line) { lines.push(line); }
  return lines;
}

/* ---------------- 插画场景绘制 ---------------- */
function drawNightScene(ctx, x, y, w, h) {
  var g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#141c3a');
  g.addColorStop(1, '#2a3560');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  /* 月亮 */
  ctx.fillStyle = '#f4e9c8';
  ctx.beginPath();
  ctx.arc(x + w * 0.78, y + h * 0.24, h * 0.13, 0, Math.PI * 2);
  ctx.fill();
  /* 星星 */
  ctx.fillStyle = 'rgba(244,233,200,0.8)';
  var stars = [[0.12, 0.15], [0.3, 0.1], [0.45, 0.22], [0.6, 0.12], [0.9, 0.4]];
  for (var i = 0; i < stars.length; i++) {
    ctx.fillRect(x + w * stars[i][0], y + h * stars[i][1], 3, 3);
  }
  /* 楼群 */
  var b1 = [0.02, 0.38, 0.18, 0.62, '#1b2450'];
  var b2 = [0.18, 0.52, 0.16, 0.48, '#222c58'];
  var b3 = [0.32, 0.42, 0.2, 0.58, '#1b2450'];
  var b4 = [0.5, 0.56, 0.14, 0.44, '#222c58'];
  var b5 = [0.62, 0.36, 0.22, 0.64, '#1b2450'];
  var b6 = [0.82, 0.5, 0.16, 0.5, '#222c58'];
  var bs = [b1, b2, b3, b4, b5, b6];
  for (var j = 0; j < bs.length; j++) {
    ctx.fillStyle = bs[j][4];
    ctx.fillRect(x + w * bs[j][0], y + h * bs[j][1], w * bs[j][2], h * bs[j][3]);
  }
  /* 唯一还亮着的窗 */
  ctx.fillStyle = '#f2c14e';
  ctx.fillRect(x + w * 0.685, y + h * 0.6, w * 0.05, h * 0.09);
  ctx.fillStyle = 'rgba(242,193,78,0.35)';
  ctx.fillRect(x + w * 0.67, y + h * 0.585, w * 0.08, h * 0.12);
}

function drawSunsetScene(ctx, x, y, w, h) {
  var g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#5a3a7a');
  g.addColorStop(0.5, '#d95f6b');
  g.addColorStop(1, '#f0a35e');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  /* 太阳 */
  ctx.fillStyle = '#f8d98a';
  ctx.beginPath();
  ctx.arc(x + w * 0.5, y + h * 0.58, h * 0.14, 0, Math.PI * 2);
  ctx.fill();
  /* 海面光带 */
  ctx.fillStyle = 'rgba(248,217,138,0.5)';
  ctx.fillRect(x + w * 0.42, y + h * 0.75, w * 0.16, h * 0.02);
  ctx.fillRect(x + w * 0.46, y + h * 0.81, w * 0.09, h * 0.02);
  /* 归途公路 */
  ctx.fillStyle = '#3a2a44';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.42, y + h);
  ctx.lineTo(x + w * 0.5, y + h * 0.86);
  ctx.lineTo(x + w * 0.58, y + h);
  ctx.closePath();
  ctx.fill();
  /* 飞鸟 */
  ctx.strokeStyle = 'rgba(60,30,50,0.8)';
  ctx.lineWidth = 3;
  var birds = [[0.28, 0.3], [0.36, 0.24], [0.44, 0.32]];
  for (var i = 0; i < birds.length; i++) {
    var bx = x + w * birds[i][0];
    var by = y + h * birds[i][1];
    ctx.beginPath();
    ctx.moveTo(bx - 10, by + 5);
    ctx.quadraticCurveTo(bx, by - 6, bx + 0, by + 1);
    ctx.quadraticCurveTo(bx, by - 6, bx + 10, by + 5);
    ctx.stroke();
  }
}

function drawDeskScene(ctx, x, y, w, h) {
  ctx.fillStyle = '#f3e6cf';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#e7d5b4';
  ctx.fillRect(x, y, w, h * 0.62);
  /* 墙上便签 */
  ctx.fillStyle = '#f2c14e';
  ctx.save();
  ctx.translate(x + w * 0.2, y + h * 0.2);
  ctx.rotate(-0.06);
  ctx.fillRect(-w * 0.06, -h * 0.08, w * 0.12, h * 0.16);
  ctx.restore();
  ctx.fillStyle = '#e8896a';
  ctx.save();
  ctx.translate(x + w * 0.4, y + h * 0.26);
  ctx.rotate(0.08);
  ctx.fillRect(-w * 0.05, -h * 0.07, w * 0.1, h * 0.14);
  ctx.restore();
  /* 桌面 */
  ctx.fillStyle = '#a5714b';
  ctx.fillRect(x, y + h * 0.62, w, h * 0.38);
  /* 显示器 */
  ctx.fillStyle = '#3d3a4e';
  ctx.fillRect(x + w * 0.56, y + h * 0.3, w * 0.3, h * 0.24);
  ctx.fillStyle = '#1e1c2a';
  ctx.fillRect(x + w * 0.665, y + h * 0.54, w * 0.03, h * 0.06);
  ctx.fillRect(x + w * 0.6, y + h * 0.6, w * 0.16, h * 0.03);
  /* 屏幕上的代码行 */
  ctx.fillStyle = '#7ee08a';
  ctx.fillRect(x + w * 0.585, y + h * 0.35, w * 0.18, h * 0.022);
  ctx.fillStyle = '#f2c14e';
  ctx.fillRect(x + w * 0.585, y + h * 0.4, w * 0.12, h * 0.022);
  ctx.fillStyle = '#8ab6f2';
  ctx.fillRect(x + w * 0.585, y + h * 0.45, w * 0.15, h * 0.022);
  /* 咖啡杯 */
  ctx.fillStyle = '#fff';
  ctx.fillRect(x + w * 0.36, y + h * 0.68, w * 0.07, h * 0.1);
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(x + w * 0.365, y + h * 0.69, w * 0.06, h * 0.02);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.4, y + h * 0.64);
  ctx.quadraticCurveTo(x + w * 0.42, y + h * 0.6, x + w * 0.4, y + h * 0.56);
  ctx.stroke();
  /* 绿植 */
  ctx.fillStyle = '#c96a4e';
  ctx.fillRect(x + w * 0.14, y + h * 0.78, w * 0.08, h * 0.1);
  ctx.fillStyle = '#4e8a5a';
  ctx.beginPath();
  ctx.ellipse(x + w * 0.18, y + h * 0.7, w * 0.06, h * 0.1, 0, 0, Math.PI * 2);
  ctx.fill();
}

var SCENE_DRAWERS = [drawNightScene, drawSunsetScene, drawDeskScene];
var SCENE_NAMES = ['加班的夜', '周五的夕阳', '我的工位'];

function drawSceneByIndex(ctx, idx, x, y, w, h) {
  SCENE_DRAWERS[idx](ctx, x, y, w, h);
}

/* 照片封页绘制到小预览 */
function drawScenePreviews() {
  for (var i = 0; i < SCENE_DRAWERS.length; i++) {
    var c = $('sceneCanvas' + i);
    if (!c) { continue; }
    var ctx = c.getContext('2d');
    drawSceneByIndex(ctx, i, 0, 0, c.width, c.height);
  }
}

/* ---------------- 奖项匹配 ---------------- */
function computeRank() {
  var scores = {};
  for (var i = 0; i < AWARDS.length; i++) { scores[AWARDS[i].key] = 0; }
  for (var q = 0; q < state.answers.length; q++) {
    var opt = QUESTIONS[q].options[state.answers[q]];
    if (!opt) { continue; }
    for (var k in opt.scores) {
      if (scores[k] !== undefined) { scores[k] += opt.scores[k]; }
    }
  }
  var keys = [];
  for (var key in scores) { keys.push(key); }
  keys.sort(function (a, b) {
    if (scores[b] !== scores[a]) { return scores[b] - scores[a]; }
    return (a < b ? -1 : 1);
  });
  state.rank = keys;
  state.rankIdx = 0;
}

function currentAward() {
  var key = state.rank[state.rankIdx % state.rank.length];
  for (var i = 0; i < AWARDS.length; i++) {
    if (AWARDS[i].key === key) { return AWARDS[i]; }
  }
  return AWARDS[0];
}

/* ---------------- 奖状绘制 ---------------- */
function goldGradient(ctx, x0, y0, x1, y1) {
  var g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, '#f7df9a');
  g.addColorStop(0.5, '#e8c36a');
  g.addColorStop(1, '#c9973f');
  return g;
}

function drawMedal(ctx, cx, cy, r) {
  /* 绶带 */
  ctx.fillStyle = '#d9ab52';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.5, cy + r * 0.5);
  ctx.lineTo(cx - r * 0.9, cy + r * 1.7);
  ctx.lineTo(cx - r * 0.15, cy + r * 1.2);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + r * 0.5, cy + r * 0.5);
  ctx.lineTo(cx + r * 0.9, cy + r * 1.7);
  ctx.lineTo(cx + r * 0.15, cy + r * 1.2);
  ctx.closePath();
  ctx.fill();
  /* 奖章主体 */
  ctx.fillStyle = goldGradient(ctx, cx - r, cy - r, cx + r, cy + r);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(122,18,24,0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
  ctx.stroke();
  /* 五角星 */
  ctx.fillStyle = '#8f1d22';
  ctx.beginPath();
  for (var i = 0; i < 5; i++) {
    var a1 = -Math.PI / 2 + i * (Math.PI * 2 / 5);
    var a2 = a1 + Math.PI / 5;
    var px1 = cx + Math.cos(a1) * r * 0.62;
    var py1 = cy + Math.sin(a1) * r * 0.62;
    var px2 = cx + Math.cos(a2) * r * 0.26;
    var py2 = cy + Math.sin(a2) * r * 0.26;
    if (i === 0) { ctx.moveTo(px1, py1); } else { ctx.lineTo(px1, py1); }
    ctx.lineTo(px2, py2);
  }
  ctx.closePath();
  ctx.fill();
}

function drawPhotoOrScene(ctx, award, img, x, y, w, h) {
  /* 象牙衬底 */
  ctx.fillStyle = '#f7ecd9';
  ctx.fillRect(x, y, w, h);
  var inset = 14;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x + inset, y + inset, w - inset * 2, h - inset * 2);
  ctx.clip();
  if (img) {
    var iw = img.naturalWidth || img.width;
    var ih = img.naturalHeight || img.height;
    var s = Math.max((w - inset * 2) / iw, (h - inset * 2) / ih);
    var dw = iw * s;
    var dh = ih * s;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  } else {
    drawSceneByIndex(ctx, state.sceneIdx, x + inset, y + inset, w - inset * 2, h - inset * 2);
  }
  ctx.restore();
  /* 金框 */
  ctx.strokeStyle = goldGradient(ctx, x, y, x + w, y + h);
  ctx.lineWidth = 6;
  ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  ctx.strokeStyle = 'rgba(122,18,24,0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 12, y + 12, w - 24, h - 24);
}

function drawSeal(ctx, cx, cy, r) {
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#f2c14e';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold ' + Math.round(r * 0.5) + 'px "Songti SC","STSong","SimSun",serif';
  ctx.fillText('马内', cx, cy - r * 0.32);
  ctx.font = Math.round(r * 0.3) + 'px "Songti SC","STSong","SimSun",serif';
  ctx.fillText('出品', cx, cy + r * 0.3);
  ctx.restore();
}

function renderCertificate() {
  var canvas = $('certCanvas');
  var ctx = canvas.getContext('2d');
  var W = CERT_W;
  var H = CERT_H;
  var award = currentAward();

  /* 背景 */
  var bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#a5252b');
  bg.addColorStop(1, '#71101a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  /* 顶部柔光 */
  var glow = ctx.createRadialGradient(W / 2, H * 0.2, 60, W / 2, H * 0.2, W * 0.8);
  glow.addColorStop(0, 'rgba(255,220,150,0.16)');
  glow.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  /* 细纹装饰（斜线） */
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 1;
  for (var i = -H; i < W; i += 26) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + H, H);
    ctx.stroke();
  }
  ctx.restore();

  /* 外层金框 */
  ctx.strokeStyle = goldGradient(ctx, 0, 0, W, H);
  ctx.lineWidth = 8;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(232,195,106,0.7)';
  ctx.strokeRect(60, 60, W - 120, H - 120);
  /* 角饰 */
  ctx.fillStyle = '#e8c36a';
  var corners = [[40, 40], [W - 60, 40], [40, H - 60], [W - 60, H - 60]];
  for (var c = 0; c < corners.length; c++) {
    ctx.save();
    ctx.translate(corners[c][0], corners[c][1]);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-9, -9, 18, 18);
    ctx.restore();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  /* 出品方抬头 */
  ctx.font = '30px "Songti SC","STSong","SimSun",serif';
  ctx.fillStyle = 'rgba(247,236,217,0.85)';
  ctx.fillText('— ' + BRAND_TEXT + ' 出品 —', W / 2, 122);

  /* 奖章 */
  drawMedal(ctx, W / 2, 196, 52);

  /* 兹授予 */
  ctx.font = '36px "Songti SC","STSong","SimSun",serif';
  ctx.fillStyle = 'rgba(247,236,217,0.92)';
  ctx.fillText('兹 授 予 · 每 一 位 认 真 生 活 的 打 工 人', W / 2, 316);

  /* 年度 */
  ctx.font = '40px "Songti SC","STSong","SimSun",serif';
  ctx.fillStyle = 'rgba(232,195,106,0.9)';
  ctx.fillText('—— ' + YEAR_TEXT + ' 年 度 ——', W / 2, 386);

  /* 奖项名（自动缩放至一行） */
  var title = award.title;
  var titleSize = 96;
  ctx.font = 'bold ' + titleSize + 'px "Songti SC","STSong","SimSun",serif';
  while (ctx.measureText(title).width > W - 220 && titleSize > 56) {
    titleSize -= 4;
    ctx.font = 'bold ' + titleSize + 'px "Songti SC","STSong","SimSun",serif';
  }
  var tg = goldGradient(ctx, W / 2 - 200, 410, W / 2 + 200, 520);
  ctx.fillStyle = tg;
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 3;
  ctx.fillText(title, W / 2, 494);
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  /* 授奖词卡片 */
  var boxW = 780;
  var boxX = (W - boxW) / 2;
  var boxY = 528;
  ctx.font = '34px "Songti SC","STSong","SimSun",serif';
  var citeLines = wrapText(ctx, award.citation, boxW - 116);
  var lineH = 52;
  var boxH = citeLines.length * lineH + 64;
  ctx.fillStyle = 'rgba(122,18,24,0.45)';
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeStyle = 'rgba(232,195,106,0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(boxX, boxY, boxW, boxH);
  /* 引号装饰 */
  ctx.font = 'bold 46px serif';
  ctx.fillStyle = 'rgba(232,195,106,0.8)';
  ctx.fillText('「', boxX + 26, boxY + 52);
  ctx.fillText('」', boxX + boxW - 26, boxY + boxH - 20);
  /* 授奖词正文 */
  ctx.font = '34px "Songti SC","STSong","SimSun",serif';
  ctx.fillStyle = '#f2dca8';
  ctx.textAlign = 'left';
  var startY = boxY + 62;
  for (var l = 0; l < citeLines.length; l++) {
    ctx.fillText(citeLines[l], boxX + 60, startY + l * lineH);
  }
  ctx.textAlign = 'center';

  /* 照片 / 场景 */
  var phW = 600;
  var phH = 310;
  var phX = (W - phW) / 2;
  var phY = boxY + boxH + 40;
  drawPhotoOrScene(ctx, award, state.photoImg, phX, phY, phW, phH);

  /* 特发此状 */
  ctx.font = '36px "Songti SC","STSong","SimSun",serif';
  ctx.fillStyle = 'rgba(247,236,217,0.92)';
  ctx.fillText('特 发 此 状 ， 以 资 鼓 励', W / 2, phY + phH + 60);

  /* 日期 */
  ctx.font = '30px "Songti SC","STSong","SimSun",serif';
  ctx.fillStyle = 'rgba(247,236,217,0.75)';
  ctx.fillText(cnDate(), W / 2, phY + phH + 112);

  /* 颁发方 + 印章 */
  ctx.font = 'bold 40px "Songti SC","STSong","SimSun",serif';
  ctx.fillStyle = '#f5d67b';
  ctx.fillText(BRAND_TEXT, W / 2, phY + phH + 162);
  drawSeal(ctx, W / 2 + 250, phY + phH + 134, 46);

  /* 底部话题 */
  ctx.font = '28px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillStyle = 'rgba(247,236,217,0.8)';
  ctx.fillText(TOPIC_TEXT, W / 2, H - 76);
}

function getCertDataUrl() {
  return $('certCanvas').toDataURL('image/png');
}

/* ---------------- 页面交互 ---------------- */
function initWelcome() {
  $('btnStart').addEventListener('click', function () {
    showScreen('screen-photo');
  });
}

function initPhotoScreen() {
  var fileInput = $('fileInput');
  fileInput.addEventListener('change', function () {
    var files = fileInput.files;
    if (!files || !files.length) { return; }
    var file = files[0];
    if (file.type && file.type.indexOf('image') !== 0) {
      toast('请选择图片文件');
      return;
    }
    $('photoLoading').classList.add('show');
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        state.photoImg = img;
        $('photoLoading').classList.remove('show');
        var pv = $('photoPreview');
        pv.src = img.src;
        pv.classList.add('show');
        toast('照片已读取，可用于生成奖状');
      };
      img.onerror = function () {
        $('photoLoading').classList.remove('show');
        toast('这张图片读不出来，换一张试试');
      };
      img.src = reader.result;
    };
    reader.onerror = function () {
      $('photoLoading').classList.remove('show');
      toast('照片读取失败，请重试');
    };
    reader.readAsDataURL(file);
  });

  for (var i = 0; i < SCENE_DRAWERS.length; i++) {
    (function (idx) {
      $('scene' + idx).addEventListener('click', function () {
        /* 切到插画时彻底清掉已选照片，避免生成奖状仍用旧照片 */
        state.photoImg = null;
        var pv = $('photoPreview');
        pv.classList.remove('show');
        pv.removeAttribute('src');
        $('fileInput').value = '';
        state.sceneIdx = idx;
        for (var j = 0; j < SCENE_DRAWERS.length; j++) {
          if (j === idx) { $('scene' + j).classList.add('selected'); }
          else { $('scene' + j).classList.remove('selected'); }
        }
      });
    })(i);
  }

  $('btnToQuiz').addEventListener('click', function () {
    state.qIdx = 0;
    state.answers = [];
    showQuizQuestion();
    showScreen('screen-quiz');
  });
  $('btnBackWelcome').addEventListener('click', function () {
    showScreen('screen-welcome');
  });
  $('btnQuizRestart').addEventListener('click', function () {
    /* 重新选图：回到配图页，并清掉上一次的照片与答案，避免残留 */
    state.photoImg = null;
    state.qIdx = 0;
    state.answers = [];
    var pv = $('photoPreview');
    pv.classList.remove('show');
    pv.removeAttribute('src');
    $('fileInput').value = '';
    showScreen('screen-photo');
  });
}

function showQuizQuestion() {
  var q = QUESTIONS[state.qIdx];
  $('quizStep').textContent = '第 ' + (state.qIdx + 1) + ' / ' + QUESTIONS.length + ' 题';
  $('quizQuestion').textContent = q.text;
  var box = $('quizOptions');
  while (box.firstChild) { box.removeChild(box.firstChild); }
  var keys = ['A', 'B', 'C', 'D'];
  for (var i = 0; i < q.options.length; i++) {
    (function (idx) {
      var btn = document.createElement('button');
      btn.className = 'opt-btn';
      btn.type = 'button';
      var span = document.createElement('span');
      span.className = 'opt-key';
      span.textContent = keys[idx] || (idx + 1) + '.';
      btn.appendChild(span);
      btn.appendChild(document.createTextNode(q.options[idx].label));
      btn.addEventListener('click', function () {
        state.answers[state.qIdx] = idx;
        if (state.qIdx + 1 < QUESTIONS.length) {
          state.qIdx++;
          showQuizQuestion();
        } else {
          computeRank();
          renderCertificate();
          showScreen('screen-result');
        }
      });
      box.appendChild(btn);
    })(i);
  }
}

function initResultScreen() {
  $('btnReroll').addEventListener('click', function () {
    state.rankIdx++;
    renderCertificate();
    toast('已换成：' + currentAward().title);
  });
  $('btnRestart').addEventListener('click', function () {
    state.qIdx = 0;
    state.answers = [];
    state.photoImg = null;
    var pv = $('photoPreview');
    pv.classList.remove('show');
    pv.removeAttribute('src');
    $('fileInput').value = '';
    showQuizQuestion();
    showScreen('screen-quiz');
  });
  $('btnSave').addEventListener('click', function () {
    saveCertificate();
  });
  $('btnPostNote').addEventListener('click', function () {
    postNote();
  });
}

/* 保存奖状：优先走小工具相册 API，否则降级为长按保存浮层 */
function saveCertificate() {
  var dataUrl = getCertDataUrl();
  var saveFn = miniApi('saveImageToPhotosAlbum');
  if (saveFn) {
    toast('正在保存…');
    saveFn.call(window.xhs.miniTool, { filePath: dataUrl }).then(function () {
      toast('已保存到手机相册');
    }).catch(function () {
      toast('保存未完成，可长按图片保存');
      showSaveOverlay(dataUrl);
    });
  } else {
    showSaveOverlay(dataUrl);
  }
}

function showSaveOverlay(dataUrl) {
  $('saveOverlayImg').src = dataUrl;
  $('saveOverlay').classList.add('show');
}

function initOverlay() {
  $('btnOverlayClose').addEventListener('click', function () {
    $('saveOverlay').classList.remove('show');
  });
  $('saveOverlay').addEventListener('click', function (e) {
    if (e.target && e.target.id === 'saveOverlay') {
      $('saveOverlay').classList.remove('show');
    }
  });
}

/* ---------------- 发笔记（大赛硬性要求） ----------------
 * 按《小红书小工具文档》§3.3 postNote 实现。
 * 说明：官方 postNote 参数表不含 tags/topicId 字段（文档明确
 * 「表中未声明的字段不要传」），因此两个活动话题以话题文本形式
 * 写入正文，发布时用户可在发布页一键带上。
 * ========================================================= */
var NOTE_TITLE = '我的2026年度奖状到账';
var NOTE_TOPIC_MAIN = '#年度存档小工具大赏[话题]#';
var NOTE_TOPIC_SUB = '#2026值得奖奖[话题]#';

function buildNoteContent(award) {
  var lines = [
    '叮！我的「' + YEAR_TEXT + '年度奖状」到账啦：',
    '',
    '🏆 ' + award.title,
    '',
    '授奖词：' + award.citation,
    '',
    '今年辛苦啦，明年也要准时下班、好好吃饭。',
    '你也来领一张属于你的年度奖状吧 →',
    NOTE_TOPIC_MAIN + ' ' + NOTE_TOPIC_SUB,
    '',
    '@马内的职场自救指南'
  ];
  return lines.join('\n');
}

function postNote() {
  var postFn = miniApi('postNote');
  if (!postFn) {
    toast('请在小红书 App 内打开本页面再发笔记哦');
    return;
  }
  toast('正在准备笔记素材…');
  var dataUrl = getCertDataUrl();
  var award = currentAward();
  var useWriteTemp = miniApi('writeTempFile');
  var prepare;
  if (useWriteTemp) {
    prepare = useWriteTemp.call(window.xhs.miniTool, { data: dataUrl }).then(function (res) {
      if (res && res.filePath) { return res.filePath; }
      return dataUrl;
    }).catch(function () {
      return dataUrl;
    });
  } else {
    prepare = Promise.resolve(dataUrl);
  }
  prepare.then(function (imgRef) {
    var payload = {
      title: NOTE_TITLE,
      content: buildNoteContent(award),
      pageType: 'photo_publish',
      mediaInfo: {
        image_resources: [{ url: imgRef }]
      }
    };
    return postFn.call(window.xhs.miniTool, payload).then(function () {
      toast('发布页已唤起，带上话题就能发布啦');
    }).catch(function () {
      toast('未能唤起发布页，请稍后再试');
    });
  });
}

/* ---------------- 启动 ---------------- */
function init() {
  drawScenePreviews();
  initWelcome();
  initPhotoScreen();
  initResultScreen();
  initOverlay();
  showScreen('screen-welcome');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
