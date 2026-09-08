/**
 * CP Hardware - Store Catalog, Parallax & Interaction Engine
 * Handles:
 * - 5 Core Hardware Departments
 * - Smooth Parallax Scrolling & 3D Interactive Card Tilt
 * - Scroll-triggered Reveal Animations
 * - Real-time Store Hours Clock (Mon-Sat 7:30 AM - 8:00 PM IST)
 * - Direct WhatsApp Counter Inquiries
 */

// 5 Simplified Core Hardware Departments
const CATALOG_ITEMS = [
  {
    id: 'plumbing',
    category: 'plumbing',
    title: 'Plumbing & Sanitary',
    brand: 'Astral • Supreme • Finolex',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIUqAkQDrmaMzmcliOXgcOdGSlryAwCAysEnIxN6K7iFyfgpMGlSK6GVCFtc8TxbYcdwMoYkx3kcU5dAXvYTPHzgQ3yRqcP6K_x8w2u-uCFr2PzDGBfNB1M9agzxkyDz5MsFfftr5mNcMbMBalGO2L0-R-HcbbqoMNwXaA-x5sz5-5YczK2xSDK__fGIwOYTyIDcxEP0Z22pqE4jj5ss1YPbpGuwNcVihrCoHgTNJqCspyt8mBElkCmg',
    desc: 'PVC & CPVC pipes, brass bib cocks, ball valves, elbow joints, tees, tank fittings & solvent cement.'
  },
  {
    id: 'electrical',
    category: 'electrical',
    title: 'Electrical & Lighting',
    brand: 'RR Kabel • V-Guard • Philips',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3tR5A28Fhe8zxUYJ4ETpRzzb3Zx9_MOfM1UuJQuOdviwJ6Plfu9svog48xUZPzbvFcSc3dsmbuLoDF79Fo5v-IrkZZEmV3pQQNtjOJB2kuHxGiFOUTZRm1RCtbYZRiGEBSs_1j9sisleOqIFBUYRTptWZ_QSMzHxE4cWlogyw_fqSiWSbFuW4UJbcZa-XFlnEVTut-iFwbguriTc8qC2mK-Ct97KtUKbJywLYverZCwF6GOu5LPWHAQ',
    desc: 'House wiring cables, modular switches, sockets, LED tubelights, bulbs, PVC conduits & circuit breakers.'
  },
  {
    id: 'paints',
    category: 'paints',
    title: 'Paints & Wall Care',
    brand: 'Asian Paints • Berger • Dr. Fixit',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDI1FshlvaK3aLOmPfHMClVZM8onOPl3PQSLUQBV3woggYp8TJD7-kdgQn5Z72uYZbyvhPFwkNIBnfCGobhW6NfCNNyd_rE2A4eMWRhx2zmDq5SunzNOu_v0y0NkFonI87h-CKTAkxDwQPOHVZr7cX1TJedJvFGLkVXmYx1PRA1mMOUlyUkqTx7YtIGCYSD2hzMzOb78H0nwEDV5FwyYD2SzRiC-e6IMgxRc-hGhFQ7LT39ncxABtGY3g',
    desc: 'Interior and exterior wall emulsions, wall primers, enamel paint, waterproof coating, putty, rollers & brushes.'
  },
  {
    id: 'tools',
    category: 'tools',
    title: 'Tools & Machinery',
    brand: 'Bosch • Taparia • Stanley',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4P_3nz1EplhBGTubR67ZfA7e08SjKR2XRy1rPFo-PUJ1vwFxGpuSCYVqUdfrGvvytYa63dgehzshlCoTlPYT_YhFLXgMfMDmJ0ago1qAqzhZXJuf0unT17MI-bqlCK8EF35EhGGh0tHjX0oZXPuAt1kTBrPgwqS7vR8bdY6IVG3_OIcDbcHmB8H8pYIlFkGd1QeDveuPcpuOxyVEHFMnAu6k3H9jA1ZuqQZn5GrbQeHa_hoQ54Ub64g',
    desc: 'Hammer drills, angle grinders, spanner sets, claw hammers, pliers, screwdrivers & steel measuring tapes.'
  },
  {
    id: 'hardware',
    category: 'hardware',
    title: 'Hardware, Fittings & Spares',
    brand: 'Godrej • Dorset • Standard',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8lGTSJU6SNK4rd7NvWPNvY5jFvIQzGqKdxr3FydvVZpKp8tj6Py4xJLJF2XwpZUhJnBymzWiay44bDiPLPYLHT6OUDh9Roj8bXxVE7Lfg0Pw5cYFghVdrK7xF_oqNWeyiiZp2Wv1Hz59_bqtnd2ms8Lc5PAfuZvHhrCwEYReUQWh76-r2ANufc6FipWMsKuiqeLd5RdlI41daFlHcoJ-cSOBY1fTyWfQ73ugBo1i722-J_MDIUbzZzQ',
    desc: 'Door locks, handles, SS hinges, tower bolts, wood & drywall screws, nuts & bolts, wall plugs & garden hoses.'
  }
];

// App State
let activeCategory = 'all';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  setupEventListeners();
  setupParallaxEffects();
  setupScrollReveal();
  setupNavHighlighting();
  updateStoreOpeningStatus();
  setInterval(updateStoreOpeningStatus, 60000);
});

