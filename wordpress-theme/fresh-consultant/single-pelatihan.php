<?php
/**
 * Single Pelatihan Detail Template (Design 1.2)
 *
 * @package FreshConsultant
 */

get_header();

while ( have_posts() ) :
	the_post();
	$pid             = get_the_ID();
	$tanggal         = get_post_meta( $pid, '_fc_tanggal', true ) ?: '2 - 4 September 2026';
	$sertifikat_info = get_post_meta( $pid, '_fc_sertifikat_info', true ) ?: 'Termasuk Sertifikat Kompetensi KEMNAKER RI (Lulus Ujian Evaluasi)';
	$tempat          = get_post_meta( $pid, '_fc_tempat', true ) ?: 'Tatap Muka (Offline)';
	$kota            = get_post_meta( $pid, '_fc_kota', true ) ?: 'Yogyakarta';

	$modul_dasar = fc_get_meta_lines( $pid, '_fc_modul_dasar', array(
		'Peraturan Perundang-Undangan K3 dalam Pekerjaan Pada Ketinggian (2JP)',
	) );
	$modul_inti = fc_get_meta_lines( $pid, '_fc_modul_inti', array(
		'Karakteristik Lantai Kerja Tetap dan Lantai Kerja Sementara (1JP)',
		'Alat Pencegah dan Penahan Jatuh Kolektif serta Alat Pembatas Gerak (1JP)',
		'Prinsip Penerapan Faktor Jatuh (1JP)',
		'Teori dan Praktek Bergerak Horizontal atau Vertikal Menggunakan Struktur Bangunan (4JP)',
		'Teori dan Praktek Teknik Bekerja Aman pada Struktur Bangunan dan Posisi Miring (10JP)',
		'Teori dan Praktek Teknik Menaikkan dan Menurunkan Barang dengan Sistem Katrol (1JP)',
	) );
	$modul_penunjang = fc_get_meta_lines( $pid, '_fc_modul_penunjang', array(
		'Teori dan Praktek Upaya Penyelamatan dalam Keadaan Darurat (2JP)',
	) );
	$persyaratan = fc_get_meta_lines( $pid, '_fc_persyaratan', array(
		'Berpendidikan sekurang-kurangnya berpendidikan SD',
		'Berbadan sehat',
		'Berkelakuan baik',
		'Bekerja penuh di instansi yang bersangkutan',
	) );
	$fasilitas = fc_get_meta_lines( $pid, '_fc_fasilitas', array(
		'Training Kit',
		'Handout',
		'Sertifikat',
		'1x Makan Siang & 2x Coffee Break',
		'Souvenir',
	) );
	$metode_training = fc_get_meta_lines( $pid, '_fc_metode_training', array(
		'Pre Test',
		'Presentation',
		'Discussion',
		'Case Study',
		'Post Test',
		'Evaluation',
	) );
	$jadwal_lines = fc_get_meta_lines( $pid, '_fc_jadwal_rows', array(
		'12 - 16 Agustus 2026 | - | ' . $kota,
	) );
	?>

	<!-- Hero Detail Pelatihan -->
	<section class="fc-detail-hero">
		<div class="fc-container fc-detail-hero-grid">
			<div class="fc-detail-hero-left">
				<h1 class="fc-detail-title"><?php the_title(); ?></h1>
				<div class="fc-cert-callout">
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
					<span><?php echo esc_html( $sertifikat_info ); ?></span>
				</div>
				<a href="#fc-detail-registration-form" class="fc-btn fc-btn-primary fc-btn-pill fc-scroll-link">
					Daftar Pelatihan Sekarang
				</a>
			</div>
			<div class="fc-detail-hero-right">
				<img src="<?php echo esc_url( fc_get_pelatihan_image( $pid, 'card' ) ); ?>" alt="<?php the_title_attribute(); ?>" class="fc-detail-hero-img" />
			</div>
		</div>
	</section>

	<!-- 3-Column Info Strip -->
	<section class="fc-detail-meta-strip">
		<div class="fc-container fc-meta-strip-grid">
			<div class="fc-meta-strip-item">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
				<span><?php echo esc_html( $tanggal ); ?></span>
			</div>
			<div class="fc-meta-strip-item">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
				<span><?php echo esc_html( $tempat ); ?></span>
			</div>
			<div class="fc-meta-strip-item">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
				<span><?php echo esc_html( $kota ); ?></span>
			</div>
		</div>
	</section>

	<!-- Anchor Navigation Tabs -->
	<nav class="fc-detail-tabs-bar" aria-label="Navigasi Detail Pelatihan">
		<div class="fc-container fc-detail-tabs-inner">
			<a href="#overview" class="fc-detail-tab is-active">Overview</a>
			<a href="#kurikulum" class="fc-detail-tab">Kurikulum</a>
			<a href="#persyaratan" class="fc-detail-tab">Persyaratan</a>
			<a href="#fasilitas" class="fc-detail-tab">Fasilitas</a>
			<a href="#training-method" class="fc-detail-tab">Training Method</a>
			<a href="#jadwal" class="fc-detail-tab">Jadwal</a>
		</div>
	</nav>

	<!-- 2-Column Content & Sticky Sidebar Form -->
	<section class="fc-detail-body">
		<div class="fc-container fc-detail-layout">
			<div class="fc-detail-main">
				<div id="overview" class="fc-detail-block">
					<h2 class="fc-block-title">Tentang Pelatihan</h2>
					<div class="fc-prose">
						<?php the_content(); ?>
					</div>
				</div>

				<div id="kurikulum" class="fc-detail-block">
					<h2 class="fc-block-title">Modul yang Dipelajari</h2>
					<div class="fc-accordion-list">
						<div class="fc-accordion is-open">
							<button type="button" class="fc-accordion-trigger" aria-expanded="true">
								<span>Kelompok Dasar</span>
								<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6-6-6 6"/></svg>
							</button>
							<div class="fc-accordion-panel">
								<ul class="fc-check-list">
									<?php foreach ( $modul_dasar as $item ) : ?>
										<li><?php echo esc_html( $item ); ?></li>
									<?php endforeach; ?>
								</ul>
							</div>
						</div>

						<div class="fc-accordion is-open">
							<button type="button" class="fc-accordion-trigger" aria-expanded="true">
								<span>Kelompok Inti</span>
								<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6-6-6 6"/></svg>
							</button>
							<div class="fc-accordion-panel">
								<ul class="fc-check-list">
									<?php foreach ( $modul_inti as $item ) : ?>
										<li><?php echo esc_html( $item ); ?></li>
									<?php endforeach; ?>
								</ul>
							</div>
						</div>

						<div class="fc-accordion is-open">
							<button type="button" class="fc-accordion-trigger" aria-expanded="true">
								<span>Kelompok Penunjang</span>
								<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6-6-6 6"/></svg>
							</button>
							<div class="fc-accordion-panel">
								<ul class="fc-check-list">
									<?php foreach ( $modul_penunjang as $item ) : ?>
										<li><?php echo esc_html( $item ); ?></li>
									<?php endforeach; ?>
								</ul>
							</div>
						</div>
					</div>
				</div>

				<div id="persyaratan" class="fc-detail-block">
					<h2 class="fc-block-title">Persyaratan Peserta</h2>
					<div class="fc-soft-card">
						<ul class="fc-check-list">
							<?php foreach ( $persyaratan as $req ) : ?>
								<li><?php echo esc_html( $req ); ?></li>
							<?php endforeach; ?>
						</ul>
					</div>
				</div>

				<div id="fasilitas" class="fc-detail-block">
					<h2 class="fc-block-title">Fasilitas</h2>
					<div class="fc-soft-card">
						<ul class="fc-check-list">
							<?php foreach ( $fasilitas as $fac ) : ?>
								<li><?php echo esc_html( $fac ); ?></li>
							<?php endforeach; ?>
						</ul>
					</div>
				</div>

				<div id="training-method" class="fc-detail-block">
					<h2 class="fc-block-title">Training Method</h2>
					<div class="fc-soft-card">
						<ul class="fc-check-list">
							<?php foreach ( $metode_training as $m ) : ?>
								<li><?php echo esc_html( $m ); ?></li>
							<?php endforeach; ?>
						</ul>
					</div>
				</div>

				<div id="jadwal" class="fc-detail-block">
					<h2 class="fc-block-title">Jadwal Pelatihan Tersedia</h2>
					<div class="fc-schedule-table-wrap">
						<table class="fc-schedule-table">
							<thead>
								<tr>
									<th>Tanggal</th>
									<th>Tempat</th>
									<th>Kota</th>
								</tr>
							</thead>
							<tbody>
								<?php
								foreach ( $jadwal_lines as $row ) :
									$cols = array_map( 'trim', explode( '|', $row ) );
									?>
									<tr>
										<td><strong><?php echo esc_html( $cols[0] ?? '-' ); ?></strong></td>
										<td><?php echo esc_html( $cols[1] ?? '-' ); ?></td>
										<td><?php echo esc_html( $cols[2] ?? $kota ); ?></td>
									</tr>
								<?php endforeach; ?>
							</tbody>
						</table>
					</div>
				</div>
			</div>

			<!-- Sticky Sidebar Form -->
			<aside class="fc-detail-sidebar">
				<div class="fc-form-card" id="fc-detail-registration-form">
					<form id="fc-quick-register-form" class="fc-validated-form" novalidate>
						<div class="fc-field">
							<label for="fc_nama_lengkap">Nama Lengkap <span class="fc-req">*</span></label>
							<input type="text" id="fc_nama_lengkap" name="nama_lengkap" placeholder="Masukkan nama lengkap Anda" required />
							<span class="fc-field-error"></span>
						</div>
						<div class="fc-field">
							<label for="fc_nama_perusahaan">Nama Perusahaan <span class="fc-req">*</span></label>
							<input type="text" id="fc_nama_perusahaan" name="nama_perusahaan" placeholder="Masukkan nama perusahaan" required />
							<span class="fc-field-error"></span>
						</div>
						<div class="fc-field">
							<label for="fc_email">Email <span class="fc-req">*</span></label>
							<input type="email" id="fc_email" name="email" placeholder="Masukkan email Anda" required />
							<span class="fc-field-error"></span>
						</div>
						<div class="fc-field">
							<label for="fc_no_hp">No Hp <span class="fc-req">*</span></label>
							<input type="tel" id="fc_no_hp" name="no_hp" placeholder="Masukkan nomor HP Anda" required />
							<span class="fc-field-error"></span>
						</div>
						<div class="fc-field">
							<label for="fc_judul_pelatihan">Judul Pelatihan <span class="fc-req">*</span></label>
							<input type="text" id="fc_judul_pelatihan" name="judul_pelatihan" value="<?php echo esc_attr( get_the_title() ); ?>" placeholder="Masukkan judul pelatihan" required />
							<span class="fc-field-error"></span>
						</div>
						<div class="fc-field">
							<label for="fc_pesan">Pesan <span class="fc-req">*</span></label>
							<input type="text" id="fc_pesan" name="pesan" placeholder="Tulis pesan Anda" required />
							<span class="fc-field-error"></span>
						</div>
						<button type="submit" class="fc-btn fc-btn-primary fc-btn-pill fc-btn-full">
							Daftar Pelatihan Sekarang
						</button>
					</form>
				</div>
			</aside>
		</div>
	</section>

	<!-- Pelatihan yang Mungkin Anda Butuhkan -->
	<section class="fc-related-section">
		<div class="fc-container">
			<h2 class="fc-section-heading">Pelatihan yang Mungkin Anda Butuhkan</h2>
			<div class="fc-program-grid">
				<?php
				$related = new WP_Query( array(
					'post_type'      => 'pelatihan',
					'posts_per_page' => 3,
					'post__not_in'   => array( $pid ),
				) );
				if ( $related->have_posts() ) :
					while ( $related->have_posts() ) :
						$related->the_post();
						$rid     = get_the_ID();
						$rmetode = wp_get_post_terms( $rid, 'metode_pelatihan', array( 'fields' => 'names' ) );
						$rkat    = wp_get_post_terms( $rid, 'kategori_k3', array( 'fields' => 'names' ) );
						$rlok    = wp_get_post_terms( $rid, 'lokasi_pelatihan', array( 'fields' => 'names' ) );
						$rtgl    = get_post_meta( $rid, '_fc_tanggal', true ) ?: '12 September 2026';
						?>
						<article class="fc-program-card">
							<a href="<?php the_permalink(); ?>" class="fc-program-card-link">
								<div class="fc-program-thumb">
									<img src="<?php echo esc_url( fc_get_pelatihan_image( $rid, 'card' ) ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy" />
									<span class="fc-mode-badge"><?php echo esc_html( ! empty( $rmetode ) ? $rmetode[0] : 'Online' ); ?></span>
								</div>
								<div class="fc-program-body">
									<h3 class="fc-program-title"><?php the_title(); ?></h3>
									<p class="fc-program-meta"><?php echo esc_html( ( ! empty( $rkat ) ? $rkat[0] : 'K3 & Safety' ) . '  |  ' . ( ! empty( $rlok ) ? $rlok[0] : 'Yogyakarta' ) ); ?></p>
									<p class="fc-program-date"><?php echo esc_html( $rtgl ); ?></p>
								</div>
							</a>
						</article>
						<?php
					endwhile;
					wp_reset_postdata();
				endif;
				?>
			</div>
		</div>
	</section>

<?php
endwhile;
get_footer();
