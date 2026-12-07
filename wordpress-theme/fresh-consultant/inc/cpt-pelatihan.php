<?php
/**
 * Custom Post Types, Taxonomies, Meta Boxes, Admin Columns & Auto-Seeder
 *
 * @package FreshConsultant
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register CPT: pelatihan & pendaftaran_k3 + Taxonomies
 */
function fc_register_post_types() {
	register_post_type( 'pelatihan', array(
		'labels' => array(
			'name'               => __( 'Program Pelatihan', 'fresh-consultant' ),
			'singular_name'      => __( 'Pelatihan', 'fresh-consultant' ),
			'add_new_item'       => __( 'Tambah Pelatihan Baru', 'fresh-consultant' ),
			'edit_item'          => __( 'Edit Pelatihan', 'fresh-consultant' ),
			'view_item'          => __( 'Lihat Pelatihan', 'fresh-consultant' ),
			'search_items'       => __( 'Cari Pelatihan', 'fresh-consultant' ),
		),
		'public'       => true,
		'has_archive'  => true,
		'rewrite'      => array( 'slug' => 'pelatihan' ),
		'menu_icon'    => 'dashicons-welcome-learn-more',
		'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt' ),
		'show_in_rest' => true,
	) );

	register_post_type( 'pendaftaran_k3', array(
		'labels' => array(
			'name'          => __( 'Data Pendaftaran', 'fresh-consultant' ),
			'singular_name' => __( 'Pendaftaran', 'fresh-consultant' ),
		),
		'public'       => false,
		'show_ui'      => true,
		'menu_icon'    => 'dashicons-clipboard',
		'supports'     => array( 'title', 'editor' ),
		'capabilities' => array( 'create_posts' => false ),
		'map_meta_cap' => true,
	) );

	$taxonomies = array(
		'jenis_sertifikasi' => array( 'label' => 'Jenis Sertifikasi', 'slug' => 'jenis-sertifikasi' ),
		'kategori_k3'       => array( 'label' => 'Kategori Pelatihan', 'slug' => 'kategori-pelatihan' ),
		'metode_pelatihan'  => array( 'label' => 'Metode Pelatihan', 'slug' => 'metode-pelatihan' ),
		'lokasi_pelatihan'  => array( 'label' => 'Lokasi Pelatihan', 'slug' => 'lokasi-pelatihan' ),
	);

	foreach ( $taxonomies as $tax_key => $tax_cfg ) {
		register_taxonomy( $tax_key, 'pelatihan', array(
			'label'        => $tax_cfg['label'],
			'hierarchical' => true,
			'public'       => true,
			'rewrite'      => array( 'slug' => $tax_cfg['slug'] ),
			'show_in_rest' => true,
		) );
	}
}
add_action( 'init', 'fc_register_post_types' );

/**
 * Custom Columns for Data Pendaftaran in WP Admin
 */
function fc_pendaftaran_columns( $columns ) {
	return array(
		'cb'         => $columns['cb'],
		'title'      => __( 'Ringkasan Pendaftaran', 'fresh-consultant' ),
		'perusahaan' => __( 'Perusahaan', 'fresh-consultant' ),
		'pic'        => __( 'PIC & Kontak', 'fresh-consultant' ),
		'metode'     => __( 'Metode & Peserta', 'fresh-consultant' ),
		'date'       => __( 'Tanggal Masuk', 'fresh-consultant' ),
	);
}
add_filter( 'manage_pendaftaran_k3_posts_columns', 'fc_pendaftaran_columns' );

function fc_pendaftaran_column_content( $column, $post_id ) {
	switch ( $column ) {
		case 'perusahaan':
			echo esc_html( get_post_meta( $post_id, '_fc_reg_perusahaan', true ) ?: '-' );
			break;
		case 'pic':
			$nama  = get_post_meta( $post_id, '_fc_reg_nama', true );
			$email = get_post_meta( $post_id, '_fc_reg_email', true );
			$hp    = get_post_meta( $post_id, '_fc_reg_hp', true );
			echo '<strong>' . esc_html( $nama ) . '</strong><br/>' . esc_html( $email ) . '<br/>' . esc_html( $hp );
			break;
		case 'metode':
			$metode  = get_post_meta( $post_id, '_fc_reg_metode', true ) ?: 'Umum';
			$peserta = get_post_meta( $post_id, '_fc_reg_peserta', true ) ?: '1 Peserta';
			echo esc_html( $metode ) . ' (' . esc_html( $peserta ) . ')';
			break;
	}
}
add_action( 'manage_pendaftaran_k3_posts_custom_column', 'fc_pendaftaran_column_content', 10, 2 );

