<?php
/**
 * 404 Not Found Template
 *
 * @package FreshConsultant
 */

get_header();
?>
<section class="fc-detail-body" style="text-align:center; padding: 80px 0;">
	<div class="fc-container">
		<h1 class="fc-detail-title">Halaman Tidak Ditemukan (404)</h1>
		<p style="color:#64748B; margin-bottom:28px;">Maaf, halaman pelatihan atau tautan yang Anda tuju tidak tersedia.</p>
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="fc-btn fc-btn-primary fc-btn-pill">
			Kembali ke Beranda
		</a>
	</div>
</section>
<?php
get_footer();
