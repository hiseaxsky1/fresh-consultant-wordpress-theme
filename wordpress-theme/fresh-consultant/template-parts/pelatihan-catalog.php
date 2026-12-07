<?php
/**
 * Template Part: Katalog Program Pelatihan (Design 1.1)
 *
 * @package FreshConsultant
 */

$initial_search = isset( $_GET['s'] ) ? sanitize_text_field( wp_unslash( $_GET['s'] ) ) : '';

$sertifikasi_query = fc_query_pelatihan_section( array(
	'search'   => $initial_search,
	'jenis'    => 'sertifikasi',
	'paged'    => 1,
	'per_page' => 6,
) );

$non_sertifikasi_query = fc_query_pelatihan_section( array(
	'search'   => $initial_search,
	'jenis'    => 'non-sertifikasi',
	'paged'    => 1,
	'per_page' => 6,
) );
?>

<!-- Hero Banner -->
<section class="fc-catalog-hero">
	<div class="fc-catalog-hero-bg" style="background-image: url('<?php echo esc_url( fc_get_pelatihan_image( 0, 'hero' ) ); ?>');"></div>
	<div class="fc-catalog-hero-scrim"></div>
	<div class="fc-container fc-catalog-hero-content">
		<span class="fc-hero-kicker">Program Pelatihan</span>
		<div class="fc-hero-title-wrap">
			<span class="fc-hero-bar" aria-hidden="true"></span>
			<h1 class="fc-hero-title">Kembangkan Kompetensi, Siapkan Diri untuk Tantangan Profesional</h1>
		</div>
	</div>
</section>

<!-- Search & Filter Section -->
<section class="fc-filter-section">
	<div class="fc-container">
		<form class="fc-search-bar" id="fc-catalog-filter-form" role="search">
			<div class="fc-search-input-wrap">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="fc-search-icon"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
				<input type="search" id="fc-search-keyword" name="search" value="<?php echo esc_attr( $initial_search ); ?>" placeholder="Cari pelatihan atau kompetensi..." aria-label="Cari pelatihan atau kompetensi" />
			</div>
			<button type="submit" class="fc-btn fc-btn-primary fc-btn-pill">Cari Pelatihan</button>
		</form>

		<div class="fc-filter-row">
			<select id="fc-filter-kategori" class="fc-filter-select" aria-label="Filter Kategori">
				<option value="">Kategori</option>
				<option value="k3-safety">K3 &amp; Safety</option>
				<option value="konstruksi">Konstruksi</option>
				<option value="lingkungan">Lingkungan</option>
				<option value="manajemen-mutu">Manajemen Mutu</option>
			</select>

			<select id="fc-filter-metode" class="fc-filter-select" aria-label="Filter Metode">
				<option value="">Metode</option>
				<option value="online">Online</option>
				<option value="offline">Offline</option>
			</select>

			<select id="fc-filter-sertifikasi" class="fc-filter-select" aria-label="Filter Sertifikasi">
				<option value="">Sertifikasi</option>
				<option value="sertifikasi">Sertifikasi</option>
				<option value="non-sertifikasi">Non Sertifikasi</option>
			</select>

			<select id="fc-filter-lokasi" class="fc-filter-select" aria-label="Filter Lokasi">
				<option value="">Lokasi</option>
				<option value="yogyakarta">Yogyakarta</option>
				<option value="jakarta">Jakarta</option>
				<option value="surabaya">Surabaya</option>
				<option value="bandung">Bandung</option>
			</select>

			<select id="fc-filter-urutkan" class="fc-filter-select" aria-label="Urutkan">
				<option value="terbaru">Urutkan</option>
				<option value="az">Judul A - Z</option>
			</select>
		</div>
	</div>
</section>

