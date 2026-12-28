import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { SubscriptionProvider } from './context/SubscriptionContext';
import { AmbientBackground } from './components/layout/AmbientBackground';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AbDebugPanel } from './experiments';
import { Seo } from './components/Seo';
import { HomePage } from './pages/HomePage';
import { ToolArticle } from './components/tools/ToolArticle';
import { RelatedTools } from './components/tools/RelatedTools';

const ResumeBuilderPage = lazy(() => import('./pages/tools/ResumeBuilderPage').then((m) => ({ default: m.ResumeBuilderPage })));
const PdfSuitePage = lazy(() => import('./pages/tools/PdfSuitePage').then((m) => ({ default: m.PdfSuitePage })));
const InTabPdfJobs = lazy(() => import('./pages/tools/InTabPdfJobs').then((m) => ({ default: m.InTabPdfJobs })));
const PdfToImagesPage = lazy(() => import('./pages/tools/PdfToImagesPage').then((m) => ({ default: m.PdfToImagesPage })));
const OrganizePdfPage = lazy(() => import('./pages/tools/OrganizePdfPage').then((m) => ({ default: m.OrganizePdfPage })));
const ProtectPdfPage = lazy(() => import('./pages/tools/ProtectPdfPage').then((m) => ({ default: m.ProtectPdfPage })));
const FileConverterPage = lazy(() => import('./pages/tools/FileConverterPage').then((m) => ({ default: m.FileConverterPage })));
const ImageOptimizerPage = lazy(() => import('./pages/tools/ImageOptimizerPage').then((m) => ({ default: m.ImageOptimizerPage })));
const CurrencyCryptoPage = lazy(() => import('./pages/tools/CurrencyCryptoPage').then((m) => ({ default: m.CurrencyCryptoPage })));
const DevToolsPage = lazy(() => import('./pages/tools/DevToolsPage').then((m) => ({ default: m.DevToolsPage })));
const QrGeneratorPage = lazy(() => import('./pages/tools/QrGeneratorPage').then((m) => ({ default: m.QrGeneratorPage })));
const SocialStudioPage = lazy(() => import('./pages/tools/SocialStudioPage').then((m) => ({ default: m.SocialStudioPage })));
const HealthCalcPage = lazy(() => import('./pages/tools/HealthCalcPage').then((m) => ({ default: m.HealthCalcPage })));
const MarkdownEditorPage = lazy(() => import('./pages/tools/MarkdownEditorPage').then((m) => ({ default: m.MarkdownEditorPage })));
const SvgStudioPage = lazy(() => import('./pages/tools/SvgStudioPage').then((m) => ({ default: m.SvgStudioPage })));
const TextDiffPage = lazy(() => import('./pages/tools/TextDiffPage').then((m) => ({ default: m.TextDiffPage })));
const GuideArticlePage = lazy(() => import('./pages/guides/GuideArticle').then((m) => ({ default: m.GuideArticlePage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const StaticDocPage = lazy(() => import('./pages/StaticDocPage').then((m) => ({ default: m.StaticDocPage })));

const RouteFallback = () => (
  <div className="min-h-[100vh] max-w-lg mx-auto px-4 py-16 text-center text-sm font-medium text-slate-600">Loading...</div>
);

const WithArticle = ({ slug, children }: { slug: string; children: React.ReactNode }) => (
  <>
    {children}
    <RelatedTools currentSlug={slug} />
    <ToolArticle slug={slug} />
  </>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <SubscriptionProvider>
      <BrowserRouter>
        <div className="relative min-h-screen min-w-0 max-w-[100vw] bg-[#FFF4E8]/80 text-[#0A2540] selection:bg-[#EA580C]/25 selection:text-[#9A3412] overflow-x-clip font-sans flex flex-col justify-between">
          <AmbientBackground />
          <ScrollToTop />
          <Seo />
          <Navbar />
          <main className="relative z-10 flex-grow min-w-0 w-full">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/resume-builder" element={<WithArticle slug="resume-builder"><ResumeBuilderPage /></WithArticle>} />
                <Route path="/pdf-suite" element={<WithArticle slug="pdf-suite"><PdfSuitePage /></WithArticle>} />
                <Route path="/merge-pdf" element={<WithArticle slug="merge-pdf"><PdfSuitePage /></WithArticle>} />
                <Route path="/split-pdf" element={<WithArticle slug="split-pdf"><PdfSuitePage /></WithArticle>} />
                <Route path="/compress-pdf" element={<WithArticle slug="compress-pdf"><InTabPdfJobs job="compress" /></WithArticle>} />
                <Route path="/compress-pdf-to-200kb" element={<WithArticle slug="compress-pdf"><InTabPdfJobs job="compress" targetKb={200} /></WithArticle>} />
                <Route path="/compress-pdf-to-100kb" element={<WithArticle slug="compress-pdf"><InTabPdfJobs job="compress" targetKb={100} /></WithArticle>} />
                <Route path="/compress-pdf-to-50kb" element={<WithArticle slug="compress-pdf"><InTabPdfJobs job="compress" targetKb={50} /></WithArticle>} />
                <Route path="/compress-pdf-to-500kb" element={<WithArticle slug="compress-pdf"><InTabPdfJobs job="compress" targetKb={500} /></WithArticle>} />
                <Route path="/jpg-to-pdf" element={<WithArticle slug="jpg-to-pdf"><InTabPdfJobs job="jpg" /></WithArticle>} />
                <Route path="/png-to-pdf" element={<WithArticle slug="jpg-to-pdf"><InTabPdfJobs job="jpg" /></WithArticle>} />
                <Route path="/page-numbers" element={<WithArticle slug="page-numbers"><InTabPdfJobs job="numbers" /></WithArticle>} />
                <Route path="/pdf-to-jpg" element={<WithArticle slug="pdf-to-jpg"><PdfToImagesPage /></WithArticle>} />
                <Route path="/organize-pdf" element={<WithArticle slug="organize-pdf"><OrganizePdfPage /></WithArticle>} />
                <Route path="/rotate-pdf" element={<WithArticle slug="organize-pdf"><OrganizePdfPage /></WithArticle>} />
                <Route path="/password-protect-pdf" element={<WithArticle slug="password-protect-pdf"><ProtectPdfPage /></WithArticle>} />
                <Route path="/file-converter" element={<WithArticle slug="file-converter"><FileConverterPage /></WithArticle>} />
                <Route path="/docx-to-pdf" element={<WithArticle slug="file-converter"><FileConverterPage /></WithArticle>} />
                <Route path="/word-to-pdf" element={<WithArticle slug="file-converter"><FileConverterPage /></WithArticle>} />
                <Route path="/image-optimizer" element={<WithArticle slug="image-optimizer"><ImageOptimizerPage /></WithArticle>} />
                <Route path="/webp-to-png" element={<WithArticle slug="image-optimizer"><ImageOptimizerPage /></WithArticle>} />
                <Route path="/currency-crypto" element={<WithArticle slug="currency-crypto"><CurrencyCryptoPage /></WithArticle>} />
                <Route path="/dev-tools" element={<WithArticle slug="dev-tools"><DevToolsPage /></WithArticle>} />
                <Route path="/csv-to-json" element={<WithArticle slug="dev-tools"><DevToolsPage /></WithArticle>} />
                <Route path="/json-formatter" element={<WithArticle slug="dev-tools"><DevToolsPage /></WithArticle>} />
                <Route path="/qr-generator" element={<WithArticle slug="qr-generator"><QrGeneratorPage /></WithArticle>} />
                <Route path="/svg-qr-code-generator" element={<WithArticle slug="qr-generator"><QrGeneratorPage /></WithArticle>} />
                <Route path="/social-studio" element={<WithArticle slug="social-studio"><SocialStudioPage /></WithArticle>} />
                <Route path="/health-calc" element={<WithArticle slug="health-calc"><HealthCalcPage /></WithArticle>} />
                <Route path="/markdown-editor" element={<WithArticle slug="markdown-editor"><MarkdownEditorPage /></WithArticle>} />
                <Route path="/svg-editor" element={<WithArticle slug="svg-studio"><SvgStudioPage /></WithArticle>} />
                <Route path="/text-diff" element={<WithArticle slug="text-diff"><TextDiffPage /></WithArticle>} />
                <Route path="/privacy" element={<StaticDocPage src="/privacy.html" />} />
                <Route path="/privacy-policy" element={<Navigate replace to="/privacy" />} />
                <Route path="/terms" element={<StaticDocPage src="/terms.html" />} />
                <Route path="/terms-of-service" element={<Navigate replace to="/terms" />} />
                <Route path="/cookie-policy" element={<StaticDocPage src="/cookie-policy.html" />} />
                <Route path="/disclaimer" element={<StaticDocPage src="/disclaimer.html" />} />
                <Route path="/contact" element={<StaticDocPage src="/contact.html" />} />
                <Route path="/about" element={<StaticDocPage src="/about.html" />} />
                <Route path="/guides" element={<StaticDocPage src="/guides.html" />} />
                <Route path="/whats-new" element={<StaticDocPage src="/whats-new.html" />} />
                <Route path="/how-we-test" element={<StaticDocPage src="/how-we-test.html" />} />
                <Route path="/guides/:slug" element={<GuideArticlePage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <AbDebugPanel />
          <Analytics />
          <SpeedInsights />
        </div>
      </BrowserRouter>
    </SubscriptionProvider>
  );
}
