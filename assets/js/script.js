// ================= 1. PRELOADER ANIMATION =================
window.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const loaderFill = document.getElementById('loaderFill');
  const loaderPercent = document.getElementById('loaderPercent');

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        if (preloader) preloader.classList.add('hidden');
      }, 280);
    }
    if (loaderFill) loaderFill.style.width = progress + '%';
    if (loaderPercent) loaderPercent.textContent = progress + '%';
  }, 80);
});

// ================= 2. LIVE JAM DIGITAL BLITAR =================
function updateClock() {
  const clockEl = document.getElementById('liveClock');
  if (!clockEl) return;
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  clockEl.textContent = `BLITAR • ${h}:${m}`;
}
updateClock();
setInterval(updateClock, 15000);

// ================= 3. TOGGLE MENU MOBILE =================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => navMenu.classList.toggle('active'));
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('active'));
  });
}

// ================= 4. PHYSICS DRAGGABLE LANYARD ID CARD =================
(function initPhysicsLanyard() {
  const stage = document.getElementById('lanyardStage');
  const card = document.getElementById('draggableCard');
  const strapMain = document.getElementById('strapMain');
  const strapShadow = document.getElementById('strapShadow');
  const strapBorder = document.getElementById('strapBorder');

  if (!stage || !card || !strapMain) return;

  const restX = 0;
  const restY = 95;
  let posX = restX;
  let posY = restY;
  let velX = 0;
  let velY = 0;

  let isDragging = false;
  let startMouseX = 0;
  let startMouseY = 0;
  let cardStartX = 0;
  let cardStartY = 0;

  const stiffness = 0.08;
  const damping = 0.84;

  function onPointerDown(e) {
    isDragging = true;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    startMouseX = clientX;
    startMouseY = clientY;
    cardStartX = posX;
    cardStartY = posY;
    velX = 0;
    velY = 0;
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    const rawX = cardStartX + (clientX - startMouseX);
    const rawY = cardStartY + (clientY - startMouseY);
    posX = Math.max(-360, Math.min(220, rawX));
    posY = Math.max(10, Math.min(260, rawY));
  }

  function onPointerUp() {
    isDragging = false;
  }

  card.addEventListener('mousedown', onPointerDown);
  window.addEventListener('mousemove', onPointerMove);
  window.addEventListener('mouseup', onPointerUp);

  card.addEventListener('touchstart', onPointerDown, { passive: true });
  window.addEventListener('touchmove', onPointerMove, { passive: true });
  window.addEventListener('touchend', onPointerUp);

  function animateLanyard() {
    if (!isDragging) {
      const idleSway = Math.sin(Date.now() / 900) * 6;
      const forceX = (restX + idleSway - posX) * stiffness;
      const forceY = (restY - posY) * stiffness;

      velX = (velX + forceX) * damping;
      velY = (velY + forceY) * damping;

      posX += velX;
      posY += velY;
    }

    const angle = Math.max(-35, Math.min(35, -posX * 0.11));
    const tiltY = Math.max(-25, Math.min(25, posX * 0.08));

    card.style.transform = `translate3d(${posX}px, ${posY}px, 0) rotateZ(${angle}deg) rotateY(${tiltY}deg)`;

    const stageWidth = stage.offsetWidth;
    const anchorX = stageWidth;
    const anchorY = 0;

    const cardTopX = anchorX + posX;
    const cardTopY = posY + 62;

    const ctrlX = anchorX + posX * 0.35;
    const ctrlY = (anchorY + cardTopY) * 0.55;

    const pathD = `M ${anchorX} ${anchorY} Q ${ctrlX} ${ctrlY}, ${cardTopX} ${cardTopY}`;
    strapMain.setAttribute('d', pathD);
    strapShadow.setAttribute('d', `M ${anchorX + 6} ${anchorY} Q ${ctrlX + 6} ${ctrlY + 6}, ${cardTopX + 6} ${cardTopY}`);
    strapBorder.setAttribute('d', pathD);

    requestAnimationFrame(animateLanyard);
  }

  animateLanyard();
})();

// ================= 5. SPOTLIGHT GLOW =================
document.addEventListener('mousemove', (e) => {
  document.querySelectorAll('.glow-card').forEach(card => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });
});