// Render Simplified Catalog Cards
function renderProducts() {
  const container = document.getElementById('productsContainer');
  if (!container) return;

  const filtered = CATALOG_ITEMS.filter(item => {
    return (activeCategory === 'all') || (item.category === activeCategory);
  });

  container.innerHTML = filtered.map(item => `
    <article class="product-card reveal-item" id="card-${item.id}">
      <div>
        <div class="card-img-box">
          <img src="${item.image}" alt="${item.title} - ${item.brand} at CP Hardware Velliparamba, Kozhikode" loading="lazy" width="400" height="250" />
        </div>
        
        <div class="card-body">
          <span class="card-brand">${item.brand}</span>
          <h3 class="card-title font-headline">${item.title}</h3>
          <p class="card-desc">${item.desc}</p>
        </div>
      </div>

      <div class="card-footer">
        <a href="https://wa.me/919995369708?text=${encodeURIComponent('Hello CP Hardware Velliparamba, I would like to check availability and rates for: ' + item.title)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm btn-full" aria-label="Inquire about ${item.title} on WhatsApp">
          <span class="material-symbols-outlined" style="font-size: 16px;">chat</span>
          <span>Ask on WhatsApp</span>
        </a>
      </div>
    </article>
  `).join('');

  // Re-observe newly rendered cards for reveal
  setupScrollReveal();
}

// Setup Event Listeners
function setupEventListeners() {
  const categoryTabs = document.querySelectorAll('.cat-tab');
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      categoryTabs.forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      activeCategory = e.target.dataset.category;
      renderProducts();
    });
  });
}

// Parallax Effects Engine (Scroll & Mouse)
function setupParallaxEffects() {
  const heroImageWrapper = document.querySelector('.hero-image-wrapper');
  const parallaxFloatingBadges = document.querySelectorAll('[data-parallax-speed]');

  // Scroll Parallax via requestAnimationFrame
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;

        // Subtle glide on hero photo
        if (heroImageWrapper && scrollY < 800) {
          heroImageWrapper.style.transform = `translate3d(0, ${scrollY * 0.08}px, 0)`;
        }

        // Floating chips parallax
        parallaxFloatingBadges.forEach(badge => {
          const speed = parseFloat(badge.dataset.parallaxSpeed) || 0.1;
          badge.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
        });

        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // 3D Card Hover Tilt on Hero Photo (Desktop only)
  if (heroImageWrapper && window.matchMedia('(hover: hover) and (min-width: 1024px)').matches) {
    heroImageWrapper.addEventListener('mousemove', (e) => {
      const rect = heroImageWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      heroImageWrapper.style.transform = `translate3d(0, ${scrollY * 0.08}px, 0) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    heroImageWrapper.addEventListener('mouseleave', () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      heroImageWrapper.style.transform = `translate3d(0, ${scrollY * 0.08}px, 0) perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    });
  }
}

// Scroll-triggered Reveal Animations
function setupScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-item:not(.revealed)');
  if (!revealElements.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if no IntersectionObserver
    revealElements.forEach(el => el.classList.add('revealed'));
  }
}

// Active Nav Link Highlighting on Scroll
function setupNavHighlighting() {
  const sections = document.querySelectorAll('section[id], main[id]');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPosition = window.pageYOffset + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    if (currentId) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    }
  }, { passive: true });
}

// Custom Inquiry Form Handler
function handleQuoteSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('userName').value;
  const phone = document.getElementById('userPhone').value;
  const category = document.getElementById('categoryInterest').value;
  const items = document.getElementById('itemsList').value;

  const text = "Hello CP Hardware Velliparamba,%0A%0A" +
               "*Name:* " + encodeURIComponent(name) + "%0A" +
               "*Mobile:* " + encodeURIComponent(phone) + "%0A" +
               "*Category:* " + encodeURIComponent(category) + "%0A%0A" +
               "*Items Required / Inquiry:*%0A" + encodeURIComponent(items);

  const url = "https://wa.me/919995369708?text=" + text;
  window.open(url, '_blank');
}

// Real-Time Store Status (Mon-Sat 7:30 AM - 8:00 PM IST)
function updateStoreOpeningStatus() {
  const badge = document.getElementById('liveStoreStatus');
  if (!badge) return;

  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const istTime = new Date(utc + (3600000 * 5.5)); // IST = UTC + 5:30

  const day = istTime.getDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat
  const hour = istTime.getHours();
  const minute = istTime.getMinutes();
  const totalMinutes = hour * 60 + minute;

  // Open 7:30 AM (450 mins) to 8:00 PM (1200 mins), Mon-Sat (1 to 6)
  const isSunday = (day === 0);
  const isOpenHours = (totalMinutes >= 450 && totalMinutes < 1200);

  if (!isSunday && isOpenHours) {
    badge.innerHTML = `
      <span class="pulse-dot open"></span>
      <span style="font-weight: 700; text-transform: uppercase; color: #166534;">STORE OPEN NOW (7:30 AM - 8:00 PM)</span>
    `;
  } else if (isSunday) {
    badge.innerHTML = `
      <span class="pulse-dot"></span>
      <span style="font-weight: 700; text-transform: uppercase; color: #991b1b;">SUNDAY CLOSED • WHATSAPP INQUIRIES ACTIVE</span>
    `;
  } else {
    badge.innerHTML = `
      <span class="pulse-dot"></span>
      <span style="font-weight: 700; text-transform: uppercase; color: #991b1b;">STORE CLOSED NOW • OPENS 7:30 AM</span>
    `;
  }
}
