<?php
/**
 * Fresh Consultant Theme Functions & Setup
 *
 * @package FreshConsultant
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'FC_THEME_VERSION', '1.0.0' );
define( 'FC_THEME_DIR', get_template_directory() );
define( 'FC_THEME_URI', get_template_directory_uri() );

/**
 * Theme Setup
 */
function fc_theme_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'custom-logo', array(
		'height'      => 48,
		'width'       => 180,
		'flex-width'  => true,
		'flex-height' => true,
	) );

	register_nav_menus( array(
		'primary' => __( 'Menu Utama Header', 'fresh-consultant' ),
		'footer'  => __( 'Menu Navigasi Footer', 'fresh-consultant' ),
	) );
}
add_action( 'after_setup_theme', 'fc_theme_setup' );

/**
 * Enqueue Styles & Scripts
 */
function fc_enqueue_assets() {
	// Google Fonts: Plus Jakarta Sans & Playfair Display
	wp_enqueue_style(
		'fc-google-fonts',
		'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
		array(),
		null
	);

	wp_enqueue_style(
		'fc-theme-style',
		FC_THEME_URI . '/assets/css/theme.css',
		array( 'fc-google-fonts' ),
		FC_THEME_VERSION
	);

	wp_enqueue_script(
		'fc-theme-script',
		FC_THEME_URI . '/assets/js/theme.js',
		array(),
		FC_THEME_VERSION,
		true
	);

	wp_localize_script( 'fc-theme-script', 'fcThemeData', array(
		'ajaxUrl'    => admin_url( 'admin-ajax.php' ),
		'nonce'      => wp_create_nonce( 'fc_ajax_nonce' ),
		'homeUrl'    => home_url( '/' ),
		'archiveUrl' => get_post_type_archive_link( 'pelatihan' ) ?: home_url( '/pelatihan/' ),
	) );
}
add_action( 'wp_enqueue_scripts', 'fc_enqueue_assets' );

/**
 * Include Modular Theme Files
 */
require_once FC_THEME_DIR . '/inc/cpt-pelatihan.php';
require_once FC_THEME_DIR . '/inc/ajax-handlers.php';

/**
 * Helper: Render Brand SVG Logo
 */
function fc_get_brand_logo_svg( $variant = 'dark' ) {
	$text_color   = ( 'light' === $variant ) ? '#FFFFFF' : '#1D4E9E';
	$accent_color = ( 'light' === $variant ) ? '#93C5FD' : '#1D4E9E';
	ob_start();
	?>
	<svg width="148" height="40" viewBox="0 0 148 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Fresh Consultant">
		<path d="M8 14C14 5 28 3 38 7" stroke="<?php echo esc_attr( $accent_color ); ?>" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
		<path d="M5 24C12 34 30 37 44 33" stroke="<?php echo esc_attr( $accent_color ); ?>" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
		<text x="14" y="19" fill="<?php echo esc_attr( $text_color ); ?>" font-family="Playfair Display, Georgia, serif" font-weight="700" font-size="14" letter-spacing="0.06em">FRESH</text>
		<text x="14" y="31" fill="<?php echo esc_attr( $text_color ); ?>" font-family="Playfair Display, Georgia, serif" font-weight="600" font-size="11.5" letter-spacing="0.03em">Consultant</text>
	</svg>
	<?php
	return ob_get_clean();
}

/**
 * Helper: Get Pelatihan Thumbnail URL with Graceful Fallback
 */
function fc_get_pelatihan_image( $post_id = 0, $type = 'card' ) {
	if ( $post_id && has_post_thumbnail( $post_id ) ) {
		return get_the_post_thumbnail_url( $post_id, 'large' );
	}
	if ( 'hero' === $type ) {
		return FC_THEME_URI . '/assets/images/hero-training-banner.jpg';
	}
	if ( 'wizard' === $type ) {
		return FC_THEME_URI . '/assets/images/wizard-engineer-portrait.jpg';
	}
	return FC_THEME_URI . '/assets/images/detail-engineers-inspection.jpg';
}
