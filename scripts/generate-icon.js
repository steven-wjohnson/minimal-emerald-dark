// Generates images/icon.png (256x256) with no dependencies.
// The icon shows an emerald-cut gem on the theme's background color.
// Run with: npm run icon
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const SIZE = 256;
const SS = 4; // supersampling factor for anti-aliasing

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const BG = hex("#1b1e23");
const BORDER = hex("#2e3238");
const GEM_DARK = hex("#3d8a64");
const GEM = hex("#74c69d");
const GEM_LIGHT = hex("#a8e0c3");
const TABLE = hex("#8fd6b1");

// Rounded square background.
function inRoundedRect(x, y, x0, y0, x1, y1, r) {
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const cx = Math.min(Math.max(x, x0 + r), x1 - r);
  const cy = Math.min(Math.max(y, y0 + r), y1 - r);
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
}

// Point-in-convex-polygon test (vertices given clockwise in screen space).
function inPoly(x, y, pts) {
  let sign = 0;
  for (let i = 0; i < pts.length; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[(i + 1) % pts.length];
    const c = (bx - ax) * (y - ay) - (by - ay) * (x - ax);
    if (c !== 0) {
      const s = Math.sign(c);
      if (sign === 0) sign = s;
      else if (s !== sign) return false;
    }
  }
  return true;
}

// Emerald cut: an octagon (rectangle with clipped corners) and an inner table.
const octagon = (cx, cy, w, h, c) => [
  [cx - w / 2 + c, cy - h / 2],
  [cx + w / 2 - c, cy - h / 2],
  [cx + w / 2, cy - h / 2 + c],
  [cx + w / 2, cy + h / 2 - c],
  [cx + w / 2 - c, cy + h / 2],
  [cx - w / 2 + c, cy + h / 2],
  [cx - w / 2, cy + h / 2 - c],
  [cx - w / 2, cy - h / 2 + c],
];
const outer = octagon(128, 128, 132, 168, 34);
const inner = octagon(128, 128, 76, 112, 18);

function shade(x, y) {
  if (!inRoundedRect(x, y, 0, 0, SIZE, SIZE, 48)) return null;
  if (!inRoundedRect(x, y, 4, 4, SIZE - 4, SIZE - 4, 44)) return BORDER;
  if (inPoly(x, y, inner)) return TABLE;
  if (inPoly(x, y, outer)) {
    // Facet shading: lighter toward the top-left, darker toward the bottom-right.
    const dx = x - 128, dy = y - 128;
    if (dy < -56 || (dx < -38 && dy < 0)) return GEM_LIGHT;
    if (dy > 56 || (dx > 38 && dy > 0)) return GEM_DARK;
    return GEM;
  }
  return BG;
}

const raw = Buffer.alloc((SIZE * 4 + 1) * SIZE);
for (let y = 0; y < SIZE; y++) {
  raw[y * (SIZE * 4 + 1)] = 0; // filter: none
  for (let x = 0; x < SIZE; x++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let sy = 0; sy < SS; sy++) {
      for (let sx = 0; sx < SS; sx++) {
        const c = shade(x + (sx + 0.5) / SS, y + (sy + 0.5) / SS);
        if (c) { r += c[0]; g += c[1]; b += c[2]; a += 1; }
      }
    }
    const o = y * (SIZE * 4 + 1) + 1 + x * 4;
    raw[o] = a ? Math.round(r / a) : 0;
    raw[o + 1] = a ? Math.round(g / a) : 0;
    raw[o + 2] = a ? Math.round(b / a) : 0;
    raw[o + 3] = Math.round((a / (SS * SS)) * 255);
  }
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(SIZE, 0);
ihdr.writeUInt32BE(SIZE, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // RGBA
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", ihdr),
  chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
  chunk("IEND", Buffer.alloc(0)),
]);

const out = path.join(__dirname, "..", "images", "icon.png");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, png);
console.log(`Wrote ${out} (${png.length} bytes)`);