// ================= 6. GSAP + SCROLLTRIGGER SPLIT TEXT ANIMATION =================
window.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    const titles = document.querySelectorAll('.animate-split-word');
    titles.forEach(title => {
      const text = title.textContent.trim();
      const words = text.split(' ');
      
      title.innerHTML = '';
      words.forEach(word => {
        const parentSpan = document.createElement('span');
        parentSpan.classList.add('split-parent');
        
        const wordSpan = document.createElement('span');
        wordSpan.classList.add('word');
        wordSpan.textContent = word + '\u00A0';
        
        parentSpan.appendChild(wordSpan);
        title.appendChild(parentSpan);
      });
    });

    gsap.utils.toArray('.animate-split-word').forEach(title => {
      const words = title.querySelectorAll('.word');
      gsap.to(words, {
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
      });
    });
  }
});

// ================= 7. RENDER DATA PROYEK =================
const projectsData = [
  {
    category: "APLIKASI WEB // SISTEM",
    title: "Project Kasir",
    desc: "Sistem aplikasi kasir berbasis web untuk mengelola transaksi penjualan, data stok produk, dan laporan toko.",
    img: "assets/img/kasir.jpg",
    tags: ["HTML/CSS", "JavaScript", "Database"]
  },
  {
    category: "NETWORKING // INFRASTRUKTUR",
    title: "Topologi Jaringan",
    desc: "Perancangan dan dokumentasi topologi jaringan komputer (LAN/WAN) untuk efisiensi alur data.",
    img: "assets/img/topologi.jpg",
    tags: ["Cisco Packet Tracer", "MikroTik", "LAN/WAN"]
  },
  {
    category: "DATABASE // BACKEND",
    title: "Database Sistem",
    desc: "Perancangan struktur basis data (ERD & relasi tabel) yang terstruktur dan optimal.",
    img: "assets/img/database.jpg",
    tags: ["SQL", "MariaDB", "ERD"]
  }
];

const projectGrid = document.getElementById('projectGrid');
if (projectGrid) {
  projectsData.forEach(item => {
    const card = document.createElement('article');
    card.className = 'work-card glow-card reveal';
    card.innerHTML = `
      <div class="work-img">
        <img src="${item.img}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/500x280/0b1915/10b981?text=${encodeURIComponent(item.title)}'">
      </div>
      <div class="work-body">
        <span class="work-cat">${item.category}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="work-tags">
          ${item.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
      </div>
    `;
    projectGrid.appendChild(card);
  });
}

// ================= 8. SCROLL REVEAL ANIMATION =================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

setTimeout(() => {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}, 100);

// ================= 9. FORM KONTAK =================
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const msg = document.getElementById('senderMessage').value.trim();

    if (!name || !email || !msg) {
      formFeedback.style.color = '#f87171';
      formFeedback.textContent = 'Harap lengkapi semua kolom sebelum mengirim pesan!';
      return;
    }

    formFeedback.style.color = '#34d399';
    formFeedback.textContent = `Terima kasih, ${name}! Pesan Anda telah berhasil terkirim.`;
    contactForm.reset();
  });
}

// ================= 10. MODAL LIGHTBOX SERTIFIKAT =================
function openCertModal(imgSrc, titleText) {
  const modal = document.getElementById('certModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');

  if (modal && modalImg && modalTitle) {
    modalImg.src = imgSrc;
    modalTitle.textContent = titleText;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCertModal() {
  const modal = document.getElementById('certModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

window.addEventListener('click', (e) => {
  const modal = document.getElementById('certModal');
  if (e.target === modal) {
    closeCertModal();
  }
});

// ================= 11. TOMBOL GANTI TEMA (DARK / LIGHT MODE) =================
const themeToggleBtn = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'light') {
  document.body.classList.add('light-mode');
  if (themeToggleBtn) themeToggleBtn.textContent = '☀️';
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    
    let theme = 'dark';
    if (document.body.classList.contains('light-mode')) {
      theme = 'light';
      themeToggleBtn.textContent = '☀️';
    } else {
      themeToggleBtn.textContent = '🌙';
    }
    
    localStorage.setItem('theme', theme);
  });
}