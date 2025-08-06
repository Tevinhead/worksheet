const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePDF(htmlFile = 'index.html', outputFile = null) {
    console.log(`Generating PDF for ${htmlFile}...`);
    
    // Ensure output directory exists
    if (!fs.existsSync('output')) {
        fs.mkdirSync('output');
    }
    
    // Determine output filename
    if (!outputFile) {
        const baseName = path.basename(htmlFile, path.extname(htmlFile));
        outputFile = `output/${baseName}.pdf`;
    }
    
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    // Load the HTML file
    const filePath = 'file:///' + path.resolve(htmlFile).replace(/\\/g, '/');
    await page.goto(filePath, { waitUntil: 'networkidle0' });
    
    // Generate PDF with A4 size and proper margins
    await page.pdf({
        path: outputFile,
        format: 'A4',
        printBackground: true,
        margin: {
            top: '12mm',
            right: '12mm',
            bottom: '12mm',
            left: '12mm'
        }
    });
    
    await browser.close();
    console.log(`PDF saved to ${outputFile}`);
}

// Allow running with custom HTML file and output
const htmlFile = process.argv[2] || 'index.html';
const outputFile = process.argv[3] || null;
generatePDF(htmlFile, outputFile).catch(console.error);