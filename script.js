document.addEventListener("DOMContentLoaded", () => {
    // 1. Logika Animasi Scroll (Fade Up)
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-fade-up').forEach(el => observer.observe(el));

    // 2. Logika Mobile Menu
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuIcon = mobileMenuBtn.querySelector('i'); // [BARU] Referensi ikon hamburger

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        // [BARU] Animasi putar tombol & ubah ikon bars <-> xmark
        const isOpen = !mobileMenu.classList.contains('hidden');
        mobileMenuBtn.classList.toggle('is-active', isOpen);
        if (mobileMenuIcon) {
            mobileMenuIcon.classList.toggle('fa-bars', !isOpen);
            mobileMenuIcon.classList.toggle('fa-xmark', isOpen);
        }
    });
    mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        // [BARU] Reset animasi ikon menu saat salah satu link diklik
        mobileMenuBtn.classList.remove('is-active');
        if (mobileMenuIcon) {
            mobileMenuIcon.classList.add('fa-bars');
            mobileMenuIcon.classList.remove('fa-xmark');
        }
    }));

    // 3. Efek Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg', 'bg-opacity-95', 'backdrop-blur-sm', 'navbar-scrolled'); // [DIUBAH] Tambah class .navbar-scrolled
            navbar.classList.remove('shadow-md');
        } else {
            navbar.classList.remove('shadow-lg', 'bg-opacity-95', 'backdrop-blur-sm', 'navbar-scrolled'); // [DIUBAH]
            navbar.classList.add('shadow-md');
        }
    });

    // 4. [BARU] Inisialisasi Animasi Interaktif Semua Tombol
    initInteractiveButtons();

    // 5. [BARU - FITUR DETAIL] Sinkronisasi otomatis badge peran, dokumentasi, & level di kartu luar
    initCardBadges();
});

/* =========================================================================
   BAGIAN 1: LOGIKA MODAL EXPERIENCE (SISTEM TAB PERAN)
   ========================================================================= */

const experienceData = {
    'hmti': {
        mainTitle: 'Himpunan Mahasiswa Teknologi Informasi (HMTI)',
        subtitle: 'Berperan aktif dalam Organizing Committee dengan beberapa tanggung jawab utama:',
        roles: [
            {
                title: 'Ketua Pelaksana Prastudi',
                desc: '<p class="text-gray-700 font-medium">Ketua Pelaksana Prastudi 2025</p><p class="text-gray-600 mt-2">Memimpin jalannya orientasi jurusan, memastikan seluruh rangkaian acara berjalan sesuai rencana, dan mengkoordinasikan seluruh panitia yang bertugas.</p>',
                images: ['assets/dokumentasi_prastud.jpg', 'assets/dokumentasi_prastud2.jpg', 'assets/dokumentasi_prastud3.jpg', 'assets/dokumentasi_prastud4.jpg'] 
            },
            {
                title: 'Koorlap Diklat HMTI',
                desc: '<p class="text-gray-700 font-medium">Koordinator Lapangan Diklat Lapang Open Recruitment HMTI 2025</p><p class="text-gray-600 mt-2">Mengatur formasi, ketertiban peserta, dan menjaga alur mobilisasi selama proses diklat berlangsung.</p>',
                images: ['assets/dokumentasi_oprec.jpg', 'assets/dokumentasi_oprec2.jpg', 'assets/dokumentasi_oprec3.jpg', 'assets/dokumentasi_oprec4.jpg'] 
            },
            {
                title: 'Koorlap Sportif JTI',
                desc: '<p class="text-gray-700 font-medium">Koordinator Lapangan Sportif JTI 2025</p><p class="text-gray-600 mt-2">Mengelola jalannya kompetisi olahraga tingkat jurusan dan memastikan keamanan di lapangan.</p>',
                images: ['assets/test_sportif (1).jpg', 'assets/test_sportif (4).jpg', 'assets/test_sportif (5).jpg', 'assets/test_sportif (2).jpg']
            },
            {
                title: 'Sekretaris Pemilihan Ketum',
                desc: '<p class="text-gray-700 font-medium">Sekretaris Pemilihan Ketua Umum 2026/2027</p><p class="text-gray-600 mt-2">Mengurus seluruh administrasi, pencatatan hasil, dan legalitas surat menyurat selama proses pemilihan.</p>',
                images: ['assets/dokumentasi_pilketum (1).jpg', 'assets/dokumentasi_pilketum (2).jpg', 'assets/dokumentasi_pilketum (3).jpg', 'assets/dokumentasi_pilketum (4).jpg'] 
            }
        ]
    },
    'osis': {
        mainTitle: 'OSIS/MPK SMA Negeri 9 Malang',
        subtitle: 'Terlibat aktif dalam kepengurusan OSIS SMA Negeri 9 Malang selama dua periode.',
        roles: [
            {
                title: 'Koor Kewirausahaan',
                desc: '<p class="text-gray-700 font-medium">Koordinator Kewirausahaan HEXA 2022 </p><p class="text-gray-600 mt-2">Bertugas menggalang dana operasional OSIS melalui program kewirausahaan dengan mengelola usaha mandiri berupa penjualan makanan dan minuman secara langsung di tenant.</p>',
                images: ['assets/dokumentasi_hexa (1).png', 'assets/dokumentasi_hexa (2).png', 'assets/dokumentasi_hexa (3).png', 'assets/dokumentasi_hexa (4).png']
            },
            {
                title: 'Waka Pelaksana Classmeet',
                desc: '<p class="text-gray-700 font-medium">Wakil Ketua Pelaksana Class Meeting 2021</p><p class="text-gray-600 mt-2">Membantu ketua pelaksana dalam operasional kegiatan perlombaan antar kelas pasca-ujian semester.</p>',
                images: ['assets/dokumentasi_cm (1).jpg', 'assets/dokumentasi_cm (2).jpg', 'assets/dokumentasi_cm (3).jpg', 'assets/dokumentasi_cm (4).jpg']
            }
        ]
    }
};

