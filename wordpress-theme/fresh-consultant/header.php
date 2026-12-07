<?php
/**
 * Theme Header Template
 *
 * @package FreshConsultant
 */
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'fc-body' ); ?>>
<?php wp_body_open(); ?>

<header class="fc-header" id="fc-site-header">
	<div class="fc-container fc-header-inner">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="fc-brand-link" aria-label="<?php bloginfo( 'name' ); ?>">
			<?php
			if ( has_custom_logo() ) {
				the_custom_logo();
			} else {
				echo fc_get_brand_logo_svg( 'dark' );
			}
			?>
		</a>

		<nav class="fc-nav-desktop" aria-label="<?php esc_attr_e( 'Navigasi Utama', 'fresh-consultant' ); ?>">
			<?php
			if ( has_nav_menu( 'primary' ) ) {
				wp_nav_menu( array(
					'theme_location' => 'primary',
					'container'      => false,
					'menu_class'     => 'fc-nav-list',
					'fallback_cb'    => false,
				) );
			} else {
				$archive_url      = get_post_type_archive_link( 'pelatihan' ) ?: home_url( '/pelatihan/' );
				$pendaftaran_page = get_page_by_path( 'pendaftaran' );
				$pendaftaran_url  = $pendaftaran_page ? get_permalink( $pendaftaran_page ) : home_url( '/pendaftaran/' );
				?>
				<ul class="fc-nav-list">
					<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a></li>
					<li><a href="<?php echo esc_url( home_url( '/tentang-kami/' ) ); ?>">Tentang Kami</a></li>
					<li class="fc-has-dropdown">
						<a href="<?php echo esc_url( $archive_url ); ?>" class="is-active">
							Pelatihan
							<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
						</a>
					</li>
					<li><a href="<?php echo esc_url( home_url( '/artikel/' ) ); ?>">Artikel</a></li>
					<li><a href="<?php echo esc_url( home_url( '/aktivitas/' ) ); ?>">Aktivitas</a></li>
					<li><a href="<?php echo esc_url( $pendaftaran_url ); ?>">Kontak</a></li>
				</ul>
				<?php
			}
			?>
		</nav>

		<div class="fc-header-actions">
			<button type="button" class="fc-icon-btn" id="fc-header-search-trigger" aria-label="Cari Pelatihan">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
			</button>
			<a href="<?php echo esc_url( home_url( '/pendaftaran/' ) ); ?>" class="fc-btn fc-btn-primary fc-btn-pill">
				Hubungi Kami
			</a>
			<button type="button" class="fc-mobile-toggle" id="fc-mobile-menu-toggle" aria-label="Buka Menu" aria-expanded="false">
				<span></span><span></span><span></span>
			</button>
		</div>
	</div>

	<!-- Mobile Navigation Drawer -->
	<div class="fc-mobile-drawer" id="fc-mobile-drawer" hidden>
		<nav class="fc-container fc-mobile-nav">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
			<a href="<?php echo esc_url( home_url( '/tentang-kami/' ) ); ?>">Tentang Kami</a>
			<a href="<?php echo esc_url( get_post_type_archive_link( 'pelatihan' ) ?: home_url( '/pelatihan/' ) ); ?>">Program Pelatihan</a>
			<a href="<?php echo esc_url( home_url( '/artikel/' ) ); ?>">Artikel</a>
			<a href="<?php echo esc_url( home_url( '/aktivitas/' ) ); ?>">Aktivitas</a>
			<a href="<?php echo esc_url( home_url( '/pendaftaran/' ) ); ?>" class="fc-btn fc-btn-primary">Pendaftaran & Kontak</a>
		</nav>
	</div>

	<!-- Header Quick Search Bar -->
	<div class="fc-mobile-drawer" id="fc-header-search-bar" hidden>
		<form class="fc-container fc-search-bar" style="margin-bottom:0;" action="<?php echo esc_url( get_post_type_archive_link( 'pelatihan' ) ?: home_url( '/' ) ); ?>" method="get">
			<div class="fc-search-input-wrap">
				<input type="search" name="s" id="fc-header-search-input" placeholder="Ketik nama pelatihan yang ingin dicari..." aria-label="Cari cepat" />
			</div>
			<button type="submit" class="fc-btn fc-btn-primary fc-btn-pill">Cari</button>
		</form>
	</div>
</header>

<div id="fc-toast-container" class="fc-toast-container" aria-live="polite"></div>
<main class="fc-main">
