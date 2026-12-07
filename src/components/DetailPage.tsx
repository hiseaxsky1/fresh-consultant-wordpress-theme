import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
  Monitor,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  TRAINING_PROGRAMS,
  type TrainingProgram,
} from '../data/trainings';

interface DetailPageProps {
  program: TrainingProgram;
  onSelectProgram: (program: TrainingProgram) => void;
  onOpenWizard?: (trainingTitle: string) => void;
  onNotify: (message: string, type: 'success' | 'error') => void;
}

type DetailTabId =
  | 'overview'
  | 'kurikulum'
  | 'persyaratan'
  | 'fasilitas'
  | 'training-method'
  | 'jadwal';

const TABS: Array<{ id: DetailTabId; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'kurikulum', label: 'Kurikulum' },
  { id: 'persyaratan', label: 'Persyaratan' },
  { id: 'fasilitas', label: 'Fasilitas' },
  { id: 'training-method', label: 'Training Method' },
  { id: 'jadwal', label: 'Jadwal' },
];

export const DetailPage: React.FC<DetailPageProps> = ({
  program,
  onSelectProgram,
  onOpenWizard,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTabId>('overview');
  const [openAccordions, setOpenAccordions] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
  });

  // Sidebar Registration Form State & Errors
  const [formState, setFormState] = useState({
    namaLengkap: '',
    namaPerusahaan: '',
    email: '',
    noHp: '',
    judulPelatihan: program.title,
    pesan: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  React.useEffect(() => {
    setFormState((prev) => ({ ...prev, judulPelatihan: program.title }));
  }, [program.title]);

  React.useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveTab(entry.target.id as DetailTabId);
          }
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );

    TABS.forEach((tab) => {
      const el = document.getElementById(tab.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [program.id]);

  const toggleAccordion = (idx: number) => {
    setOpenAccordions((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const scrollToSection = (id: DetailTabId) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};
    if (!formState.namaLengkap.trim()) nextErrors.namaLengkap = 'Nama lengkap wajib diisi.';
    if (!formState.namaPerusahaan.trim()) nextErrors.namaPerusahaan = 'Nama perusahaan wajib diisi.';
    if (!formState.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Format email tidak valid.';
    }
    if (!formState.noHp.trim() || !/^[0-9+\-\s]{8,18}$/.test(formState.noHp.trim())) {
      nextErrors.noHp = 'Nomor HP minimal 8 digit angka.';
    }
    if (!formState.judulPelatihan.trim()) nextErrors.judulPelatihan = 'Judul pelatihan wajib diisi.';
    if (!formState.pesan.trim()) nextErrors.pesan = 'Pesan wajib diisi.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      onNotify('Mohon lengkapi seluruh kolom bertanda bintang (*) dengan benar.', 'error');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onNotify(
        `Pendaftaran "${formState.judulPelatihan}" untuk ${formState.namaPerusahaan} berhasil dikirim! Tim kami akan segera menghubungi Anda.`,
        'success',
      );
      setFormState({
        namaLengkap: '',
        namaPerusahaan: '',
        email: '',
        noHp: '',
        judulPelatihan: program.title,
        pesan: '',
      });
      setErrors({});
    }, 450);
  };

  const relatedPrograms = TRAINING_PROGRAMS.filter((p) => p.id !== program.id).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-[#F8FAFD] py-12">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[1.2fr_0.9fr]">
          <div>
            <h1 className="text-[26px] font-bold leading-[1.25] text-[#051636] sm:text-[34px] text-balance">
              {program.title}
            </h1>

            <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl bg-[#EBF2FC] px-4 py-2.5 text-[13px] font-semibold text-[#1D4E9E]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{program.certificateNote}</span>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => {
                  const formEl = document.getElementById('detail-sidebar-form');
                  formEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="rounded-full bg-[#1D4E9E] px-7 py-3 text-[14px] font-semibold text-white transition-all hover:bg-[#163E80] hover:shadow-md cursor-pointer"
              >
                Daftar Pelatihan Sekarang
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-sm">
            <img
              src={program.image}
              alt={program.title}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3-Column Info Strip */}
      <section className="border-y border-slate-200 bg-[#F8FAFD] py-5">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 px-6 text-center sm:grid-cols-3">
          <div className="flex flex-col items-center gap-1.5 text-[13.5px] font-medium text-slate-600">
            <Calendar className="h-5 w-5 text-slate-500" />
            <span>{program.date}</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 text-[13.5px] font-medium text-slate-600">
            <Monitor className="h-5 w-5 text-slate-500" />
            <span>{program.methodLabel}</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 text-[13.5px] font-medium text-slate-600">
            <MapPin className="h-5 w-5 text-slate-500" />
            <span>{program.location}</span>
          </div>
        </div>
      </section>

      {/* Sticky Anchor Tabs */}
      <nav className="sticky top-[76px] z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] gap-8 overflow-x-auto px-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollToSection(tab.id)}
              className={`shrink-0 border-b-2 py-4 text-[14px] transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#1D4E9E] font-semibold text-[#1D4E9E]'
                  : 'border-transparent font-medium text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* 2-Column Main Content + Sticky Form */}
      <section className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.7fr_1fr]">
          <div className="space-y-10">
            {/* Tentang Pelatihan */}
            <div id="overview" className="scroll-mt-36">
              <h2 className="mb-4 text-[22px] font-bold text-[#051636]">Tentang Pelatihan</h2>
              <p className="text-[14.5px] leading-[1.75] text-slate-600">{program.description}</p>
            </div>

            {/* Modul yang Dipelajari */}
            <div id="kurikulum" className="scroll-mt-36">
              <h2 className="mb-4 text-[22px] font-bold text-[#051636]">Modul yang Dipelajari</h2>
              <div className="space-y-3">
                {program.modules.map((group, idx) => {
                  const isOpen = !!openAccordions[idx];
                  return (
                    <div
                      key={`${group.groupTitle}-${idx}`}
                      className="overflow-hidden rounded-xl border border-slate-100 bg-[#F8FAFD]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleAccordion(idx)}
                        className="flex w-full items-center justify-between px-5 py-4 text-left text-[14px] font-bold text-[#051636] cursor-pointer"
                      >
                        <span>{group.groupTitle}</span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 text-slate-500" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-slate-500" />
                        )}
                      </button>

                      {isOpen && (
                        <motion.ul
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.18 }}
                          className="space-y-2.5 border-t border-slate-100 px-5 pt-3.5 pb-4"
                        >
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-[13.5px] text-slate-600"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Persyaratan Peserta */}
            <div id="persyaratan" className="scroll-mt-36">
              <h2 className="mb-4 text-[22px] font-bold text-[#051636]">Persyaratan Peserta</h2>
              <div className="rounded-xl bg-[#F8FAFD] p-5">
                <ul className="space-y-2.5">
                  {program.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5 text-[13.5px] text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Fasilitas */}
            <div id="fasilitas" className="scroll-mt-36">
              <h2 className="mb-4 text-[22px] font-bold text-[#051636]">Fasilitas</h2>
              <div className="rounded-xl bg-[#F8FAFD] p-5">
                <ul className="space-y-2.5">
                  {program.facilities.map((fac) => (
                    <li key={fac} className="flex items-start gap-2.5 text-[13.5px] text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      <span>{fac}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Training Method */}
            <div id="training-method" className="scroll-mt-36">
              <h2 className="mb-4 text-[22px] font-bold text-[#051636]">Training Method</h2>
              <div className="rounded-xl bg-[#F8FAFD] p-5">
                <ul className="space-y-2.5">
                  {program.trainingMethods.map((m) => (
                    <li key={m} className="flex items-start gap-2.5 text-[13.5px] text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Jadwal Pelatihan Tersedia */}
            <div id="jadwal" className="scroll-mt-36">
              <h2 className="mb-4 text-[22px] font-bold text-[#051636]">
                Jadwal Pelatihan Tersedia
              </h2>
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-[13.5px]">
                  <thead className="bg-[#051636] text-white">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Tanggal</th>
                      <th className="px-5 py-3.5 font-semibold">Tempat</th>
                      <th className="px-5 py-3.5 font-semibold">Kota</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {program.schedules.map((sch) => (
                      <tr key={sch.date}>
                        <td className="px-5 py-4 font-bold text-[#051636]">{sch.date}</td>
                        <td className="px-5 py-4 text-slate-500">{sch.venue}</td>
                        <td className="px-5 py-4 text-slate-600">{sch.city}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sticky Registration Sidebar Form */}
          <aside className="lg:sticky lg:top-36" id="detail-sidebar-form">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.06)]">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {[
                  {
                    key: 'namaLengkap',
                    label: 'Nama Lengkap',
                    type: 'text',
                    placeholder: 'Masukkan nama lengkap Anda',
                  },
                  {
                    key: 'namaPerusahaan',
                    label: 'Nama Perusahaan',
                    type: 'text',
                    placeholder: 'Masukkan nama perusahaan',
                  },
                  {
                    key: 'email',
                    label: 'Email',
                    type: 'email',
                    placeholder: 'Masukkan email Anda',
                  },
                  {
                    key: 'noHp',
                    label: 'No Hp',
                    type: 'tel',
                    placeholder: 'Masukkan nomor HP Anda',
                  },
                  {
                    key: 'judulPelatihan',
                    label: 'Judul Pelatihan',
                    type: 'text',
                    placeholder: 'Masukkan judul pelatihan',
                  },
                  {
                    key: 'pesan',
                    label: 'Pesan',
                    type: 'text',
                    placeholder: 'Tulis pesan Anda',
                  },
                ].map((field) => {
                  const key = field.key as keyof typeof formState;
                  const errorMsg = errors[key];
                  return (
                    <div key={field.key}>
                      <label className="mb-1.5 block text-[13px] font-bold text-[#051636]">
                        {field.label} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type={field.type}
                        value={formState[key]}
                        onChange={(e) => {
                          setFormState((prev) => ({ ...prev, [key]: e.target.value }));
                          if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
                        }}
                        placeholder={field.placeholder}
                        className={`h-11 w-full rounded-full border px-4 text-[13.5px] outline-none transition-all ${
                          errorMsg
                            ? 'border-red-500 focus:ring-3 focus:ring-red-500/15'
                            : 'border-slate-200 focus:border-[#1D4E9E] focus:ring-3 focus:ring-[#1D4E9E]/10'
                        }`}
                      />
                      {errorMsg && <p className="mt-1 text-[11.5px] text-red-600">{errorMsg}</p>}
                    </div>
                  );
                })}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 h-11 w-full rounded-full bg-[#1D4E9E] text-[14px] font-semibold text-white transition-all hover:bg-[#163E80] disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? 'Mengirim Pendaftaran...' : 'Daftar Pelatihan Sekarang'}
                </button>

                {onOpenWizard && (
                  <button
                    type="button"
                    onClick={() => onOpenWizard(program.title)}
                    className="mt-2 w-full text-center text-[12.5px] font-semibold text-[#1D4E9E] hover:underline cursor-pointer"
                  >
                    Atau daftar bertahap via Form 3-Langkah &rarr;
                  </button>
                )}
              </form>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Section */}
      <section className="mx-auto max-w-[1200px] px-6 pt-4 pb-20">
        <h2 className="mb-6 text-[22px] font-bold text-[#051636]">
          Pelatihan yang Mungkin Anda Butuhkan
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {relatedPrograms.map((item) => (
            <article
              key={item.id}
              className="group rounded-2xl border border-slate-100 bg-white p-3.5 shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => {
                  onSelectProgram(item);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex w-full items-center gap-4 text-left cursor-pointer"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-1.5 left-1.5 rounded-full bg-[#1D4E9E] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                    {item.method}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="line-clamp-2 text-[14px] font-bold text-[#051636] group-hover:text-[#1D4E9E]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[12px] text-slate-500">
                    {item.category} <span className="mx-1 text-slate-300">|</span> {item.location}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{item.date}</span>
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
