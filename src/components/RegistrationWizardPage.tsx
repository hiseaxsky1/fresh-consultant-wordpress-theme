import React, { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TRAINING_PROGRAMS, WIZARD_PORTRAIT_IMAGE } from '../data/trainings';

interface RegistrationWizardPageProps {
  prefillTitle?: string;
  onNotify: (message: string, type: 'success' | 'error') => void;
}

const STEP_LABELS: Record<number, string> = {
  1: 'Kebutuhan Pelatihan',
  2: 'Data Penanggung Jawab',
  3: 'Jadwal & Konfirmasi',
};

export const RegistrationWizardPage: React.FC<RegistrationWizardPageProps> = ({
  prefillTitle = '',
  onNotify,
}) => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    judulPelatihan: prefillTitle,
    jumlahPeserta: '',
    namaPerusahaan: '',
    namaLengkap: '',
    jabatan: '',
    email: '',
    noHp: '',
    metode: '',
    tanggal: '',
    pesan: '',
  });

  React.useEffect(() => {
    if (prefillTitle) {
      setFormData((prev) => ({ ...prev, judulPelatihan: prefillTitle }));
    }
  }, [prefillTitle]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (key: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const validateStep = (currentStep: number): boolean => {
    const nextErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.namaPerusahaan.trim()) {
        nextErrors.namaPerusahaan = 'Nama perusahaan wajib diisi.';
      }
      if (formData.jumlahPeserta && !/\d/.test(formData.jumlahPeserta)) {
        nextErrors.jumlahPeserta = 'Masukkan angka jumlah peserta (contoh: 10 Peserta).';
      }
    }

    if (currentStep === 2) {
      if (!formData.namaLengkap.trim()) {
        nextErrors.namaLengkap = 'Nama lengkap PIC wajib diisi.';
      }
      if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        nextErrors.email = 'Masukkan alamat email yang valid.';
      }
      if (!formData.noHp.trim() || !/^[0-9+\-\s]{8,18}$/.test(formData.noHp.trim())) {
        nextErrors.noHp = 'Masukkan nomor HP / WhatsApp minimal 8 digit.';
      }
    }

    if (currentStep === 3) {
      if (!formData.metode.trim()) {
        nextErrors.metode = 'Pilih metode pelatihan yang diinginkan.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) {
      onNotify('Mohon lengkapi data yang bertanda wajib sebelum melanjutkan.', 'error');
      return;
    }
    setStep((s) => Math.min(3, s + 1));
  };

  const handleBack = () => {
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) {
      onNotify('Pilih metode pelatihan sebelum mengirim pendaftaran.', 'error');
      return;
    }
    setSubmitted(true);
    onNotify(
      `Pendaftaran pelatihan untuk ${formData.namaPerusahaan} berhasil dikirim!`,
      'success',
    );
  };

  const handleResetWizard = () => {
    setFormData({
      judulPelatihan: '',
      jumlahPeserta: '',
      namaPerusahaan: '',
      namaLengkap: '',
      jabatan: '',
      email: '',
      noHp: '',
      metode: '',
      tanggal: '',
      pesan: '',
    });
    setErrors({});
    setSubmitted(false);
    setStep(1);
  };

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="grid grid-cols-1 overflow-hidden rounded-[22px] border border-slate-100 bg-white shadow-[0_16px_48px_rgba(15,23,42,0.08)] lg:grid-cols-[330px_1fr]">
          {/* Left Deep Navy Panel */}
          <aside className="relative flex flex-col justify-between overflow-hidden bg-[#051636] px-7 pt-9 text-white">
            {/* Concentric Subtle Arcs */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 320"
              className="pointer-events-none absolute -right-16 bottom-6 h-72 w-72 opacity-15"
              fill="none"
            >
              <circle cx="160" cy="160" r="95" stroke="#60A5FA" strokeWidth="18" />
              <circle cx="160" cy="160" r="145" stroke="#60A5FA" strokeWidth="14" />
            </svg>

            <div className="relative z-10">
              <h1 className="text-[28px] font-bold leading-[1.2] text-white">
                Pendaftaran Pelatihan
              </h1>
              <p className="mt-2.5 text-[14px] text-slate-300">
                Lengkapi data secara bertahap
              </p>
            </div>

            <div className="relative z-10 mt-6 -mx-2">
              <img
                src={WIZARD_PORTRAIT_IMAGE}
                alt="Engineer Keselamatan Kerja"
                className="mx-auto h-[320px] w-full object-cover object-top mix-blend-lighten"
              />
            </div>
          </aside>

          {/* Right Multi-Step Form Panel */}
          <div className="px-6 py-9 sm:px-11 sm:py-10">
            <h2 className="text-[22px] font-bold text-[#051636]">
              Daftarkan kebutuhan pelatihan Anda
            </h2>

            {/* 3-Segment Progress Bar */}
            <div className="mt-5">
              <div className="grid grid-cols-3 gap-2.5">
                {[1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className={`h-1 rounded-full transition-colors duration-300 ${
                      idx <= step || submitted ? 'bg-[#16A34A]' : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between text-[12px] text-slate-400">
                <span>Langkah {step} dari 3</span>
                <span>{STEP_LABELS[step]}</span>
              </div>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                  <div>
                    <h3 className="text-[17px] font-bold text-[#051636]">
                      Pendaftaran Pelatihan Diterima
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">
                      Terima kasih <strong>{formData.namaLengkap}</strong> dari{' '}
                      <strong>{formData.namaPerusahaan}</strong>. Proposal dan jadwal pelaksanaan{' '}
                      <strong>{formData.judulPelatihan || 'Program K3'}</strong> ({formData.metode})
                      akan kami kirimkan ke <strong>{formData.email}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetWizard}
                      className="mt-5 rounded-full bg-[#1D4E9E] px-6 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#163E80] cursor-pointer"
                    >
                      Daftarkan Pelatihan Lainnya
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 className="mb-5 border-b border-slate-100 pb-3 text-[15px] font-bold text-[#1D4E9E]">
                        Informasi Pelatihan
                      </h3>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-[#051636]">
                            Judul Pelatihan
                          </label>
                          <input
                            type="text"
                            list="fc-pelatihan-suggestions"
                            value={formData.judulPelatihan}
                            onChange={(e) => updateField('judulPelatihan', e.target.value)}
                            placeholder="Masukan judul pelatihan"
                            className="h-11 w-full rounded-full border border-slate-200 px-4 text-[13.5px] outline-none transition-all focus:border-[#1D4E9E] focus:ring-3 focus:ring-[#1D4E9E]/10"
                          />
                          <datalist id="fc-pelatihan-suggestions">
                            {TRAINING_PROGRAMS.slice(0, 6).map((p) => (
                              <option key={p.id} value={p.title} />
                            ))}
                          </datalist>
                        </div>

                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-[#051636]">
                            Jumlah Peserta
                          </label>
                          <input
                            type="text"
                            value={formData.jumlahPeserta}
                            onChange={(e) => updateField('jumlahPeserta', e.target.value)}
                            placeholder="Contoh : 10 Peserta"
                            className={`h-11 w-full rounded-full border px-4 text-[13.5px] outline-none transition-all ${
                              errors.jumlahPeserta
                                ? 'border-red-500'
                                : 'border-slate-200 focus:border-[#1D4E9E] focus:ring-3 focus:ring-[#1D4E9E]/10'
                            }`}
                          />
                          {errors.jumlahPeserta && (
                            <p className="mt-1 text-[11.5px] text-red-600">{errors.jumlahPeserta}</p>
                          )}
                        </div>
                      </div>

                      <div className="mt-4">
                        <label className="mb-1.5 block text-[13px] font-bold text-[#051636]">
                          Nama Perusahaan <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.namaPerusahaan}
                          onChange={(e) => updateField('namaPerusahaan', e.target.value)}
                          placeholder="Masukkan nama perusahaan"
                          className={`h-11 w-full rounded-full border px-4 text-[13.5px] outline-none transition-all ${
                            errors.namaPerusahaan
                              ? 'border-red-500 focus:ring-3 focus:ring-red-500/15'
                              : 'border-slate-200 focus:border-[#1D4E9E] focus:ring-3 focus:ring-[#1D4E9E]/10'
                          }`}
                        />
                        {errors.namaPerusahaan && (
                          <p className="mt-1 text-[11.5px] text-red-600">{errors.namaPerusahaan}</p>
                        )}
                      </div>

                      <div className="mt-8 flex justify-end">
                        <button
                          type="button"
                          onClick={handleNext}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4E9E] px-6 py-2.5 text-[14px] font-semibold text-white transition-all hover:bg-[#163E80] hover:shadow-md cursor-pointer"
                        >
                          <span>Selanjutnya</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 className="mb-5 border-b border-slate-100 pb-3 text-[15px] font-bold text-[#1D4E9E]">
                        Data Penanggung Jawab (PIC)
                      </h3>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-[#051636]">
                            Nama Lengkap PIC <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={formData.namaLengkap}
                            onChange={(e) => updateField('namaLengkap', e.target.value)}
                            placeholder="Masukkan nama lengkap Anda"
                            className={`h-11 w-full rounded-full border px-4 text-[13.5px] outline-none ${
                              errors.namaLengkap
                                ? 'border-red-500'
                                : 'border-slate-200 focus:border-[#1D4E9E]'
                            }`}
                          />
                          {errors.namaLengkap && (
                            <p className="mt-1 text-[11.5px] text-red-600">{errors.namaLengkap}</p>
                          )}
                        </div>

                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-[#051636]">
                            Jabatan / Divisi
                          </label>
                          <input
                            type="text"
                            value={formData.jabatan}
                            onChange={(e) => updateField('jabatan', e.target.value)}
                            placeholder="Contoh : HSE / HRD Manager"
                            className="h-11 w-full rounded-full border border-slate-200 px-4 text-[13.5px] outline-none focus:border-[#1D4E9E]"
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-[#051636]">
                            Email Aktif <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            placeholder="nama@perusahaan.co.id"
                            className={`h-11 w-full rounded-full border px-4 text-[13.5px] outline-none ${
                              errors.email
                                ? 'border-red-500'
                                : 'border-slate-200 focus:border-[#1D4E9E]'
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1 text-[11.5px] text-red-600">{errors.email}</p>
                          )}
                        </div>

                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-[#051636]">
                            No HP / WhatsApp <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            value={formData.noHp}
                            onChange={(e) => updateField('noHp', e.target.value)}
                            placeholder="Contoh : 081234567890"
                            className={`h-11 w-full rounded-full border px-4 text-[13.5px] outline-none ${
                              errors.noHp
                                ? 'border-red-500'
                                : 'border-slate-200 focus:border-[#1D4E9E]'
                            }`}
                          />
                          {errors.noHp && (
                            <p className="mt-1 text-[11.5px] text-red-600">{errors.noHp}</p>
                          )}
                        </div>
                      </div>

                      <div className="mt-8 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[14px] font-semibold text-slate-700 hover:border-slate-300 cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          <span>Kembali</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4E9E] px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-[#163E80] cursor-pointer"
                        >
                          <span>Selanjutnya</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 className="mb-5 border-b border-slate-100 pb-3 text-[15px] font-bold text-[#1D4E9E]">
                        Jadwal &amp; Metode Pelatihan
                      </h3>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-[#051636]">
                            Metode Pelatihan <span className="text-red-500">*</span>
                          </label>
                          <select
                            value={formData.metode}
                            onChange={(e) => updateField('metode', e.target.value)}
                            className={`h-11 w-full rounded-full border bg-white px-4 text-[13.5px] outline-none ${
                              errors.metode
                                ? 'border-red-500'
                                : 'border-slate-200 focus:border-[#1D4E9E]'
                            }`}
                          >
                            <option value="">Pilih metode pelatihan</option>
                            <option value="Tatap Muka (Offline)">Tatap Muka (Offline)</option>
                            <option value="Online (Zoom Meeting)">Online (Zoom Meeting)</option>
                            <option value="In-House Training">In-House Training</option>
                          </select>
                          {errors.metode && (
                            <p className="mt-1 text-[11.5px] text-red-600">{errors.metode}</p>
                          )}
                        </div>

                        <div>
                          <label className="mb-1.5 block text-[13px] font-bold text-[#051636]">
                            Estimasi Tanggal Pelatihan
                          </label>
                          <input
                            type="date"
                            value={formData.tanggal}
                            onChange={(e) => updateField('tanggal', e.target.value)}
                            className="h-11 w-full rounded-full border border-slate-200 px-4 text-[13.5px] outline-none focus:border-[#1D4E9E]"
                          />
                        </div>
                      </div>

                      <div className="mt-4">
                        <label className="mb-1.5 block text-[13px] font-bold text-[#051636]">
                          Catatan Tambahan
                        </label>
                        <textarea
                          rows={3}
                          value={formData.pesan}
                          onChange={(e) => updateField('pesan', e.target.value)}
                          placeholder="Tuliskan kebutuhan khusus atau lokasi yang diinginkan"
                          className="w-full rounded-2xl border border-slate-200 p-4 text-[13.5px] outline-none focus:border-[#1D4E9E]"
                        />
                      </div>

                      <div className="mt-8 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={handleBack}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[14px] font-semibold text-slate-700 hover:border-slate-300 cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          <span>Kembali</span>
                        </button>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4E9E] px-7 py-2.5 text-[14px] font-semibold text-white hover:bg-[#163E80] hover:shadow-md cursor-pointer"
                        >
                          <span>Kirim Pendaftaran</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
