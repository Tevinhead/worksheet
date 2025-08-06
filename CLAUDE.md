# Worksheet Generation Workflow

## Agent Workflow for Premium Quality Worksheets
When creating worksheets with agents, follow this strict sequence:
1. **SVG Artist** (optional, if custom graphics needed) - Creates high-quality educational illustrations
2. **Primary Education Expert** - Creates pedagogically sound content and structure
3. **Worksheet Designer** - Reviews educator's work and applies premium design optimizations
4. **Print Quality Officer** - Meticulously checks all elements, fixing misalignments and errors

This workflow ensures educational integrity first, then design excellence, and finally perfect print output.

### Quality Gates
- Each agent must meet specific criteria before passing to the next
- Any agent can reject and send work back for revision
- Print officer has final authority on quality

## Quick Start
1. Create/edit HTML worksheet
2. Generate print preview: `node generate-preview.js [filename.html]`
3. View preview: Read artifacts/preview-1.png, preview-2.png, etc.
4. Iterate based on visual inspection
5. Generate final PDF: `npm run pdf [filename.html]` or `node generate-pdf.js [filename.html] [output.pdf]`

## Commands
- `npm run preview` - Generate page-by-page print previews (default: index.html)
- `npm run pdf` - Create final PDF using Puppeteer (default: index.html)
- `npm run pdf:pagedjs` - Create PDF using pagedjs-cli (legacy method)
- `npm run build` - Run both preview and PDF generation

## Preview Analysis Checklist
✓ Content fits within page margins (12mm on all sides)
✓ No text or elements cut off at page breaks
✓ Proper spacing between sections (15-20px)
✓ Font sizes readable when printed (min 11pt body text)
✓ Headers have clear visual hierarchy
✓ Answer spaces are adequately sized
✓ Images/diagrams are crisp and properly aligned
✓ Page numbers are visible and consistent
✓ No orphaned headings at bottom of pages

## Common Iterations
- **Text overflow**: Reduce content or adjust spacing
- **Page break issues**: Add `page-break-inside: avoid` to sections
- **Margin problems**: Check CSS @page rules match PDF generation
- **Blurry previews**: Increase DPI in preview generation
- **Preview/PDF mismatch**: Use `.worksheet` class wrapper with fixed A4 dimensions

## Important CSS Structure
For consistent preview and PDF generation, worksheets should use:
```css
.worksheet {
    width: 210mm;
    height: 297mm;
    padding: 12mm;
    box-sizing: border-box;
}
```

## Educational Standards
- Age-appropriate content and language
- Clear learning objectives stated
- Progressive difficulty within worksheet
- Visual elements support learning goals
- Adequate practice problems
- Space for student name/date/class

## Workflow Example
```bash
# 1. Edit worksheet
# 2. Generate preview
node generate-preview.js art-exam.html
# 3. Check each page (Claude Code uses Read tool)
# 4. Make adjustments to HTML/CSS
# 5. Repeat until satisfied
# 6. Generate final PDF
npm run pdf art-exam.html
# Or with custom output name:
node generate-pdf.js art-exam.html output/custom-name.pdf
```

## PDF Generation Methods
1. **Puppeteer (Recommended)**: Uses same engine for preview and PDF
   - Command: `npm run pdf` or `node generate-pdf.js`
   - Ensures consistency between preview and final output
   
2. **PagedJS (Legacy)**: Alternative method
   - Command: `npm run pdf:pagedjs`
   - May have preview/PDF mismatches if CSS not properly configured

## Worksheet Design Principles

### Activity-Specific Layouts
1. **Matching Activities**
   - Two-column layout with items to match
   - Minimum 4cm (150px) gap between columns for line drawing
   - Maximum 6 items per column
   - Clear numbering/lettering system
   - Items vertically aligned with consistent spacing

2. **Drawing Activities**
   - Portrait orientation boxes (taller than wide)
   - Minimum dimensions: 200px height x 300px width
   - Light border or grid lines optional
   - Clear space below for labels
   - Position reminder text outside the drawing area

3. **Fill-in-the-Blank**
   - Answer lines: exactly 200px length
   - Line height: 1.5em with underline
   - Consistent 10px spacing between blanks
   - Word bank styled as pills with 8px padding
   - Group related blanks together

4. **Multiple Choice**
   - Clear radio buttons or checkboxes (14px size)
   - 20px spacing between options
   - Maximum 4-5 options per question
   - Indent options by 20px
   - Option letters/numbers in bold

5. **Labeling Activities**
   - Clear pointer lines from labels to diagram
   - Label boxes with white background
   - Minimum 14pt font for labels
   - Avoid overlapping lines
   - Number labels consistently

### Visual Hierarchy
- Title: 22-24pt, bold, primary color
- Section headers: 16-18pt, semi-bold
- Body text: 12pt minimum
- Instructions: 12pt, italic or distinct color
- Captions: 11pt, muted color

### Spacing Standards
- Page margins: 12mm all sides
- Section spacing: 20px between major sections
- Activity spacing: 18px between activities
- Paragraph spacing: 12px
- Line height: 1.5-1.7 for body text

### Color Guidelines
- Maximum 4 colors including black
- Primary color for headers and emphasis
- Secondary color for accents
- Muted colors for backgrounds
- Ensure sufficient contrast (WCAG AA)

### Print Optimization
- Maximum content area: 186mm x 273mm (A4 minus margins)
- 3mm safety zone from content edge
- Test in both color and grayscale
- All graphics minimum 300 DPI
- Avoid gradients in critical content
- Use web-safe fonts or embed fonts

### Content Density
- Target 60-70% content, 30-40% whitespace
- Maximum 2 pages for elementary worksheets
- Group related content together
- Use visual breaks between sections
- Balance text and visual elements

### Common Mistakes to Avoid
- Horizontal drawing boxes for vertical subjects
- Matching activities without line-drawing space
- Inconsistent answer line lengths
- Orphaned headers at page bottom
- Text too close to margins
- Overcrowded layouts
- Inconsistent spacing between similar elements