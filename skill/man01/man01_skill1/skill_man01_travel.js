/*
 * VFX MODULE สำหรับ Phaser 3.80.x (สร้างอัตโนมัติจาก VFX Studio ไม่ต้องแก้ไฟล์นี้)
 *
 * โหลด:   <script src="vfx/skill_man01_travel.js"></script>   หรือ   import "./vfx/skill_man01_travel.js";   หรือ   require()
 *         เรียกใช้ผ่าน  globalThis.VFX["skill_man01_travel"]   (แทน skill_man01_travel ด้วยค่า id ใน CONFIG ด้านล่าง)
 *
 * preload():  VFX.skill_man01_travel.preload(this);                    // ระบุโฟลเดอร์: preload(this, { path: "assets/vfx/" })
 * create():   const fx = VFX.skill_man01_travel.play(this, 400, 300);
 * ปรับแต่ง:   VFX.skill_man01_travel.play(this, x, y, { scale: 1.5, tint: 0x88ccff, depth: 20, follow: player, loop: true });
 * ควบคุม:     fx.pause(); fx.resume(); fx.restart(); fx.stop(); fx.stop({ fade: 300 }); fx.destroy();
 * อีเวนต์:     fx.on("complete", fn)   ชนิด: start, frame, complete, destroy
 * ล้างทั้งฉาก:  VFX.skill_man01_travel.destroyAll(this);
 *
 * พารามิเตอร์ของ play (ไม่ระบุ = ใช้ CONFIG.defaults):
 *   offsetX offsetY originX originY scale scaleX scaleY width height angle(องศา) rotation(เรเดียน)
 *   flipX flipY alpha tint(0xRRGGBB) tintFill blendMode("ADD"|"NORMAL"|"SCREEN"|"MULTIPLY") depth
 *   scrollFactor parent(Container) frameRate speed loop repeat delay repeatDelay fadeIn fadeOut (มิลลิวินาที)
 *   follow(วัตถุที่มี x,y) autoDestroy onStart onFrame onComplete onDestroy
 */
