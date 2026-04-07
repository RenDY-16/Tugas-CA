document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    const nomorInputs = document.querySelectorAll(".input-nomor");
    const namaInput = document.querySelector('input[name="NamaLengkap"]');
    const alamatInput = document.querySelector('textarea[name="AlamatLengkap"]');
    const provinsiInput = document.querySelector('#provinsi');
    const kotaInput = document.querySelector('input[name="Kota"]');
    const kecamatanInput = document.querySelector('input[name="Kecamatan"]');
    const pekerjaanInput = document.querySelector('input[name="Pekerjaan"]');
    const jenisKelaminInputs = document.querySelectorAll('input[name="JenisKelamin"]');
    const tempatLahirInput = document.querySelector('input[name="TempatLahir"]');
    const tanggalLahirInput = document.querySelector('input[type="date"]');
    const berkasInputs = document.querySelectorAll('input[name="KelengkapaanBerkas"]');
    const fileInput = document.querySelector('#FileScan');
    const resetButton = document.querySelector('input[type="reset"]');

    const STORAGE_KEY = "formPengajuanKTP";

    nomorInputs.forEach((input, index) => {
        input.addEventListener("input", function () {
            this.value = this.value.replace(/[^0-9]/g, "");
            if (this.value.length === 1 && index < nomorInputs.length - 1) {
                nomorInputs[index + 1].focus();
            }
        });

        input.addEventListener("keydown", function (e) {
            if (e.key === "Backspace" && this.value === "" && index > 0) {
                nomorInputs[index - 1].focus();
            }
        });
    });

    function simpanKeLocalStorage() {
        const nomorPendaftaran = Array.from(nomorInputs)
            .map(input => input.value)
            .join("");

        let jenisKelamin = "";
        jenisKelaminInputs.forEach(radio => {
            if (radio.checked) {
                jenisKelamin = radio.value;
            }
        });

        const kelengkapanBerkas = Array.from(berkasInputs)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value);

        const dataForm = {
            nomorPendaftaran: nomorPendaftaran,
            namaLengkap: namaInput ? namaInput.value : "",
            alamatLengkap: alamatInput ? alamatInput.value : "",
            provinsi: provinsiInput ? provinsiInput.value : "",
            kota: kotaInput ? kotaInput.value : "",
            kecamatan: kecamatanInput ? kecamatanInput.value : "",
            pekerjaan: pekerjaanInput ? pekerjaanInput.value : "",
            jenisKelamin: jenisKelamin,
            tempatLahir: tempatLahirInput ? tempatLahirInput.value : "",
            tanggalLahir: tanggalLahirInput ? tanggalLahirInput.value : "",
            kelengkapanBerkas: kelengkapanBerkas,
            namaFile: fileInput && fileInput.files[0] ? fileInput.files[0].name : ""
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataForm));
    }

    function tampilkanDataDariLocalStorage() {
        const dataTersimpan = localStorage.getItem(STORAGE_KEY);
        if (!dataTersimpan) return;

        const dataForm = JSON.parse(dataTersimpan);

        if (dataForm.nomorPendaftaran) {
            nomorInputs.forEach((input, index) => {
                input.value = dataForm.nomorPendaftaran[index] || "";
            });
        }

        if (namaInput) namaInput.value = dataForm.namaLengkap || "";
        if (alamatInput) alamatInput.value = dataForm.alamatLengkap || "";
        if (provinsiInput) provinsiInput.value = dataForm.provinsi || "";
        if (kotaInput) kotaInput.value = dataForm.kota || "";
        if (kecamatanInput) kecamatanInput.value = dataForm.kecamatan || "";
        if (pekerjaanInput) pekerjaanInput.value = dataForm.pekerjaan || "";
        if (tempatLahirInput) tempatLahirInput.value = dataForm.tempatLahir || "";
        if (tanggalLahirInput) tanggalLahirInput.value = dataForm.tanggalLahir || "";

        jenisKelaminInputs.forEach(radio => {
            radio.checked = radio.value === dataForm.jenisKelamin;
        });

        berkasInputs.forEach(checkbox => {
            checkbox.checked = (dataForm.kelengkapanBerkas || []).includes(checkbox.value);
        });

        if (dataForm.namaFile) {
            console.log("File terakhir yang dipilih:", dataForm.namaFile);
        }
    }

    form.addEventListener("input", simpanKeLocalStorage);
    form.addEventListener("change", simpanKeLocalStorage);

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        simpanKeLocalStorage();
        alert("Data berhasil disimpan ke local storage.");
    });

    resetButton.addEventListener("click", function () {
        localStorage.removeItem(STORAGE_KEY);
    });

    tampilkanDataDariLocalStorage();
});