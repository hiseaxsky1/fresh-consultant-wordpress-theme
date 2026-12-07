<?php
/**
 * WordPress AJAX Handlers for Pelatihan Filtering, Pagination & Registration Forms
 *
 * @package FreshConsultant
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Helper: Query Pelatihan Section with Pagination
 */
function fc_query_pelatihan_section( $params = array() ) {
	$search   = isset( $params['search'] ) ? sanitize_text_field( $params['search'] ) : '';
	$kategori = isset( $params['kategori'] ) ? sanitize_text_field( $params['kategori'] ) : '';
	$metode   = isset( $params['metode'] ) ? sanitize_text_field( $params['metode'] ) : '';
	$lokasi   = isset( $params['lokasi'] ) ? sanitize_text_field( $params['lokasi'] ) : '';
	$jenis    = isset( $params['jenis'] ) ? sanitize_text_field( $params['jenis'] ) : '';
	$urutkan  = isset( $params['urutkan'] ) ? sanitize_text_field( $params['urutkan'] ) : 'terbaru';
	$paged    = isset( $params['paged'] ) ? max( 1, absint( $params['paged'] ) ) : 1;
	$per_page = isset( $params['per_page'] ) ? absint( $params['per_page'] ) : 6;

	$tax_query = array( 'relation' => 'AND' );

	if ( ! empty( $jenis ) ) {
		$tax_query[] = array( 'taxonomy' => 'jenis_sertifikasi', 'field' => 'slug', 'terms' => $jenis );
	}
	if ( ! empty( $kategori ) ) {
		$tax_query[] = array( 'taxonomy' => 'kategori_k3', 'field' => 'slug', 'terms' => $kategori );
	}
	if ( ! empty( $metode ) ) {
		$tax_query[] = array( 'taxonomy' => 'metode_pelatihan', 'field' => 'slug', 'terms' => $metode );
	}
	if ( ! empty( $lokasi ) ) {
		$tax_query[] = array( 'taxonomy' => 'lokasi_pelatihan', 'field' => 'slug', 'terms' => $lokasi );
	}

	$args = array(
		'post_type'      => 'pelatihan',
		'post_status'    => 'publish',
		'posts_per_page' => $per_page,
		'paged'          => $paged,
		's'              => $search,
		'orderby'        => ( 'az' === $urutkan ) ? 'title' : 'date',
		'order'          => ( 'az' === $urutkan ) ? 'ASC' : 'DESC',
	);

	if ( count( $tax_query ) > 1 ) {
		$args['tax_query'] = $tax_query;
	}

	return new WP_Query( $args );
}

/**
 * Format WP_Query posts to JSON array
 */
function fc_format_pelatihan_items( $query ) {
	$items = array();
	if ( $query->have_posts() ) {
		while ( $query->have_posts() ) {
			$query->the_post();
			$pid     = get_the_ID();
			$met_arr = wp_get_post_terms( $pid, 'metode_pelatihan', array( 'fields' => 'names' ) );
			$kat_arr = wp_get_post_terms( $pid, 'kategori_k3', array( 'fields' => 'names' ) );
			$jen_arr = wp_get_post_terms( $pid, 'jenis_sertifikasi', array( 'fields' => 'names' ) );
			$lok_arr = wp_get_post_terms( $pid, 'lokasi_pelatihan', array( 'fields' => 'names' ) );

			$items[] = array(
				'id'          => $pid,
				'title'       => get_the_title(),
				'url'         => get_permalink(),
				'image'       => fc_get_pelatihan_image( $pid, 'card' ),
				'metode'      => ! empty( $met_arr ) ? $met_arr[0] : 'Online',
				'kategori'    => ! empty( $kat_arr ) ? $kat_arr[0] : 'K3 & Safety',
				'sertifikasi' => ! empty( $jen_arr ) ? $jen_arr[0] : 'Sertifikasi',
				'lokasi'      => ! empty( $lok_arr ) ? $lok_arr[0] : 'Yogyakarta',
				'tanggal'     => get_post_meta( $pid, '_fc_tanggal', true ) ?: '12 September 2026',
			);
		}
		wp_reset_postdata();
	}
	return $items;
}

/**
 * AJAX Handler: Filter, Search & Paginate Pelatihan
 */
