# Shinjani Goyal — Portfolio

This repository contains a responsive portfolio website and a print-friendly resume page.

Preview locally:

1. Open `index.html` in your browser (no server required).
2. Or run a simple local server (Python):

```powershell
python -m http.server 8000
# then visit http://localhost:8000
```

Deploy to GitHub Pages:

1. Create a repo on GitHub and push this folder as the repository root.
2. In repo settings -> Pages, select the `main` branch and `/ (root)` as the folder.
3. Your site will be available at `https://<username>.github.io/<repo>`.

## Interaction pattern rules

The shared page script/styles implement: Dark Mode Swipe, Number Odometer, Text Decode, Drag Lift, Toast Stack, Swipe Actions, Checkmark Draw, Carousel Depth, and Delete Collapse. Preserve accessible controls, keyboard/reduced-motion behavior, persisted theme choice, and confirmation or undo for destructive actions.

Notes:
- `resume.html` is optimized for printing to PDF (use browser Print -> Save as PDF).
- `sg_resume.tex` is the source resume document and can be compiled locally with `pdflatex sg_resume.tex`.
