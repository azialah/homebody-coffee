import sharp from "sharp";
const photo = "assets/original/Iced Vietnamese Sea Salt Coffee.jpeg";
const out = "public/images/";
const mask = Buffer.from(
  `<svg width="345" height="501" viewBox="315 461 345 501" xmlns="http://www.w3.org/2000/svg"><path fill="white" d="M320 543L325 526L326 512Q327 508 350 506L351 500C381 486 397 468 442 469Q488 466 545 470C575 473 600 492 622 500L623 505Q646 507 649 514L648 524L655 542Q654 547 633 551L626 581L600 845Q599 855 595 862L589 917C585 963 396 969 386 917L380 864Q376 856 375 842L348 582L342 552Q321 548 320 543Z"/></svg>`,
);
// Keep the original label and beverage. Lift highlights and shape the light on the plastic.
const crop = { left: 315, top: 461, width: 345, height: 501 };
const pixels = await sharp(photo).extract(crop).removeAlpha().raw().toBuffer();
for (let y = 0; y < 501; y++)
  for (let x = 0; x < 345; x++) {
    const u = (x - 172) / (170 - y * 0.14);
    const light =
      1.04 + 0.09 * Math.exp(-(((u + 0.68) / 0.16) ** 2)) - 0.065 * u;
    for (let c = 0; c < 3; c++) {
      const i = (y * 345 + x) * 3 + c;
      pixels[i] = Math.min(255, Math.max(0, (pixels[i] - 30) * light + 24));
    }
  }
await sharp(pixels, { raw: { width: 345, height: 501, channels: 3 } })
  .sharpen({ sigma: 0.85 })
  .composite([{ input: mask, blend: "dest-in" }])
  .webp({ quality: 96 })
  .toFile(out + "sea-salt.webp");
// Clear only the background outside the printed sticker outline.
const logo = sharp("assets/original/Homebody Cafe Logo.jpeg");
const {
  data,
  info: { width: w, height: h },
} = await logo.clone().greyscale().raw().toBuffer({ resolveWithObject: true });
const alpha = Buffer.alloc(w * h, 255);
const pending = [0];
while (pending.length) {
  const i = pending.pop();
  if (!alpha[i] || data[i] < 165) continue;
  alpha[i] = 0;
  if (i % w) pending.push(i - 1);
  if (i % w < w - 1) pending.push(i + 1);
  pending.push(i - w, i + w);
}
const sticker = await logo
  .joinChannel(alpha, { raw: { width: w, height: h, channels: 1 } })
  .png()
  .toBuffer();
await sharp(sticker)
  .trim()
  .resize(660)
  .png()
  .toFile(out + "wordmark.png");
const ice = sharp("assets/masters/ice.png");
const { width, height } = await ice.metadata();
for (let i = 0; i < 4; i++)
  await ice
    .clone()
    .extract({
      left: ((i % 2) * width) / 2,
      top: (Math.floor(i / 2) * height) / 2,
      width: width / 2,
      height: height / 2,
    })
    .resize(220)
    .webp({ quality: 85 })
    .toFile(out + "ice-" + i + ".webp");
await sharp("assets/masters/splash.png")
  .resize(1280)
  .webp({ quality: 82 })
  .toFile(out + "splash.webp");

// Fit each concept's liquid to the photographed cup, retaining its lid and label.
const base = await sharp(out + "sea-salt.webp")
  .ensureAlpha()
  .raw()
  .toBuffer();
const label = await sharp(
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="345" height="501"><path fill="white" d="M80 245L94 246L98 256L156 263L171 255L188 264L216 260L225 251L253 257L245 295L231 301L222 294L161 300L93 292L80 286Z"/></svg>`,
  ),
)
  .extractChannel("alpha")
  .blur(1)
  .raw()
  .toBuffer();
function bounds(buf, y) {
  let left = 0,
    right = 344;
  while (left < 344 && buf[(345 * y + left) * 4 + 3] < 170) left++;
  while (right > 0 && buf[(345 * y + right) * 4 + 3] < 170) right--;
  return [left, right];
}
for (const variant of [
  "americano",
  "latte",
  "caramel",
  "salted",
  "spanish",
  "sea-latte",
]) {
  const fill = await sharp("assets/masters/" + variant + ".png")
    .resize(345, 501, { fit: "fill" })
    .ensureAlpha()
    .raw()
    .toBuffer();
  const result = Buffer.from(base);
  for (let y = 87; y < 496; y++) {
    const sy = Math.round(100 + ((y - 87) * 385) / 409);
    const [a, b] = bounds(base, y),
      [l, r] = bounds(fill, sy);
    for (let x = a; x <= b; x++) {
      const i = y * 345 + x;
      const sx = Math.round(
        l + 4 + ((x - a) * (r - l - 8)) / Math.max(1, b - a),
      );
      const mix = Math.min(1, (y - 87) / 12) * (1 - label[i] / 255);
      for (let c = 0; c < 3; c++)
        result[4 * i + c] = Math.round(
          base[4 * i + c] * (1 - mix) + fill[(sy * 345 + sx) * 4 + c] * mix,
        );
    }
  }
  await sharp(result, { raw: { width: 345, height: 501, channels: 4 } })
    .webp({ quality: 92 })
    .toFile(out + variant + ".webp");
}
