// ============================================================
//  config.js —— 《后室：梦 Backroom:dream》统一调参文件
//  所有关卡共用的参数都在这里改；关卡单独的文件是 level0.js
// ============================================================

// 确定性 hash（无限迷宫逐格可复现，所有关卡通用）
export function hash2(x, z, salt) {
  let h = (Math.imul(x, 374761393) + Math.imul(z, 668265263) + Math.imul(salt, 2246822519)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export const clamp = (v, a, b) => v < a ? a : (v > b ? b : v);

export const CONFIG = {
  title: '后室：梦',
  titleEn: 'Backroom:dream',

  // ---------- 世界结构 ----------
  world: {
    cell: 5,            // 单格边长（米）
    chunk: 4,           // 每个区块的格数
    wallH: 3.5,         // 墙高
    wallT: 0.42,        // 墙厚
    viewR: 2,           // 区块加载半径
    wallP: 0.48,        // 墙体生成概率
    eye: 1.66,          // 站立视线高度
    sneakEye: 1.32,     // 潜行视线高度
    lieEye: 0.45,       // 开局躺地视线高度
    playerR: 0.42,      // 玩家碰撞半径
    startHeight: 26,    // 新存档高空坠落起点
    fallGravity: 14,    // 坠落重力
    spinSpeed: 2.6      // 坠落旋转速度
  },

  // ---------- 玩家 ----------
  player: {
    walk: 2.7,          // 走路速度
    run: 5.2,           // 奔跑速度（Shift / 摇杆推满）
    sneak: 1.6,         // 潜行速度
    accel: 13,          // 加速度
    stepLenWalk: 1.85,  // 脚步间隔（米）
    stepLenRun: 1.45
  },

  // ---------- 生命 / 恢复 ----------
  health: {
    max: 100,
    fakeDrainRadius: 2.2,   // 离假出口多近开始掉血
    fakeDrainPerSec: 5      // 掉血速度
  },
  heal: {
    amount: 40,             // 每次恢复量
    startCharges: 3,        // 初始恢复剂数量
    maxCharges: 5
  },

  // ---------- 出口门 ----------
  door: {
    realPromptDist: 2.9,    // 真出口弹出“逃离”按钮的距离
    fakePromptDist: 2.7,    // 假出口弹出“逃跑”按钮的距离
    fakeCount: 2,           // 靠近真出口时刷出的假门数量
    fakeSpawnMin: 5,        // 假门距离真门的格子数范围
    fakeSpawnMax: 11,
    teleportMin: 18,        // 点“逃离”后被丢出的距离（格）
    teleportMax: 33,
    glowColor: 0xffe2a0     // 真门辉光颜色（假门极轻微的偏绿，近看才能分辨）
  },

  // ---------- 存档 ----------
  save: {
    key: 'backroom_dream_saves_v1',
    autosaveSec: 8          // 自动存档间隔
  },

  // ---------- 操作灵敏度 ----------
  controls: {
    pcLook: 0.0026,         // 电脑模式鼠标灵敏度（无需按住左键）
    touchLook: 0.0052,      // 触屏滑动灵敏度
    touchRunThreshold: 0.86 // 摇杆推过这个幅度 = 奔跑
  },

  // ---------- 后处理默认参数（梦核 + 恐怖） ----------
  post: {
    bloomStrength: 1.0, bloomRadius: 0.65, bloomThreshold: 0.52,
    dofFocus: 8.5, dofAperture: 0.020, dofMaxblur: 0.014,
    saturation: 0.82, contrast: 1.12, pastel: 0.22,
    grain: 0, chroma: 0.005, vignette: 1.25, leak: 0.40,
    shadowTint: '#c9b88a', highlightTint: '#f2e6c4',
    quality: 'high'
  },

  // ---------- LOGO 播放时长（毫秒） ----------
  logos: [
    { file: 'LOGO.html',     dur: 13000 },
    { file: '主LOGO.html',   dur: 3200 },
    { file: '星海游戏.html', dur: 3200 },
    { file: '代码人生.html', dur: 3200 }
  ]
};
