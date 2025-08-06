const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePreview(htmlFile = 'index.html') {
    console.log(`Generating preview for ${htmlFile}...`);
    
    // Ensure artifacts directory exists
    if (!fs.existsSync('artifacts')) {
        fs.mkdirSync('artifacts');
    }
    
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    // Set viewport to A4 size at higher DPI for clearer previews
    await page.setViewport({
        width: 1240,  // A4 width at ~150 DPI
        height: 1754, // A4 height at ~150 DPI
        deviceScaleFactor: 2 // Higher quality screenshots
    });
    
    // Load the HTML file
    const filePath = 'file:///' + path.resolve(htmlFile).replace(/\\/g, '/');
    await page.goto(filePath, { waitUntil: 'networkidle0' });
    
    // Inject CSS to ensure proper page sizing for preview
    await page.addStyleTag({
        content: `
            @media screen {
                body {
                    margin: 0;
                    padding: 0;
                    background: #f0f0f0;
                }
                .worksheet {
                    width: 210mm;
                    min-height: 297mm;
                    margin: 0 auto 20px;
                    background: white;
                    box-shadow: 0 0 10px rgba(0,0,0,0.1);
                }
            }
        `
    });
    
    // Get all worksheet pages
    const worksheets = await page.$$('.worksheet');
    
    if (worksheets.length === 0) {
        // If no .worksheet class, capture the full page
        await page.screenshot({
            path: 'artifacts/preview-1.png',
            fullPage: true
        });
        console.log('Generated preview-1.png (single page)');
    } else {
        // Capture each worksheet page separately
        for (let i = 0; i < worksheets.length; i++) {
            const worksheet = worksheets[i];
            const boundingBox = await worksheet.boundingBox();
            
            if (boundingBox) {
                await page.screenshot({
                    path: `artifacts/preview-${i + 1}.png`,
                    clip: {
                        x: boundingBox.x,
                        y: boundingBox.y,
                        width: boundingBox.width,
                        height: boundingBox.height
                    }
                });
                console.log(`Generated preview-${i + 1}.png`);
            }
        }
    }
    
    await browser.close();
    console.log('Preview generation complete!');
}

// Allow running with custom HTML file
const htmlFile = process.argv[2] || 'index.html';
generatePreview(htmlFile).catch(console.error);