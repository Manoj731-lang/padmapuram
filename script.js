/**
 * Padmapuram Village Portal - JavaScript Interactivity
 * Supporting English & Telugu language switching, dynamic photo gallery,
 * local photo submission modal, lightboxes, and smooth animations.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Current language state ('en' or 'te')
  let currentLang = 'en';

  // Bi-lingual Dictionary
  const translations = {
    en: {
      navHome: "Home",
      navAbout: "About Village",
      navAgri: "Agriculture",
      navLandmarks: "Landmarks",
      navGallery: "Photo Gallery",
      navPanchayat: "Gram Panchayat",
      navContact: "Contact & Helplines",
      heroBadge: "Veligandla Mandal • Prakasam District • Andhra Pradesh",
      heroTitle: "Welcome to <span>Padmapuram</span> Village",
      heroSubtitle: "A peaceful rural paradise of fertile agricultural fields, sacred culture, and warm community harmony in Veligandla Mandal.",
      btnExplore: "Explore Village",
      btnGallery: "View Photo Gallery",
      statPop: "Estimated Population",
      statPin: "Postal PIN Code",
      statMandal: "Veligandla Mandal",
      statConstituency: "Kanigiri Assembly",
      aboutBadge: "VILLAGE OVERVIEW",
      aboutTitle: "Heart of Veligandla Mandal Heritage",
      aboutDesc1: "Padmapuram is a scenic village locality in the Veligandla Mandal of Prakasam district, Andhra Pradesh (PIN 523224). Surrounded by rolling hills, palm groves, and rich paddy fields, the village represents the finest traditions of rural Andhra life.",
      aboutDesc2: "Known for its dedicated agrarian community, local Sri Rama temple festivals, clean water tanks, and warm hospitality, Padmapuram is a model village committed to sustainable farming and village development.",
      agriBadge: "RURAL ECONOMY",
      agriTitle: "Agriculture & Water Resources",
      landmarksBadge: "LOCAL HERITAGE",
      landmarksTitle: "Padmapuram Landmarks",
      galleryBadge: "VILLAGE ALBUM",
      galleryTitle: "Photos of Padmapuram Village",
      btnUploadPhoto: "+ Submit Village Photo",
      panchayatBadge: "ADMINISTRATION",
      panchayatTitle: "Gram Panchayat & Community Services",
      contactBadge: "HELP & INQUIRIES",
      contactTitle: "Village Directory & Contact Us",
      submitBtn: "Send Message to Panchayat",
      toastSuccess: "Thank you! Your message has been sent to Padmapuram Village Panchayat.",
      photoSubmitSuccess: "Photo submitted successfully! It has been added to the Padmapuram Village Gallery."
    },
    te: {
      navHome: "ముఖ్య పుట (Home)",
      navAbout: "మా గ్రామం గురించి",
      navAgri: "వ్యవసాయం & పరిశ్రమ",
      navLandmarks: "ప్రసిద్ధ ప్రాంతాలు",
      navGallery: "ఫోటో గ్యాలరీ",
      navPanchayat: "గ్రామ పంచాయతీ",
      navContact: "సంప్రదించండి & సేవలు",
      heroBadge: "వెలిగండ్ల మండలం • ప్రకాశం జిల్లా • ఆంధ్రప్రదేశ్",
      heroTitle: "పద్మాపురం గ్రామానికి <span>స్వాగతం</span>",
      heroSubtitle: "వెలిగండ్ల మండలంలోని పచ్చని పొలాలు, సంస్కృతి, మరియు పవిత్ర శ్రీరామ ఆలయ ప్రాశస్త్యం కలిగిన అందమైన పల్లెటూరు.",
      btnExplore: "గ్రామాన్ని దర్శించండి",
      btnGallery: "ఫోటో గ్యాలరీ చూడండి",
      statPop: "సుమారు జనాభా",
      statPin: "పిన్ కోడ్ (PIN)",
      statMandal: "వెలిగండ్ల మండలం",
      statConstituency: "కనిగిరి నియోజకవర్గం",
      aboutBadge: "గ్రామ సమాచారం",
      aboutTitle: "వెలిగండ్ల మండలంలో పద్మాపురం విశిష్టత",
      aboutDesc1: "ప్రకాశం జిల్లా వెలిగండ్ల మండల పరిధిలో ఉన్న పద్మాపురం (పిన్: 523224) ఒక ప్రశాంతమైన మరియు రమణీయమైన గ్రామం. పచ్చని వరి పొలాలు, తాటి తోటలు, చెరువులతో ఈ ఊరు నిండి ఉంది.",
      aboutDesc2: "వ్యవసాయం ప్రధాన ఆధారంగా ఉన్న మన గ్రామంలో శ్రీరామ నవమి వేడుకలు, సంక్రాంతి పండుగలు ఘనంగా జరుగుతాయి.",
      agriBadge: "గ్రామీణ ఆర్థికం",
      agriTitle: "వ్యవసాయం & నీటి వనరులు",
      landmarksBadge: "స్థానిక సంస్కృతి",
      landmarksTitle: "పద్మాపురం ముఖ్య ప్రదేశాలు",
      galleryBadge: "గ్రామ ఆల్బమ్",
      galleryTitle: "పద్మాపురం గ్రామ ఫోటోలు",
      btnUploadPhoto: "+ ఫోటో సమర్పించండి",
      panchayatBadge: "పరిపాలన",
      panchayatTitle: "గ్రామ పంచాయతీ & సేవలు",
      contactBadge: "సహాయం",
      contactTitle: "గ్రామ సమాచారం & సంప్రదింపులు",
      submitBtn: "పంచాయతీకి సందేశం పంపండి",
      toastSuccess: "ధన్యవాదాలు! మీ సందేశం పద్మాపురం గ్రామ పంచాయతీకి చేరింది.",
      photoSubmitSuccess: "ఫోటో విజయవంతంగా సమర్పించబడింది! గ్యాలరీలో చేర్చబడింది."
    }
  };

  // Language Switcher Functionality
  const langToggleBtn = document.getElementById('langToggleBtn');
  const langLabel = document.getElementById('langLabel');

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'te' : 'en';
      langLabel.textContent = currentLang === 'en' ? 'తెలుగు' : 'English';
      applyLanguage(currentLang);
    });
  }

  function applyLanguage(lang) {
    const elements = document.querySelectorAll('[data-lang-key]');
    elements.forEach(el => {
      const key = el.getAttribute('data-lang-key');
      if (translations[lang] && translations[lang][key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = translations[lang][key];
        } else {
          el.innerHTML = translations[lang][key];
        }
      }
    });
  }

  // Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });

    // Close menu when clicking nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // Gallery Filter Functionality
  const tabBtns = document.querySelectorAll('.tab-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          item.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox Modal Viewer
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  if (galleryItems.length > 0 && lightboxModal) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('.gallery-title');
        if (img && lightboxImg) {
          lightboxImg.src = img.src;
          lightboxCaption.textContent = title ? title.textContent : 'Padmapuram Village Photo';
          lightboxModal.classList.add('active');
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
      });
    }

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });
  }

  // Photo Upload Submission Modal
  const uploadModal = document.getElementById('uploadModal');
  const btnOpenUpload = document.getElementById('btnOpenUpload');
  const modalClose = document.getElementById('modalClose');
  const photoUploadForm = document.getElementById('photoUploadForm');
  const galleryGrid = document.getElementById('galleryGrid');

  if (btnOpenUpload && uploadModal) {
    btnOpenUpload.addEventListener('click', () => {
      uploadModal.classList.add('active');
    });

    if (modalClose) {
      modalClose.addEventListener('click', () => {
        uploadModal.classList.remove('active');
      });
    }

    uploadModal.addEventListener('click', (e) => {
      if (e.target === uploadModal) {
        uploadModal.classList.remove('active');
      }
    });
  }

  if (photoUploadForm && galleryGrid) {
    photoUploadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleInput = document.getElementById('photoTitle');
      const categorySelect = document.getElementById('photoCategory');
      const fileInput = document.getElementById('photoFile');

      const title = titleInput.value || 'Padmapuram Village Photo';
      const category = categorySelect.value || 'landscape';

      // Create new gallery item with default fallback or file URL
      let imgSrc = 'assets/images/padmapuram_fields_farming.jpg';
      if (fileInput && fileInput.files && fileInput.files[0]) {
        imgSrc = URL.createObjectURL(fileInput.files[0]);
      }

      const newItem = document.createElement('div');
      newItem.className = 'gallery-item';
      newItem.setAttribute('data-category', category);
      newItem.innerHTML = `
        <img src="${imgSrc}" alt="${title}">
        <div class="gallery-overlay">
          <span class="gallery-cat">${category}</span>
          <div class="gallery-title">${title}</div>
        </div>
      `;

      // Attach click to open lightbox
      newItem.addEventListener('click', () => {
        if (lightboxImg && lightboxCaption && lightboxModal) {
          lightboxImg.src = imgSrc;
          lightboxCaption.textContent = title;
          lightboxModal.classList.add('active');
        }
      });

      galleryGrid.prepend(newItem);

      // Reset form & close modal
      photoUploadForm.reset();
      uploadModal.classList.remove('active');

      showToast(translations[currentLang].photoSubmitSuccess || "Photo added successfully!");
    });
  }

  // Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast(translations[currentLang].toastSuccess || "Message sent successfully!");
      contactForm.reset();
    });
  }

  // Toast Notification Helper
  function showToast(message) {
    let toast = document.getElementById('toastNotification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toastNotification';
      toast.className = 'toast-notification';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fas fa-check-circle" style="color:#D4AF37;"></i> <span>${message}</span>`;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

  // Scroll Header Shadow
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 6px 20px rgba(13, 75, 52, 0.15)';
      } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
      }
    }
  });
});
