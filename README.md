# Educational Worksheet Generator

A professional worksheet generation system with Claude AI agent integration for creating high-quality, print-ready educational materials.

## Features

- 🤖 **AI-Powered Generation**: Uses Claude agents specialized in education, design, and print quality
- 📄 **Print-Ready Output**: Generates A4-sized PDFs with proper margins and page breaks
- 🎨 **Professional Design**: Clean, modern layouts optimized for student engagement
- 👁️ **Visual Preview**: Generate page-by-page previews before final PDF creation
- 📚 **Multiple Subject Support**: Includes examples for math, language arts, science, and more
- ✅ **Quality Assurance**: Built-in print quality checks and validation

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Git

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/worksheet-generator.git
cd worksheet-generator
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Generate Print Preview

Preview your worksheet before creating the final PDF:

```bash
# Default (uses index.html)
npm run preview

# Specific file
node generate-preview.js myworksheet.html
```

Preview images will be saved to `artifacts/preview-1.png`, `artifacts/preview-2.png`, etc.

### Generate PDF

Create the final print-ready PDF:

```bash
# Default (uses index.html)
npm run pdf

# Specific file
npm run pdf myworksheet.html

# With custom output name
node generate-pdf.js myworksheet.html output/custom-name.pdf
```

### Available Commands

- `npm run preview` - Generate page-by-page print previews
- `npm run pdf` - Create final PDF using Puppeteer (recommended)
- `npm run pdf:pagedjs` - Create PDF using PagedJS (legacy method)
- `npm run build` - Run both preview and PDF generation

## Claude Agent System

This project includes specialized Claude agents for worksheet creation:

### Agents

1. **Primary Education Expert** (`primary-education-expert.md`)
   - Creates pedagogically sound content
   - Ensures age-appropriate material
   - Structures learning objectives

2. **Worksheet Designer** (`worksheet-designer.md`)
   - Applies professional design principles
   - Optimizes visual hierarchy
   - Ensures proper spacing and layout

3. **Print Quality Officer** (`print-quality-officer.md`)
   - Validates A4 compliance
   - Checks margins and page breaks
   - Ensures print readiness

4. **SVG Artist** (`svg-artist.md`)
   - Creates educational illustrations
   - Generates scalable graphics
   - Optimizes for print quality

### Agent Workflow

The recommended workflow for creating premium worksheets:

1. **SVG Artist** (optional) - Create custom graphics if needed
2. **Primary Education Expert** - Develop educational content
3. **Worksheet Designer** - Apply design enhancements
4. **Print Quality Officer** - Final quality check

## Example Worksheets

The repository includes several example worksheets:

- `morphological-awareness-worksheet-enhanced.html` - DIBELS intervention for word structure
- `grade3-fractions.html` - Mathematics fractions worksheet
- `internet-worksheet.html` - Computer science basics
- `plant-parts-premium.html` - Science worksheet with diagrams
- `times-tables-grade3.html` - Multiplication practice

## Project Structure

```
worksheet-generator/
├── .claude/                  # Claude agent configurations
│   ├── agents/              # Agent prompt files
│   └── settings.local.json  # Local settings
├── generate-preview.js      # Preview generation script
├── generate-pdf.js          # PDF generation script
├── pagedjs-config.js        # PagedJS configuration
├── CLAUDE.md                # Claude-specific instructions
├── package.json             # Project dependencies
└── README.md                # This file
```

## Worksheet Design Principles

### Content Guidelines
- Maximum 2 pages for elementary (K-5)
- 60-70% content, 30-40% whitespace
- Progressive difficulty within worksheet
- Clear learning objectives

### Layout Standards
- **Matching Activities**: Two-column with 150px gap for line drawing
- **Drawing Boxes**: Portrait orientation (taller than wide)
- **Fill-in-the-blank**: 200px answer lines with 10px spacing
- **Multiple Choice**: 20px between options, 14px checkboxes

### Typography
- Title: 22-24pt, bold
- Section headers: 16-18pt, semi-bold
- Body text: 12pt minimum
- Never below 11pt for any text

### Print Optimization
- A4 size: 210mm x 297mm
- Margins: 12mm on all sides
- Content area: 186mm x 273mm
- Minimum 300 DPI for graphics

## Quality Checklist

Before finalizing a worksheet, ensure:

✓ Content fits within page margins  
✓ No text cut off at page breaks  
✓ Proper spacing between sections  
✓ Font sizes readable when printed  
✓ Clear visual hierarchy  
✓ Adequate answer spaces  
✓ Images are crisp and aligned  
✓ No orphaned headings  

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-worksheet`)
3. Commit your changes (`git commit -m 'Add amazing worksheet'`)
4. Push to the branch (`git push origin feature/amazing-worksheet`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

## Acknowledgments

- Built with Claude AI assistance
- Uses Puppeteer for PDF generation
- PagedJS for alternative PDF rendering