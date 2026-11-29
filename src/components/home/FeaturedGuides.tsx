import React from 'react';
import { BookOpen, ArrowUpRight, FileText, QrCode, FileCheck, Shield, Sparkles, Layers } from 'lucide-react';

interface FeaturedGuide {
  title: string;
  category: string;
  description: string;
  href: string;
  readTime: string;
  icon: React.ElementType;
  badge?: string;
}

const FEATURED_GUIDES: FeaturedGuide[] = [
  {
    title: 'Reduce PDF Size for Upload Portals (Under 200 KB & 100 KB)',
    category: 'PDF Optimization',
    description: 'Step-by-step techniques to pass strict file size limits on job boards, government portals, and visa applications without unreadable text.',
    href: '/guides/reduce-pdf-size-for-upload-portals.html',
    readTime: '4 min read',
    icon: FileText,
    badge: 'Popular',
  },
  {
    title: 'Add Page Numbers for Thesis & Dissertation Submission',
    category: 'Academic Formatting',
    description: 'Configure bottom-center or header pagination, Roman numeral preliminary pages, and clean document exports conforming to university guidelines.',
    href: '/guides/page-numbers-for-thesis.html',
    readTime: '5 min read',
    icon: Layers,
  },
  {
    title: 'Generate Vector & Transparent Background QR Codes',
    category: 'Design & Graphics',
    description: 'Create sharp, infinitely scalable SVG or PNG QR codes for print packaging, Wi-Fi login cards, and business cards with custom color styling.',
    href: '/guides/create-qr-code.html',
    readTime: '3 min read',
    icon: QrCode,
    badge: 'New Tool',
  },
  {
    title: 'Merge Scanned Documents into a Single Clean PDF',
    category: 'Document Bundles',
    description: 'Combine tax receipts, multi-page agreements, and IDs into an organized digital packet in chronological order without upload servers.',
    href: '/guides/merge-scanned-documents.html',
    readTime: '4 min read',
    icon: FileCheck,
  },
  {
    title: 'ATS-Friendly Resume Formatting for Job Seekers',
    category: 'Career & Resume',
    description: 'Learn how automated Applicant Tracking Systems parse resume PDFs, avoid parsing traps, and optimize your keyword match score.',
    href: '/guides/ats-friendly-resume-for-freshers.html',
    readTime: '6 min read',
    icon: Sparkles,
  },
  {
    title: 'What Stays in the Tab: In-Browser Privacy Architecture',
    category: 'Security & Privacy',
    description: 'A transparent deep-dive into WebAssembly, Web Crypto, and client-side memory pipelines that ensure zero files reach remote servers.',
    href: '/guides/what-stays-in-the-tab.html',
    readTime: '5 min read',
    icon: Shield,
    badge: 'Architecture',
  },
];

export const FeaturedGuides: React.FC = () => {
  return (
    <section id="guides-hub" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFEDD5] border border-[#FDBA74] text-xs font-black text-[#C2410C] mb-3">
            <BookOpen className="w-3.5 h-3.5 text-[#EA580C]" />
            <span className="uppercase tracking-wider">Editorial Guides & Tutorials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1C1917] tracking-tight">
            Practical Guides & How-Tos
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-2 font-medium max-w-2xl">
            In-depth documentation, compliance checklists, and technical tutorials to help you work with PDFs, images, and data securely in your browser.
          </p>
        </div>
        <a
          href="/guides.html"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-orange-200 text-xs sm:text-sm font-bold text-[#C2410C] hover:bg-orange-50 hover:border-orange-300 transition-colors shadow-sm self-start sm:self-auto"
        >
          <span>View all 32 guides</span>
          <ArrowUpRight className="w-4 h-4 text-[#EA580C]" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURED_GUIDES.map((guide, idx) => {
          const Icon = guide.icon;
          return (
            <a
              key={idx}
              href={guide.href}
              className="group flex flex-col justify-between p-6 rounded-3xl bg-white border border-orange-100 hover:border-[#F97316] hover:shadow-[0_10px_30px_rgba(249,115,22,0.12)] transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#FFEDD5] text-[#EA580C] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    {guide.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-[#C2410C] border border-orange-200">
                        {guide.badge}
                      </span>
                    )}
                    <span className="text-[11px] font-semibold text-stone-400">
                      {guide.readTime}
                    </span>
                  </div>
                </div>

                <span className="text-[11px] font-mono font-bold text-[#EA580C] uppercase tracking-wider block mb-1.5">
                  {guide.category}
                </span>
                <h3 className="text-base sm:text-lg font-black text-[#1C1917] group-hover:text-[#EA580C] transition-colors leading-snug mb-2">
                  {guide.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  {guide.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-orange-100/60 flex items-center justify-between text-xs font-bold text-[#C2410C]">
                <span>Read guide</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
