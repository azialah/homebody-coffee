// App icons (browser, iPhone, Android/PWA) from the hmbdy app icon, assets/icon/hmbdy.png.
// The source has a bevelled frame and white rounded corners; platforms round icons themselves, so the corners
// are filled with the colour just inside the curve to make a full-bleed square.
// Maskable: the full-bleed art shrunk into the 80% safe zone, edges extended outward.
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const out = "public/icons/";
const SIZE = 512;
// Trim the source's bevelled frame (up to ~10px) before filling the corners.
const { data, info } = await sharp("assets/icon/hmbdy.png")
  .removeAlpha()
  .extract({ left: 12, top: 12, width: SIZE - 24, height: SIZE - 24 })
  .resize(SIZE, SIZE)
  .raw()
  .toBuffer({ resolveWithObject: true });
const W = info.width;
const isWhite = (x, y) => {
  const i = (y * W + x) * 3;
  return data[i] > 235 && data[i + 1] > 235 && data[i + 2] > 235;
};
for (const [cx, cy, dx, dy] of [
  [0, 0, 1, 1],
  [W - 1, 0, -1, 1],
  [0, W - 1, 1, -1],
  [W - 1, W - 1, -1, -1],
]) {
  let k = 0;
  while (isWhite(cx + dx * k, cy + dy * k)) k++;
  const R = Math.ceil(k / (1 - Math.SQRT1_2)) + 2; // corner radius from the white run on the diagonal
  const ox = cx + dx * R;
  const oy = cy + dy * R;
  for (let y = 0; y < R; y++)
    for (let x = 0; x < R; x++) {
      const px = cx + dx * x;
      const py = cy + dy * y;
      const vx = px - ox;
      const vy = py - oy;
      const d = Math.hypot(vx, vy);
      if (d < R - 14) continue;
      // Copy the pixel 18px inside the curve along the same angle (past the bevel).
      const sx = Math.round(ox + (vx / d) * (R - 18));
      const sy = Math.round(oy + (vy / d) * (R - 18));
      const i = (py * W + px) * 3;
      const s = (sy * W + sx) * 3;
      data[i] = data[s];
      data[i + 1] = data[s + 1];
      data[i + 2] = data[s + 2];
    }
}
const full = await sharp(data, { raw: info }).png().toBuffer();

for (const [file, size] of [
  ["icon-192.png", 192],
  ["icon-512.png", 512],
  ["apple-touch-icon.png", 180],
]) {
  await sharp(full).resize(size, size).png({ palette: true, quality: 90, effort: 10 }).toFile(out + file);
}
const png32 = await sharp(full).resize(32, 32).png().toBuffer();
await writeFile("src/app/icon.png", png32);
// Browsers still request /favicon.ico; an ICO may hold a PNG: 6-byte header, one 16-byte entry.
const ico = Buffer.alloc(22);
ico.writeUInt16LE(1, 2); // type: icon
ico.writeUInt16LE(1, 4); // one image
ico.writeUInt8(32, 6); // width
ico.writeUInt8(32, 7); // height
ico.writeUInt16LE(1, 10); // colour planes
ico.writeUInt16LE(32, 12); // bits per pixel
ico.writeUInt32LE(png32.length, 14);
ico.writeUInt32LE(22, 18); // image data offset
await writeFile("public/favicon.ico", Buffer.concat([ico, png32]));
const inner = Math.round(W * 0.8);
const pad = (W - inner) / 2;
await sharp(full)
  .resize(inner, inner)
  .extend({ top: pad, bottom: pad, left: pad, right: pad, extendWith: "copy" })
  .png({ palette: true, quality: 90, effort: 10 })
  .toFile(out + "icon-maskable-512.png");
