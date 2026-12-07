<?php
/**
 * Theme Footer Template
 *
 * @package FreshConsultant
 */
?>
</main>

<footer class="fc-footer">
	<div class="fc-container">
		<div class="fc-footer-grid">
			<!-- Kolom Kiri: Identitas Perusahaan & Sertifikasi -->
			<div class="fc-footer-brand-col">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="fc-footer-logo">
					<?php echo fc_get_brand_logo_svg( 'light' ); ?>
				</a>
				<h3 class="fc-footer-company">PT FRESH GALANG MANDIRI</h3>
				<hr class="fc-footer-divider" />
				<p class="fc-footer-address">
					No. 41/B1, Perum Nitikan Jaya Residence Jl. Nitikan Baru, Sorosutan, Kec. Umbulharjo, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55162
				</p>
				<hr class="fc-footer-divider" />
				<div class="fc-footer-trust">
					<div>
						<span class="fc-trust-label">Terdaftar di</span>
						<div class="fc-alpk3-badge">
							<span class="fc-alpk3-dot"></span>
							<span>ALPK3 INDONESIA</span>
						</div>
					</div>
					<div>
						<span class="fc-trust-label">Tersertifikasi</span>
						<div class="fc-iso-badges">
							<span class="fc-iso-badge">ISO 9001:2015</span>
							<span class="fc-iso-badge">ISO 45001:2018</span>
						</div>
					</div>
				</div>
			</div>

			<!-- Kolom Tengah: Navigasi -->
			<div class="fc-footer-nav-col">
				<h4 class="fc-footer-heading">Navigasi</h4>
				<ul class="fc-footer-links">
					<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a></li>
					<li><a href="<?php echo esc_url( home_url( '/tentang-kami/' ) ); ?>">Tentang Kami</a></li>
					<li><a href="<?php echo esc_url( home_url( '/pendaftaran/' ) ); ?>">Kontak</a></li>
					<li><a href="<?php echo esc_url( home_url( '/artikel/' ) ); ?>">Artikel</a></li>
					<li><a href="<?php echo esc_url( home_url( '/aktivitas/' ) ); ?>">Aktivitas</a></li>
				</ul>
			</div>

			<!-- Kolom Kanan: Kontak Bantuan -->
			<div class="fc-footer-contact-col">
				<h4 class="fc-footer-heading">Butuh bantuan?</h4>
				<div class="fc-contact-item">
					<span class="fc-contact-icon" aria-hidden="true">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
					</span>
					<div>
						<span class="fc-contact-label">Kontak</span>
						<a href="tel:02744221986" class="fc-contact-value">(0274) 422-1986</a>
					</div>
				</div>
				<div class="fc-contact-item">
					<span class="fc-contact-icon" aria-hidden="true">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
					</span>
					<div>
						<span class="fc-contact-label">Email</span>
						<a href="mailto:fresh_consultant@yahoo.com" class="fc-contact-value">fresh_consultant@yahoo.com</a>
					</div>
				</div>
			</div>
		</div>

		<div class="fc-footer-bottom">
			<p class="fc-copyright">Copyright <?php echo esc_html( date_i18n( 'Y' ) ); ?>. PT FRESH GALANG MANDIRI</p>
			<div class="fc-social-links">
				<a href="#" aria-label="LinkedIn" class="fc-social-btn">in</a>
				<a href="#" aria-label="Instagram" class="fc-social-btn">IG</a>
				<a href="#" aria-label="Facebook" class="fc-social-btn">f</a>
				<a href="#" aria-label="YouTube" class="fc-social-btn">YT</a>
				<a href="#" aria-label="TikTok" class="fc-social-btn">TT</a>
			</div>
		</div>
	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