function fc_ajax_filter_pelatihan() {
	check_ajax_referer( 'fc_ajax_nonce', 'nonce' );

	$search      = isset( $_POST['search'] ) ? sanitize_text_field( wp_unslash( $_POST['search'] ) ) : '';
	$kategori    = isset( $_POST['kategori'] ) ? sanitize_text_field( wp_unslash( $_POST['kategori'] ) ) : '';
	$metode      = isset( $_POST['metode'] ) ? sanitize_text_field( wp_unslash( $_POST['metode'] ) ) : '';
	$sertifikasi = isset( $_POST['sertifikasi'] ) ? sanitize_text_field( wp_unslash( $_POST['sertifikasi'] ) ) : '';
	$lokasi      = isset( $_POST['lokasi'] ) ? sanitize_text_field( wp_unslash( $_POST['lokasi'] ) ) : '';
	$urutkan     = isset( $_POST['urutkan'] ) ? sanitize_text_field( wp_unslash( $_POST['urutkan'] ) ) : 'terbaru';
	$page_cert   = isset( $_POST['page_cert'] ) ? max( 1, absint( $_POST['page_cert'] ) ) : 1;
	$page_non    = isset( $_POST['page_non'] ) ? max( 1, absint( $_POST['page_non'] ) ) : 1;

	$base_params = array(
		'search'   => $search,
		'kategori' => $kategori,
		'metode'   => $metode,
		'lokasi'   => $lokasi,
		'urutkan'  => $urutkan,
		'per_page' => 6,
	);

	$cert_items     = array();
	$cert_max_pages = 1;
	if ( '' === $sertifikasi || 'sertifikasi' === $sertifikasi ) {
		$q_cert         = fc_query_pelatihan_section( array_merge( $base_params, array( 'jenis' => 'sertifikasi', 'paged' => $page_cert ) ) );
		$cert_items     = fc_format_pelatihan_items( $q_cert );
		$cert_max_pages = max( 1, (int) $q_cert->max_num_pages );
	}

	$non_items     = array();
	$non_max_pages = 1;
	if ( '' === $sertifikasi || 'non-sertifikasi' === $sertifikasi ) {
		$q_non         = fc_query_pelatihan_section( array_merge( $base_params, array( 'jenis' => 'non-sertifikasi', 'paged' => $page_non ) ) );
		$non_items     = fc_format_pelatihan_items( $q_non );
		$non_max_pages = max( 1, (int) $q_non->max_num_pages );
	}

	wp_send_json_success( array(
		'sertifikasi' => array(
			'items'       => $cert_items,
			'currentPage' => $page_cert,
			'maxPages'    => $cert_max_pages,
		),
		'nonSertifikasi' => array(
			'items'       => $non_items,
			'currentPage' => $page_non,
			'maxPages'    => $non_max_pages,
		),
	) );
}
add_action( 'wp_ajax_fc_filter_pelatihan', 'fc_ajax_filter_pelatihan' );
add_action( 'wp_ajax_nopriv_fc_filter_pelatihan', 'fc_ajax_filter_pelatihan' );

/**
 * AJAX Handler: Submit Pendaftaran Pelatihan (Sidebar Detail & 3-Step Wizard)
 */
