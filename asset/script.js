// --- NAVBAR TOGGLE FUNCTION ---
const menuToggle = document.getElementById('mobile-menu');
const navbar = document.querySelector('.navbar');

menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
    // Ganti icon hamburger jadi silang (X)
    const icon = menuToggle.querySelector('i');
    if(navbar.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-times');
    } else {
        icon.classList.replace('fa-times', 'fa-bars');
    }
});

// Tutup menu saat link navbar diklik (pada mode mobile)
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
    });
});

// --- CUSTOM VANILLA JS SLIDER (ARMADA) ---
const track = document.querySelector('.slider-track');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
let index = 0;

// Menentukan jumlah kartu yang tampil berdasarkan ukuran layar
function getCardsPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
}

// Update posisi geser tracker slider
function updateSliderPosition() {
    const cardWidth = document.querySelector('.card').getBoundingClientRect().width;
    const gap = 30; // Sesuai dengan gap di CSS (.slider-track)
    track.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;
}

// Tombol Next
nextBtn.addEventListener('click', () => {
    const cards = document.querySelectorAll('.card');
    const maxIndex = cards.length - getCardsPerView();
    if (index < maxIndex) {
        index++;
    } else {
        index = 0; // Loop kembali ke awal jika sudah di ujung
    }
    updateSliderPosition();
});

// Tombol Prev
prevBtn.addEventListener('click', () => {
    if (index > 0) {
        index--;
    } else {
        const cards = document.querySelectorAll('.card');
        index = cards.length - getCardsPerView(); // Lompat ke kartu paling akhir
    }
    updateSliderPosition();
});

// Jalankan ulang kalkulasi posisi jika ukuran layar diubah (Resize browser)
window.addEventListener('resize', () => {
    index = 0; // Reset index ke awal agar posisi slider tidak rusak
    updateSliderPosition();
});