const expModal = document.getElementById('experience-modal');
const expModalTitle = document.getElementById('exp-modal-title');
const expModalSubtitle = document.getElementById('exp-modal-subtitle');
const expRoleTabsContainer = document.getElementById('exp-role-tabs');
const expRoleContentArea = document.getElementById('exp-role-content-area');
const expModalDesc = document.getElementById('exp-modal-desc');
const expModalImages = document.getElementById('exp-modal-images');

let currentOrganizationData = null;

function openExperienceModal(id) {
    const data = experienceData[id];
    if (!data) return;

    currentOrganizationData = data;
    expModalTitle.innerHTML = data.mainTitle;
    
    if (data.subtitle) {
        expModalSubtitle.innerHTML = data.subtitle;
        expModalSubtitle.classList.remove('hidden');
    } else {
        expModalSubtitle.classList.add('hidden');
    }

    renderRoleTabs(data.roles);

    if (data.roles && data.roles.length > 0) {
        selectRole(0);
        expRoleContentArea.classList.remove('hidden');
    } else {
        expRoleContentArea.classList.add('hidden');
    }

    expModal.classList.remove('hidden');
    setTimeout(() => { expModal.classList.add('is-open'); }, 10);
    document.body.style.overflow = 'hidden';
}

function renderRoleTabs(roles) {
    expRoleTabsContainer.innerHTML = '';
    roles.forEach((role, index) => {
        const btn = document.createElement('button');
        // [DIUBAH] Menambahkan .btn-interactive & warna biru harmonis untuk tab peran
        btn.className = 'role-tab-btn btn-interactive px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-300 text-blue-700 border-blue-200 hover:border-blue-500 hover:text-blue-800 bg-white';
        btn.innerHTML = role.title;
        btn.onclick = () => selectRole(index);
        expRoleTabsContainer.appendChild(btn);
    });
}

