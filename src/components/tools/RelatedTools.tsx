import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Layers,
  FileText,
  RefreshCw,
  Minimize2,
  QrCode,
  Code,
  Wrench,
  Shield,
  FileCheck,
  Hash,
  Share2,
  Check,
  Copy,
} from 'lucide-react';

interface RelatedItem {
  id: string;
  name: string;
  route: string;
  description: string;
  iconName: string;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Layers,
  FileText,
  RefreshCw,
  Minimize2,
  QrCode,
  Code,
  Shield,
  FileCheck,
  Hash,
};

const TOOL_CATALOG: RelatedItem[] = [
  { id: 'merge-pdf', name: 'Merge PDF', route: '/merge-pdf', description: 'Combine multiple PDFs in order locally in your browser.', iconName: 'Layers' },
  { id: 'split-pdf', name: 'Split PDF', route: '/split-pdf', description: 'Extract specific page ranges like 1-3,5 into a new PDF.', iconName: 'Layers' },
  { id: 'compress-pdf', name: 'Compress PDF', route: '/compress-pdf', description: 'Reduce PDF file size in-tab without uploading files.', iconName: 'Minimize2' },
  { id: 'compress-pdf-to-200kb', name: 'Compress PDF to 200 KB', route: '/compress-pdf-to-200kb', description: 'Shrink PDF documents to fit strict 200 KB portal limits.', iconName: 'Minimize2' },
  { id: 'compress-pdf-to-50kb', name: 'Compress PDF to 50 KB', route: '/compress-pdf-to-50kb', description: 'Compact PDF export targeting tight 50 KB form limits.', iconName: 'Minimize2' },
  { id: 'organize-pdf', name: 'Organize PDF', route: '/organize-pdf', description: 'Reorder, delete, or rearrange PDF pages visually.', iconName: 'Layers' },
  { id: 'rotate-pdf', name: 'Rotate PDF', route: '/rotate-pdf', description: 'Fix sideways or upside-down scanned PDF pages.', iconName: 'RefreshCw' },
  { id: 'page-numbers', name: 'Add Page Numbers', route: '/page-numbers', description: 'Add clean pagination to theses, dissertations, and reports.', iconName: 'FileText' },
  { id: 'password-protect-pdf', name: 'Protect PDF', route: '/password-protect-pdf', description: 'Lock sensitive PDFs with a password in your browser.', iconName: 'Shield' },
  { id: 'jpg-to-pdf', name: 'JPG to PDF', route: '/jpg-to-pdf', description: 'Turn photos and scanned JPG/PNG images into a PDF.', iconName: 'FileCheck' },
  { id: 'png-to-pdf', name: 'PNG to PDF', route: '/png-to-pdf', description: 'Convert PNG screenshots and graphics into a single PDF.', iconName: 'FileCheck' },
  { id: 'pdf-to-jpg', name: 'PDF to JPG', route: '/pdf-to-jpg', description: 'Export PDF pages as high-resolution JPG or PNG images.', iconName: 'RefreshCw' },
  { id: 'word-to-pdf', name: 'Word to PDF', route: '/word-to-pdf', description: 'Convert Word (.docx) files to clean PDF locally.', iconName: 'FileText' },
  { id: 'pdf-suite', name: 'PDF Suite', route: '/pdf-suite', description: 'All-in-one PDF merge, split, rotate, and watermark workspace.', iconName: 'Layers' },
  { id: 'resume-builder', name: 'Resume Builder', route: '/resume-builder', description: 'Build an ATS-friendly resume with keyword overlap scoring.', iconName: 'FileText' },
  { id: 'image-optimizer', name: 'Image Optimizer', route: '/image-optimizer', description: 'Resize and compress PNG, JPG, and WebP images locally.', iconName: 'Minimize2' },
  { id: 'webp-to-png', name: 'WebP to PNG', route: '/webp-to-png', description: 'Convert WebP images to universally supported PNG or JPG.', iconName: 'RefreshCw' },
  { id: 'file-converter', name: 'File Converter', route: '/file-converter', description: 'Convert images, WAV audio, and DOCX files in-browser.', iconName: 'RefreshCw' },
  { id: 'qr-generator', name: 'QR Generator', route: '/qr-generator', description: 'Create static PNG/SVG QR codes for URLs, Wi-Fi, and vCards.', iconName: 'QrCode' },
  { id: 'svg-qr-code-generator', name: 'SVG QR Generator', route: '/svg-qr-code-generator', description: 'Export infinitely scalable vector and transparent QR codes.', iconName: 'QrCode' },
  { id: 'csv-to-json', name: 'CSV to JSON', route: '/csv-to-json', description: 'Convert spreadsheet CSV exports to JSON arrays and back.', iconName: 'Code' },
  { id: 'json-formatter', name: 'JSON Formatter', route: '/json-formatter', description: 'Pretty-print, validate, and convert JSON payloads locally.', iconName: 'Code' },
  { id: 'dev-tools', name: 'Dev Tools', route: '/dev-tools', description: 'JSON/CSV, SQL formatter, regex tester, Base64, and SHA hashes.', iconName: 'Code' },
  { id: 'markdown-editor', name: 'Markdown Editor', route: '/markdown-editor', description: 'Write Markdown with live preview and HTML/MD export.', iconName: 'FileText' },
  { id: 'svg-studio', name: 'SVG Studio', route: '/svg-editor', description: 'Edit SVG colors/strokes and export SVG, JSX, or PNG.', iconName: 'Code' },
  { id: 'text-diff', name: 'Text Diff', route: '/text-diff', description: 'Compare two text versions side-by-side and export patches.', iconName: 'Hash' },
  { id: 'social-studio', name: 'Social Studio', route: '/social-studio', description: 'Unicode text styles and character limits for social posts.', iconName: 'FileText' },
  { id: 'health-calc', name: 'Health Calculator', route: '/health-calc', description: 'BMR, TDEE, and macro calculator (arithmetic estimates).', iconName: 'Wrench' },
  { id: 'currency-crypto', name: 'Currency Worksheet', route: '/currency-crypto', description: 'Example FX and transfer fee comparison worksheet.', iconName: 'Wrench' },
];