/**
 * Helper: Parse multiline meta into array
 */
function fc_get_meta_lines( $post_id, $meta_key, $defaults = array() ) {
	$raw = get_post_meta( $post_id, $meta_key, true );
	if ( empty( $raw ) ) {
		return $defaults;
	}
	$lines = array_filter( array_map( 'trim', explode( "\n", $raw ) ) );
	return ! empty( $lines ) ? $lines : $defaults;
}

/**
 * Meta Boxes for Pelatihan Detail Fields
 */
function fc_add_pelatihan_metaboxes() {
	add_meta_box(
		'fc_pelatihan_details',
		__( 'Detail Program, Modul, Persyaratan & Jadwal', 'fresh-consultant' ),
		'fc_render_pelatihan_metabox',
		'pelatihan',
		'normal',
		'high'
	);
}
add_action( 'add_meta_boxes', 'fc_add_pelatihan_metaboxes' );

function fc_render_pelatihan_metabox( $post ) {
	wp_nonce_field( 'fc_save_pelatihan_meta', 'fc_pelatihan_meta_nonce' );
	$tanggal_mulai   = get_post_meta( $post->ID, '_fc_tanggal', true ) ?: '2 - 4 September 2026';
	$sertifikat_info = get_post_meta( $post->ID, '_fc_sertifikat_info', true ) ?: 'Termasuk Sertifikat Kompetensi KEMNAKER RI (Lulus Ujian Evaluasi)';
	$tempat          = get_post_meta( $post->ID, '_fc_tempat', true ) ?: 'Tatap Muka (Offline)';
	$kota            = get_post_meta( $post->ID, '_fc_kota', true ) ?: 'Yogyakarta';

	$modul_dasar     = get_post_meta( $post->ID, '_fc_modul_dasar', true );
	$modul_inti      = get_post_meta( $post->ID, '_fc_modul_inti', true );
	$modul_penunjang = get_post_meta( $post->ID, '_fc_modul_penunjang', true );
	$persyaratan     = get_post_meta( $post->ID, '_fc_persyaratan', true );
	$fasilitas       = get_post_meta( $post->ID, '_fc_fasilitas', true );
	$metode_training = get_post_meta( $post->ID, '_fc_metode_training', true );
	$jadwal_rows     = get_post_meta( $post->ID, '_fc_jadwal_rows', true );
	?>
	<table class="form-table">
		<tr>
			<th><label for="fc_tanggal">Tanggal Pelaksanaan</label></th>
			<td><input type="text" id="fc_tanggal" name="fc_tanggal" value="<?php echo esc_attr( $tanggal_mulai ); ?>" class="regular-text" /></td>
		</tr>
		<tr>
			<th><label for="fc_sertifikat_info">Highlight Sertifikat</label></th>
			<td><input type="text" id="fc_sertifikat_info" name="fc_sertifikat_info" value="<?php echo esc_attr( $sertifikat_info ); ?>" class="large-text" /></td>
		</tr>
		<tr>
			<th><label for="fc_tempat">Metode / Tempat</label></th>
			<td><input type="text" id="fc_tempat" name="fc_tempat" value="<?php echo esc_attr( $tempat ); ?>" class="regular-text" /></td>
		</tr>
		<tr>
			<th><label for="fc_kota">Kota Lokasi</label></th>
			<td><input type="text" id="fc_kota" name="fc_kota" value="<?php echo esc_attr( $kota ); ?>" class="regular-text" /></td>
		</tr>
		<tr>
			<th><label for="fc_modul_dasar">Modul Kelompok Dasar (1 per baris)</label></th>
			<td><textarea id="fc_modul_dasar" name="fc_modul_dasar" rows="2" class="large-text"><?php echo esc_textarea( $modul_dasar ); ?></textarea></td>
		</tr>
		<tr>
			<th><label for="fc_modul_inti">Modul Kelompok Inti (1 per baris)</label></th>
			<td><textarea id="fc_modul_inti" name="fc_modul_inti" rows="4" class="large-text"><?php echo esc_textarea( $modul_inti ); ?></textarea></td>
		</tr>
		<tr>
			<th><label for="fc_modul_penunjang">Modul Kelompok Penunjang (1 per baris)</label></th>
			<td><textarea id="fc_modul_penunjang" name="fc_modul_penunjang" rows="2" class="large-text"><?php echo esc_textarea( $modul_penunjang ); ?></textarea></td>
		</tr>
		<tr>
			<th><label for="fc_persyaratan">Persyaratan Peserta (1 per baris)</label></th>
			<td><textarea id="fc_persyaratan" name="fc_persyaratan" rows="3" class="large-text"><?php echo esc_textarea( $persyaratan ); ?></textarea></td>
		</tr>
		<tr>
			<th><label for="fc_fasilitas">Fasilitas (1 per baris)</label></th>
			<td><textarea id="fc_fasilitas" name="fc_fasilitas" rows="3" class="large-text"><?php echo esc_textarea( $fasilitas ); ?></textarea></td>
		</tr>
		<tr>
			<th><label for="fc_metode_training">Training Method (1 per baris)</label></th>
			<td><textarea id="fc_metode_training" name="fc_metode_training" rows="3" class="large-text"><?php echo esc_textarea( $metode_training ); ?></textarea></td>
		</tr>
		<tr>
			<th><label for="fc_jadwal_rows">Jadwal Tersedia (format: Tanggal | Tempat | Kota)</label></th>
			<td><textarea id="fc_jadwal_rows" name="fc_jadwal_rows" rows="3" class="large-text" placeholder="12 - 16 Agustus 2026 | - | Yogyakarta"><?php echo esc_textarea( $jadwal_rows ); ?></textarea></td>
		</tr>
	</table>
	<?php
}

