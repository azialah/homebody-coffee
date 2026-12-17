// Social share image (Open Graph / X card), 1200×630, built from committed hero images,
// so it runs without the owner's originals.
import sharp from "sharp";

const W = 1200, H = 630;
const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="#244ac9"/>
  <circle cx="940" cy="330" r="230" fill="#ffe17a"/>
  <text x="80" y="330" font-family="Arial Black, Helvetica, sans-serif" font-weight="900" font-size="68" fill="#ffe17a">GOOD COFFEE.</text>
  <text x="80" y="410" font-family="Arial Black, Helvetica, sans-serif" font-weight="900" font-size="68" fill="#ffe17a">SLOW DAYS.</text>
  <text x="82" y="490" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="30" fill="#fff9ed">Castillejos, Zambales · Philippines</text>
</svg>`;

const wordmark = await sharp("public/images/wordmark.png").resize({ width: 420 }).toBuffer();
const cup = await sharp("public/images/sea-salt.webp").resize({ height: 500 }).toBuffer();
const cupMeta = await sharp(cup).metadata();

await sharp(Buffer.from(bg))
  .composite([
    { input: wordmark, left: 80, top: 110 },
    { input: cup, left: Math.round(940 - cupMeta.width / 2), top: 80 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile("public/og.jpg");
