const fs = require('fs');
const path = require('path');

const svgDir = path.join(__dirname, 'svgs');
const files = fs.readdirSync(svgDir).filter(f => f.endsWith('.svg'));

let count = 0;
for (const file of files) {
  const filePath = path.join(svgDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  let original = content;

  // Replace translateZ(val) with translate(-val * 1.22, -val * 1.22)
  content = content.replace(/translateZ\(([-\d\.]+)px\)/g, (match, zStr) => {
    let z = parseFloat(zStr);
    let trans = (-z * 1.2247).toFixed(1);
    return `translate(${trans}px, ${trans}px)`;
  });

  // Also catch translateZ without px
  content = content.replace(/translateZ\(([-\d\.]+)\)/g, (match, zStr) => {
    let z = parseFloat(zStr);
    let trans = (-z * 1.2247).toFixed(1);
    return `translate(${trans}px, ${trans}px)`;
  });

  // Replace animateTransform type="translate" with 3 values
  content = content.replace(/<animateTransform([^>]+)type="translate"([^>]+)values="([^"]+)"/g, (match, p1, p2, values) => {
    const parts = values.split(';').map(p => p.trim());
    const newParts = parts.map(part => {
      const coords = part.split(',').map(n => parseFloat(n.trim()));
      if (coords.length === 3) {
        let x = coords[0] || 0;
        let y = coords[1] || 0;
        let z = coords[2] || 0;
        // x_new = x - z*1.22, y_new = y - z*1.22
        let newX = (x - z * 1.2247).toFixed(1);
        let newY = (y - z * 1.2247).toFixed(1);
        return `${newX},${newY}`;
      }
      return part;
    });
    return `<animateTransform${p1}type="translate"${p2}values="${newParts.join('; ')}"`;
  });

  // Replace transform-style: preserve-3d
  content = content.replace(/transform-style:\s*preserve-3d;?/g, '');
  content = content.replace(/transform-style:\s*flat;?/g, '');

  // Replace rotateX(-60deg) -> scaleY(2)
  content = content.replace(/rotateX\(-60deg\)/g, 'scaleY(2)');
  content = content.replace(/rotateX\(90deg\)/g, 'scaleY(0)'); // Not really used but just in case
  
  if (original !== content) {
    fs.writeFileSync(filePath, content);
    console.log(`Fixed ${file}`);
    count++;
  }
}
console.log(`Fixed ${count} files.`);
