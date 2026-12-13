// URL Web App terpisah per Project (JC 3 lama tetap utuh)
const WEB_APP_URLS = {
  "JC 3":
    "https://script.google.com/macros/s/AKfycbxndVfWvRYZVYOaoqYPEKQbXg2sdMzDaU1HnSW7ivqoMBRSZgBL8NXzmUN0sSJG_uJD/exec",
  "Job Simenggaris":
    "https://script.google.com/macros/s/AKfycbx2bcwUcEy7f7qV4v0sNGa1BD66wkulsqlDUclMdesj1kKtAlUGctnn3iqbNVcFuA6QIA/exec",
};

function getWebAppUrl(project) {
  return WEB_APP_URLS[project] || WEB_APP_URLS["JC 3"];
}

// Daftar nama berdasarkan Project
const projectNames = {
  "JC 3": [
    "Habib",
    "Raditya",
    "Nur Abdi",
    "Gita",
    "Fahrul",
    "Rizki Tri",
    "Syahid",
  ],
  "Job Simenggaris": ["Sigit", "Habib"],
};

let selectedProjectValue = "";

function toggleProjectDropdown() {
  const menu = document.getElementById("dropdownMenu");
  menu.classList.toggle("show");
}

function selectProject(label) {
  document.getElementById("selectedOption").innerText = label;
  document.getElementById("dropdownMenu").classList.remove("show");
  selectedProjectValue = label;

  document.getElementById("selectedNama").innerText = "NAMA";
  document.getElementById("inputNamaValue").value = "";

  populateNamaDropdown(label);

  const btnLanjut = document.getElementById("btnLanjut");
  btnLanjut.classList.add("visible");
}

function populateNamaDropdown(projectLabel) {
  const menuNama = document.getElementById("dropdownNamaMenu");
  menuNama.innerHTML = "";

  const names = projectNames[projectLabel] || [];
  names.forEach((nama) => {
    const item = document.createElement("div");
    item.className = "dropdown-item-modal";
    item.innerText = nama;
    item.onclick = function () {
      selectNama(nama);
    };
    menuNama.appendChild(item);
  });
}

function toggleNamaDropdown() {
  if (!selectedProjectValue) {
    alert("Silakan pilih Project terlebih dahulu di halaman utama!");
    return;
  }
  const menu = document.getElementById("dropdownNamaMenu");
  menu.classList.toggle("show");
}

function selectNama(nama) {
  document.getElementById("selectedNama").innerText = nama;
  document.getElementById("inputNamaValue").value = nama;
  document.getElementById("dropdownNamaMenu").classList.remove("show");
  checkFormStatus();
}

function toggleKategoriDropdown() {
  const menu = document.getElementById("dropdownKategoriMenu");
  menu.classList.toggle("show");
}

function selectKategori(kategori) {
  document.getElementById("selectedKategori").innerText = kategori;
  document.getElementById("inputKategoriValue").value = kategori;
  document.getElementById("dropdownKategoriMenu").classList.remove("show");
  checkFormStatus();
}

function toggleJenisDropdown() {
  const menu = document.getElementById("dropdownJenisMenu");
  menu.classList.toggle("show");
}

function selectJenis(jenis) {
  document.getElementById("selectedJenis").innerText = jenis;
  document.getElementById("inputJenisValue").value = jenis;
  document.getElementById("dropdownJenisMenu").classList.remove("show");
  checkFormStatus();
}

function parseDesimal(nilai) {
  if (!nilai) return 0;
  return parseFloat(nilai.toString().replace(",", ".")) || 0;
}

function hitungTotal() {
  const jumlah = parseDesimal(document.getElementById("inputJumlah").value);
  const hargaSatuan = parseDesimal(
    document.getElementById("inputHargaSatuan").value,
  );
  const total = jumlah * hargaSatuan;

  const totalInput = document.getElementById("inputTotalHarga");
  if (totalInput) {
    if (total > 0) {
      totalInput.value =
        "Rp " + total.toLocaleString("id-ID", { maximumFractionDigits: 2 });
    } else {
      totalInput.value = "";
    }
  }
}

