<?php
/**
 * Fallback Index Template
 *
 * @package FreshConsultant
 */

get_header();
if ( is_singular( 'pelatihan' ) ) {
	get_template_part( 'single-pelatihan' );
} else {
	get_template_part( 'template-parts/pelatihan-catalog' );
}
get_footer();