// Direct recommendations for high-intent workflows
const WORKFLOW_PAIRS: Record<string, string[]> = {
  'merge-pdf': ['compress-pdf-to-200kb', 'organize-pdf', 'page-numbers', 'password-protect-pdf'],
  'split-pdf': ['merge-pdf', 'organize-pdf', 'compress-pdf', 'pdf-to-jpg'],
  'compress-pdf': ['compress-pdf-to-200kb', 'merge-pdf', 'jpg-to-pdf', 'image-optimizer'],
  'compress-pdf-to-200kb': ['compress-pdf-to-50kb', 'merge-pdf', 'jpg-to-pdf', 'page-numbers'],
  'compress-pdf-to-100kb': ['compress-pdf-to-200kb', 'compress-pdf-to-50kb', 'merge-pdf', 'jpg-to-pdf'],
  'compress-pdf-to-50kb': ['compress-pdf-to-200kb', 'image-optimizer', 'jpg-to-pdf', 'merge-pdf'],
  'compress-pdf-to-500kb': ['compress-pdf-to-200kb', 'merge-pdf', 'page-numbers', 'organize-pdf'],
  'jpg-to-pdf': ['compress-pdf-to-200kb', 'merge-pdf', 'image-optimizer', 'png-to-pdf'],
  'png-to-pdf': ['jpg-to-pdf', 'compress-pdf-to-200kb', 'merge-pdf', 'webp-to-png'],
  'pdf-to-jpg': ['image-optimizer', 'webp-to-png', 'compress-pdf', 'split-pdf'],
  'organize-pdf': ['rotate-pdf', 'merge-pdf', 'page-numbers', 'compress-pdf'],
  'rotate-pdf': ['organize-pdf', 'merge-pdf', 'compress-pdf-to-200kb', 'split-pdf'],
  'password-protect-pdf': ['merge-pdf', 'compress-pdf', 'pdf-suite', 'organize-pdf'],
  'page-numbers': ['merge-pdf', 'split-pdf', 'compress-pdf-to-200kb', 'organize-pdf'],
  'pdf-suite': ['compress-pdf-to-200kb', 'page-numbers', 'resume-builder', 'pdf-to-jpg'],
  'word-to-pdf': ['compress-pdf-to-200kb', 'merge-pdf', 'page-numbers', 'resume-builder'],
  'docx-to-pdf': ['word-to-pdf', 'compress-pdf-to-200kb', 'merge-pdf', 'resume-builder'],
  'image-optimizer': ['webp-to-png', 'jpg-to-pdf', 'svg-studio', 'svg-qr-code-generator'],
  'webp-to-png': ['image-optimizer', 'png-to-pdf', 'file-converter', 'jpg-to-pdf'],
  'file-converter': ['word-to-pdf', 'webp-to-png', 'image-optimizer', 'csv-to-json'],
  'resume-builder': ['word-to-pdf', 'compress-pdf-to-200kb', 'merge-pdf', 'markdown-editor'],
  'qr-generator': ['svg-qr-code-generator', 'svg-studio', 'image-optimizer', 'social-studio'],
  'svg-qr-code-generator': ['qr-generator', 'svg-studio', 'image-optimizer', 'png-to-pdf'],
  'csv-to-json': ['json-formatter', 'text-diff', 'dev-tools', 'markdown-editor'],
  'json-formatter': ['csv-to-json', 'text-diff', 'dev-tools', 'markdown-editor'],
  'dev-tools': ['csv-to-json', 'json-formatter', 'text-diff', 'markdown-editor'],
  'markdown-editor': ['text-diff', 'json-formatter', 'resume-builder', 'csv-to-json'],
  'svg-studio': ['svg-qr-code-generator', 'image-optimizer', 'webp-to-png', 'qr-generator'],
  'text-diff': ['json-formatter', 'csv-to-json', 'markdown-editor', 'dev-tools'],
  'social-studio': ['qr-generator', 'image-optimizer', 'svg-studio', 'markdown-editor'],
  'health-calc': ['currency-crypto', 'resume-builder', 'qr-generator', 'dev-tools'],
  'currency-crypto': ['health-calc', 'csv-to-json', 'qr-generator', 'file-converter'],
};

