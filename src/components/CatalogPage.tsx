import React, { useMemo, useState } from 'react';
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { motion } from 'motion/react';
import {
  HERO_BANNER_IMAGE,
  TRAINING_PROGRAMS,
  type TrainingProgram,
} from '../data/trainings';

interface CatalogPageProps {
  externalSearch?: string;
  onSelectProgram: (program: TrainingProgram) => void;
}

const ITEMS_PER_PAGE = 6;

export const CatalogPage: React.FC<CatalogPageProps> = ({
  externalSearch = '',
  onSelectProgram,
}) => {
  const [searchInput, setSearchInput] = useState(externalSearch);
  const [appliedSearch, setAppliedSearch] = useState(externalSearch);
  const [kategori, setKategori] = useState('');
  const [metode, setMetode] = useState('');
  const [sertifikasiFilter, setSertifikasiFilter] = useState('');
  const [lokasi, setLokasi] = useState('');
  const [urutkan, setUrutkan] = useState<'default' | 'az'>('default');
  const [certPage, setCertPage] = useState(1);
  const [nonCertPage, setNonCertPage] = useState(1);

  React.useEffect(() => {
    if (externalSearch !== undefined) {
      setSearchInput(externalSearch);
      setAppliedSearch(externalSearch);
      setCertPage(1);
      setNonCertPage(1);
    }
  }, [externalSearch]);

  const filteredPrograms = useMemo(() => {
    let list = TRAINING_PROGRAMS.filter((item) => {
      const matchQuery =
        !appliedSearch.trim() ||
        item.title.toLowerCase().includes(appliedSearch.toLowerCase()) ||
        item.category.toLowerCase().includes(appliedSearch.toLowerCase());
      const matchKat = !kategori || item.category === kategori;
      const matchMet = !metode || item.method === metode;
      const matchSert = !sertifikasiFilter || item.certificationType === sertifikasiFilter;
      const matchLok = !lokasi || item.location === lokasi;
      return matchQuery && matchKat && matchMet && matchSert && matchLok;
    });

    if (urutkan === 'az') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [appliedSearch, kategori, metode, sertifikasiFilter, lokasi, urutkan]);

  const sertifikasiList = useMemo(
    () => filteredPrograms.filter((p) => p.certificationType === 'Sertifikasi'),
    [filteredPrograms],
  );

  const nonSertifikasiList = useMemo(
    () => filteredPrograms.filter((p) => p.certificationType === 'Non Sertifikasi'),
    [filteredPrograms],
  );

  const certTotalPages = Math.max(1, Math.ceil(sertifikasiList.length / ITEMS_PER_PAGE));
  const nonCertTotalPages = Math.max(1, Math.ceil(nonSertifikasiList.length / ITEMS_PER_PAGE));

  const safeCertPage = Math.min(certPage, certTotalPages);
  const safeNonCertPage = Math.min(nonCertPage, nonCertTotalPages);

  const displayedCert = sertifikasiList.slice(
    (safeCertPage - 1) * ITEMS_PER_PAGE,
    safeCertPage * ITEMS_PER_PAGE,
  );

  const displayedNonCert = nonSertifikasiList.slice(
    (safeNonCertPage - 1) * ITEMS_PER_PAGE,
    safeNonCertPage * ITEMS_PER_PAGE,
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedSearch(searchInput);
    setCertPage(1);
    setNonCertPage(1);
  };

  const resetFilters = () => {
    setSearchInput('');
    setAppliedSearch('');
    setKategori('');
    setMetode('');
    setSertifikasiFilter('');
    setLokasi('');
    setUrutkan('default');
    setCertPage(1);
    setNonCertPage(1);
  };

  const renderCard = (program: TrainingProgram, idx: number) => (
    <motion.article
      key={program.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: Math.min(idx * 0.03, 0.2) }}
      className="group rounded-2xl border border-slate-100 bg-white p-3.5 shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)]"
    >
      <button
        type="button"
        onClick={() => onSelectProgram(program)}
        className="flex w-full items-center gap-4 text-left cursor-pointer"
      >
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
          <img
            src={program.image}
            alt={program.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span
            className={`absolute top-1.5 left-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold text-white shadow-sm ${
              program.method === 'Online' ? 'bg-[#1D4E9E]' : 'bg-[#051636]'
            }`}
          >
            {program.method}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[14px] font-bold leading-snug text-[#051636] group-hover:text-[#1D4E9E] transition-colors">
            {program.shortTitle || program.title}
          </h3>
          <p className="mt-1.5 text-[12px] text-slate-500">
            {program.category} <span className="mx-1 text-slate-300">|</span> {program.location}
          </p>
          <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-slate-400">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            <span>{program.date}</span>
          </p>
        </div>
      </button>
    </motion.article>
  );

  const renderPagination = (
    activePage: number,
    totalPages: number,
    setPage: (p: number) => void,
  ) => {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    return (
      <div className="mt-10 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setPage(Math.max(1, activePage - 1))}
          disabled={activePage <= 1}
          aria-label="Halaman Sebelumnya"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-[#1D4E9E] hover:text-[#1D4E9E] disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {pages.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => setPage(num)}
            className={`flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
              activePage === num
                ? 'bg-[#1D4E9E] text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-[#1D4E9E] hover:text-[#1D4E9E]'
            }`}
          >
            {num}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPage(Math.min(totalPages, activePage + 1))}
          disabled={activePage >= totalPages}
          aria-label="Halaman Berikutnya"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-[#1D4E9E] hover:text-[#1D4E9E] disabled:opacity-40 cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    );
  };

  const hasActiveFilter = Boolean(appliedSearch || kategori || metode || sertifikasiFilter || lokasi);

  return (
    <div className="relative overflow-hidden bg-white">
      {/* Hero Banner */}
      <section className="relative flex min-h-[340px] items-center overflow-hidden sm:min-h-[380px]">
        <img
          src={HERO_BANNER_IMAGE}
          alt="Program Pelatihan Fresh Consultant"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(5, 22, 54, 0.88) 0%, rgba(12, 35, 78, 0.72) 55%, rgba(5, 22, 54, 0.45) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-16">
          <p className="mb-3.5 text-[14px] font-medium text-slate-200">Program Pelatihan</p>
          <div className="flex max-w-2xl items-stretch gap-4">
            <span className="w-1 shrink-0 rounded-full bg-[#3B82F6]" />
            <h1 className="text-[28px] font-bold leading-[1.22] text-white sm:text-[38px] text-balance">
              Kembangkan Kompetensi, Siapkan Diri untuk Tantangan Profesional
            </h1>
          </div>
        </div>
      </section>

      {/* Search & 5 Filter Dropdowns */}
      <section className="mx-auto max-w-[1200px] px-6 pt-10 pb-6">
        <form onSubmit={handleSearchSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setAppliedSearch(e.target.value);
                setCertPage(1);
                setNonCertPage(1);
              }}
              placeholder="Cari pelatihan atau kompetensi..."
              className="h-12 w-full rounded-full border border-slate-200 bg-white pr-5 pl-12 text-[14px] text-slate-800 outline-none transition-all focus:border-[#1D4E9E] focus:ring-4 focus:ring-[#1D4E9E]/10"
            />
          </div>
          <button
            type="submit"
            className="h-12 shrink-0 rounded-full bg-[#1D4E9E] px-7 text-[14px] font-semibold text-white transition-all hover:bg-[#163E80] hover:shadow-md cursor-pointer"
          >
            Cari Pelatihan
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {[
            {
              label: 'Kategori',
              value: kategori,
              setter: (v: string) => { setKategori(v); setCertPage(1); setNonCertPage(1); },
              options: ['K3 & Safety', 'Konstruksi', 'Lingkungan', 'Manajemen Mutu'],
            },
            {
              label: 'Metode',
              value: metode,
              setter: (v: string) => { setMetode(v); setCertPage(1); setNonCertPage(1); },
              options: ['Online', 'Offline'],
            },
            {
              label: 'Sertifikasi',
              value: sertifikasiFilter,
              setter: (v: string) => { setSertifikasiFilter(v); setCertPage(1); setNonCertPage(1); },
              options: ['Sertifikasi', 'Non Sertifikasi'],
            },
            {
              label: 'Lokasi',
              value: lokasi,
              setter: (v: string) => { setLokasi(v); setCertPage(1); setNonCertPage(1); },
              options: ['Yogyakarta', 'Jakarta', 'Surabaya', 'Bandung'],
            },
          ].map((filter) => (
            <div key={filter.label} className="relative">
              <select
                value={filter.value}
                onChange={(e) => filter.setter(e.target.value)}
                aria-label={filter.label}
                className="h-9 appearance-none rounded-full border border-slate-200 bg-white pr-8 pl-4 text-[13px] font-medium text-slate-700 outline-none transition-colors hover:border-[#1D4E9E] focus:border-[#1D4E9E] cursor-pointer"
              >
                <option value="">{filter.label}</option>
                {filter.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            </div>
          ))}

          <div className="relative">
            <select
              value={urutkan}
              onChange={(e) => {
                setUrutkan(e.target.value as 'default' | 'az');
                setCertPage(1);
                setNonCertPage(1);
              }}
              aria-label="Urutkan"
              className="h-9 appearance-none rounded-full border border-slate-200 bg-white pr-8 pl-4 text-[13px] font-medium text-slate-700 outline-none transition-colors hover:border-[#1D4E9E] focus:border-[#1D4E9E] cursor-pointer"
            >
              <option value="default">Urutkan</option>
              <option value="az">Judul A - Z</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-[12.5px] font-semibold text-[#1D4E9E] hover:underline cursor-pointer"
            >
              Reset Filter
            </button>
          )}
        </div>
      </section>

      {/* Section: Sertifikasi */}
      {(!sertifikasiFilter || sertifikasiFilter === 'Sertifikasi') && (
        <section className="mx-auto max-w-[1200px] px-6 py-8">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="text-[24px] font-bold text-[#051636]">Sertifikasi</h2>
            <span className="text-xs font-medium text-slate-400">
              Menampilkan {displayedCert.length} dari {sertifikasiList.length} program
            </span>
          </div>
          {displayedCert.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {displayedCert.map((item, idx) => renderCard(item, idx))}
              </div>
              {renderPagination(safeCertPage, certTotalPages, setCertPage)}
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-8 text-center text-sm text-slate-500">
              Tidak ada program sertifikasi yang sesuai dengan pencarian Anda.
            </div>
          )}
        </section>
      )}

      {/* Section: Non Sertifikasi */}
      {(!sertifikasiFilter || sertifikasiFilter === 'Non Sertifikasi') && (
        <section className="relative mx-auto max-w-[1200px] px-6 pt-8 pb-20">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="text-[24px] font-bold text-[#051636]">Non Sertifikasi</h2>
            <span className="text-xs font-medium text-slate-400">
              Menampilkan {displayedNonCert.length} dari {nonSertifikasiList.length} program
            </span>
          </div>
          {displayedNonCert.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {displayedNonCert.map((item, idx) => renderCard(item, idx))}
              </div>
              {renderPagination(safeNonCertPage, nonCertTotalPages, setNonCertPage)}
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-8 text-center text-sm text-slate-500">
              Tidak ada program non sertifikasi yang sesuai dengan pencarian Anda.
            </div>
          )}
        </section>
      )}
    </div>
  );
};
