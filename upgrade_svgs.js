const fs = require('fs');
const path = require('path');

const svgDir = path.join(__dirname, 'svgs');
const targetFiles = [
  '3d-animated-bug.svg', '3d-animated-git.svg', '3d-animated-docker.svg',
  '3d-animated-cloud-server.svg', '3d-animated-firewall.svg', '3d-animated-vr.svg',
  '3d-animated-keyboard.svg', '3d-animated-qrcode.svg', '3d-animated-satellite.svg',
  '3d-animated-drone.svg', '3d-animated-smartwatch.svg', '3d-animated-usb.svg',
  '3d-animated-router.svg', '3d-animated-hologram.svg'
];

// Premium background defs to inject
const premiumDefs = `
    <!-- Premium Global Background -->
    <radialGradient id="premiumBg" cx="50%" cy="50%" r="60%">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="60%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#020617"/>
    </radialGradient>
    
    <radialGradient id="centerSpotlight" cx="50%" cy="50%" r="40%">
      <stop offset="0%" stop-color="rgba(56, 189, 248, 0.15)"/>
      <stop offset="100%" stop-color="rgba(56, 189, 248, 0)"/>
    </radialGradient>

    <!-- Ultra-soft premium shadow -->
    <filter id="premium-shadow" x="-50%" y="-50%" width="200%" height="200%">
      <feDropShadow dx="0" dy="30" stdDeviation="25" flood-color="#000" flood-opacity="0.7" />
      <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity="0.5" />
    </filter>
    
    <pattern id="premium-grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="1"/>
    </pattern>
`;

const premiumBackgroundNodes = `
  <!-- Premium Background & Grid Floor -->
  <rect width="100%" height="100%" fill="url(#premiumBg)" />
  
  <g transform="translate(400, 300) rotate(-45) scale(1, 0.5)">
    <!-- Floor grid mapped to isometric plane -->
    <rect x="-800" y="-800" width="1600" height="1600" fill="url(#premium-grid)" />
  </g>
  
  <rect width="100%" height="100%" fill="url(#centerSpotlight)" />
  <!-- End Premium Background -->
`;

for (const file of targetFiles) {
  const filePath = path.join(svgDir, file);
  if (!fs.existsSync(filePath)) {
    console.warn("Skipping " + file + ", not found.");
    continue;
  }

  let content = fs.readFileSync(filePath, 'utf-8');

  // 1. Normalize viewBox
  content = content.replace(/viewBox="[^"]+"/, 'viewBox="0 0 800 600"');

  // 2. Inject Defs
  if (!content.includes('id="premiumBg"')) {
    content = content.replace(/<defs>/, "<defs>\\n" + premiumDefs);
  }

  // 3. Inject Background & Grid
  content = content.replace(/<rect[^>]+fill="url\\(#bgGlow\\)"[^>]*>/, premiumBackgroundNodes);
  content = content.replace(/<rect[^>]+fill="url\\(#bgSpace\\)"[^>]*>/, premiumBackgroundNodes);
  content = content.replace(/<rect[^>]+fill="url\\(#(bgLight|bgSpaceLight)\\)"[^>]*>/, premiumBackgroundNodes);
  content = content.replace(/<rect[^>]+fill="#[0-9a-fA-F]+"[^>]*width="(800|100%)"[^>]*>/, premiumBackgroundNodes);
  content = content.replace(/<rect[^>]+width="(100%|800)"[^>]+height="(100%|800)"[^>]*>/, premiumBackgroundNodes);

  // 4. Update Drop shadows to premium-shadow
  content = content.replace(/filter="url\\(#(drop-shadow|shadow-3d)\\)"/g, 'filter="url(#premium-shadow)"');

  // 5. Center .stage and .iso-scene
  content = content.replace(/transform-origin:\s*400px\s*400px;/g, 'transform-origin: 400px 300px;');

  fs.writeFileSync(filePath, content);
  console.log("Processed " + file);
}

console.log('Done upgrading layouts and backgrounds.');
