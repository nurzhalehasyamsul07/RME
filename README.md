# Nurzhaleha SIMRS

Antarmuka demonstrasi SIMRS yang responsif untuk ringkasan layanan, registrasi pasien, dan pencarian daftar pasien. Dibuat dengan HTML, CSS, dan JavaScript murni; elemen tabel pasien dibuat dan diperbarui melalui manipulasi DOM.

## Menjalankan

Buka `index.html` di browser atau jalankan server statis dari folder ini, misalnya:

```sh
python3 -m http.server 8000
```

Kemudian kunjungi `http://localhost:8000`.

## Catatan

Ini hanya prototipe sisi-klien. Data pasien hanya berada di memori halaman dan akan hilang saat halaman dimuat ulang. Jangan masukkan data pasien nyata; aplikasi ini belum memiliki backend, autentikasi, atau penyimpanan yang sesuai untuk informasi kesehatan.
