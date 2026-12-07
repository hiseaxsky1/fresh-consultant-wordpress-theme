<?php
/**
 * Standard WordPress Page Template
 *
 * @package FreshConsultant
 */

get_header();

while ( have_posts() ) :
	the_post();
	?>
	<section class="fc-detail-hero">
		<div class="fc-container">
			<h1 class="fc-detail-title"><?php the_title(); ?></h1>
		</div>
	</section>
	<section class="fc-detail-body">
		<div class="fc-container">
			<div class="fc-prose">
				<?php the_content(); ?>
			</div>
			<div style="margin-top: 32px;">
				<a href="<?php echo esc_url( get_post_type_archive_link( 'pelatihan' ) ?: home_url( '/' ) ); ?>" class="fc-btn fc-btn-primary fc-btn-pill">
					Lihat Program Pelatihan
				</a>
			</div>
		</div>
	</section>
	<?php
endwhile;

get_footer();
