import JSZip from 'jszip';

import styleCss from '../../wordpress-theme/fresh-consultant/style.css?raw';
import functionsPhp from '../../wordpress-theme/fresh-consultant/functions.php?raw';
import headerPhp from '../../wordpress-theme/fresh-consultant/header.php?raw';
import footerPhp from '../../wordpress-theme/fresh-consultant/footer.php?raw';
import frontPagePhp from '../../wordpress-theme/fresh-consultant/front-page.php?raw';
import archivePelatihanPhp from '../../wordpress-theme/fresh-consultant/archive-pelatihan.php?raw';
import singlePelatihanPhp from '../../wordpress-theme/fresh-consultant/single-pelatihan.php?raw';
import pagePendaftaranPhp from '../../wordpress-theme/fresh-consultant/page-pendaftaran.php?raw';
import pagePhp from '../../wordpress-theme/fresh-consultant/page.php?raw';
import notFoundPhp from '../../wordpress-theme/fresh-consultant/404.php?raw';
import indexPhp from '../../wordpress-theme/fresh-consultant/index.php?raw';
import cptPelatihanPhp from '../../wordpress-theme/fresh-consultant/inc/cpt-pelatihan.php?raw';
import ajaxHandlersPhp from '../../wordpress-theme/fresh-consultant/inc/ajax-handlers.php?raw';
import catalogPartPhp from '../../wordpress-theme/fresh-consultant/template-parts/pelatihan-catalog.php?raw';
import themeCss from '../../wordpress-theme/fresh-consultant/assets/css/theme.css?raw';
import themeJs from '../../wordpress-theme/fresh-consultant/assets/js/theme.js?raw';
import readmeMd from '../../wordpress-theme/fresh-consultant/README.md?raw';

import {
  DETAIL_CARD_IMAGE,
  HERO_BANNER_IMAGE,
  WIZARD_PORTRAIT_IMAGE,
} from './trainings';

export interface ThemeFileEntry {
  path: string;
  language: 'php' | 'css' | 'js' | 'markdown';
  content: string;
}

export const WP_THEME_FILES: ThemeFileEntry[] = [
  { path: 'README.md', language: 'markdown', content: readmeMd },
  { path: 'style.css', language: 'css', content: styleCss },
  { path: 'functions.php', language: 'php', content: functionsPhp },
  { path: 'header.php', language: 'php', content: headerPhp },
  { path: 'footer.php', language: 'php', content: footerPhp },
  { path: 'front-page.php', language: 'php', content: frontPagePhp },
  { path: 'archive-pelatihan.php', language: 'php', content: archivePelatihanPhp },
  { path: 'single-pelatihan.php', language: 'php', content: singlePelatihanPhp },
  { path: 'page-pendaftaran.php', language: 'php', content: pagePendaftaranPhp },
  { path: 'page.php', language: 'php', content: pagePhp },
  { path: '404.php', language: 'php', content: notFoundPhp },
  { path: 'index.php', language: 'php', content: indexPhp },
  { path: 'inc/cpt-pelatihan.php', language: 'php', content: cptPelatihanPhp },
  { path: 'inc/ajax-handlers.php', language: 'php', content: ajaxHandlersPhp },
  { path: 'template-parts/pelatihan-catalog.php', language: 'php', content: catalogPartPhp },
  { path: 'assets/css/theme.css', language: 'css', content: themeCss },
  { path: 'assets/js/theme.js', language: 'js', content: themeJs },
];

export async function downloadWordPressThemeZip(): Promise<void> {
  const zip = new JSZip();
  const root = zip.folder('fresh-consultant');
  if (!root) return;

  for (const file of WP_THEME_FILES) {
    root.file(file.path, file.content);
  }

  const imageAssets: Array<{ url: string; target: string }> = [
    { url: HERO_BANNER_IMAGE, target: 'assets/images/hero-training-banner.jpg' },
    { url: HERO_BANNER_IMAGE, target: 'screenshot.jpg' },
    { url: DETAIL_CARD_IMAGE, target: 'assets/images/detail-engineers-inspection.jpg' },
    { url: WIZARD_PORTRAIT_IMAGE, target: 'assets/images/wizard-engineer-portrait.jpg' },
  ];

  await Promise.all(
    imageAssets.map(async (asset) => {
      try {
        const response = await fetch(asset.url);
        if (response.ok) {
          const blob = await response.blob();
          root.file(asset.target, blob);
        }
      } catch {
        // Fallback: skip binary asset if offline
      }
    }),
  );

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const downloadUrl = URL.createObjectURL(zipBlob);
  const link = document.createElement('a');
  link.href = downloadUrl;
  link.download = 'fresh-consultant-wp-theme.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(downloadUrl);
}