function fc_save_pelatihan_metabox( $post_id ) {
	if ( ! isset( $_POST['fc_pelatihan_meta_nonce'] ) || ! wp_verify_nonce( $_POST['fc_pelatihan_meta_nonce'], 'fc_save_pelatihan_meta' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}

	$text_fields = array(
		'fc_tanggal'         => '_fc_tanggal',
		'fc_sertifikat_info' => '_fc_sertifikat_info',
		'fc_tempat'          => '_fc_tempat',
		'fc_kota'            => '_fc_kota',
	);
	foreach ( $text_fields as $input => $meta_key ) {
		if ( isset( $_POST[ $input ] ) ) {
			update_post_meta( $post_id, $meta_key, sanitize_text_field( wp_unslash( $_POST[ $input ] ) ) );
		}
	}

	$textarea_fields = array(
		'fc_modul_dasar'     => '_fc_modul_dasar',
		'fc_modul_inti'      => '_fc_modul_inti',
		'fc_modul_penunjang' => '_fc_modul_penunjang',
		'fc_persyaratan'     => '_fc_persyaratan',
		'fc_fasilitas'       => '_fc_fasilitas',
		'fc_metode_training' => '_fc_metode_training',
		'fc_jadwal_rows'     => '_fc_jadwal_rows',
	);
	foreach ( $textarea_fields as $input => $meta_key ) {
		if ( isset( $_POST[ $input ] ) ) {
			update_post_meta( $post_id, $meta_key, sanitize_textarea_field( wp_unslash( $_POST[ $input ] ) ) );
		}
	}
}
add_action( 'save_post_pelatihan', 'fc_save_pelatihan_metabox' );

/**
 * Auto-seed pages, menus, taxonomy terms & multi-page sample pelatihan upon activation
 */
function fc_seed_initial_content() {
	if ( get_option( 'fc_theme_seeded_v2' ) ) {
		return;
	}

	fc_register_post_types();

	// Seed standard pages so header/footer links work with zero 404
	$pages = array(
		'pendaftaran' => array(
			'title'    => 'Pendaftaran Pelatihan',
			'template' => 'page-pendaftaran.php',
			'content'  => '',
		),
		'tentang-kami' => array(
			'title'    => 'Tentang Kami',
			'template' => '',
			'content'  => '<p><strong>PT Fresh Galang Mandiri (Fresh Consultant)</strong> adalah Lembaga Pembinaan dan Jasa Keselamatan dan Kesehatan Kerja (PJK3) resmi yang terdaftar di ALPK3 Indonesia serta tersertifikasi ISO 9001:2015 dan ISO 45001:2018.</p><p>Kami menyelenggarakan pembinaan sertifikasi KEMNAKER RI dan pelatihan kompetensi industri secara tatap muka maupun daring di seluruh Indonesia.</p>',
		),
		'artikel' => array(
			'title'    => 'Artikel & Edukasi K3',
			'template' => '',
			'content'  => '<p>Kumpulan artikel regulasi K3 terbaru, panduan inspeksi keselamatan kerja di ketinggian, serta implementasi SMK3 di lingkungan perusahaan.</p>',
		),
		'aktivitas' => array(
			'title'    => 'Aktivitas Pelatihan',
			'template' => '',
			'content'  => '<p>Dokumentasi kegiatan pembinaan sertifikasi TKBT, Ahli K3 Umum, Auditor SMK3, dan in-house training bersama mitra perusahaan di Indonesia.</p>',
		),
	);

	foreach ( $pages as $slug => $cfg ) {
		if ( ! get_page_by_path( $slug ) ) {
			$page_data = array(
				'post_title'   => $cfg['title'],
				'post_name'    => $slug,
				'post_content' => $cfg['content'],
				'post_status'  => 'publish',
				'post_type'    => 'page',
			);
			if ( ! empty( $cfg['template'] ) ) {
				$page_data['page_template'] = $cfg['template'];
			}
			wp_insert_post( $page_data );
		}
	}

	// Seed Taxonomy Terms
	$terms = array(
		'jenis_sertifikasi' => array( 'Sertifikasi', 'Non Sertifikasi' ),
		'kategori_k3'       => array( 'K3 & Safety', 'Konstruksi', 'Lingkungan', 'Manajemen Mutu' ),
		'metode_pelatihan'  => array( 'Online', 'Offline' ),
		'lokasi_pelatihan'  => array( 'Yogyakarta', 'Jakarta', 'Surabaya', 'Bandung' ),
	);

	foreach ( $terms as $tax => $list ) {
		foreach ( $list as $term_name ) {
			if ( ! term_exists( $term_name, $tax ) ) {
				wp_insert_term( $term_name, $tax );
			}
		}
	}

	// Seed 24 Sample Pelatihan (12 Sertifikasi + 12 Non Sertifikasi) for real multi-page pagination
	$existing = get_posts( array(
		'post_type'      => 'pelatihan',
		'posts_per_page' => 1,
		'fields'         => 'ids',
	) );

	if ( empty( $existing ) ) {
		$samples = array(
			// 12 Sertifikasi
			array( 'title' => 'Pembinaan dan Sertifikasi Tenaga Kerja Bangunan Tinggi (TKBT) Tingkat 2 by KEMNAKER RI', 'jenis' => 'Sertifikasi', 'kat' => 'K3 & Safety', 'met' => 'Offline', 'lok' => 'Yogyakarta', 'tgl' => '2 - 4 September 2026' ),
			array( 'title' => 'Pelatihan Ahli K3 Umum Sertifikasi KEMNAKER RI', 'jenis' => 'Sertifikasi', 'kat' => 'K3 & Safety', 'met' => 'Online', 'lok' => 'Yogyakarta', 'tgl' => '12 September 2026' ),
			array( 'title' => 'Pembinaan Auditor SMK3 PP No. 50 Tahun 2012', 'jenis' => 'Sertifikasi', 'kat' => 'Manajemen Mutu', 'met' => 'Online', 'lok' => 'Jakarta', 'tgl' => '14 September 2026' ),
			array( 'title' => 'Pelatihan Ahli K3 Konstruksi Muda', 'jenis' => 'Sertifikasi', 'kat' => 'Konstruksi', 'met' => 'Offline', 'lok' => 'Jakarta', 'tgl' => '15 September 2026' ),
			array( 'title' => 'Pembinaan Teknisi K3 Listrik', 'jenis' => 'Sertifikasi', 'kat' => 'K3 & Safety', 'met' => 'Online', 'lok' => 'Surabaya', 'tgl' => '18 September 2026' ),
			array( 'title' => 'Pelatihan Petugas P3K di Tempat Kerja', 'jenis' => 'Sertifikasi', 'kat' => 'K3 & Safety', 'met' => 'Offline', 'lok' => 'Yogyakarta', 'tgl' => '20 September 2026' ),
			array( 'title' => 'Pelatihan Petugas Peran Kebakaran Kelas D', 'jenis' => 'Sertifikasi', 'kat' => 'K3 & Safety', 'met' => 'Offline', 'lok' => 'Bandung', 'tgl' => '22 September 2026' ),
			array( 'title' => 'Pelatihan Petugas K3 Kimia & Penanganan B3', 'jenis' => 'Sertifikasi', 'kat' => 'Lingkungan', 'met' => 'Online', 'lok' => 'Jakarta', 'tgl' => '25 September 2026' ),
			array( 'title' => 'Pembinaan Operator Forklift Kelas 2', 'jenis' => 'Sertifikasi', 'kat' => 'Konstruksi', 'met' => 'Offline', 'lok' => 'Surabaya', 'tgl' => '28 September 2026' ),
			array( 'title' => 'Internal Auditor ISO 9001:2015 & ISO 45001:2018', 'jenis' => 'Sertifikasi', 'kat' => 'Manajemen Mutu', 'met' => 'Online', 'lok' => 'Yogyakarta', 'tgl' => '2 Oktober 2026' ),
			array( 'title' => 'Pelatihan Petugas Ruang Terbatas (Confined Space)', 'jenis' => 'Sertifikasi', 'kat' => 'K3 & Safety', 'met' => 'Offline', 'lok' => 'Yogyakarta', 'tgl' => '5 Oktober 2026' ),
			array( 'title' => 'Pembinaan Teknisi Perancah (Scaffolding)', 'jenis' => 'Sertifikasi', 'kat' => 'Konstruksi', 'met' => 'Offline', 'lok' => 'Bandung', 'tgl' => '9 Oktober 2026' ),

			// 12 Non Sertifikasi
			array( 'title' => 'Workshop Penyusunan HIRADC & Job Safety Analysis', 'jenis' => 'Non Sertifikasi', 'kat' => 'K3 & Safety', 'met' => 'Online', 'lok' => 'Yogyakarta', 'tgl' => '12 September 2026' ),
			array( 'title' => 'Teknik Investigasi Kecelakaan Kerja & Root Cause Analysis', 'jenis' => 'Non Sertifikasi', 'kat' => 'K3 & Safety', 'met' => 'Online', 'lok' => 'Jakarta', 'tgl' => '14 September 2026' ),
			array( 'title' => 'Pengelolaan Limbah B3 & Kepatuhan Lingkungan Industri', 'jenis' => 'Non Sertifikasi', 'kat' => 'Lingkungan', 'met' => 'Online', 'lok' => 'Yogyakarta', 'tgl' => '16 September 2026' ),
			array( 'title' => 'Safety Leadership untuk Supervisor Lapangan', 'jenis' => 'Non Sertifikasi', 'kat' => 'Manajemen Mutu', 'met' => 'Offline', 'lok' => 'Surabaya', 'tgl' => '19 September 2026' ),
			array( 'title' => 'Emergency Response Plan & Simulasi Evakuasi Gedung', 'jenis' => 'Non Sertifikasi', 'kat' => 'Konstruksi', 'met' => 'Offline', 'lok' => 'Bandung', 'tgl' => '21 September 2026' ),
			array( 'title' => 'Ergonomi Tempat Kerja & Pencegahan Penyakit Akibat Kerja', 'jenis' => 'Non Sertifikasi', 'kat' => 'K3 & Safety', 'met' => 'Online', 'lok' => 'Yogyakarta', 'tgl' => '24 September 2026' ),
			array( 'title' => 'Implementasi Lockout Tagout (LOTO) di Pabrik', 'jenis' => 'Non Sertifikasi', 'kat' => 'K3 & Safety', 'met' => 'Offline', 'lok' => 'Jakarta', 'tgl' => '26 September 2026' ),
			array( 'title' => 'Manajemen Contractor Safety (CSMS) Proyek Konstruksi', 'jenis' => 'Non Sertifikasi', 'kat' => 'Konstruksi', 'met' => 'Online', 'lok' => 'Surabaya', 'tgl' => '29 September 2026' ),
			array( 'title' => 'Pengukuran Faktor Lingkungan Kerja & Higiene Industri', 'jenis' => 'Non Sertifikasi', 'kat' => 'Lingkungan', 'met' => 'Offline', 'lok' => 'Yogyakarta', 'tgl' => '3 Oktober 2026' ),
			array( 'title' => 'Awareness ISO 14001:2015 Sistem Manajemen Lingkungan', 'jenis' => 'Non Sertifikasi', 'kat' => 'Lingkungan', 'met' => 'Online', 'lok' => 'Bandung', 'tgl' => '6 Oktober 2026' ),
			array( 'title' => 'Safety Briefing & Toolbox Meeting yang Efektif', 'jenis' => 'Non Sertifikasi', 'kat' => 'Manajemen Mutu', 'met' => 'Online', 'lok' => 'Yogyakarta', 'tgl' => '10 Oktober 2026' ),
			array( 'title' => 'Inspeksi Alat Pelindung Diri (APD) & Kesiapan Kerja', 'jenis' => 'Non Sertifikasi', 'kat' => 'K3 & Safety', 'met' => 'Offline', 'lok' => 'Jakarta', 'tgl' => '14 Oktober 2026' ),
		);

		foreach ( $samples as $item ) {
			$post_id = wp_insert_post( array(
				'post_title'   => $item['title'],
				'post_content' => 'Bekerja di ketinggian dan operasional industri membutuhkan kompetensi keselamatan yang terukur. Program pelatihan ini membekali peserta dengan pemahaman regulasi K3, identifikasi risiko lapangan, serta praktik prosedur kerja aman sesuai standar nasional.',
				'post_status'  => 'publish',
				'post_type'    => 'pelatihan',
			) );

			if ( $post_id && ! is_wp_error( $post_id ) ) {
				wp_set_object_terms( $post_id, $item['jenis'], 'jenis_sertifikasi' );
				wp_set_object_terms( $post_id, $item['kat'], 'kategori_k3' );
				wp_set_object_terms( $post_id, $item['met'], 'metode_pelatihan' );
				wp_set_object_terms( $post_id, $item['lok'], 'lokasi_pelatihan' );
				update_post_meta( $post_id, '_fc_tanggal', $item['tgl'] );
				update_post_meta( $post_id, '_fc_tempat', 'Online' === $item['met'] ? 'Zoom Meeting (Online)' : 'Tatap Muka (Offline)' );
				update_post_meta( $post_id, '_fc_kota', $item['lok'] );
				update_post_meta( $post_id, '_fc_sertifikat_info', 'Sertifikasi' === $item['jenis'] ? 'Termasuk Sertifikat Kompetensi KEMNAKER RI (Lulus Ujian Evaluasi)' : 'Termasuk E-Sertifikat Resmi PT Fresh Galang Mandiri' );
				update_post_meta( $post_id, '_fc_jadwal_rows', $item['tgl'] . ' | ' . ( 'Online' === $item['met'] ? 'Zoom Meeting' : '-' ) . ' | ' . $item['lok'] );
			}
		}
	}

	flush_rewrite_rules();
	update_option( 'fc_theme_seeded_v2', true );
}
add_action( 'after_switch_theme', 'fc_seed_initial_content' );
