const { createCanvas, loadImage } = require('canvas');
const fs = require('fs');
const path = require('path');

const screenshotDir = path.join(__dirname, 'screenshots');
const files = fs.readdirSync(screenshotDir).filter(f => f.endsWith('.png') && f.includes('-desktop'));

function extractDominantColors(imagePath, numColors = 7) {
  const img = loadImage(imagePath);
  const canvas = createCanvas(img.width, img.height);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);
  
  const imageData = ctx.getImageData(0, 0, img.width, img.height).data;
  const colorMap = {};
  const step = 4; // sample every 4th pixel for speed
  
  for (let i = 0; i < imageData.length; i += 4 * step) {
    const r = Math.round(imageData[i] / 32) * 32;
    const g = Math.round(imageData[i + 1] / 32) * 32;
    const b = Math.round(imageData[i + 2] / 32) * 32;
    const a = imageData[i + 3];
    
    if (a < 128) continue; // skip transparent
    
    const key = `${r},${g},${b}`;
    colorMap[key] = (colorMap[key] || 0) + 1;
  }
  
  const sorted = Object.entries(colorMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, numColors * 3); // get more candidates for deduplication
  
  // Deduplicate similar colors
  const colors = [];
  for (const [key, count] of sorted) {
    const [r, g, b] = key.split(',').map(Number);
    const hex = '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
    
    const isSimilar = colors.some(c => {
      const dr = c.r - r, dg = c.g - g, db = c.b - b;
      return Math.sqrt(dr * dr + dg * dg + db * db) < 60;
    });
    
    if (!isSimilar) {
      colors.push({ hex, r, g, b, count });
    }
    if (colors.length >= numColors) break;
  }
  
  return colors;
}

const results = {};
for (const file of files) {
  const portfolioId = file.split('-')[0];
  const pageLabel = file.replace(`${portfolioId}-`, '').replace('-desktop.png', '');
  const filePath = path.join(screenshotDir, file);
  
  try {
    const colors = extractDominantColors(filePath);
    const key = `${portfolioId}/${pageLabel}`;
    results[key] = {
      file,
      colors: colors.map(c => ({ hex: c.hex, r: c.r, g: c.g, b: c.b }))
    };
    console.log(`${portfolioId}/${pageLabel}: ${colors.map(c => c.hex).join(', ')}`);
  } catch (e) {
    console.log(`${portfolioId}/${pageLabel}: ERROR - ${e.message}`);
  }
}

fs.writeFileSync(path.join(__dirname, 'colors.json'), JSON.stringify(results, null, 2));
console.log('\nWritten colors.json');
