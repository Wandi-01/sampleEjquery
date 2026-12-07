$(document).ready(function () {
  // SOAL 1: IF ELSE - CEK KELULUSAN MAHASISWA
  $("#cekNilai").click(function () {
    const inputNilai = $("#nilai").val().trim();
    const nilai = Number(inputNilai);

    if (inputNilai === "" || !Number.isFinite(nilai) || nilai < 0 || nilai > 100) {
      $("#hasilNilai")
        .text("Input tidak valid. Masukkan nilai dari 0 sampai 100.")
        .css("color", "red");
    } else if (nilai >= 60) {
      $("#hasilNilai")
        .text("Selamat, Anda LULUS!")
        .css("color", "green");
    } else {
      $("#hasilNilai")
        .text("Maaf, Anda TIDAK LULUS!")
        .css("color", "red");
    }
  });

  // SOAL 2: EACH - MENGUBAH WARNA SEMUA KOTAK
  $("#ubahWarna").click(function () {
    $(".kotak").each(function () {
      $(this).css("background-color", "yellow");
    });
  });

  // SOAL 3: EACH DAN IF ELSE - CEK STOK BARANG
  $("#cekStok").click(function () {
    $(".barang").each(function () {
      const barang = $(this);
      const stok = Number(barang.data("stok"));

      // Hapus status sebelumnya agar tidak berulang.
      barang.find(".status-stok").remove();

      if (stok === 0) {
        barang
          .css("background-color", "pink")
          .append('<span class="status-stok">- Habis</span>');
      } else if (stok < 5) {
        barang
          .css("background-color", "yellow")
          .append('<span class="status-stok">- Stok Menipis</span>');
      } else {
        barang
          .css("background-color", "lightgreen")
          .append('<span class="status-stok">- Tersedia</span>');
      }
    });

    $("#hasilStok").text("Pemeriksaan stok selesai!");
  });
});