<!-- Sertifikasi Grid -->
<section class="fc-catalog-section" id="fc-section-sertifikasi">
	<div class="fc-container">
		<h2 class="fc-section-heading">Sertifikasi</h2>
		<div class="fc-program-grid" id="fc-grid-sertifikasi">
			<?php
			if ( $sertifikasi_query->have_posts() ) :
				while ( $sertifikasi_query->have_posts() ) :
					$sertifikasi_query->the_post();
					$pid     = get_the_ID();
					$metode  = wp_get_post_terms( $pid, 'metode_pelatihan', array( 'fields' => 'names' ) );
					$kat     = wp_get_post_terms( $pid, 'kategori_k3', array( 'fields' => 'names' ) );
					$lok     = wp_get_post_terms( $pid, 'lokasi_pelatihan', array( 'fields' => 'names' ) );
					$tanggal = get_post_meta( $pid, '_fc_tanggal', true ) ?: '12 September 2026';
					?>
					<article class="fc-program-card">
						<a href="<?php the_permalink(); ?>" class="fc-program-card-link">
							<div class="fc-program-thumb">
								<img src="<?php echo esc_url( fc_get_pelatihan_image( $pid, 'card' ) ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy" />
								<span class="fc-mode-badge"><?php echo esc_html( ! empty( $metode ) ? $metode[0] : 'Online' ); ?></span>
							</div>
							<div class="fc-program-body">
								<h3 class="fc-program-title"><?php the_title(); ?></h3>
								<p class="fc-program-meta">
									<?php echo esc_html( ( ! empty( $kat ) ? $kat[0] : 'K3 & Safety' ) . '  |  ' . ( ! empty( $lok ) ? $lok[0] : 'Yogyakarta' ) ); ?>
								</p>
								<p class="fc-program-date">
									<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
									<span><?php echo esc_html( $tanggal ); ?></span>
								</p>
							</div>
						</a>
					</article>
					<?php
				endwhile;
				wp_reset_postdata();
			else :
				echo '<p class="fc-empty-state">Belum ada program sertifikasi yang tersedia.</p>';
			endif;
			?>
		</div>

		<nav class="fc-pagination" id="fc-pagination-sertifikasi" data-section="sertifikasi" data-max-pages="<?php echo esc_attr( max( 1, (int) $sertifikasi_query->max_num_pages ) ); ?>" aria-label="Paginasi Sertifikasi">
			<button type="button" class="fc-page-btn" data-page="prev" aria-label="Sebelumnya">&lsaquo;</button>
			<?php
			$cert_pages = max( 1, (int) $sertifikasi_query->max_num_pages );
			for ( $i = 1; $i <= $cert_pages; $i++ ) :
				?>
				<button type="button" class="fc-page-btn <?php echo ( 1 === $i ) ? 'is-active' : ''; ?>" data-page="<?php echo esc_attr( $i ); ?>">
					<?php echo esc_html( $i ); ?>
				</button>
			<?php endfor; ?>
			<button type="button" class="fc-page-btn" data-page="next" aria-label="Berikutnya">&rsaquo;</button>
		</nav>
	</div>
</section>

<!-- Non Sertifikasi Grid -->
<section class="fc-catalog-section fc-catalog-section--alt" id="fc-section-non-sertifikasi">
	<div class="fc-container">
		<h2 class="fc-section-heading">Non Sertifikasi</h2>
		<div class="fc-program-grid" id="fc-grid-non-sertifikasi">
			<?php
			if ( $non_sertifikasi_query->have_posts() ) :
				while ( $non_sertifikasi_query->have_posts() ) :
					$non_sertifikasi_query->the_post();
					$pid     = get_the_ID();
					$metode  = wp_get_post_terms( $pid, 'metode_pelatihan', array( 'fields' => 'names' ) );
					$kat     = wp_get_post_terms( $pid, 'kategori_k3', array( 'fields' => 'names' ) );
					$lok     = wp_get_post_terms( $pid, 'lokasi_pelatihan', array( 'fields' => 'names' ) );
					$tanggal = get_post_meta( $pid, '_fc_tanggal', true ) ?: '12 September 2026';
					?>
					<article class="fc-program-card">
						<a href="<?php the_permalink(); ?>" class="fc-program-card-link">
							<div class="fc-program-thumb">
								<img src="<?php echo esc_url( fc_get_pelatihan_image( $pid, 'card' ) ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy" />
								<span class="fc-mode-badge"><?php echo esc_html( ! empty( $metode ) ? $metode[0] : 'Online' ); ?></span>
							</div>
							<div class="fc-program-body">
								<h3 class="fc-program-title"><?php the_title(); ?></h3>
								<p class="fc-program-meta">
									<?php echo esc_html( ( ! empty( $kat ) ? $kat[0] : 'K3 & Safety' ) . '  |  ' . ( ! empty( $lok ) ? $lok[0] : 'Yogyakarta' ) ); ?>
								</p>
								<p class="fc-program-date">
									<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
									<span><?php echo esc_html( $tanggal ); ?></span>
								</p>
							</div>
						</a>
					</article>
					<?php
				endwhile;
				wp_reset_postdata();
			else :
				echo '<p class="fc-empty-state">Belum ada program non sertifikasi yang tersedia.</p>';
			endif;
			?>
		</div>

		<nav class="fc-pagination" id="fc-pagination-non-sertifikasi" data-section="non-sertifikasi" data-max-pages="<?php echo esc_attr( max( 1, (int) $non_sertifikasi_query->max_num_pages ) ); ?>" aria-label="Paginasi Non Sertifikasi">
			<button type="button" class="fc-page-btn" data-page="prev" aria-label="Sebelumnya">&lsaquo;</button>
			<?php
			$non_pages = max( 1, (int) $non_sertifikasi_query->max_num_pages );
			for ( $i = 1; $i <= $non_pages; $i++ ) :
				?>
				<button type="button" class="fc-page-btn <?php echo ( 1 === $i ) ? 'is-active' : ''; ?>" data-page="<?php echo esc_attr( $i ); ?>">
					<?php echo esc_html( $i ); ?>
				</button>
			<?php endfor; ?>
			<button type="button" class="fc-page-btn" data-page="next" aria-label="Berikutnya">&rsaquo;</button>
		</nav>
	</div>
</section>
