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

    // 2. Sinkronisasi urutan CV: Pendidikan -> Pengalaman Kerja -> Pengalaman Organisasi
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
    // 0. Animasi kursor pena / pulpen pencatat buku besar
    const penCursor = document.getElementById('ledger-pen-cursor');
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (penCursor && hasFinePointer) {
        let targetX = -100;
        let targetY = -100;
        let currentX = -100;
        let currentY = -100;
        let isVisible = false;

        function animatePenCursor() {
            currentX += (targetX - currentX) * 0.24;
            currentY += (targetY - currentY) * 0.24;
            penCursor.style.setProperty('--px', `${currentX - 6}px`);
            penCursor.style.setProperty('--py', `${currentY - 24}px`);
            penCursor.style.transform = `translate3d(${currentX - 6}px, ${currentY - 24}px, 0) rotate(-28deg)`;
            requestAnimationFrame(animatePenCursor);
        }
        requestAnimationFrame(animatePenCursor);

        document.addEventListener('mousemove', (e) => {
            targetX = e.clientX;
            targetY = e.clientY;
            if (!isVisible) {
                currentX = targetX;
                currentY = targetY;
                penCursor.style.opacity = '1';
                isVisible = true;
            }
        });

        document.addEventListener('mouseleave', () => {
            penCursor.style.opacity = '0';
            isVisible = false;
        });

        document.addEventListener('mousedown', () => {
            penCursor.classList.add('writing-tap');
        });

        document.addEventListener('mouseup', () => {
            penCursor.classList.remove('writing-tap');
        });

        const interactiveTargets = document.querySelectorAll('a, button, .fin-card, input, textarea');
        interactiveTargets.forEach(el => {
            el.addEventListener('mouseenter', () => penCursor.classList.add('active-hover'));
            el.addEventListener('mouseleave', () => penCursor.classList.remove('active-hover'));
        });
    }

    // 1. Efek feedback visual saat menu navigasi & tombol diklik
    const menuLinks = document.querySelectorAll('#nav-menu .nav-link');
    const allNavLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            link.classList.add('click-flash');
            setTimeout(() => link.classList.remove('click-flash'), 220);

            const targetId = link.getAttribute('href');
            menuLinks.forEach(item => {
                item.classList.toggle('active-nav', item.getAttribute('href') === targetId);
            });
        });
    });

    document.querySelectorAll('.press-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.add('click-flash');
            setTimeout(() => btn.classList.remove('click-flash'), 200);
        });
    });

    // Update menu aktif otomatis sesuai posisi scroll
    function syncActiveMenuOnScroll() {
        let currentSectionId = 'home';
        const scrollPosition = window.scrollY + 140;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSectionId = section.getAttribute('id');
            }
        });

        menuLinks.forEach(item => {
            const isMatch = item.getAttribute('href') === `#${currentSectionId}`;
            item.classList.toggle('active-nav', isMatch);
        });
    }

    window.addEventListener('scroll', syncActiveMenuOnScroll, { passive: true });
    syncActiveMenuOnScroll();

    // 2. Efek ketik peran di bidang Akuntansi & Keuangan
    new Typed('#typed-text', {
        strings: [
            'Staf Akuntansi & Keuangan',
            'Administrasi Keuangan & Kas',
            'Pengolahan Data & Persediaan',
            'Sistem Informasi Akuntansi'
        ],
        typeSpeed: 45,
        backSpeed: 28,
        backDelay: 2200,
        loop: true,
        cursorChar: '|'
    });

    // 3. Filter Kategori Portofolio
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

    // 4. Animasi Scroll (AOS)
    AOS.init({
        once: true,
        offset: 50,
        duration: 750
    });

    // 5. Bayangan Navbar saat di-scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('shadow-sm');
        } else {
            navbar.classList.remove('shadow-sm');
        }
    });
});