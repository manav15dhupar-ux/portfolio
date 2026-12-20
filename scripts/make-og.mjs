import { readFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const photo = await readFile(resolve(root, "public/manav.jpg"));
const output = resolve(root, "public/og-image-v2.png");
const photoDataUri = `data:image/jpeg;base64,${photo.toString("base64")}`;

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
    <style>
      * { box-sizing: border-box; }
      html, body {
        width: 1200px;
        height: 630px;
        margin: 0;
        overflow: hidden;
      }
      body {
        position: relative;
        background: #f5ecc2;
        color: #34454c;
        font-family: "DM Sans", sans-serif;
      }
      h1 {
        position: absolute;
        top: 82px;
        left: 60px;
        margin: 0;
        font-family: "Instrument Serif", serif;
        font-size: 120px;
        font-weight: 400;
        line-height: 1;
        letter-spacing: -2px;
      }
      h1 span { display: block; }
      h1 .surname { font-style: italic; }
      .tagline {
        position: absolute;
        top: 365px;
        left: 60px;
        margin: 0;
        font-size: 36px;
        font-weight: 400;
        line-height: 1.25;
        white-space: nowrap;
      }
      .button {
        position: absolute;
        top: 465px;
        left: 60px;
        display: inline-flex;
        align-items: center;
        min-height: 96px;
        padding: 18px 34px;
        border-radius: 999px;
        background: #34454c;
        color: #f5ecc2;
        font-size: 36px;
        font-weight: 700;
        line-height: 1.2;
        white-space: nowrap;
      }
      .portrait {
        position: absolute;
        top: 75px;
        right: 60px;
        width: 360px;
        height: 480px;
        overflow: hidden;
        border-radius: 180px 180px 24px 24px;
        background: #d8a37b;
      }
      .portrait img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        mix-blend-mode: multiply;
      }
    </style>
  </head>
  <body>
    <h1><span>Manav</span><span class="surname">Dhupar.</span></h1>
    <p class="tagline">Aspiring ML &amp; MLOps engineer</p>
    <div class="button">View my projects →</div>
    <div class="portrait"><img src="${photoDataUri}" alt=""></div>
  </body>
</html>`;

await mkdir(dirname(output), { recursive: true });
const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(html, { waitUntil: "networkidle" });
  const fontsLoaded = await page.evaluate(async () => {
    await document.fonts.ready;
    await document.fonts.load('400 120px "Instrument Serif"');
    await document.fonts.load('400 36px "DM Sans"');
    await document.fonts.load('700 36px "DM Sans"');
    await document.fonts.ready;
    return (
      document.fonts.check('400 120px "Instrument Serif"') &&
      document.fonts.check('400 36px "DM Sans"') &&
      document.fonts.check('700 36px "DM Sans"')
    );
  });
  if (!fontsLoaded) {
    throw new Error("Google Fonts failed to load; refusing to render a fallback image.");
  }
  await page.locator(".portrait img").evaluate((image) => image.decode());
  await page.screenshot({ path: output, type: "png" });
  console.log(`Generated ${output} at 1200x630`);
} finally {
  await browser.close();
}