function selectRole(roleIndex) {
    const roleData = currentOrganizationData.roles[roleIndex];
    if (!roleData) return;

    const allBtns = document.querySelectorAll('.role-tab-btn');
    allBtns.forEach((btn, idx) => {
        if (idx === roleIndex) {
            // [DIUBAH] Tab aktif menggunakan gradasi biru (.role-tab-active)
            btn.classList.remove('text-blue-700', 'border-blue-200', 'bg-white');
            btn.classList.add('role-tab-active');
        } else {
            btn.classList.remove('role-tab-active');
            btn.classList.add('text-blue-700', 'border-blue-200', 'bg-white');
        }
    });

    expModalDesc.innerHTML = roleData.desc;
    expModalImages.innerHTML = '';
    
    for (let i = 0; i < 4; i++) {
        if (roleData.images && roleData.images[i]) {
            const imgElement = document.createElement('img');
            imgElement.src = roleData.images[i];
            imgElement.className = 'w-full h-48 md:h-64 object-cover rounded-xl shadow-sm border border-gray-200 hover:scale-[1.02] transition-transform';
            expModalImages.appendChild(imgElement);
        } else {
            const placeholderBox = document.createElement('div');
            placeholderBox.className = 'w-full h-48 md:h-64 bg-gray-100 rounded-xl shadow-inner flex items-center justify-center text-gray-400 text-xl font-light border border-dashed border-gray-300';
            placeholderBox.innerHTML = `Dokumentasi ${i + 1}`;
            expModalImages.appendChild(placeholderBox);
        }
    }

    // [BARU] Memicu ulang animasi fade-in konten saat berpindah tab peran
    expRoleContentArea.classList.remove('tab-content-enter');
    void expRoleContentArea.offsetWidth;
    expRoleContentArea.classList.add('tab-content-enter');
}