function handleFileUpload(input) {
  const label = document.getElementById("uploadLabel");
  const text = document.getElementById("uploadText");

  if (input.files && input.files[0]) {
    const fileName = input.files[0].name;
    label.classList.remove("btn-red");
    label.classList.add("btn-green");
    text.innerText = "✓ TERUNGGAH (" + fileName.substring(0, 10) + "...)";
  } else {
    label.classList.remove("btn-green");
    label.classList.add("btn-red");
    text.innerText = "UNGGAH BUKTI";
  }
  checkFormStatus();
}

function checkFormStatus() {
  const nama = document.getElementById("inputNamaValue").value;
  const tanggal = document.getElementById("inputTanggal")
    ? document.getElementById("inputTanggal").value
    : "";
  const jam = document.getElementById("inputJam")
    ? document.getElementById("inputJam").value
    : "";
  const deskripsi = document.getElementById("inputDeskripsi").value.trim();
  const kategori = document.getElementById("inputKategoriValue").value;
  const jenis = document.getElementById("inputJenisValue").value;
  const jumlah = document.getElementById("inputJumlah").value;
  const satuan = document.getElementById("inputSatuan").value.trim();
  const hargaSatuan = document.getElementById("inputHargaSatuan").value;
  const file = document.getElementById("fileBukti").files.length;

  const btnSelesai = document.getElementById("btnSelesai");

  if (
    nama &&
    tanggal &&
    jam &&
    deskripsi &&
    kategori &&
    jenis &&
    jumlah &&
    satuan &&
    hargaSatuan &&
    file > 0
  ) {
    btnSelesai.classList.remove("btn-red");
    btnSelesai.classList.add("btn-green");
    btnSelesai.disabled = false;
  } else {
    btnSelesai.classList.remove("btn-green");
    btnSelesai.classList.add("btn-red");
    btnSelesai.disabled = true;
  }
}

function loadRanking() {
  const container = document.querySelector(".ranking-content");
  if (!container) return;

  container.innerHTML = "<p class='ranking-placeholder'>Memuat ranking...</p>";

  const targetUrl = getWebAppUrl(selectedProjectValue);

  fetch(targetUrl + "?project=" + encodeURIComponent(selectedProjectValue))
    .then((res) => res.json())
    .then((data) => {
      if (
        data.result === "success" &&
        data.ranking &&
        data.ranking.length > 0
      ) {
        let html = "";
        data.ranking.forEach((item, index) => {
          let stars = "";
          if (index === 0) stars = " ⭐⭐⭐";
          else if (index === 1) stars = " ⭐⭐";
          else if (index === 2) stars = " ⭐";

          const formattedTotal = "Rp " + item.total.toLocaleString("id-ID");

          html += `
            <div class="ranking-item">
              <span class="ranking-name">${item.nama.toUpperCase()} : ${formattedTotal}</span>
              <span class="ranking-stars">${stars}</span>
            </div>
          `;
        });
        container.innerHTML = html;
      } else {
        container.innerHTML =
          "<p class='ranking-placeholder'>Belum ada data transaksi.</p>";
      }
    })
    .catch((err) => {
      console.error(err);
      container.innerHTML =
        "<p class='ranking-placeholder'>Gagal memuat ranking.</p>";
    });
}

function openModal() {
  document.getElementById("modalOverlay").classList.add("active");
  const now = new Date();
  const tglInput = document.getElementById("inputTanggal");
  if (tglInput && !tglInput.value) {
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    tglInput.value = yyyy + "-" + mm + "-" + dd;
  }
  const jamInput = document.getElementById("inputJam");
  if (jamInput && !jamInput.value) {
    const hh = String(now.getHours()).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");
    jamInput.value = hh + ":" + min;
  }
  checkFormStatus();
  loadRanking();
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active");
}

