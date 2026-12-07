import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2, X } from 'lucide-react';
import { WP_THEME_FILES, downloadWordPressThemeZip } from '../data/wpThemeFiles';

interface ThemeCodeDrawerProps {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string, type: 'success' | 'error') => void;
}

export const ThemeCodeDrawer: React.FC<ThemeCodeDrawerProps> = ({
  open,
  onClose,
  onNotify,
}) => {
  const [selectedPath, setSelectedPath] = useState(WP_THEME_FILES[0].path);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  if (!open) return null;

  const activeFile = WP_THEME_FILES.find((f) => f.path === selectedPath) || WP_THEME_FILES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      onNotify(`Kode ${activeFile.path} berhasil disalin!`, 'success');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Gagal menyalin teks ke clipboard.', 'error');
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadWordPressThemeZip();
      onNotify('Paket tema fresh-consultant-wp-theme.zip berhasil diunduh!', 'success');
    } catch {
      onNotify('Gagal membuat file ZIP tema WordPress.', 'error');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs">
      <div className="flex h-[85vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0F172A] text-slate-100 shadow-2xl">
        {/* Drawer Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <FileCode2 className="h-5 w-5 text-sky-400" />
            <div>
              <h2 className="text-sm font-bold text-white">
                Source Code Tema WordPress — fresh-consultant
              </h2>
              <p className="text-xs text-slate-400">
                Siap diunggah ke WordPress (wp-content/themes/fresh-consultant) atau push ke GitHub
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4E9E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{downloading ? 'Menyiapkan ZIP...' : 'Download ZIP Tema WP'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup Panel Kode"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[260px_1fr]">
          {/* Sidebar File List */}
          <aside className="overflow-y-auto border-b border-slate-800 bg-[#0B1120] p-3 md:border-r md:border-b-0">
            <p className="mb-2 px-2 text-[11px] font-semibold text-slate-400">
              File Tema ({WP_THEME_FILES.length})
            </p>
            <ul className="space-y-1">
              {WP_THEME_FILES.map((file) => (
                <li key={file.path}>
                  <button
                    type="button"
                    onClick={() => setSelectedPath(file.path)}
                    className={`w-full truncate rounded-lg px-2.5 py-1.5 text-left font-mono-code text-xs transition-colors cursor-pointer ${
                      selectedPath === file.path
                        ? 'bg-[#1D4E9E]/30 font-semibold text-sky-300'
                        : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                    }`}
                  >
                    {file.path}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Code Viewer */}
          <div className="flex min-h-0 flex-col bg-[#0F172A]">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
              <span className="font-mono-code text-xs text-slate-300">{activeFile.path}</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Tersalin' : 'Salin Kode'}</span>
              </button>
            </div>
            <pre className="min-h-0 flex-1 overflow-auto p-4 font-mono-code text-xs leading-relaxed text-slate-200">
              <code>{activeFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
