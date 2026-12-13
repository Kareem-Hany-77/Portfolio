document.addEventListener('DOMContentLoaded', () => {

  const root = document.documentElement;
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  // ==========================================
  // 1. ARABIC TRANSLATIONS (English text lives in the HTML)
  // ==========================================
  const AR = {
    'name': 'كريم هاني',
    'nav.home': 'الرئيسية', 'nav.about': 'نبذة عني', 'nav.education': 'التعليم',
    'nav.credentials': 'الشهادات', 'nav.skills': 'المهارات', 'nav.experience': 'الخبرات',
    'nav.services': 'الخدمات', 'nav.projects': 'المشاريع', 'nav.achievements': 'الإنجازات',
    'nav.testimonials': 'آراء وتوصيات', 'nav.contact': 'تواصل معي',

    'hero.badge': 'أهلاً بك في عالمي',
    'hero.hi': 'مرحباً، أنا',
    'hero.a': '',
    'hero.desc': 'أبتكر عند تقاطع Flutter والذكاء الاصطناعي، وأمزج دقة الكود النظيف مع الإبداع الهندسي لبناء تطبيقات سريعة وجميلة تعمل على جميع المنصات.',
    'btn.work': 'شاهد أعمالي',
    'btn.cv': 'تحميل السيرة الذاتية',

    'about.title': 'نبذة عني',
    'about.p1': 'أحوّل الأفكار وتصاميم التطبيقات إلى برمجيات موبايل متقنة وجاهزة للإنتاج.',
    'about.p2': 'مطوّر Flutter وطالب ذكاء اصطناعي، متخصص في تطبيقات الموبايل متعددة المنصات والواجهات النظيفة المتجاوبة والمنطق البرمجي المتين خلفها، من ربط الـ API وإدارة الحالة إلى حل المشكلات الخوارزمية.',
    'about.p3': 'ميزتي: أبني أساسي على تعلّم عملي وموثّق، يجمع بين التدريب العملي على Flutter وDart في مبادرة DEPI، ودراسة علوم الحاسب والذكاء الاصطناعي في جامعة الفيوم، وكورسات معتمدة في Flutter وGit وتصميم Figma من Simplilearn وGoogle على Coursera.',
    'about.degree': 'الدرجة العلمية',
    'about.degreeV': 'بكالوريوس علوم الحاسب والذكاء الاصطناعي',
    'about.uni': 'الجامعة',
    'about.uniV': 'جامعة الفيوم',
    'about.loc': 'الموقع',
    'about.locV': 'الفيوم، مصر',
    'about.lang': 'اللغات',
    'about.langV': 'العربية (اللغة الأم)، الإنجليزية (B2)',

    'edu.title': 'التعليم',
    'edu.degree': 'بكالوريوس علوم الحاسب والذكاء الاصطناعي',
    'edu.desc': 'دراسة أساسيات الحوسبة والذكاء الاصطناعي، وتشمل البرمجة وهياكل البيانات والخوارزميات والتصميم كائني التوجه والأنظمة الذكية.',
    'edu.ai': 'الذكاء الاصطناعي',

    'cert.title': 'الشهادات والاعتمادات',
    'cert.depiRole': 'مطوّر تطبيقات موبايل',
    'cert.depi': 'تدريب حكومي شامل يركّز على بناء تطبيقات موبايل جاهزة للإنتاج باستخدام Flutter وDart.',
    'cert.git': 'تقنيات متقدمة في التحكم بالإصدارات، واستراتيجيات الفروع، وإعادة الأساس (Rebase)، وحل تعارضات الدمج، وسير العمل التعاوني على GitHub.',
    'cert.flutter': 'إتقان أساسيات تطبيقات الموبايل متعددة المنصات، وبناء شجرة الـ Widgets، وإدارة الحالة، والتنقل الأساسي في الواجهات.',
    'cert.figma': 'تعلّم تصميم الهياكل الأولية (Wireframes) والنماذج التفاعلية ومفاهيم التصميم المرتكز على المستخدم وتسليم التصميم للمطورين.',
    'cert.wp': 'تعلّم بنية المواقع وإدارة أنظمة المحتوى وتخصيص القوالب ودمج الإضافات.',
    'cert.canva': 'تدريب على تصميم عروض مرئية احترافية وإلقاء خطابات تقنية بثقة وفعالية.',
    'cert.comm': 'التركيز على الاستماع الفعّال وديناميكيات العمل الجماعي والكتابة المهنية وحل المشكلات في بيئة العمل.',

    'skills.title': 'المهارات والخبرات',
    'skills.mobile': 'تطوير تطبيقات الموبايل',
    'skills.prog': 'البرمجة واللغات',
    'skills.core': 'أساسيات علوم الحاسب',
    'skills.tools': 'أدوات المطوّر',
    'sk.responsive': 'واجهات متجاوبة',
    'sk.api': 'ربط الـ API',
    'sk.state': 'إدارة الحالة',
    'sk.oop': 'البرمجة كائنية التوجه (OOP)',
    'sk.ds': 'هياكل البيانات',
    'sk.algo': 'الخوارزميات',
    'sk.problem': 'حل المشكلات',
    'sk.minimax': 'خوارزمية Minimax',

    'exp.title': 'الخبرات والتدريب',
    'exp.role': 'مطوّر تطبيقات موبايل (متدرب)',
    'exp.date': 'يوليو 2026 – الآن',
    'exp.desc': 'اكتسبت خبرة عملية في تطوير تطبيقات الموبايل متعددة المنصات باستخدام Flutter وDart، وبناء واجهات متجاوبة وربط الـ API وإدارة الحالة بكفاءة.',

    'srv.title': 'الخدمات',
    'srv.1t': 'تطبيقات Flutter للموبايل',
    'srv.1d': 'تطبيقات أندرويد وiOS متعددة المنصات باستخدام Flutter وDart بواجهات نظيفة ومتجاوبة.',
    'srv.2t': 'تصميم واجهات وتجربة المستخدم',
    'srv.2d': 'تصميم هياكل أولية ونماذج تفاعلية في Figma جاهزة لتسليمها للمطورين.',
    'srv.3t': 'مواقع الواجهة الأمامية',
    'srv.3d': 'مواقع متجاوبة وجذابة باستخدام HTML وCSS، من الصفحات التعريفية إلى المشاريع الكبيرة.',
    'srv.4t': 'الخوارزميات ومنطق الألعاب',
    'srv.4d': 'حل المشكلات بلغتي C++ وPython، بما في ذلك ألعاب الذكاء الاصطناعي بخوارزمية Minimax.',

    'proj.title': 'أعمالي ومشاريعي',
    'proj.1': 'تطبيق لتعلّم المفردات الإسبانية مبني بـ Flutter، مع تصنيف الكلمات في فئات.',
    'proj.2': 'نظام إدارة طلاب يعمل من سطر الأوامر باستخدام Dart ومفاهيم OOP.',
    'proj.3': 'مشروع واجهة أمامية كبير لعرض وتنظيم وصفات الطعام.',
    'proj.4': 'تطبيق لتشفير النصوص وتحويلها إلى صيغة مرمّزة.',
    'proj.5': 'لعبة سباق تفاعلية باستخدام Python ومنطق الألعاب.',
    'proj.6': 'لعبة إكس-أو بذكاء اصطناعي باستخدام خوارزمية Minimax.',

    'ach.title': 'الإنجازات',
    'ach.1': 'مشاريع مكتملة',
    'ach.2': 'شهادات تم الحصول عليها',
    'ach.3': 'الانضمام لمبادرة رواد مصر الرقمية',
    'ach.4': 'بناء ذكاء اصطناعي للعبة بخوارزمية Minimax',

    'testi.title': 'آراء وتوصيات',
    'testi.1': 'كريم يتعلّم بسرعة ويلتزم دائماً بما يبدأه. تطبيقات Flutter التي يبنيها نظيفة ومنظمة، ويتطور كل أسبوع.',
    'testi.n1': 'مرشد التدريب',
    'testi.r1': 'مبادرة رواد مصر الرقمية (DEPI)',
    'testi.2': 'زميل رائع في العمل. يشرح أفكاره بوضوح، ويساعد الآخرين عندما يتعثرون، ويسلّم في الموعد.',
    'testi.n2': 'زميل دراسة',
    'testi.r2': 'جامعة الفيوم',
    'testi.3': 'مشاريعه تُظهر فضولاً حقيقياً، من ذكاء Minimax للألعاب إلى تطبيقات الموبايل. يحوّل الأفكار إلى برمجيات تعمل.',
    'testi.n3': 'شريك في مشروع',
    'testi.r3': 'مشاريع برمجية',

    'contact.title': 'تواصل معي',
    'contact.email': 'البريد الإلكتروني',
    'contact.phone': 'الهاتف',
    'contact.wa': 'واتساب',
    'contact.chat': 'تحدث معي',
    'contact.li': 'لينكدإن',
    'footer.find': 'تجدني على منصات العمل الحر',
    'footer.rights': 'جميع الحقوق محفوظة.'
  };

  const PHRASES = {
    en: ['Flutter Developer', 'Mobile App Engineer', 'CS & AI Student', 'Problem Solver'],
    ar: ['مطوّر Flutter', 'مهندس تطبيقات موبايل', 'طالب علوم حاسب وذكاء اصطناعي', 'محب لحل المشكلات']
  };

  // ==========================================
  // 2. TYPING EFFECT (state shared with language switch)
  // ==========================================
  const typingElement = document.querySelector('.typing-text');
  let phrases = PHRASES.en;
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimer = null;

  const typeEffect = () => {
    const currentPhrase = phrases[phraseIndex];
    let delay;

    if (isDeleting) {
      charIndex--;
      delay = 50;
    } else {
      charIndex++;
      delay = 100;
    }
    typingElement.textContent = currentPhrase.substring(0, charIndex);

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      delay = 1800;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }
    typingTimer = setTimeout(typeEffect, delay);
  };

  const restartTyping = () => {
    if (!typingElement) return;
    clearTimeout(typingTimer);
    phraseIndex = 0;
    charIndex = 0;
    isDeleting = false;
    typingElement.textContent = '';
    typeEffect();
  };

  // ==========================================
  // 3. LANGUAGE SWITCH (EN / AR + RTL)
  // ==========================================
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  let currentLang = 'en';

  const applyLang = (lang) => {
    currentLang = lang;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-i18n]').forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.textContent.trim();
      const key = el.dataset.i18n;
      el.textContent = (lang === 'ar' && key in AR) ? AR[key] : el.dataset.en;
    });

    if (langLabel) langLabel.textContent = lang === 'ar' ? 'AR' : 'EN';
    phrases = PHRASES[lang];
    restartTyping();
    store.set('lang', lang);
  };

  if (langToggle) {
    langToggle.addEventListener('click', () => applyLang(currentLang === 'en' ? 'ar' : 'en'));
  }

  // ==========================================
  // 4. DARK / LIGHT MODE
  // ==========================================
  const themeToggle = document.getElementById('themeToggle');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      const icon = themeToggle.querySelector('i');
      // Sun = "switch to light", Moon = "switch to dark"
      icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
    store.set('theme', theme);
  };

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  // ==========================================
  // 5. MOBILE NAVIGATION TOGGLE
  // ==========================================
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navItems = document.querySelectorAll('#navMenu a');

  if (menuToggle && navMenu) {
    const setIcon = (open) => {
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars', !open);
        icon.classList.toggle('fa-xmark', open);
      }
    };

    menuToggle.addEventListener('click', () => {
      setIcon(navMenu.classList.toggle('active'));
    });

    navItems.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        setIcon(false);
      });
    });
  }

  // ==========================================
  // 6. ACTIVE NAVBAR LINK ON SCROLL
  // ==========================================
  const sections = document.querySelectorAll('section[id]');

  const highlightNavOnScroll = () => {
    const scrollY = window.scrollY;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (activeLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          activeLink.classList.add('active');
        } else {
          activeLink.classList.remove('active');
        }
      }
    });
  };

  window.addEventListener('scroll', highlightNavOnScroll);

  // ==========================================
  // 7. SCROLL REVEAL ANIMATION (INTERSECTION OBSERVER)
  // ==========================================
  const animateOnScrollElements = document.querySelectorAll(
    '.info-card, .skill-category, .timeline-item, .project-card, .contact-card, .service-card, .achv-card, .testi-card'
  );

  animateOnScrollElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  });

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        observer.unobserve(el);
        // Hand control back to the stylesheet so hover effects work after the reveal
        setTimeout(() => {
          el.style.opacity = '';
          el.style.transform = '';
          el.style.transition = '';
        }, 700);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  animateOnScrollElements.forEach(el => scrollObserver.observe(el));

  // ==========================================
  // 8. INIT (restore saved preferences)
  // ==========================================
  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  applyLang(store.get('lang') === 'ar' ? 'ar' : 'en');
  highlightNavOnScroll();

});