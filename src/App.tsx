import { useCallback, useState } from 'react';
import { CheckCircle2, Code2, Download, XCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CatalogPage } from './components/CatalogPage';
import { DetailPage } from './components/DetailPage';
import { RegistrationWizardPage } from './components/RegistrationWizardPage';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader, type PageView } from './components/SiteHeader';
import { ThemeCodeDrawer } from './components/ThemeCodeDrawer';
import { TRAINING_PROGRAMS, type TrainingProgram } from './data/trainings';
import { downloadWordPressThemeZip } from './data/wpThemeFiles';

interface ToastItem {
  id: number;
  message: string;
  type: 'success' | 'error';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('catalog');
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram>(TRAINING_PROGRAMS[0]);
  const [quickSearchQuery, setQuickSearchQuery] = useState('');
  const [wizardPrefill, setWizardPrefill] = useState('');
  const [codeDrawerOpen, setCodeDrawerOpen] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const notify = useCallback((message: string, type: 'success' | 'error') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const handleNavigate = (page: PageView) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProgram = (program: TrainingProgram) => {
    setSelectedProgram(program);
    setActivePage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWizardWithProgram = (title: string) => {
    setWizardPrefill(title);
    setActivePage('wizard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadZip = async () => {
    setDownloadingZip(true);
    try {
      await downloadWordPressThemeZip();
      notify('File fresh-consultant-wp-theme.zip berhasil diunduh!', 'success');
    } catch {
      notify('Gagal menyiapkan file ZIP tema WordPress.', 'error');
    } finally {
      setDownloadingZip(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Compact Workspace Bar to Switch Between the 3 Templates & Export WP Theme */}
      <div className="border-b border-slate-800 bg-[#0B1324] px-4 py-2 text-slate-200">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-2 text-xs font-medium text-slate-400">Preview Halaman Tema:</span>
            {[
              { id: 'catalog' as PageView, label: '1. Program Pelatihan' },
              { id: 'detail' as PageView, label: '2. Detail Pelatihan' },
              { id: 'wizard' as PageView, label: '3. Pendaftaran (3-Step)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNavigate(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  activePage === tab.id
                    ? 'bg-[#1D4E9E] text-white'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCodeDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 cursor-pointer"
            >
              <Code2 className="h-3.5 w-3.5 text-sky-400" />
              <span>Kode Tema WP &amp; README</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={downloadingZip}
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 disabled:opacity-60 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{downloadingZip ? 'Mengemas...' : 'Download Theme (.zip)'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live WordPress Theme Preview */}
      <SiteHeader
        activePage={activePage}
        onNavigate={handleNavigate}
        onQuickSearch={(q) => setQuickSearchQuery(q)}
      />

      <main>
        <AnimatePresence mode="wait">
          {activePage === 'catalog' && (
            <motion.div
              key="catalog"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <CatalogPage
                externalSearch={quickSearchQuery}
                onSelectProgram={handleSelectProgram}
              />
            </motion.div>
          )}

          {activePage === 'detail' && (
            <motion.div
              key={`detail-${selectedProgram.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <DetailPage
                program={selectedProgram}
                onSelectProgram={handleSelectProgram}
                onOpenWizard={handleOpenWizardWithProgram}
                onNotify={notify}
              />
            </motion.div>
          )}

          {activePage === 'wizard' && (
            <motion.div
              key="wizard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <RegistrationWizardPage prefillTitle={wizardPrefill} onNotify={notify} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter onNavigate={handleNavigate} />

      <ThemeCodeDrawer
        open={codeDrawerOpen}
        onClose={() => setCodeDrawerOpen(false)}
        onNotify={notify}
      />

      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed top-20 right-5 z-50 flex max-w-sm flex-col gap-2.5"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-[13.5px] font-medium text-white shadow-xl ${
                toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
