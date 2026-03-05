let stokBarang = {
    "Tiang": 0,
    "Kabel": 0,
    "HDPE": 0,
    "Pipa PVC": 0
};

const prosesBtn = document.getElementById("prosesBtn");
const pdfBtn = document.getElementById("pdfBtn");

prosesBtn.addEventListener("click", function () {

    let nama = document.getElementById("nama").value.trim();
    const jenis = document.getElementById("jenis").value;
    const jumlah = Number(document.getElementById("jumlah").value);
    const tanggal = document.getElementById("tanggal").value;

    if (nama === "") {
        alert("Nama barang wajib diisi!");
        return;
    }

    if (!jumlah || jumlah <= 0) {
        alert("Jumlah harus diisi dengan benar!");
        return;
    }

    if (!tanggal) {
        alert("Tanggal wajib diisi!");
        return;
    }

    // Kalau barang baru, otomatis buat stoknya
    if (!stokBarang[nama]) {
        stokBarang[nama] = 0;

        // Tambahkan ke datalist otomatis
        const option = document.createElement("option");
        option.value = nama;
        document.getElementById("barangList").appendChild(option);
    }

    let stokAwal = stokBarang[nama];
    let stokAkhir;

    if (jenis === "Masuk") {
        stokAkhir = stokAwal + jumlah;
    } else {
        if (jumlah > stokAwal) {
            alert("Stok tidak cukup!");
            return;
        }
        stokAkhir = stokAwal - jumlah;
    }

    stokBarang[nama] = stokAkhir;

    const table = document.getElementById("riwayat");
    const row = table.insertRow();

    row.insertCell(0).innerText = nama;
    row.insertCell(1).innerText = jenis;
    row.insertCell(2).innerText = jumlah;
    row.insertCell(3).innerText = stokAwal;
    row.insertCell(4).innerText = stokAkhir;
    row.insertCell(5).innerText = tanggal;

    tampilkanStok();

    document.getElementById("jumlah").value = "";
    document.getElementById("nama").value = "";
});

function tampilkanStok() {
    const stokList = document.getElementById("stokList");
    stokList.innerHTML = "";

    for (let barang in stokBarang) {
        const div = document.createElement("div");
        div.innerText = barang + " : " + stokBarang[barang];
        stokList.appendChild(div);
    }
}

pdfBtn.addEventListener("click", function () {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(14);
    doc.text("LAPORAN DATA STOK GUDANG", 14, 15);

    let data = [];

    document.querySelectorAll("#riwayat tr").forEach(row => {
        const cols = row.querySelectorAll("td");
        if (cols.length > 0) {
            data.push([
                cols[0].innerText,
                cols[1].innerText,
                cols[2].innerText,
                cols[3].innerText,
                cols[4].innerText,
                cols[5].innerText
            ]);
        }
    });

    doc.autoTable({
        head: [["Barang", "Keterangan", "Jumlah", "Stok Awal", "Stok Akhir", "Tanggal"]],
        body: data,
        startY: 25
    });

    doc.save("Laporan-Stok-Gudang.pdf");
});

tampilkanStok();