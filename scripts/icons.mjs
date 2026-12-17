// App icons for the PWA, drawn from the house-and-cup mark in the story section.
// The mark stays inside the maskable safe zone (a circle of 40% radius), so one design serves every platform.
import sharp from "sharp";

const out = "public/icons/";
const mark = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#244ac9"/>
  <g transform="translate(256 256) scale(1.15) translate(-200 -167)">
    <circle cx="200" cy="167" r="165" fill="#ffe17a"/>
    <path d="M76 162L199 58l124 104M110 140v122h181V140M151 163h86v25a43 40 0 0 1-86 0Zm87 5q47-7 26 22-9 10-27 8M184 146q-10-8 0-19m23 19q-10-8 0-19"
      fill="none" stroke="#244ac9" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`;

for (const [name, size] of [
  ["icon-192.png", 192],
  ["icon-512.png", 512],
  ["apple-touch-icon.png", 180],
]) {
  await sharp(Buffer.from(mark(size))).png().toFile(out + name);
}
await sharp(Buffer.from(mark(32))).png().toFile("src/app/icon.png");
