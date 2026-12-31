/*
 * SKILL สำหรับ Phaser 3.80.x (ชาร์จ → ส่ง → โดน)  ไม่ต้องแก้ไฟล์นี้
 * โหลดไฟล์ skill_man01_charge.js, skill_man01_travel.js, skill_man01_impact.js ก่อน แล้วจึงโหลดไฟล์นี้
 *   preload(): SKILLS.skill_man01.preload(this, { path: "vfx/" });
 *   ใช้สกิล:   SKILLS.skill_man01.cast(this, player, enemy, { onRelease: fn, onHit: fn });
 * options: casterHeight (px ค่าเริ่มต้น = player.displayHeight), depth, onRelease, onHit, onDone
 * คืนค่า { cancel() }  ทิศซ้าย/ขวาคำนวณจากตำแหน่งเป้าหมายให้เอง
 */
(function (root) {
  "use strict";
  var C = {
  "id": "skill_man01",
  "phases": {
    "charge": "skill_man01_charge",
    "travel": "skill_man01_travel",
    "impact": "skill_man01_impact"
  },
  "mode": "shot",
  "chargeMs": 1500,
  "travelMs": 900,
  "arc": 0,
  "count": 1,
  "scale": {
    "charge": 1,
    "travel": 1,
    "impact": 1.3
  }
};
  function part(k) { return C.phases[k] ? root.VFX[C.phases[k]] : null; }
  function preload(scene, o) { ["charge", "travel", "impact"].forEach(function (k) { if (part(k)) part(k).preload(scene, o); }); }
  function cast(scene, caster, target, o) {
    o = o || {};
    var h = o.casterHeight || caster.displayHeight || 128, depth = o.depth || 20, live = [], timers = [], tweens = [];
    var dir = target.x >= caster.x ? 1 : -1, unit = h * 512 / 260 / 384;
    function play(k, x, y, p) {
      if (!part(k)) return null;
      var f = part(k).play(scene, x, y, Object.assign({ scale: unit * C.scale[k], depth: depth, flipX: dir < 0 }, p));
      live.push(f); return f;
    }
    function later(ms, fn) { timers.push(scene.time.delayedCall(ms, fn)); }
    function tween(ms, step, done) { tweens.push(scene.tweens.addCounter({ from: 0, to: 1, duration: ms, onUpdate: function (t) { step(t.getValue()); }, onComplete: done })); }
    function hit() {
      play("impact", target.x, target.y);
      if (o.onHit) o.onHit(target);
      if (o.onDone) later(part("impact") ? part("impact").config.duration.ms : 0, o.onDone);
    }
    var ch = part("charge");
    if (ch) play("charge", caster.x, caster.y, { follow: caster, frameRate: ch.config.duration.frames * 1000 / C.chargeMs });
    later(C.chargeMs, function () {
      if (o.onRelease) o.onRelease();
      var x0 = caster.x, y0 = caster.y;
      if (C.mode === "drop") {
        var d = part("travel");
        if (d) play("travel", target.x, target.y, { loop: false, frameRate: d.config.duration.frames * 1000 / C.travelMs });
        later(C.travelMs, hit);
      } else if (C.mode === "beam") {
        var b = play("travel", (x0 + target.x) / 2, (y0 + target.y) / 2, { loop: true, width: Math.hypot(target.x - x0, target.y - y0) * 1.2, height: unit * C.scale.travel * 384, rotation: Math.atan2(target.y - y0, (target.x - x0) * dir) * dir });
        later(C.travelMs, function () { if (b) b.destroy(); hit(); });
      } else if (C.mode === "dash") {
        var s = play("travel", x0, y0, { follow: caster, loop: true, offsetX: h * 0.25 * dir });
        tween(C.travelMs, function (q) { var e = 1 - Math.pow(1 - q, 3); caster.x = x0 + (target.x - x0 - h * 0.5 * dir) * e; }, function () {
          if (s) s.destroy(); hit();
          later(350, function () { tween(220, function (q) { caster.x = caster.x + (x0 - caster.x) * q; }, function () { caster.x = x0; }); });
        });
      } else {
        for (var i = 0; i < C.count; i++) (function (i) {
          later(i * C.travelMs * 0.14, function () {
            var lane = C.count > 1 ? (i - (C.count - 1) / 2) * h * 0.22 : 0, f = play("travel", x0, y0, { loop: true });
            tween(C.travelMs * (1 - i * 0.14), function (q) {
              if (f) f.setPosition(x0 + (target.x - x0) * q, y0 + (target.y - y0) * q + lane * (1 - q) - Math.sin(Math.PI * q) * C.arc * h);
            }, function () { if (f) f.destroy(); if (i === C.count - 1) hit(); });
          });
        })(i);
      }
    });
    return { cancel: function () { timers.forEach(function (t) { t.remove(); }); tweens.forEach(function (t) { t.remove(); }); live.forEach(function (f) { f.destroy(); }); } };
  }
  root.SKILLS = root.SKILLS || {};
  root.SKILLS[C.id] = { id: C.id, config: C, preload: preload, cast: cast };
})(typeof globalThis !== "undefined" ? globalThis : this);
