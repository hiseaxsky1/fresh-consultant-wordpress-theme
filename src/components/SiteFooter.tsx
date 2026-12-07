import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { PageView } from './SiteHeader';

interface SiteFooterProps {
  onNavigate: (page: PageView) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#051636] pt-16 pb-9 text-slate-300">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.8fr_0.8fr_1fr] lg:gap-12">
          {/* Left Column: Company Info & Certifications */}
          <div>
            <BrandLogo variant="light" />
            <h3 className="mt-5 text-[14px] font-bold tracking-wide text-white">
              PT FRESH GALANG MANDIRI
            </h3>
            <div className="my-4 h-px w-full max-w-md bg-white/15" />
            <p className="max-w-md text-[13px] leading-relaxed text-slate-300">
              No. 41/B1, Perum Nitikan Jaya Residence Jl. Nitikan Baru, Sorosutan, Kec. Umbulharjo,
              Kota Yogyakarta, Daerah Istimewa Yogyakarta 55162
            </p>
            <div className="my-5 h-px w-full max-w-md bg-white/15" />

            <div className="flex flex-wrap items-start gap-8">
              <div>
                <span className="mb-2 block text-[12px] text-slate-400">Terdaftar di</span>
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-extrabold tracking-tight text-[#051636]">
                  <span className="h-3 w-3 rounded-full bg-emerald-600" />
                  <span>ALPK3 INDONESIA</span>
                </div>
              </div>

              <div>
                <span className="mb-2 block text-[12px] text-slate-400">Tersertifikasi</span>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 flex-col items-center justify-center rounded-full border-2 border-slate-200 bg-white text-[8px] font-extrabold leading-tight text-[#051636]">
                    <span>ISO</span>
                    <span>9001</span>
                  </div>
                  <div className="flex h-10 w-10 flex-col items-center justify-center rounded-full border-2 border-slate-200 bg-white text-[8px] font-extrabold leading-tight text-[#051636]">
                    <span>ISO</span>
                    <span>45001</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column: Navigasi */}
          <div>
            <h4 className="mb-4 text-[15px] font-bold text-white">Navigasi</h4>
            <ul className="space-y-3 text-[13.5px] text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('detail')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Tentang Kami
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('wizard')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Kontak
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Artikel
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Aktivitas
                </button>
              </li>
            </ul>
          </div>

          {/* Right Column: Butuh Bantuan */}
          <div>
            <h4 className="mb-4 text-[15px] font-bold text-white">Butuh bantuan?</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1D4E9E] text-white">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-[12px] text-slate-400">Kontak</span>
                  <a
                    href="tel:02744221986"
                    className="text-[13.5px] font-medium text-white hover:underline"
                  >
                    (0274) 422-1986
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1D4E9E] text-white">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-[12px] text-slate-400">Email</span>
                  <a
                    href="mailto:fresh_consultant@yahoo.com"
                    className="text-[13.5px] font-medium text-white hover:underline"
                  >
                    fresh_consultant@yahoo.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Icons */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 sm:flex-row">
          <p className="text-[12.5px] text-slate-400">
            Copyright 2026. PT FRESH GALANG MANDIRI
          </p>
          <div className="flex items-center gap-2.5">
            {['in', 'IG', 'f', 'YT', 'TT'].map((social) => (
              <a
                key={social}
                href="#social"
                onClick={(e) => e.preventDefault()}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1D4E9E] text-[11px] font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#2563EB]"
                aria-label={social}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
