<?php
/**
 * Template Name: Halaman Pendaftaran Pelatihan (3-Step Wizard)
 *
 * @package FreshConsultant
 */

get_header();
$prefill_title = isset( $_GET['pelatihan'] ) ? sanitize_text_field( wp_unslash( $_GET['pelatihan'] ) ) : '';
?>

<section class="fc-wizard-section">
	<div class="fc-container">
		<div class="fc-wizard-card">
			<!-- Left Dark Navy Panel -->
			<div class="fc-wizard-aside">
				<div class="fc-wizard-aside-arcs" aria-hidden="true"></div>
				<div class="fc-wizard-aside-copy">
					<h1 class="fc-wizard-aside-title">Pendaftaran Pelatihan</h1>
					<p class="fc-wizard-aside-subtitle">Lengkapi data secara bertahap</p>
				</div>
				<div class="fc-wizard-aside-media">
					<img src="<?php echo esc_url( fc_get_pelatihan_image( 0, 'wizard' ) ); ?>" alt="Instruktur K3 Fresh Consultant" />
				</div>
			</div>

			<!-- Right 3-Step Form Panel -->
			<div class="fc-wizard-main">
				<h2 class="fc-wizard-heading">Daftarkan kebutuhan pelatihan Anda</h2>

				<!-- 3-Segment Progress Bar -->
				<div class="fc-step-progress" id="fc-wizard-progress">
					<div class="fc-step-bars">
						<span class="fc-step-bar is-active" data-step-bar="1"></span>
						<span class="fc-step-bar" data-step-bar="2"></span>
						<span class="fc-step-bar" data-step-bar="3"></span>
					</div>
					<div class="fc-step-labels">
						<span id="fc-step-counter">Langkah 1 dari 3</span>
						<span id="fc-step-name">Kebutuhan Pelatihan</span>
					</div>
				</div>

				<!-- Success State Container -->
				<div id="fc-wizard-success" class="fc-soft-card" style="display:none; border:1px solid #BBF7D0; background:#F0FDF4;">
					<h3 style="margin:0 0 8px; color:#051636;">Pendaftaran Pelatihan Diterima</h3>
					<p id="fc-wizard-success-text" style="margin:0 0 18px; font-size:14px; color:#334155;"></p>
					<button type="button" id="fc-wizard-reset-btn" class="fc-btn fc-btn-primary fc-btn-pill">
						Daftarkan Pelatihan Lainnya
					</button>
				</div>

				<form id="fc-wizard-form" novalidate>
					<!-- Langkah 1: Kebutuhan Pelatihan -->
					<div class="fc-wizard-step is-active" data-step="1">
						<h3 class="fc-wizard-step-title">Informasi Pelatihan</h3>
						<div class="fc-wizard-grid-2">
							<div class="fc-field">
								<label for="wiz_judul_pelatihan">Judul Pelatihan <span class="fc-req">*</span></label>
								<input type="text" id="wiz_judul_pelatihan" name="judul_pelatihan" value="<?php echo esc_attr( $prefill_title ); ?>" placeholder="Masukan judul pelatihan" required />
								<span class="fc-field-error"></span>
							</div>
							<div class="fc-field">
								<label for="wiz_jumlah_peserta">Jumlah Peserta</label>
								<input type="text" id="wiz_jumlah_peserta" name="jumlah_peserta" placeholder="Contoh : 10 Peserta" />
								<span class="fc-field-error"></span>
							</div>
						</div>
						<div class="fc-field">
							<label for="wiz_nama_perusahaan">Nama Perusahaan <span class="fc-req">*</span></label>
							<input type="text" id="wiz_nama_perusahaan" name="nama_perusahaan" placeholder="Masukan nama perusahaan" required />
							<span class="fc-field-error"></span>
						</div>
						<div class="fc-wizard-actions fc-wizard-actions--end">
							<button type="button" class="fc-btn fc-btn-primary fc-btn-pill fc-wizard-next" data-next="2">
								Selanjutnya &rsaquo;
							</button>
						</div>
					</div>

					<!-- Langkah 2: Data Kontak & PIC -->
					<div class="fc-wizard-step" data-step="2" hidden>
						<h3 class="fc-wizard-step-title">Data Penanggung Jawab (PIC)</h3>
						<div class="fc-wizard-grid-2">
							<div class="fc-field">
								<label for="wiz_nama_lengkap">Nama Lengkap PIC <span class="fc-req">*</span></label>
								<input type="text" id="wiz_nama_lengkap" name="nama_lengkap" placeholder="Masukkan nama lengkap Anda" required />
								<span class="fc-field-error"></span>
							</div>
							<div class="fc-field">
								<label for="wiz_jabatan">Jabatan / Divisi</label>
								<input type="text" id="wiz_jabatan" name="jabatan" placeholder="Contoh : HRD / HSE Manager" />
							</div>
						</div>
						<div class="fc-wizard-grid-2">
							<div class="fc-field">
								<label for="wiz_email">Email Perusahaan / Aktif <span class="fc-req">*</span></label>
								<input type="email" id="wiz_email" name="email" placeholder="nama@perusahaan.co.id" required />
								<span class="fc-field-error"></span>
							</div>
							<div class="fc-field">
								<label for="wiz_no_hp">No HP / WhatsApp <span class="fc-req">*</span></label>
								<input type="tel" id="wiz_no_hp" name="no_hp" placeholder="Contoh : 081234567890" required />
								<span class="fc-field-error"></span>
							</div>
						</div>
						<div class="fc-wizard-actions">
							<button type="button" class="fc-btn fc-btn-outline fc-btn-pill fc-wizard-prev" data-prev="1">
								&lsaquo; Kembali
							</button>
							<button type="button" class="fc-btn fc-btn-primary fc-btn-pill fc-wizard-next" data-next="3">
								Selanjutnya &rsaquo;
							</button>
						</div>
					</div>

					<!-- Langkah 3: Jadwal, Metode & Konfirmasi -->
					<div class="fc-wizard-step" data-step="3" hidden>
						<h3 class="fc-wizard-step-title">Jadwal &amp; Metode Pelatihan</h3>
						<div class="fc-wizard-grid-2">
							<div class="fc-field">
								<label for="wiz_metode">Metode Pelatihan <span class="fc-req">*</span></label>
								<select id="wiz_metode" name="metode" required>
									<option value="">Pilih metode pelatihan</option>
									<option value="Tatap Muka (Offline)">Tatap Muka (Offline)</option>
									<option value="Online (Zoom)">Online (Zoom Meeting)</option>
									<option value="In-House Training">In-House Training</option>
								</select>
								<span class="fc-field-error"></span>
							</div>
							<div class="fc-field">
								<label for="wiz_tanggal">Estimasi Tanggal</label>
								<input type="date" id="wiz_tanggal" name="tanggal" />
							</div>
						</div>
						<div class="fc-field">
							<label for="wiz_pesan">Catatan Tambahan</label>
							<textarea id="wiz_pesan" name="pesan" rows="3" placeholder="Tuliskan kebutuhan khusus atau lokasi yang diinginkan"></textarea>
						</div>
						<div class="fc-wizard-actions">
							<button type="button" class="fc-btn fc-btn-outline fc-btn-pill fc-wizard-prev" data-prev="2">
								&lsaquo; Kembali
							</button>
							<button type="submit" class="fc-btn fc-btn-primary fc-btn-pill">
								Kirim Pendaftaran
							</button>
						</div>
					</div>
				</form>
			</div>
		</div>
	</div>
</section>

<?php
get_footer();
