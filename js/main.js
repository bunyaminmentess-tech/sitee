// Theme toggle and section navigation
const body = document.body;
const themeBtn = document.getElementById('themeBtn');

function toggleTheme() {
    body.classList.toggle('dark-mode');
    const icon = themeBtn.querySelector('i');
    if (body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
}

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    const icon = themeBtn.querySelector('i');
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
}

function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
}

// Simple page visit counter
function trackVisit() {
    const total = Number(localStorage.getItem('totalVisits') || 0) + 1;
    localStorage.setItem('totalVisits', total);

    const todayKey = 'visits_' + new Date().toISOString().split('T')[0];
    const today = Number(localStorage.getItem(todayKey) || 0) + 1;
    localStorage.setItem(todayKey, today);

    updateStats();
}

function updateStats() {
    document.getElementById('totalVisits').innerText = localStorage.getItem('totalVisits') || 0;
    const todayKey = 'visits_' + new Date().toISOString().split('T')[0];
    document.getElementById('todayVisits').innerText = localStorage.getItem(todayKey) || 0;
    document.getElementById('musicPlayed').innerText = localStorage.getItem('musicPlayed') || 0;
    document.getElementById('filesUploaded').innerText = localStorage.getItem('filesUploaded') || 0;
}

function resetStats() {
    if (!confirm('İstatistikleri sıfırlamak istediğinizden emin misiniz?')) return;
    Object.keys(localStorage).forEach(key => {
        if (key.startsWith('visits_') || ['totalVisits', 'musicPlayed', 'filesUploaded'].includes(key)) {
            localStorage.removeItem(key);
        }
    });
    updateStats();
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    trackVisit();
    updateStats();
});