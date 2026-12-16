// =========================================================
// FUNGSI AUTO-SYNC & DOWNLOAD CV PDF (VERSI KEUANGAN)
// =========================================================
function generateAndDownloadCV() {
    // 1. Ambil ringkasan profil dari section Profil
    const rawBio = document.getElementById('about-bio-text').innerText.trim();
    document.getElementById('cv-out-summary').innerText = rawBio;

    // Update URL otomatis jika sudah di-deploy (misalnya di Vercel)
    if (window.location.hostname && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        document.getElementById('cv-dynamic-url').innerText = window.location.origin + '/';
    }

    // Helper untuk menyalin entri dari halaman ke area cetak CV
    function populateSection(sourceId, targetId) {
        const sourceContainer = document.getElementById(sourceId);
        const targetContainer = document.getElementById(targetId);
        targetContainer.innerHTML = '';

        const entries = sourceContainer.querySelectorAll('.cv-entry');
        entries.forEach(entry => {
            const roleTitle = entry.querySelector('.entry-title')?.innerText.trim() || '';
            const dateStr = entry.querySelector('.entry-date')?.innerText.trim() || '';
            const orgStr = entry.querySelector('.entry-org')?.innerText.trim() || '';
            const bullets = entry.querySelectorAll('.entry-bullets li');

            let bulletsHtml = '<ul class="cv-list">';
            bullets.forEach(li => {
                const cleanText = li.innerText.trim();
                if (cleanText) bulletsHtml += `<li>${cleanText}</li>`;
            });
            bulletsHtml += '</ul>';

            const itemDiv = document.createElement('div');
            itemDiv.className = 'cv-item';
            itemDiv.innerHTML = `
                <div class="cv-item-row">
                    <span class="cv-org-name">${orgStr}</span>
                    <span class="cv-date-range">${dateStr}</span>
                </div>
                <div class="cv-item-sub">${roleTitle}</div>
                ${bulletsHtml}
            `;
            targetContainer.appendChild(itemDiv);
        });
    }

    // 2. Sinkronisasi urutan CV Keuangan: Pendidikan -> Pengalaman Kerja -> Organisasi
    populateSection('cv-source-edu', 'cv-out-edu');
    populateSection('cv-source-work', 'cv-out-work');
    populateSection('cv-source-org', 'cv-out-org');

    // 3. Sinkronisasi Sertifikasi & Publikasi
    const certSource = document.getElementById('cv-source-certs');
    const certTarget = document.getElementById('cv-out-certs');
    certTarget.innerHTML = '';

    certSource.querySelectorAll('.cv-cert-entry').forEach(cert => {
        const year = cert.querySelector('.cert-year')?.innerText.trim() || '';
        const title = cert.querySelector('.cert-title')?.innerText.trim() || '';
        const desc = cert.querySelector('.cert-desc')?.innerText.trim() || '';

        const li = document.createElement('li');
        li.innerHTML = `<strong>${title} (${year}):</strong> ${desc}`;
        certTarget.appendChild(li);
    });

    // 4. Ubah judul dokumen sementara agar nama file PDF saat disimpan rapi
    const originalTitle = document.title;
    document.title = 'CV_KEUANGAN_RIZKI NURAINI';
    window.print();
    setTimeout(() => {
        document.title = originalTitle;
    }, 500);
}

// =========================================================
// INISIALISASI INTERAKSI HALAMAN
// =========================================================
document.addEventListener('DOMContentLoaded', function () {
    // 1. Efek ketik peran di bidang Akuntansi & Keuangan
    new Typed('#typed-text', {
        strings: [
            'Staf Akuntansi & Keuangan',
            'Administrasi Keuangan & Kas',
            'Pengolahan Data & Inventaris',
            'Sistem Informasi Akuntansi (SAK EMKM)'
        ],
        typeSpeed: 45,
        backSpeed: 28,
        backDelay: 2200,
        loop: true,
        cursorChar: '|'
    });

    // 2. Filter Kategori Portofolio
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-fin-navy', 'text-white');
                b.classList.add('bg-white', 'border', 'border-fin-border', 'text-fin-muted');
            });
            btn.classList.remove('bg-white', 'border', 'border-fin-border', 'text-fin-muted');
            btn.classList.add('bg-fin-navy', 'text-white');

            const filterValue = btn.getAttribute('data-filter');
            projectItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // 3. Animasi Scroll (AOS)
    AOS.init({
        once: true,
        offset: 50,
        duration: 750
    });

    // 4. Bayangan Navbar saat di-scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('shadow-sm');
        } else {
            navbar.classList.remove('shadow-sm');
        }
    });
});