// ============================================================
//  level0.js —— 关卡 0：无限梦核（独立关卡文件）
//  以后做新关卡，复制此文件改成 level1.js 并在 LEVELS 里注册即可
// ============================================================
import * as THREE from 'three';
import { CONFIG, hash2 } from './config.js';

// ---------- 黄色地毯（本关地板：黄色） ----------
function makeYellowCarpet() {
  const S = 256;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#d8bd55'; g.fillRect(0, 0, S, S);          // 黄底
  for (let i = 0; i < 9000; i++) {
    const x = Math.random() * S, y = Math.random() * S;
    const v = Math.random();
    g.fillStyle = v > 0.5
      ? `rgba(240,214,110,${0.05 + Math.random() * 0.18})`   // 亮黄绒毛
      : `rgba(120,96,30,${0.05 + Math.random() * 0.2})`;     // 暗黄污渍
    g.fillRect(x, y, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
  for (let i = 0; i < 22; i++) {                             // 旧地毯压痕
    const x = Math.random() * S, y = Math.random() * S, r = 12 + Math.random() * 50;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(110,88,26,${0.05 + Math.random() * 0.12})`);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// ---------- 吊顶 ----------
function makeCeilTexture() {
  const S = 256;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#b8b096'; g.fillRect(0, 0, S, S);
  g.strokeStyle = 'rgba(110,102,80,.5)';
  g.lineWidth = 2;
  g.strokeRect(0, 0, S, S);
  g.beginPath(); g.moveTo(S / 2, 0); g.lineTo(S / 2, S); g.stroke();
  g.beginPath(); g.moveTo(0, S / 2); g.lineTo(S, S / 2); g.stroke();
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * S, y = Math.random() * S, r = 6 + Math.random() * 40;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(130,120,92,${0.04 + Math.random() * 0.09})`);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  const img = g.getImageData(0, 0, S, S), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 16;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// ---------- 墙壁贴图加载失败时的程序化兜底 ----------
function makeFallbackWallTexture() {
  const S = 512;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#b3a272'; g.fillRect(0, 0, S, S);
  for (let x = 0; x < S; x += 6) {
    const v = 0.5 + 0.5 * Math.sin(x * 0.62);
    g.fillStyle = `rgba(110,92,52,${0.035 + 0.045 * v})`;
    g.fillRect(x, 0, 3, S);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- 迷宫墙体逻辑（确定性，逐格可复现） ----------
const CHUNK = CONFIG.world.chunk;
function cellWalls(x, z) {
  let e = hash2(x, z, 1) < CONFIG.world.wallP;
  let s = hash2(x, z, 2) < CONFIG.world.wallP;

  // 每个区块强制打通一条向东、一条向南的通路
  const bcx = Math.floor(x / CHUNK), bcz = Math.floor(z / CHUNK);
  const rowOpen = Math.floor(hash2(bcx, bcz, 3) * CHUNK);
  const colOpen = Math.floor(hash2(bcx, bcz, 4) * CHUNK);
  const cellInRow = x - bcx * CHUNK, cellInCol = z - bcz * CHUNK;
  if (cellInCol === rowOpen && hash2(bcx, bcz, 5) < 0.6) e = false;
  if (cellInRow === colOpen && hash2(bcx, bcz, 6) < 0.6) s = false;

  // 防止四壁合围
  const wWest = hash2(x - 1, z, 1) < CONFIG.world.wallP;
  const nNorth = hash2(x, z - 1, 2) < CONFIG.world.wallP;
  if (e && s && wWest && nNorth) s = false;

  return { e, s };
}

// ---------- 关卡定义 ----------
export const Level0 = {
  id: 'level0',
  name: 'LEVEL 0 · 无限梦核',

  // 氛围
  background: 0x6d6134,
  fog: { color: 0x6d6134, density: 0.030 },
  hemi: { sky: 0xf2e2a8, ground: 0x4a3f18, intensity: 0.85 },
  ambient: { color: 0xf2e2a0, intensity: 0.22 },

  // 贴图
  wallTextureUrl: 'wall.png',
  makeFloorTexture: makeYellowCarpet,
  makeCeilTexture: makeCeilTexture,
  makeFallbackWallTexture: makeFallbackWallTexture,

  // 迷宫
  cellWalls: cellWalls,
  lampDensity: 0.22,

  // 出口门生成：离参考点多远（格）
  doorDistance: [7, 12]
};

// 关卡注册表（以后加关卡在这里登记）
export const LEVELS = {
  level0: Level0
};

export function getLevel(id) {
  return LEVELS[id] || Level0;
}
