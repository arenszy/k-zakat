var inputGram = document.getElementById("emas-gram")
var tombol = document.getElementById("hitung")
var hasil = document.getElementById("hasil")
var historyList = document.getElementById("history")

var hargaEmasRupiah = 1150000;

function muatHistory() {
    historyList.innerHTML = "";

    var data = localStorage.getItem("history")
    var history = data ? JSON.parse(data) : [];

    for (var i = 0; i < history.length; i++) {
        var li = document.createElement("li");
        li.className = "zakat-history";
        li.innerHTML =
            "<span>" + history[i] + '</span><button onclick="hapusHistory(' + i + ')">Hapus</button>';
        historyList.appendChild(li);
    }
}



tombol.addEventListener("click", function () {
    var emas = parseFloat(inputGram.value.trim());
    var nisab = 85;

    if (isNaN(emas) || emas <= 0) {
        alert("Masukan jumlah emas yang valid!");
        return;
    }

    if (emas < nisab) {
        hasil.textContent = "Belum wajib zakat";
        simpanHistory(`Belum wajib zakat (${emas} gram)`);
    } else {
        var zakat = emas * 0.025;
        var rupiah = zakat * hargaEmasRupiah;
        hasil.textContent = `Wajib zakat: ${zakat.toFixed(2)} gram (${rupiah.toLocaleString()} Rupiah)`;
        simpanHistory(`Wajib zakat: ${zakat.toFixed(2)} gram (${rupiah.toLocaleString()} Rupiah)`);
    }

    inputGram.value = "";
});

muatHistory();