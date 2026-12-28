// Build-time step: put each tool page's article and FAQ into its route-shell
// HTML so crawlers that do not run JavaScript see the full text.
// Also prerender the homepage (dist/index.html) with a full tool directory,
// security architecture, featured guides, and FAQ so Google AdSense and search
// crawlers find rich, authoritative content on the root URL.
import fs from 'fs';
import os from 'os';
import path from 'path';
import {fileURLToPath, pathToFileURL} from 'url';
import {build} from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ftk-articles-'));
const modelOut = path.join(tmp, 'model.mjs');
const toolsOut = path.join(tmp, 'tools.mjs');

await build({
  entryPoints: [path.join(root, 'src/data/toolArticleModel.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: modelOut,
  logLevel: 'error',
});
await build({
  entryPoints: [path.join(root, 'src/data/toolsData.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: toolsOut,
  logLevel: 'error',
});

const {buildToolArticle} = await import(pathToFileURL(modelOut).href);
const {TOOLS_DATA, FAQ_DATA} = await import(pathToFileURL(toolsOut).href);
fs.rmSync(tmp, {recursive: true, force: true});

const app = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
const routes = [...app.matchAll(/path="(\/[^"]+)"\s+element=\{<WithArticle\s+slug="([^"]+)"/g)].map((m) => [m[1], m[2]]);

const list = (items) => '<ul>' + items.map((i) => `<li>${esc(i)}</li>`).join('') + '</ul>';

function articleHtml(a) {
  const x = a.extra;
  let h = `<article id="boot-article"><h2>${esc(a.title)}</h2><p>${esc(a.lede)}</p>`;
  h += '<h3>Who this is for</h3>' + list(a.forWho);
  h += '<h3>Who this is not for</h3>' + list(a.notFor);
  h += '<h3>How to use it</h3><ol>' + a.steps.map((s) => `<li><strong>${esc(s.title)}.</strong> ${esc(s.body)}</li>`).join('') + '</ol>';
  h += '<h3>Limits</h3>' + list(a.limits);
  for (const s of x?.sections ?? []) h += `<section><h3>${esc(s.heading)}</h3>${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</section>`;
  if (x && x.tips.length) h += '<h3>Tips</h3>' + list(x.tips);
  h += '<h3>Questions</h3><dl>' + a.faq.map((f) => `<div><dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd></div>`).join('') + '</dl>';
  if (a.guides.length) {
    h += '<h3>Related guides</h3><ul>' + a.guides.map((g) => `<li><a href="/guides/${esc(g.slug)}">${esc(g.label)}</a></li>`).join('') + '</ul>';
  }
  h += '<p>Operator: Souren Das, Bengaluru. Guides: <a href="/guides">filetoolskit.com/guides</a>. Privacy: <a href="/privacy">Privacy</a>. Support: <a href="mailto:support@filetoolskit.com">support@filetoolskit.com</a>.</p></article>';
  return h;
}

function homeArticleHtml(tools, faqs) {
  let h = `<article id="boot-article"><h2>Free In-Browser PDF, Image, Vector & Developer Tools</h2>`;
  h += `<p>FileTools Kit is a free, privacy-first suite of web utilities engineered for instant file transformation without remote servers. All file operations — including PDF merging, compression, page rotation, image conversion, vector QR code creation, ATS resume formatting, and cryptographic hashing — execute entirely inside your local browser tab using WebAssembly, Web Crypto, and Canvas APIs. Souren Das operates the site from Bengaluru, India. We do not operate an upload processing backend: your files never touch external storage.</p>`;

  const categories = {};
  for (const t of tools) {
    const cat = t.category || 'Utilities';
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(t);
  }

  const programmaticTools = [
    { name: 'Compress PDF to 200 KB', route: '/compress-pdf-to-200kb', description: 'Targeted in-browser compression to meet strict 200 KB upload limits on state portals and job applications.' },
    { name: 'Compress PDF to 100 KB', route: '/compress-pdf-to-100kb', description: 'Maximum client-side compression to fit tight 100 KB document requirements.' },
    { name: 'Rotate PDF Pages', route: '/rotate-pdf', description: 'Fix sideways and upside-down scanned contracts, receipts, and pages with 90° and 180° rotation.' },
    { name: 'DOCX to PDF Converter', route: '/docx-to-pdf', description: 'Convert Microsoft Word documents to clean, standardized PDF format in this tab.' },
    { name: 'Word to PDF Converter', route: '/word-to-pdf', description: 'Convert Word (.docx) files to PDF locally in your browser without uploading.' },
    { name: 'SVG Vector QR Code Generator', route: '/svg-qr-code-generator', description: 'Generate infinitely scalable vector SVG and transparent PNG QR codes for print packaging and cards.' },
    { name: 'CSV to JSON Converter', route: '/csv-to-json', description: 'Convert spreadsheet CSV exports to clean JSON arrays and back in your browser tab.' },
    { name: 'JSON Formatter & Validator', route: '/json-formatter', description: 'Format, pretty-print, and validate JSON payloads locally with zero server upload.' },
  ];

  h += '<h3>Complete Tool Directory</h3>';
  for (const [cat, items] of Object.entries(categories)) {
    h += `<h4>${esc(cat)}</h4><ul>`;
    for (const t of items) {
      h += `<li><a href="${esc(t.route)}"><strong>${esc(t.name)}:</strong></a> ${esc(t.description)}</li>`;
    }
    if (cat === 'Document & Career') {
      for (const pt of programmaticTools.slice(0, 5)) {
        h += `<li><a href="${esc(pt.route)}"><strong>${esc(pt.name)}:</strong></a> ${esc(pt.description)}</li>`;
      }
    } else if (cat === 'Media & Graphics') {
      const pt = programmaticTools[5];
      h += `<li><a href="${esc(pt.route)}"><strong>${esc(pt.name)}:</strong></a> ${esc(pt.description)}</li>`;
    } else if (cat === 'Developer & Data') {
      for (const pt of programmaticTools.slice(6, 8)) {
        h += `<li><a href="${esc(pt.route)}"><strong>${esc(pt.name)}:</strong></a> ${esc(pt.description)}</li>`;
      }
    }
    h += '</ul>';
  }

  h += '<h3>How In-Browser Security & Zero-Server Retention Works</h3>';
  h += '<p>Traditional file conversion websites require uploading private documents, confidential resumes, or financial contracts to third-party cloud servers where they are queued, converted, and stored. FileTools Kit uses a zero-upload client-side architecture. When you select a document or image, your browser allocates local memory buffers (ArrayBuffer and TypedArray) within your machine. Client-side libraries such as pdf-lib, jsPDF, WebAssembly modules, and the HTML5 Canvas API manipulate the data directly in this tab. The only network requests made are static asset fetches (HTML, CSS, JS) from Vercel’s CDN.</p>';
  h += '<p>This architecture inherently complies with GDPR and privacy principles by preventing data exfiltration: files never exist on our servers, cannot be intercepted in transit to a processing API, and are immediately released from memory when you close or refresh the tab.</p>';

  h += '<h3>Featured Practical Guides & Tutorials</h3>';
  h += '<ul>';
  const featuredGuides = [
    { title: 'Reduce PDF Size for Upload Portals (Under 200 KB & 100 KB)', href: '/guides/reduce-pdf-size-for-upload-portals.html', desc: 'Techniques to pass strict file limits on job portals and visa applications.' },
    { title: 'Add Page Numbers for Thesis & Dissertation Submission', href: '/guides/page-numbers-for-thesis.html', desc: 'Academic pagination formatting guidelines for thesis approval.' },
    { title: 'Create Custom Vector & Transparent QR Codes', href: '/guides/create-qr-code.html', desc: 'Generate scalable vector QR codes for print, business cards, and Wi-Fi cards.' },
    { title: 'Merge Scanned Documents into One Clean PDF', href: '/guides/merge-scanned-documents.html', desc: 'Combine receipts, agreements, and IDs into an organized digital packet.' },
    { title: 'ATS-Friendly Resume Formatting for Job Seekers', href: '/guides/ats-friendly-resume-for-freshers.html', desc: 'How applicant tracking systems parse resume PDFs and avoid layout traps.' },
    { title: 'What Stays in the Tab: In-Browser Privacy Architecture', href: '/guides/what-stays-in-the-tab.html', desc: 'Technical documentation of WebAssembly memory and sandbox guarantees.' },
    { title: 'Convert JPG and PNG to WebP for Faster Websites', href: '/guides/webp-images-for-websites.html', desc: 'Image optimization and compression guide for web developers.' },
    { title: 'How to Merge PDF Files in Your Browser', href: '/guides/merge-pdf-in-browser.html', desc: 'Combine multiple documents step-by-step without file uploads.' },
    { title: 'Password Protect PDF Files in the Browser', href: '/guides/password-protect-pdf-in-browser.html', desc: 'Client-side AES encryption for sensitive financial and personal files.' },
    { title: 'JSON Formatting and Validation Explained', href: '/guides/json-formatting-explained.html', desc: 'Format, validate, and convert hierarchical JSON payloads to CSV.' },
  ];
  for (const g of featuredGuides) {
    h += `<li><a href="${esc(g.href)}"><strong>${esc(g.title)}:</strong></a> ${esc(g.desc)}</li>`;
  }
  h += '</ul>';

  h += '<h3>Frequently Asked Questions</h3><dl>';
  for (const f of faqs) {
    h += `<div><dt>${esc(f.question)}</dt><dd>${esc(f.answer)}</dd></div>`;
  }
  h += '</dl>';

  h += '<p>Operator: Souren Das, Bengaluru, India. Support: <a href="mailto:support@filetoolskit.com">support@filetoolskit.com</a>. Guides: <a href="/guides.html">All Guides</a> · <a href="/privacy.html">Privacy Policy</a> · <a href="/terms.html">Terms</a> · <a href="/about.html">About</a> · <a href="/contact.html">Contact</a> · <a href="/cookie-policy.html">Cookie Policy</a> · <a href="/disclaimer.html">Disclaimer</a>.</p></article>';
  return h;
}

const STYLE = '<style id="boot-article-style">#boot article{margin:2rem 0 0;max-width:44rem}#boot article h2{margin:0;font-size:1.35rem;line-height:1.3;font-weight:800}#boot article h3{margin:1.4rem 0 0;font-size:1.1rem;font-weight:800}#boot article h4{margin:1rem 0 0;font-size:0.95rem;font-weight:700;color:#9A3412}#boot article ul,#boot article ol{margin:0.6rem 0 0;padding-left:1.25rem;font-size:0.95rem;line-height:1.55;color:#334155}#boot article li{margin:0.35rem 0}#boot article dt{margin-top:0.8rem;font-weight:800;color:#1C1917}#boot article dd{margin:0.2rem 0 0;font-size:0.95rem;line-height:1.55;color:#334155}</style>';

// 1. Tool routes injection
let done = 0;
for (const [route, slug] of routes) {
  const file = path.join(dist, route.slice(1), 'index.html');
  if (!fs.existsSync(file)) { console.warn(`prerender-articles: no shell for ${route}`); continue; }
  const article = buildToolArticle(slug);
  if (!article) { console.warn(`prerender-articles: no article for ${route} (${slug})`); continue; }
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('id="boot-article"')) continue;
  const m = /(<div id="boot">[\s\S]*?)(<\/div>\s*<noscript>)/.exec(html);
  if (!m) { console.warn(`prerender-articles: boot block not found in ${route}`); continue; }
  html = html.slice(0, m.index) + m[1] + articleHtml(article) + m[2] + html.slice(m.index + m[0].length);
  // FAQPage JSON-LD built from the same FAQ list that is visible on the page.
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faq.map((f) => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: f.a}})),
  };
  const faqTag = html.includes('id="ftk-faq"') ? '' : '<script type="application/ld+json" id="ftk-faq">' + JSON.stringify(faqLd).replace(/</g, '\\u003c') + '</script>\n    ';
  html = html.replace('</head>', '    ' + faqTag + STYLE + '\n  </head>');
  fs.writeFileSync(file, html);
  done++;
}
console.log(`prerender-articles: injected ${done} of ${routes.length} tool routes`);