function handleFormSubmit(event) {
  event.preventDefault();

  if (!selectedProjectValue) {
    alert("Project belum dipilih!");
    return;
  }

  const fileInputEl = document.getElementById("fileBukti");
  const fileInput =
    fileInputEl && fileInputEl.files ? fileInputEl.files[0] : null;
  if (!fileInput) {
    alert("Silakan unggah bukti terlebih dahulu!");
    return;
  }

  const imgGif = document.getElementById("statusGif");
  const closeBtn = document.getElementById("loadingCloseBtn");
  const textStatus = document.getElementById("statusText");

  imgGif.src = "image/loading.gif";
  closeBtn.style.display = "none";
  textStatus.style.display = "none";
  document.getElementById("loadingOverlay").style.display = "flex";

  const reader = new FileReader();

  reader.onload = function (e) {
    const base64File = e.target.result;

    const payload = {
      project: selectedProjectValue,
      pic: document.getElementById("inputNamaValue").value,
      tanggal: document.getElementById("inputTanggal").value,
      jam: document.getElementById("inputJam")
        ? document.getElementById("inputJam").value
        : "",
      deskripsi: document.getElementById("inputDeskripsi").value,
      kategori: document.getElementById("inputKategoriValue").value,
      jenis: document.getElementById("inputJenisValue").value,
      jumlah: parseDesimal(document.getElementById("inputJumlah").value),
      satuan: document.getElementById("inputSatuan").value,
      hargaSatuan: parseDesimal(
        document.getElementById("inputHargaSatuan").value,
      ),
      fileName: fileInput.name,
      fileData: base64File,
    };

    const targetUrl = getWebAppUrl(selectedProjectValue);

    fetch(targetUrl, {
      method: "POST",
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.result === "success") {
          resetForm();
          loadRanking();

          imgGif.src = "image/kambing.gif";
          textStatus.style.display = "block";
          closeBtn.style.display = "block";
        } else {
          alert("Gagal menyimpan data: " + (data.error || "Unknown error"));
          document.getElementById("loadingOverlay").style.display = "none";
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Terjadi kesalahan koneksi!");
        document.getElementById("loadingOverlay").style.display = "none";
      });
  };

  reader.readAsDataURL(fileInput);
}

function tutupModalStatus() {
  document.getElementById("loadingOverlay").style.display = "none";
  closeModal();
}

function resetForm() {
  document.getElementById("spjForm").reset();
  document.getElementById("inputNamaValue").value = "";
  document.getElementById("inputKategoriValue").value = "";
  document.getElementById("inputJenisValue").value = "";
  if (document.getElementById("inputTanggal")) {
    document.getElementById("inputTanggal").value = "";
  }
  if (document.getElementById("inputJam")) {
    document.getElementById("inputJam").value = "";
  }
  if (document.getElementById("inputTotalHarga")) {
    document.getElementById("inputTotalHarga").value = "";
  }
  document.getElementById("selectedNama").innerText = "NAMA";
  document.getElementById("selectedKategori").innerText = "KATEGORI";
  document.getElementById("selectedJenis").innerText =
    "PENGELUARAN / PEMASUKAN";
  document.getElementById("uploadLabel").classList.remove("btn-green");
  document.getElementById("uploadLabel").classList.add("btn-red");
  document.getElementById("uploadText").innerText = "UNGGAH BUKTI";
  checkFormStatus();
}

// --- FUNGSI MODAL PIN DOWNLOAD PDF ---
const KODE_PIN_RAHASIA = "2026"; // PIN rahasia

function bukaModalPin() {
  document.getElementById("modalPinOverlay").style.display = "flex";
  document.getElementById("inputPinRahasia").value = "";
  document.getElementById("inputPinRahasia").focus();
}

function tutupModalPin() {
  document.getElementById("modalPinOverlay").style.display = "none";
}

function verifikasiPinDanDownload() {
  const pinInput = document.getElementById("inputPinRahasia").value;

  if (pinInput !== KODE_PIN_RAHASIA) {
    alert("Kode PIN salah! Akses download ditolak.");
    return;
  }

  tutupModalPin();
  const targetUrl = getWebAppUrl(selectedProjectValue);
  window.open(
    targetUrl +
      "?action=downloadPdf&project=" +
      encodeURIComponent(selectedProjectValue),
    "_blank",
  );
}
