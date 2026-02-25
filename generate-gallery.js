const fs = require('fs');
const path = require('path');

const svgDir = path.join(__dirname, 'svgs');
const files = fs.readdirSync(svgDir).filter(f => f.endsWith('.svg')).sort((a, b) => {
    // Basic sort but handle cases where names might sort weirdly
    return a.localeCompare(b);
});

let html = `<!DOCTYPE html>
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
            padding: 30px 15px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
            transition: all 0.2s ease-in-out;
            border: 1px solid #e2e8f0;
            cursor: pointer;
        }
        .card:hover {
            transform: translateY(-4px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            border-color: #cbd5e1;
        }
        .icon-wrapper {
            width: 80px;
            height: 80px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        img {
            width: 100%;
            height: 100%;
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
            <p class="subtitle">A complete gallery of ${files.length} custom designed 3D SVGs</p>
        </div>
        <div class="grid">
`;

files.forEach(file => {
    let name = file.replace('.svg', '').replace('3d-animated-', '').replace(/-/g, ' ');
    html += `            <div class="card" title="${file}">
                <div class="icon-wrapper">
                    <img src="svgs/${file}" alt="${name}" loading="lazy">
                </div>
                <div class="name">${name}</div>
            </div>\n`;
});

html += `        </div>
    </div>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('Generated index.html successfully with ' + files.length + ' icons.');