// 2. Homepage (dist/index.html) injection
const homeFile = path.join(dist, 'index.html');
if (fs.existsSync(homeFile)) {
  let homeHtml = fs.readFileSync(homeFile, 'utf8');
  if (!homeHtml.includes('id="boot-article"')) {
    const m = /(<div id="boot">[\s\S]*?)(<\/div>\s*<noscript>)/.exec(homeHtml);
    if (m) {
      homeHtml = homeHtml.slice(0, m.index) + m[1] + homeArticleHtml(TOOLS_DATA, FAQ_DATA) + m[2] + homeHtml.slice(m.index + m[0].length);
      const homeFaqLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_DATA.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}})),
      };
      const allTools = [...TOOLS_DATA, ...[
        { name: 'Compress PDF to 200 KB', route: '/compress-pdf-to-200kb' },
        { name: 'Compress PDF to 100 KB', route: '/compress-pdf-to-100kb' },
        { name: 'Rotate PDF', route: '/rotate-pdf' },
        { name: 'DOCX to PDF', route: '/docx-to-pdf' },
        { name: 'SVG QR Code Generator', route: '/svg-qr-code-generator' },
      ]];
      const homeItemListLd = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'FileTools Kit In-Browser Utilities',
        itemListElement: allTools.map((t, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: t.name,
          url: 'https://www.filetoolskit.com' + t.route,
        })),
      };
      const tags = '<script type="application/ld+json" id="ftk-faq">' + JSON.stringify(homeFaqLd).replace(/</g, '\\u003c') + '</script>\n    ' +
                   '<script type="application/ld+json" id="ftk-itemlist">' + JSON.stringify(homeItemListLd).replace(/</g, '\\u003c') + '</script>\n    ';
      homeHtml = homeHtml.replace('</head>', '    ' + tags + STYLE + '\n  </head>');
      fs.writeFileSync(homeFile, homeHtml);
      console.log('prerender-articles: injected homepage article, FAQPage schema, and ItemList schema into dist/index.html');
    }
  }
}
