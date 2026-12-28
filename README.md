# FileTools Kit (OmniCraft Studio)

**Live Site:** [https://www.filetoolskit.com](https://www.filetoolskit.com)

FileTools Kit is a free, privacy-first suite of browser-based file utilities built with React, TypeScript, Vite, and client-side WebAssembly/JavaScript libraries (`pdf-lib`, `PDF.js`, `jsPDF`, `mammoth`, `qrcode`, Web Crypto, and HTML5 Canvas).

All file operations run locally inside your browser tab. There is no file-upload processing API and no account or subscription required.

---

## Available Tools

### Document & Career
- **[PDF Suite](https://www.filetoolskit.com/pdf-suite):** Merge, split, rotate, watermark, and edit PDF metadata in the browser.
- **[Merge PDF](https://www.filetoolskit.com/merge-pdf):** Combine multiple PDF documents in order.
- **[Split PDF](https://www.filetoolskit.com/split-pdf):** Extract specific page ranges into a new PDF.
- **[Compress PDF](https://www.filetoolskit.com/compress-pdf):** Reduce PDF file size locally, with presets for **[200 KB](https://www.filetoolskit.com/compress-pdf-to-200kb)** and **[100 KB](https://www.filetoolskit.com/compress-pdf-to-100kb)** upload limits.
- **[Organize PDF](https://www.filetoolskit.com/organize-pdf) & [Rotate PDF](https://www.filetoolskit.com/rotate-pdf):** Reorder, rotate, and delete PDF pages.
- **[Add Page Numbers](https://www.filetoolskit.com/page-numbers):** Number PDF pages for theses, dissertations, and reports.
- **[Password Protect PDF](https://www.filetoolskit.com/password-protect-pdf):** Encrypt PDF files locally.
- **[JPG to PDF](https://www.filetoolskit.com/jpg-to-pdf) & [PDF to JPG](https://www.filetoolskit.com/pdf-to-jpg):** Convert between images and PDF pages.
- **[Word / DOCX to PDF](https://www.filetoolskit.com/word-to-pdf):** Convert `.docx` documents to PDF in the browser (`/docx-to-pdf` and `/word-to-pdf`).
- **[Resume Builder](https://www.filetoolskit.com/resume-builder):** Multi-step resume builder with local keyword-overlap scoring and PDF export.

### Media & Graphics
- **[Image Optimizer](https://www.filetoolskit.com/image-optimizer):** Resize and compress images to WebP, JPEG, or PNG.
- **[QR Generator](https://www.filetoolskit.com/qr-generator) & [SVG QR Generator](https://www.filetoolskit.com/svg-qr-code-generator):** Create static QR codes for URLs, Wi-Fi, and vCards with PNG, transparent PNG, and SVG export.
- **[SVG Studio](https://www.filetoolskit.com/svg-editor):** Edit SVG stroke/fill and export SVG, React JSX, or PNG.

### Developer & Data
- **[Dev Tools](https://www.filetoolskit.com/dev-tools):** **[CSV to JSON](https://www.filetoolskit.com/csv-to-json)**, **[JSON Formatter](https://www.filetoolskit.com/json-formatter)**, SQL formatter, regex tester, Base64, and SHA hashes.
- **[Markdown Editor](https://www.filetoolskit.com/markdown-editor):** Live Markdown preview with `.md` and HTML export.
- **[Text Diff](https://www.filetoolskit.com/text-diff):** Side-by-side text diff and unified `.patch` export.

### Productivity & Utilities
- **[File Converter](https://www.filetoolskit.com/file-converter):** Browser-based image, audio WAV, and document conversions.
- **[Social Studio](https://www.filetoolskit.com/social-studio):** Unicode text styles and post length checker.
- **[Health Calculator](https://www.filetoolskit.com/health-calc):** BMR, TDEE, and macro estimator (arithmetic only).
- **[Currency Worksheet](https://www.filetoolskit.com/currency-crypto):** Static example FX and fee comparison worksheet.

---

## Local Development

```bash
npm install
npm run dev
```

Build for production (compiles Vite bundle, injects JSON-LD schemas, and pre-renders static route shells):

```bash
npm run build
```

---

## Chrome Extension

A Manifest V3 quick-launcher extension is available in [`extension/`](./extension).

## License

MIT — see [`LICENSE`](./LICENSE).