(function (root) {
  "use strict";
  var CONFIG = {
  "schema": "vfx-module",
  "schemaVersion": 1,
  "id": "skill_man01_travel",
  "phaser": "3.80.x",
  "meta": {
    "name": "skill_man01_travel",
    "description": "ยิงระยะไกล: travel - โจมตี: คอมโบสามดาบ",
    "usage": "เล่นที่จุดศูนย์กลางของสกิลหรือเป้าหมาย แบบวนต่อเนื่อง ต้องสั่ง stop/destroy เอง",
    "composedFrom": [
      "โจมตี: คอมโบสามดาบ"
    ],
    "colors": [],
    "notes": [
      "ภาพทุกชั้นถูกรวมเป็น sprite sheet เดียว ปรับแยกชั้นภายในไม่ได้",
      "tint เป็นการคูณสี ไม่ใช่การเปลี่ยนเฉดทั้งหมด",
      "blendMode ADD จะมองเห็นยากบนพื้นหลังสว่าง และต้องใช้ WebGL เพื่อให้ผลเหมือนต้นฉบับ"
    ]
  },
  "duration": {
    "frames": 24,
    "ms": 1000
  },
  "assets": [
    {
      "key": "vfx_skill_man01_travel",
      "type": "spritesheet",
      "file": "skill_man01_travel.png",
      "frameWidth": 384,
      "frameHeight": 384,
      "columns": 5,
      "rows": 5,
      "frames": 24,
      "width": 1920,
      "height": 1920
    }
  ],
  "animations": [
    {
      "key": "vfx_skill_man01_travel_play",
      "asset": "vfx_skill_man01_travel",
      "start": 0,
      "end": 23,
      "frameRate": 24,
      "repeat": -1
    }
  ],
  "layers": [
    {
      "animation": "vfx_skill_man01_travel_play",
      "x": 0,
      "y": 0,
      "alpha": 1,
      "depth": 0,
      "delay": 0,
      "blendMode": "ADD"
    }
  ],
  "defaults": {
    "offsetX": 0,
    "offsetY": 0,
    "originX": 0.5,
    "originY": 0.5,
    "scale": 1,
    "scaleX": null,
    "scaleY": null,
    "width": null,
    "height": null,
    "rotation": 0,
    "angle": null,
    "flipX": false,
    "flipY": false,
    "alpha": 1,
    "tint": null,
    "tintFill": false,
    "blendMode": null,
    "depth": 10,
    "scrollFactor": null,
    "parent": null,
    "frameRate": 24,
    "speed": 1,
    "loop": true,
    "repeat": -1,
    "delay": 0,
    "repeatDelay": 0,
    "fadeIn": 0,
    "fadeOut": 0,
    "follow": null,
    "autoDestroy": true
  }
};
  var BASE = "";
  if (typeof document !== "undefined" && document.currentScript && document.currentScript.src) {
    BASE = document.currentScript.src.replace(/[^\/]*(\?.*)?$/, "");
  }
  var live = new Set();

  function preload(scene, options) {
    var o = options || {};
    var path = o.path !== undefined ? o.path : BASE;
    if (path && !/\/$/.test(path)) path += "/";
    CONFIG.assets.forEach(function (a) {
      if (scene.textures.exists(a.key)) return;
      var url = (o.urls && o.urls[a.key]) || path + a.file;
      scene.load.spritesheet(a.key, url, { frameWidth: a.frameWidth, frameHeight: a.frameHeight, endFrame: a.frames - 1 });
    });
  }

  function create(scene) {
    CONFIG.animations.forEach(function (n) {
      if (scene.anims.exists(n.key)) return;
      if (!scene.textures.exists(n.asset)) throw new Error("[VFX " + CONFIG.id + "] ยังไม่ได้โหลดภาพ: เรียก preload(scene) ก่อน");
      scene.anims.create({
        key: n.key, frameRate: n.frameRate, repeat: n.repeat,
        frames: scene.anims.generateFrameNumbers(n.asset, { start: n.start, end: n.end })
      });
    });
  }

  function play(scene, x, y, params) {
    create(scene);
    var p = Object.assign({}, CONFIG.defaults, params || {});
    var repeat = p.loop ? -1 : (params && params.repeat !== undefined ? params.repeat : p.repeat);
    if (params && params.loop === false && repeat === -1) repeat = 0;
    var listeners = {}, sprites = [], elapsed = 0, paused = false, dead = false, fading = null;
    var bx = x || 0, by = y || 0;

    function emit(name, arg) {
      var cb = p["on" + name.charAt(0).toUpperCase() + name.slice(1)];
      if (cb) cb(fx, arg);
      (listeners[name] || []).slice().forEach(function (f) { f(fx, arg); });
    }
    function place() {
      if (p.follow) {
        if (p.follow.active === false) return fx.destroy();
        bx = p.follow.x; by = p.follow.y;
      }
      sprites.forEach(function (s) { s.setPosition(bx + p.offsetX + s.vfxLayer.x, by + p.offsetY + s.vfxLayer.y); });
    }
    function applyAlpha() {
      var f = 1, fps = p.frameRate, total = repeat < 0 ? Infinity
        : (CONFIG.duration.frames * (repeat + 1) / fps) * 1000 + p.repeatDelay * repeat;
      var t = elapsed - p.delay;
      if (p.fadeIn > 0) f *= Math.max(0, Math.min(1, t / p.fadeIn));
      if (p.fadeOut > 0 && total !== Infinity) f *= Math.max(0, Math.min(1, (total - t) / p.fadeOut));
      if (fading) f *= Math.max(0, 1 - (elapsed - fading.from) / fading.time);
      sprites.forEach(function (s) { s.setAlpha(p.alpha * s.vfxLayer.alpha * f); });
    }
    function update(time, delta) {
      if (dead || paused) return;
      elapsed += delta * p.speed;
      place();
      if (dead) return;
      applyAlpha();
      if (fading && elapsed - fading.from >= fading.time) fx.destroy();
    }
    function start() {
      elapsed = 0; paused = false; fading = null;
      sprites.forEach(function (s) {
        var layer = s.vfxLayer;
        s.setVisible(p.delay + layer.delay <= 0);
        s.anims.play({ key: layer.animation, frameRate: p.frameRate, repeat: repeat, delay: p.delay + layer.delay, repeatDelay: p.repeatDelay });
        s.anims.timeScale = p.speed;
      });
      place();
      if (!dead) applyAlpha();
    }

    var fx = {
      id: CONFIG.id,
      get sprite() { return sprites[0]; },
      get sprites() { return sprites.slice(); },
      get isAlive() { return !dead; },
      get isPaused() { return paused; },
      on: function (n, f) { (listeners[n] = listeners[n] || []).push(f); return fx; },
      off: function (n, f) { listeners[n] = (listeners[n] || []).filter(function (g) { return g !== f; }); return fx; },
      pause: function () { if (!dead) { paused = true; sprites.forEach(function (s) { s.anims.pause(); }); } return fx; },
      resume: function () { if (!dead) { paused = false; sprites.forEach(function (s) { s.anims.resume(); }); } return fx; },
      restart: function () { if (!dead) start(); return fx; },
      setPosition: function (nx, ny) { if (!dead) { bx = nx; by = ny; place(); } return fx; },
      stop: function (o) {
        if (dead) return fx;
        if (o && o.fade > 0) { fading = { from: elapsed, time: o.fade }; return fx; }
        sprites.forEach(function (s) { s.anims.stop(); });
        if (p.autoDestroy) fx.destroy();
        return fx;
      },
      destroy: function () {
        if (dead) return;
        dead = true;
        scene.events.off("update", update);
        scene.events.off("shutdown", fx.destroy);
        live.delete(fx);
        sprites.forEach(function (s) { s.destroy(); });
        sprites = [];
        emit("destroy");
        listeners = {};
      }
    };

    var done = 0;
    CONFIG.layers.forEach(function (layer, i) {
      var anim = CONFIG.animations.filter(function (n) { return n.key === layer.animation; })[0];
      var s = scene.add.sprite(0, 0, anim.asset, anim.start);
      s.vfxLayer = layer;
      s.setOrigin(p.originX, p.originY);
      var sx = p.scaleX !== null ? p.scaleX : p.scale, sy = p.scaleY !== null ? p.scaleY : p.scale;
      if (p.width !== null) sx = p.width / s.width;
      if (p.height !== null) sy = p.height / s.height;
      s.setScale(sx, sy).setFlip(p.flipX, p.flipY);
      if (p.angle !== null) s.setAngle(p.angle); else s.setRotation(p.rotation);
      var mode = p.blendMode !== null ? p.blendMode : layer.blendMode;
      s.setBlendMode(typeof mode === "string" ? Phaser.BlendModes[mode] : mode);
      if (p.tint !== null) { s.setTint(p.tint); if (p.tintFill) s.setTintFill(p.tint); }
      s.setDepth(p.depth + layer.depth);
      if (p.scrollFactor !== null) s.setScrollFactor(p.scrollFactor);
      if (p.parent) p.parent.add(s);
      s.on("animationstart", function () { s.setVisible(true); if (i === 0) emit("start"); });
      s.on("animationupdate", function (a, frame) { if (i === 0) emit("frame", frame.index - 1); });
      s.on("animationcomplete", function () {
        if (++done < CONFIG.layers.length) return;
        done = 0;
        emit("complete");
        if (p.autoDestroy) fx.destroy();
      });
      sprites.push(s);
    });
    scene.events.on("update", update);
    scene.events.once("shutdown", fx.destroy);
    live.add(fx);
    // เริ่มเล่นในจังหวะถัดไป เพื่อให้ .on("start") ที่ต่อท้าย play() ทำงานได้
    scene.events.once("preupdate", function () { if (!dead && !paused) start(); });
    if (sprites.length) { sprites.forEach(function (s) { s.setVisible(false); }); place(); }
    return fx;
  }

  function destroyAll(scene) {
    Array.from(live).forEach(function (f) { if (!scene || (f.sprite && f.sprite.scene === scene)) f.destroy(); });
  }

  var api = Object.freeze({
    id: CONFIG.id, config: CONFIG, meta: CONFIG.meta, defaults: Object.freeze(CONFIG.defaults),
    preload: preload, create: create, play: play, destroyAll: destroyAll,
    get activeCount() { return live.size; }
  });
  root.VFX = root.VFX || {};
  root.VFX[CONFIG.id] = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
