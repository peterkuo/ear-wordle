// Original EarWordle vinyl + Wordle note tiles icon generator (zero dependencies).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n >>> 0);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function blend(dst, src, a) {
  const inv = 1 - a;
  return [
    Math.round(dst[0] * inv + src[0] * a),
    Math.round(dst[1] * inv + src[1] * a),
    Math.round(dst[2] * inv + src[2] * a)
  ];
}

function roundedRectAlpha(x, y, rx, ry, rw, rh, rad) {
  const cx = rx + rw / 2;
  const cy = ry + rh / 2;
  const dx = Math.max(Math.abs(x - cx) - (rw / 2 - rad), 0);
  const dy = Math.max(Math.abs(y - cy) - (rh / 2 - rad), 0);
  const dist = Math.hypot(dx, dy) - rad;
  return Math.max(0, Math.min(1, 0.5 - dist));
}

mkdirSync('icons', { recursive: true });

for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const cx = n / 2;
  const cy = n * 0.44;
  const outerR = n * 0.34;
  const labelR = n * 0.135;
  const holeR = n * 0.04;

  const tileColors = [
    [0x22, 0xc5, 0x5e], // green
    [0xea, 0xb3, 0x08], // yellow
    [0xfa, 0xf7, 0xf0], // ivory
    [0x22, 0xc5, 0x5e], // green
    [0x3f, 0x3f, 0x46]  // gray
  ];

  for (let y = 0; y < n; y++) {
    data[y * (n * 3 + 1)] = 0;
    for (let x = 0; x < n; x++) {
      const px = x + 0.5;
      const py = y + 0.5;

      // Subtle charcoal radial background
      const bgDist = Math.hypot(px - cx, py - cy) / (n * 0.72);
      let rgb = blend([0x1c, 0x1b, 0x22], [0x11, 0x11, 0x15], Math.min(1, bgDist));

      // Vinyl disc
      const d = Math.hypot(px - cx, py - cy);
      const discA = Math.max(0, Math.min(1, outerR - d + 0.75));
      if (discA > 0) {
        let vinyl = [0x19, 0x19, 0x1f];
        // Subtle groove rings
        const ringWave = Math.sin((d / outerR) * 44);
        if (d > labelR + n * 0.02 && d < outerR - n * 0.015 && ringWave > 0.65) {
          vinyl = [0x26, 0x26, 0x30];
        }
        // Gold gloss sheen arc on top-right & bottom-left
        const angle = Math.atan2(py - cy, px - cx);
        const sheen = Math.pow(Math.max(0, Math.cos(angle + 0.85)), 6) * 0.18 +
                      Math.pow(Math.max(0, Math.cos(angle - 2.29)), 6) * 0.12;
        if (d > labelR + n * 0.015 && d < outerR - n * 0.01) {
          vinyl = blend(vinyl, [0xf5, 0xc4, 0x51], sheen);
        }
        // Rim highlight
        if (d > outerR - n * 0.012) {
          vinyl = blend(vinyl, [0xff, 0xff, 0xff], 0.14);
        }
        rgb = blend(rgb, vinyl, discA);
      }

      // Warm gold center label
      const labelA = Math.max(0, Math.min(1, labelR - d + 0.75));
      if (labelA > 0) {
        const labelCol = blend([0xf5, 0xc4, 0x51], [0xca, 0x8a, 0x04], Math.min(1, d / labelR * 0.5));
        rgb = blend(rgb, labelCol, labelA);
      }

      // Spindle hole
      const holeA = Math.max(0, Math.min(1, holeR - d + 0.75));
      if (holeA > 0) {
        rgb = blend(rgb, [0x14, 0x14, 0x18], holeA);
      }

      // Five crisp Wordle note bars underneath vinyl
      const tileW = n * 0.115;
      const tileH = n * 0.082;
      const gap = n * 0.025;
      const totalW = tileW * 5 + gap * 4;
      const startX = (n - totalW) / 2;
      const tileY = n * 0.825;
      for (let i = 0; i < 5; i++) {
        const a = roundedRectAlpha(px, py, startX + i * (tileW + gap), tileY, tileW, tileH, n * 0.02);
        if (a > 0) {
          rgb = blend(rgb, tileColors[i], a);
        }
      }

      const off = y * (n * 3 + 1) + 1 + x * 3;
      data[off] = rgb[0];
      data[off + 1] = rgb[1];
      data[off + 2] = rgb[2];
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
console.log('Generated EarWordle icons (180, 192, 512)');