function closeExperienceModal() {
    expModal.classList.remove('is-open');
    setTimeout(() => {
        expModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 300);
}

expModal.addEventListener('click', function(event) {
    if (event.target === expModal) closeExperienceModal();
});


/* =========================================================================
   BAGIAN 2: LOGIKA MODAL SKILL (ENHANCED: LEVEL & PROJECTS)
   ========================================================================= */

// Struktur Data Baru untuk Skill (Menambahkan level, GitHub repo, dan gambar spesifik proyek)
const skillData = {
    'webdev': {
        title: 'Web Development',
        icon: '<i class="fa-solid fa-code"></i>',
        level: 'Intermediate', // Pilihan: Beginner, Intermediate, Advanced, Pro
        desc: '<p class="text-gray-600">Teknologi utama: <b>PHP, Laravel, HTML, CSS, JavaScript, Tailwind CSS</b>. Pengembangan mencakup perancangan antarmuka sisi Front-End yang responsif serta pembuatan arsitektur Back-End terintegrasi untuk pengelolaan data. Contoh proyek nyata yang dibangun adalah platform Informasi Lomba dan Beasiswa <b>PELUANGKU</b>.</p>',
        githubUrl: 'https://github.com/SkyWarLimit/PBL_NamelessGroup', 
        images: ['assets/dokumentasi_projek_web (1).png', 'assets/dokumentasi_projek_web (2).png', 'assets/dokumentasi_projek_web (3).png'] 
    },
    'mobiledev': {
        title: 'Mobile Development',
        icon: '<i class="fa-solid fa-mobile-screen-button"></i>',
        level: 'Beginner', // Pilihan: Beginner, Intermediate, Advanced, Pro
        desc: '<p class="text-gray-600">Teknologi utama: <b>Flutter, Dart</b>. Berfokus pada perancangan aplikasi lintas platform yang memiliki performa tinggi dan UI mulus. Salah satu pencapaian utama adalah pengembangan aplikasi edukasi bahasa isyarat terjemahan real-time <b>Sign L</b> berbasis mobile.</p>',
        githubUrl: 'https://github.com/furalmiqbadi/PBL-S5-Sign.L', 
        images: ['assets/dokumentasi_projek_mobile (1).jpeg', 'assets/dokumentasi_projek_mobile (2).jpeg', 'assets/dokumentasi_projek_mobile (3).jpeg']
    },
    'database': {
        title: 'Database & Tools', 
        icon: '<i class="fa-solid fa-database"></i>',
        level: 'Intermediate', // Pilihan: Beginner, Intermediate, Advanced, Pro
        desc: '<p class="text-gray-600">Alat Utama: <b>MySQL, PostgreSQL, Git, Figma, VS Code</b>. Mahir merancang skema ERD relasional yang efisien untuk menunjang aplikasi berskala besar, serta terbiasa bekerja dalam tim menggunakan alur kerja (workflow) kontrol versi Git.</p>',
        githubUrl: 'https://github.com/SkyWarLimit', 
        images: ['assets/dokumentasi_tools (1).png', 'assets/dokumentasi_tools (2).png', 'assets/dokumentasi_tools (3).png'] 
    },
    'general': {
        title: 'General Programming',
        icon: '<i class="fa-solid fa-terminal"></i>',
        level: 'Beginner', // Pilihan: Beginner, Intermediate, Advanced, Pro
        desc: '<p class="text-gray-600">Bahasa: <b>Python, Java</b>. Memiliki spesialisasi akademis dalam pemrosesan data, pengenalan citra digital (Computer Vision), serta pemrograman GUI Desktop tradisional.</p>',
        githubUrl: 'https://github.com/SkyWarLimit/PemMes_17', 
        images: ['assets/dokumentasi_projek_python (1).png', 'assets/dokumentasi_projek_python (2).png', 'assets/dokumentasi_projek_python (3).png']
    }
    // TEMPAT MENAMBAH SKILL BARU (Contoh):
    // 'cloud': { title: 'Cloud Computing', icon: '<i class="fa-solid fa-cloud"></i>', level: 'Beginner', desc: '...', githubUrl: '...', images: [] }
};

const skillModal = document.getElementById('skill-modal');
const skillModalTitle = document.getElementById('skill-modal-title');
const skillModalIcon = document.getElementById('skill-modal-icon');
const skillModalLevel = document.getElementById('skill-modal-level');
const skillModalDesc = document.getElementById('skill-modal-desc');
const skillGithubBtn = document.getElementById('skill-github-btn');
const skillModalImages = document.getElementById('skill-modal-images');

function openSkillModal(id) {
    const data = skillData[id];
    if (!data) return;

    // Isi konten teks dasar
    skillModalTitle.innerHTML = data.title;
    skillModalIcon.innerHTML = data.icon;
    skillModalDesc.innerHTML = data.desc;
    
    // Set Level dengan warna Badge yang berbeda (opsional)
    // Set Level dengan gradasi warna Badge yang berbeda-beda
    skillModalLevel.innerHTML = data.level;
    
    // [DIUBAH] Variasi warna badge level diubah menjadi gradasi biru bertingkat
    let badgeColor = 'bg-gradient-to-r from-slate-700 to-blue-800'; // Warna default
    const currentLevel = data.level.toLowerCase();

    if (currentLevel === 'beginner') {
        badgeColor = 'bg-gradient-to-r from-sky-400 to-cyan-400'; // Biru muda / Sky-Cyan
    } else if (currentLevel === 'intermediate') {
        badgeColor = 'bg-gradient-to-r from-blue-500 to-sky-500'; // Biru utama / Azure
    } else if (currentLevel === 'advanced') {
        badgeColor = 'bg-gradient-to-r from-blue-700 to-indigo-600'; // Royal Blue dalam
    } else if (currentLevel === 'pro') {
        badgeColor = 'bg-gradient-to-r from-blue-900 via-blue-700 to-cyan-500'; // Navy ke Cyan
    }

    skillModalLevel.className = `inline-block px-4 py-1.5 ${badgeColor} text-white rounded-full text-xs font-bold tracking-widest uppercase mb-4 shadow-sm`;

    // Set Tautan GitHub
    if(data.githubUrl) {
        skillGithubBtn.href = data.githubUrl;
        skillGithubBtn.style.display = 'inline-flex';
    } else {
        skillGithubBtn.style.display = 'none';
    }

    // Render Gambar (Dibatasi maks 3 agar pas di grid)
    skillModalImages.innerHTML = '';
    const maxSkillImages = Math.min(data.images.length, 3);
    
    for (let i = 0; i < maxSkillImages; i++) {
        // Buat bungkus kontainer (wrapper) agar rapi
        const imgContainer = document.createElement('div');
        imgContainer.className = 'w-full flex justify-center items-center overflow-hidden rounded-xl shadow-sm border border-gray-200 hover:scale-[1.03] transition-transform duration-300 bg-white';
        
        const imgElement = document.createElement('img');
        imgElement.src = data.images[i];
        
        // Memaksa gambar mengisi penuh lebar tanpa terpotong
        imgElement.className = 'w-full h-auto max-h-[300px] object-cover md:object-contain object-top'; 
        
        imgElement.onerror = function() {
            this.src = `https://via.placeholder.com/400x300.png?text=Proyek+${i+1}`;
        };
        
        imgContainer.appendChild(imgElement);
        skillModalImages.appendChild(imgContainer);
    }

    // Buka Modal
    skillModal.classList.remove('hidden');
    setTimeout(() => { skillModal.classList.add('is-open'); }, 10);
    document.body.style.overflow = 'hidden';
}

function closeSkillModal() {
    skillModal.classList.remove('is-open');
    setTimeout(() => {
        skillModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 300);
}

skillModal.addEventListener('click', function(event) {
    if (event.target === skillModal) closeSkillModal();
});


/* =========================================================================
   BAGIAN 3: [BARU] LOGIKA ANIMASI INTERAKTIF SEMUA TOMBOL
   ========================================================================= */

function initInteractiveButtons() {
    const rippleSelector = 'button, .btn-interactive, .btn-social-interactive, .btn-close-interactive, .btn-icon-interactive, .nav-link-btn, .mobile-nav-btn, .role-tab-btn, .card-shadow.cursor-pointer';
    const spotlightSelector = '.btn-interactive, .card-shadow';
    const magneticSelector = '.btn-gradient-primary, .btn-social-interactive, .btn-close-interactive';

    // 1. Efek Ripple (Riak Air) saat diklik — menggunakan Event Delegation agar tombol tab dinamis otomatis aktif
    document.addEventListener('click', (e) => {
        const target = e.target.closest(rippleSelector);
        if (!target) return;

        const oldRipple = target.querySelector('.ripple-effect');
        if (oldRipple) oldRipple.remove();

        const rect = target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 1.4;
        const ripple = document.createElement('span');

        // Fallback posisi tengah jika tombol diaktifkan lewat keyboard (Enter/Space)
        const x = (e.clientX === 0 && e.clientY === 0) ? rect.width / 2 : e.clientX - rect.left;
        const y = (e.clientX === 0 && e.clientY === 0) ? rect.height / 2 : e.clientY - rect.top;

        ripple.className = 'ripple-effect';
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${x - size / 2}px`;
        ripple.style.top = `${y - size / 2}px`;

        // Gunakan riak berwarna biru lembut pada tombol/kartu berlatar terang
        if (target.classList.contains('card-shadow') || (target.classList.contains('role-tab-btn') && !target.classList.contains('role-tab-active')) || target.classList.contains('btn-close-interactive')) {
            ripple.classList.add('ripple-blue');
        }

        target.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
    });

    // 2. Efek Spotlight Glow & Magnetik Halus mengikuti posisi kursor
    document.addEventListener('pointermove', (e) => {
        const spotTarget = e.target.closest(spotlightSelector);
        if (spotTarget) {
            const rect = spotTarget.getBoundingClientRect();
            spotTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            spotTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
        }

        const magTarget = e.target.closest(magneticSelector);
        if (magTarget) {
            const rect = magTarget.getBoundingClientRect();
            const relX = e.clientX - (rect.left + rect.width / 2);
            const relY = e.clientY - (rect.top + rect.height / 2);
            const maxShift = magTarget.classList.contains('btn-gradient-primary') ? 6 : 5;
            const moveX = (relX / (rect.width / 2)) * maxShift;
            const moveY = (relY / (rect.height / 2)) * maxShift;
            magTarget.style.setProperty('--mag-x', `${moveX.toFixed(1)}px`);
            magTarget.style.setProperty('--mag-y', `${moveY.toFixed(1)}px`);
        }
    });

    // 3. Kembalikan posisi tombol magnetik ke tengah saat kursor keluar
    document.addEventListener('pointerout', (e) => {
        const magTarget = e.target.closest(magneticSelector);
        if (magTarget && !magTarget.contains(e.relatedTarget)) {
            magTarget.style.setProperty('--mag-x', '0px');
            magTarget.style.setProperty('--mag-y', '0px');
        }
    });

    // 4. [BARU - FITUR DETAIL] Aksesibilitas keyboard (Enter/Space) untuk membuka kartu Experience & Skills
    document.querySelectorAll('.clickable-card').forEach(card => {
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });
}


/* =========================================================================
   BAGIAN 4: [BARU - FITUR DETAIL] SINKRONISASI BADGE KARTU EXPERIENCE & SKILLS
   ========================================================================= */

function initCardBadges() {
    // 1. Jumlah peran pada kartu Experience
    document.querySelectorAll('[data-exp-count]').forEach(el => {
        const id = el.getAttribute('data-exp-count');
        const data = experienceData[id];
        if (!data || !Array.isArray(data.roles)) return;
        el.innerHTML = `<i class="fa-solid fa-layer-group text-[10px]"></i> ${data.roles.length} Peran`;
    });

    // 2. Total dokumentasi foto pada kartu Experience
    document.querySelectorAll('[data-exp-photo-count]').forEach(el => {
        const id = el.getAttribute('data-exp-photo-count');
        const data = experienceData[id];
        if (!data || !Array.isArray(data.roles)) return;
        const totalPhotos = data.roles.reduce((sum, role) => sum + (Array.isArray(role.images) ? role.images.length : 0), 0);
        if (totalPhotos > 0) {
            el.innerHTML = `<i class="fa-regular fa-images text-blue-500"></i> ${totalPhotos} dokumentasi & detail tiap peran`;
        }
    });

    // 3. Badge level pada kartu Skills (mengikuti warna biru bertingkat di modal)
    document.querySelectorAll('[data-skill-level-badge]').forEach(el => {
        const id = el.getAttribute('data-skill-level-badge');
        const data = skillData[id];
        if (!data) return;

        const level = data.level || 'Skill';
        const lower = level.toLowerCase();
        let colorClass = 'bg-slate-100 text-slate-700 border-slate-200';

        if (lower === 'beginner') {
            colorClass = 'bg-sky-50 text-sky-700 border-sky-200';
        } else if (lower === 'intermediate') {
            colorClass = 'bg-blue-100 text-blue-700 border-blue-200';
        } else if (lower === 'advanced') {
            colorClass = 'bg-blue-700 text-white border-blue-700';
        } else if (lower === 'pro') {
            colorClass = 'bg-gradient-to-r from-blue-900 to-cyan-600 text-white border-transparent';
        }

        el.textContent = level;
        el.className = `skill-level-mini inline-block px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase border ${colorClass}`;
    });

    // 4. Info ringkas jumlah dokumentasi & GitHub pada kartu Skills
    document.querySelectorAll('[data-skill-count]').forEach(el => {
        const id = el.getAttribute('data-skill-count');
        const data = skillData[id];
        if (!data) return;

        const docCount = Array.isArray(data.images) ? Math.min(data.images.length, 3) : 0;
        const parts = [];
        if (docCount > 0) parts.push(`${docCount} Dokumentasi`);
        if (data.githubUrl) parts.push('GitHub');

        if (parts.length > 0) {
            el.innerHTML = `<i class="fa-brands fa-github text-blue-500"></i> ${parts.join(' &bull; ')}`;
        }
    });
}