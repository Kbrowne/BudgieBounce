// =========================================================================
// 2. CANVAS & CONSTANTS
// =========================================================================
const canvas = document.getElementById('gameCanvas');
const mainCtx = canvas.getContext('2d', { alpha: false });
let ctx = mainCtx;

const DEFAULT_WORLD_W = 3840;
let WORLD_W = DEFAULT_WORLD_W;
const WORLD_H = 920;
const FLOOR_Y = 820;

let VIEW_W = 960;
let VIEW_H = 540;
let DPR = 1;

function resizeCanvas() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.visualViewport ? window.visualViewport.width : window.innerWidth;
  const h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  canvas.width = Math.floor(w * DPR);
  canvas.height = Math.floor(h * DPR);
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';

  const targetH = w < 640 ? 600 : 560;
  const scale = h / targetH;
  VIEW_H = targetH;
  VIEW_W = w / scale;
}
window.addEventListener('resize', resizeCanvas);
window.addEventListener('orientationchange', () => setTimeout(resizeCanvas, 120));
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', resizeCanvas);
}