export const RelatedTools: React.FC<{ currentSlug: string }> = ({ currentSlug }) => {
  const [copiedType, setCopiedType] = useState<'link' | 'embed' | null>(null);

  const normalizedSlug = currentSlug.replace(/^\//, '');
  const currentTool = TOOL_CATALOG.find(
    (t) => t.id === normalizedSlug || t.route === `/${normalizedSlug}`
  );
  const currentUrl = `https://www.filetoolskit.com/${normalizedSlug}`;
  const currentLabel = currentTool?.name || 'FileTools Kit';

  // Get targeted recommendations or fallback to popular tools
  const targetIds = WORKFLOW_PAIRS[normalizedSlug] || [];
  const suggested: RelatedItem[] = [];

  for (const tid of targetIds) {
    const match = TOOL_CATALOG.find((t) => t.id === tid && t.id !== normalizedSlug);
    if (match && !suggested.some((s) => s.id === match.id)) {
      suggested.push(match);
    }
  }

  const popularIds = ['compress-pdf-to-200kb', 'merge-pdf', 'csv-to-json', 'svg-qr-code-generator', 'word-to-pdf'];
  for (const pid of popularIds) {
    if (suggested.length >= 4) break;
    const pop = TOOL_CATALOG.find(
      (t) => t.id === pid && t.id !== normalizedSlug && !suggested.some((s) => s.id === t.id)
    );
    if (pop) suggested.push(pop);
  }

  const finalTools = suggested.slice(0, 4);
  if (finalTools.length === 0) return null;

  const handleCopy = (type: 'link' | 'embed') => {
    const text =
      type === 'link'
        ? currentUrl
        : `<a href="${currentUrl}" target="_blank" rel="noopener">Free ${currentLabel} on FileTools Kit (In-Browser, No Upload)</a>`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    });
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 mb-16" aria-label="Related tools">
      {/* Share & Cite Bar for Natural Backlinks */}
      <div className="mb-8 p-4 rounded-2xl bg-white/90 border border-orange-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFEDD5] text-[#EA580C] flex items-center justify-center shrink-0">
            <Share2 className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-black text-stone-900">Helpful tool? Share or cite it</p>
            <p className="text-[11px] text-stone-500">Zero uploads, no login — copy a direct link or blog attribution snippet.</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleCopy('link')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-xs font-bold text-[#C2410C] transition-colors cursor-pointer"
          >
            {copiedType === 'link' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedType === 'link' ? 'Copied URL!' : 'Copy Link'}</span>
          </button>
          <button
            type="button"
            onClick={() => handleCopy('embed')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-50 hover:bg-stone-100 border border-stone-200 text-xs font-bold text-stone-700 transition-colors cursor-pointer"
          >
            {copiedType === 'embed' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Code className="w-3.5 h-3.5" />}
            <span>{copiedType === 'embed' ? 'Copied HTML!' : 'Cite / Embed'}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 border-b border-orange-100 pb-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-[#EA580C]">Continue Your Workflow</span>
          <h2 className="text-xl sm:text-2xl font-black text-[#1C1917] tracking-tight mt-1">
            Related In-Browser Tools
          </h2>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#EA580C] hover:text-[#C2410C] transition-colors"
        >
          View all 25+ free tools <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {finalTools.map((tool) => {
          const IconComponent = (tool.iconName && ICON_MAP[tool.iconName]) || Wrench;
          return (
            <Link
              key={tool.id}
              to={tool.route}
              className="group relative flex flex-col justify-between p-4 rounded-2xl bg-white border border-orange-100/80 shadow-sm hover:shadow-md hover:border-orange-300 transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#EA580C] group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-[#C2410C] border border-orange-100">
                    Free · In-Tab
                  </span>
                </div>
                <h3 className="font-bold text-sm text-stone-900 group-hover:text-[#EA580C] transition-colors">
                  {tool.name}
                </h3>
                <p className="text-xs text-stone-600 mt-1.5 line-clamp-2 leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] font-bold text-[#EA580C]">
                <span>Open tool</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
