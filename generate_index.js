const fs = require('fs');
const path = require('path');

// Read all SVG files from the svgs directory
const svgsDir = path.join(__dirname, 'svgs');
const svgFiles = fs.readdirSync(svgsDir)
  .filter(file => file.endsWith('.svg'))
  .sort();

console.log(`Found ${svgFiles.length} SVG files`);

// Generate the card HTML for each SVG
function generateCard(filename) {
  // Remove the file extension and convert filename to a readable name
  const nameWithoutExt = filename.replace('.svg', '');

  // Convert filename to display name
  // Remove "3d-animated-" prefix if present, replace hyphens with spaces
  let displayName = nameWithoutExt
    .replace(/^3d-animated-/, '')
    .replace(/-/g, ' ');

  return `            <div class="card" title="${filename}">
                <div class="icon-wrapper">
                    <img src="svgs/${filename}" alt="${displayName}" loading="lazy">
                </div>
                <div class="name">${displayName}</div>
            </div>`;
}

// Generate all card HTML
const cardsHtml = svgFiles.map(generateCard).join('\n');

// Read the template or create a new HTML structure
const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>3D Animated Icon Set</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
            background-color: #f1f5f9;
            color: #334155;
            margin: 0;
            padding: 40px;
        }
        .container {
            max-width: 1400px;
            margin: 0 auto;
        }
        .header {
            margin-bottom: 40px;
            text-align: center;
        }
        h1 {
            color: #0f172a;
            font-size: 2.5rem;
            font-weight: 800;
            margin-bottom: 10px;
            letter-spacing: -0.025em;
        }
        .subtitle {
            font-size: 1.125rem;
            color: #64748b;
            margin-bottom: 30px;
        }
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
            gap: 24px;
        }
        .card {
            background: white;
            border-radius: 16px;
            padding: 35px 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
            transition: all 0.2s ease-in-out;
            border: 1px solid #e2e8f0;
            cursor: pointer;
            overflow: hidden;
        }
        .card:hover {
            transform: translateY(-4px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            border-color: #cbd5e1;
        }
        .icon-wrapper {
            width: 100px;
            height: 100px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: visible;
        }
        img {
            max-width: 100%;
            max-height: 100%;
            width: auto;
            height: auto;
            object-fit: contain;
        }
        .name {
            font-size: 13px;
            font-weight: 600;
            color: #475569;
            text-align: center;
            word-break: break-word;
            text-transform: capitalize;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>3D Animated Icons</h1>
            <p class="subtitle">A complete gallery of ${svgFiles.length} custom designed 3D SVGs</p>
        </div>
        <div class="grid">
${cardsHtml}
        </div>
    </div>
</body>
</html>
`;

// Write the updated HTML file
fs.writeFileSync(path.join(__dirname, 'index.html'), htmlContent);
console.log('✓ index.html has been updated successfully!');
console.log(`✓ Total icons: ${svgFiles.length}`);
