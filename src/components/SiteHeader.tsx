import React, { useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export type PageView = 'catalog' | 'detail' | 'wizard';

interface SiteHeaderProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  onQuickSearch?: (keyword: string) => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  activePage,
  onNavigate,
  onQuickSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pelatihanMenuOpen, setPelatihanMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onQuickSearch) {
      onQuickSearch(headerQuery);
    }
    onNavigate('catalog');
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between gap-6 px-6">
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className="shrink-0 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E9E] rounded-lg"
          aria-label="Beranda Fresh Consultant"
        >
          <BrandLogo variant="dark" />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-[14px] font-medium text-slate-700 lg:flex">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="whitespace-nowrap transition-colors hover:text-[#1D4E9E] cursor-pointer"
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => onNavigate('detail')}
            className="whitespace-nowrap transition-colors hover:text-[#1D4E9E] cursor-pointer"
          >
            Tentang Kami
          </button>

          <div
            className="relative"
            onMouseEnter={() => setPelatihanMenuOpen(true)}
            onMouseLeave={() => setPelatihanMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setPelatihanMenuOpen((v) => !v)}
              className={`inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                activePage === 'catalog' || activePage === 'detail'
                  ? 'font-semibold text-[#1D4E9E]'
                  : 'hover:text-[#1D4E9E]'
              }`}
            >
              <span>Pelatihan</span>
              <ChevronDown className="h-4 w-4" />
            </button>

            {pelatihanMenuOpen && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-56 rounded-xl border border-slate-100 bg-white p-2 shadow-lg">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('catalog');
                      setPelatihanMenuOpen(false);
                    }}
                    className="block w-full rounded-lg px-3 py-2 text-left text-[13px] font-medium text-slate-700 hover:bg-[#EBF2FC] hover:text-[#1D4E9E] cursor-pointer"
                  >
                    Semua Program Pelatihan
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('detail');
                      setPelatihanMenuOpen(false);
                    }}
                    className="block w-full rounded-lg px-3 py-2 text-left text-[13px] font-medium text-slate-700 hover:bg-[#EBF2FC] hover:text-[#1D4E9E] cursor-pointer"
                  >
                    Detail TKBT Tingkat 2
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('wizard');
                      setPelatihanMenuOpen(false);
                    }}
                    className="block w-full rounded-lg px-3 py-2 text-left text-[13px] font-medium text-slate-700 hover:bg-[#EBF2FC] hover:text-[#1D4E9E] cursor-pointer"
                  >
                    Pendaftaran Pelatihan
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="whitespace-nowrap transition-colors hover:text-[#1D4E9E] cursor-pointer"
          >
            Artikel
          </button>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="whitespace-nowrap transition-colors hover:text-[#1D4E9E] cursor-pointer"
          >
            Aktivitas
          </button>
          <button
            type="button"
            onClick={() => onNavigate('wizard')}
            className={`whitespace-nowrap transition-colors cursor-pointer ${
              activePage === 'wizard' ? 'font-semibold text-[#1D4E9E]' : 'hover:text-[#1D4E9E]'
            }`}
          >
            Kontak
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Cari Program Pelatihan"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#1D4E9E] hover:text-[#1D4E9E] cursor-pointer"
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('wizard')}
            className="hidden rounded-full bg-[#1D4E9E] px-6 py-2.5 text-[13.5px] font-semibold text-white transition-all hover:bg-[#163E80] hover:shadow-md sm:inline-flex whitespace-nowrap shrink-0 cursor-pointer"
          >
            Hubungi Kami
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Menu Mobile"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Header Search */}
      {searchOpen && (
        <div className="border-t border-slate-100 bg-[#F8FAFD] py-3">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-[1200px] items-center gap-3 px-6"
          >
            <input
              type="search"
              value={headerQuery}
              onChange={(e) => setHeaderQuery(e.target.value)}
              placeholder="Ketik judul pelatihan K3 atau kompetensi..."
              className="h-10 flex-1 rounded-full border border-slate-200 bg-white px-4 text-sm outline-none focus:border-[#1D4E9E]"
              autoFocus
            />
            <button
              type="submit"
              className="rounded-full bg-[#1D4E9E] px-5 py-2 text-sm font-semibold text-white hover:bg-[#163E80] cursor-pointer"
            >
              Cari
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
            <button
              type="button"
              onClick={() => {
                onNavigate('catalog');
                setMobileMenuOpen(false);
              }}
              className="py-1.5 text-left hover:text-[#1D4E9E]"
            >
              Program Pelatihan
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('detail');
                setMobileMenuOpen(false);
              }}
              className="py-1.5 text-left hover:text-[#1D4E9E]"
            >
              Detail Pelatihan TKBT 2
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('wizard');
                setMobileMenuOpen(false);
              }}
              className="mt-1 rounded-full bg-[#1D4E9E] px-5 py-2.5 text-center font-semibold text-white"
            >
              Hubungi Kami / Daftar
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
