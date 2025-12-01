// --- script.js ---

function updateTime() {
    const now = new Date();
    const timeElement = document.getElementById('time');
    
    // --- 1. Format Waktu dan Tanggal ---
    
    // Jam (HH:MM:SS) - pastikan dua digit dengan padStart
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const timeString = `${hours}:${minutes}:${seconds}`;

    // Tanggal (Lokal Indonesia)
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('id-ID', options);

    // Perbarui elemen tanggal
    document.getElementById('date').textContent = dateString;


    // --- 2. Logika Animasi Angka (Fade Out/In) ---
    
    // Cek apakah waktu saat ini (timeString) berbeda dari yang ditampilkan
    if (timeElement.textContent !== timeString) {
        
        // 1. Tambahkan kelas 'fade-out' (angka meredup, transisi CSS berjalan)
        timeElement.classList.add('fade-out'); 

        // 2. Gunakan setTimeout untuk memberi waktu transisi sebelum mengubah konten
        setTimeout(() => {
            timeElement.textContent = timeString;
            
            // 3. Hapus kelas 'fade-out' (angka baru muncul dengan transisi halus)
            timeElement.classList.remove('fade-out'); 
        }, 200); // 200ms lebih cepat dari durasi transisi 0.3s di CSS
    }
    
    
    // --- 3. Logika Animasi Warna Latar Belakang (Simulasi Siang/Malam) ---
    
    const hour = now.getHours();
    let newColor;

    if (hour >= 5 && hour < 7) { // Fajar
        newColor = '#f39c12'; // Oranye
    } else if (hour >= 7 && hour < 17) { // Siang Hari
        newColor = '#3498db'; // Biru Cerah
    } else if (hour >= 17 && hour < 19) { // Senja
        newColor = '#e74c3c'; // Merah
    } else { // Malam
        newColor = '#2c3e50'; // Biru Tua
    }

    // Ubah warna latar belakang. Transisi berjalan lambat karena CSS
    document.body.style.backgroundColor = newColor;
}

// Panggil fungsi saat pertama kali dimuat
updateTime();

// Atur interval agar fungsi dipanggil setiap 1 detik
setInterval(updateTime, 1000);