function fc_ajax_submit_pendaftaran() {
	check_ajax_referer( 'fc_ajax_nonce', 'nonce' );

	$judul_pelatihan = isset( $_POST['judul_pelatihan'] ) ? sanitize_text_field( wp_unslash( $_POST['judul_pelatihan'] ) ) : '';
	$nama_perusahaan = isset( $_POST['nama_perusahaan'] ) ? sanitize_text_field( wp_unslash( $_POST['nama_perusahaan'] ) ) : '';
	$nama_lengkap    = isset( $_POST['nama_lengkap'] ) ? sanitize_text_field( wp_unslash( $_POST['nama_lengkap'] ) ) : '';
	$jabatan         = isset( $_POST['jabatan'] ) ? sanitize_text_field( wp_unslash( $_POST['jabatan'] ) ) : '';
	$email           = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
	$no_hp           = isset( $_POST['no_hp'] ) ? sanitize_text_field( wp_unslash( $_POST['no_hp'] ) ) : '';
	$jumlah_peserta  = isset( $_POST['jumlah_peserta'] ) ? sanitize_text_field( wp_unslash( $_POST['jumlah_peserta'] ) ) : '1 Peserta';
	$metode          = isset( $_POST['metode'] ) ? sanitize_text_field( wp_unslash( $_POST['metode'] ) ) : 'Umum';
	$tanggal         = isset( $_POST['tanggal'] ) ? sanitize_text_field( wp_unslash( $_POST['tanggal'] ) ) : '';
	$pesan           = isset( $_POST['pesan'] ) ? sanitize_textarea_field( wp_unslash( $_POST['pesan'] ) ) : '';

	$errors = array();

	if ( empty( $nama_perusahaan ) ) {
		$errors['nama_perusahaan'] = __( 'Nama perusahaan wajib diisi.', 'fresh-consultant' );
	}
	if ( empty( $nama_lengkap ) ) {
		$errors['nama_lengkap'] = __( 'Nama lengkap PIC wajib diisi.', 'fresh-consultant' );
	}
	if ( empty( $email ) || ! is_email( $email ) ) {
		$errors['email'] = __( 'Format email tidak valid.', 'fresh-consultant' );
	}
	if ( empty( $no_hp ) || ! preg_match( '/^[0-9+\-\s]{8,18}$/', $no_hp ) ) {
		$errors['no_hp'] = __( 'Nomor HP / WhatsApp tidak valid (minimal 8 digit).', 'fresh-consultant' );
	}
	if ( empty( $judul_pelatihan ) ) {
		$errors['judul_pelatihan'] = __( 'Judul pelatihan wajib diisi.', 'fresh-consultant' );
	}

	if ( ! empty( $errors ) ) {
		wp_send_json_error( array(
			'message' => __( 'Mohon periksa kembali data yang Anda masukkan.', 'fresh-consultant' ),
			'errors'  => $errors,
		), 422 );
	}

	$summary = sprintf(
		"Perusahaan: %s\nPIC: %s (%s)\nEmail: %s\nNo HP: %s\nPelatihan: %s\nJumlah Peserta: %s\nMetode: %s\nEstimasi Tanggal: %s\nPesan:\n%s",
		$nama_perusahaan,
		$nama_lengkap,
		$jabatan ?: '-',
		$email,
		$no_hp,
		$judul_pelatihan,
		$jumlah_peserta,
		$metode,
		$tanggal ?: '-',
		$pesan
	);

	$record_id = wp_insert_post( array(
		'post_title'   => sprintf( '[%s] %s — %s', current_time( 'd/m/Y' ), $nama_perusahaan, $judul_pelatihan ),
		'post_content' => $summary,
		'post_status'  => 'publish',
		'post_type'    => 'pendaftaran_k3',
	) );

	if ( is_wp_error( $record_id ) ) {
		wp_send_json_error( array(
			'message' => __( 'Terjadi kesalahan saat menyimpan data. Silakan coba lagi.', 'fresh-consultant' ),
		), 500 );
	}

	update_post_meta( $record_id, '_fc_reg_perusahaan', $nama_perusahaan );
	update_post_meta( $record_id, '_fc_reg_nama', $nama_lengkap );
	update_post_meta( $record_id, '_fc_reg_email', $email );
	update_post_meta( $record_id, '_fc_reg_hp', $no_hp );
	update_post_meta( $record_id, '_fc_reg_metode', $metode );
	update_post_meta( $record_id, '_fc_reg_peserta', $jumlah_peserta );

	$admin_email = get_option( 'admin_email' );
	wp_mail(
		$admin_email,
		sprintf( '[Fresh Consultant] Pendaftaran Baru: %s', $nama_perusahaan ),
		$summary
	);

	wp_send_json_success( array(
		'message'   => __( 'Pendaftaran berhasil dikirim! Tim Fresh Consultant akan menghubungi Anda dalam 1x24 jam.', 'fresh-consultant' ),
		'record_id' => $record_id,
		'summary'   => array(
			'nama_lengkap'    => $nama_lengkap,
			'nama_perusahaan' => $nama_perusahaan,
			'judul_pelatihan' => $judul_pelatihan,
			'email'           => $email,
			'metode'          => $metode,
		),
	) );
}
add_action( 'wp_ajax_fc_submit_pendaftaran', 'fc_ajax_submit_pendaftaran' );
add_action( 'wp_ajax_nopriv_fc_submit_pendaftaran', 'fc_ajax_submit_pendaftaran' );
