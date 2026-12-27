/* ==========================================================================
   منصة دكتور مصطفى للبحث العلمي — Dr. Mustafa Research Hub
   Local-Only Vanilla JavaScript Application (No External Dependencies)
   ========================================================================== */

'use strict';

(function () {
  /* ------------------------------------------------------------------------
     Constants & Storage Keys
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    theme: 'academic_hub_v1_theme',
    tools: 'academic_hub_v1_tools',
    studies: 'academic_hub_v1_studies',
    glossary: 'academic_hub_v1_glossary',
    schemaVersion: 'academic_hub_v1_version'
  };

  const CATEGORY_LABELS = {
    databases: 'قواعد البيانات',
    ai: 'الذكاء الاصطناعي البحثي',
    references: 'إدارة المراجع',
    stats: 'التحليل الإحصائي والاستلال'
  };

  const CATEGORY_BADGES = {
    databases: 'badge-primary',
    ai: 'badge-indigo',
    references: 'badge-local',
    stats: 'badge-amber'
  };

  /* ------------------------------------------------------------------------
     Default Official Tools Directory (Real Verified Tools Only)
     ------------------------------------------------------------------------ */
  const DEFAULT_TOOLS = [
    // Arabic & Foreign Databases
    { id: 't-ekb', name: 'بنك المعرفة المصري (EKB)', category: 'databases', url: 'https://www.ekb.eg/ar', desc: 'أكبر بوابة معرفية عربية تتيح الوصول المجاني لعشرات قواعد البيانات العالمية والعربية للباحثين والطلاب.', pinned: true },
    { id: 't-mandumah', name: 'دار المنظومة', category: 'databases', url: 'https://search.mandumah.com/', desc: 'قواعد بيانات عربية متخصصة في الدوريات العلمية والرسائل الجامعية بمجالات التربية والاقتصاد والعلوم الإنسانية.', pinned: true },
    { id: 't-shamaa', name: 'قاعدة بيانات شمعة (Shamaa)', category: 'databases', url: 'https://search.shamaa.org/', desc: 'شبكة المعلومات العربية التربوية لجمع وفهرسة الأبحاث والمقالات والرسائل التربوية العربية.', pinned: false },
    { id: 't-almanhal', name: 'المنهل (Al Manhal)', category: 'databases', url: 'https://platform.almanhal.com/', desc: 'منصة إلكترونية للكتب والدوريات والرسائل الجامعية المحكّمة باللغة العربية.', pinned: false },
    { id: 't-gscholar', name: 'Google Scholar (الباحث العلمي)', category: 'databases', url: 'https://scholar.google.com/', desc: 'محرك بحث أكاديمي شامل لفهرسة الأوراق العلمية والكتب والرسائل الجامعية وتتبع الاقتباسات.', pinned: true },
    { id: 't-pubmed', name: 'PubMed', category: 'databases', url: 'https://pubmed.ncbi.nlm.nih.gov/', desc: 'القاعدة المرجعية الأولى للأبحاث الطبية والحيوية وعلوم الصحة من المكتبة الوطنية الأمريكية للطب.', pinned: false },
    { id: 't-semantic', name: 'Semantic Scholar', category: 'databases', url: 'https://www.semanticscholar.org/', desc: 'محرك بحث علمي مدعوم بالذكاء الاصطناعي لاكتشاف الأوراق الأكثر تأثيرًا وتحليل الاقتباسات.', pinned: false },
    { id: 't-sciencedirect', name: 'ScienceDirect', category: 'databases', url: 'https://www.sciencedirect.com/', desc: 'منصة Elsevier للوصول إلى آلاف المجلات العلمية المحكّمة والكتب الأكاديمية.', pinned: false },
    { id: 't-researchgate', name: 'ResearchGate', category: 'databases', url: 'https://www.researchgate.net/', desc: 'شبكة تواصل أكاديمية للباحثين لمشاركة الأبحاث وطلب النسخ الكاملة ومتابعة التطورات.', pinned: false },
    { id: 't-eric', name: 'ERIC', category: 'databases', url: 'https://eric.ed.gov/', desc: 'مكتبة رقمية شاملة ومفتوحة لأبحاث ومصادر علوم التربية والتعليم.', pinned: false },
    { id: 't-openalex', name: 'OpenAlex', category: 'databases', url: 'https://openalex.org/', desc: 'فهرس علمي مفتوح وضخم يضم مئات الملايين من الأعمال البحثية والباحثين والمؤسسات.', pinned: false },

    // AI Research Tools (exact requested set)
    { id: 't-elicit', name: 'Elicit', category: 'ai', url: 'https://elicit.com/', desc: 'مساعد بحثي بالذكاء الاصطناعي لتلخيص الأوراق العلمية واستخراج النتائج والمنهجيات في جداول منظمة.', pinned: true },
    { id: 't-consensus', name: 'Consensus', category: 'ai', url: 'https://consensus.app/', desc: 'محرك بحث علمي يجيب على أسئلتك البحثية مباشرةً من نتائج الدراسات المحكّمة مع مؤشر توافق الأدلة.', pinned: false },
    { id: 't-connected', name: 'Connected Papers', category: 'ai', url: 'https://www.connectedpapers.com/', desc: 'أداة مرئية لإنشاء خرائط بيانية تربط الأوراق البحثية المتشابهة وتكشف الدراسات التأسيسية والحديثة.', pinned: false },
    { id: 't-scite', name: 'Scite', category: 'ai', url: 'https://scite.ai/', desc: 'تحليل الاقتباسات الذكي لبيان ما إذا كانت الدراسة قد دُعمت أو نوقشت أو نُقضت في أبحاث لاحقة.', pinned: false },
    { id: 't-rabbit', name: 'ResearchRabbit', category: 'ai', url: 'https://www.researchrabbit.ai/', desc: 'أداة مجانية لاستكشاف شبكات الأوراق والمؤلفين وبناء مجموعات بحثية متزامنة مع Zotero.', pinned: false },

    // Reference Managers
    { id: 't-zotero', name: 'Zotero', category: 'references', url: 'https://www.zotero.org/', desc: 'برنامج مجاني مفتوح المصدر لجمع وتنظيم المراجع وتوليد التوثيق التلقائي داخل Word وGoogle Docs.', pinned: true },
    { id: 't-mendeley', name: 'Mendeley', category: 'references', url: 'https://www.mendeley.com/', desc: 'مدير مراجع وقارئ PDF أكاديمي مع مزامنة سحابية وإضافة مباشرة لبرامج تحرير النصوص.', pinned: false },

    // Statistical Analysis & Plagiarism Checking
    { id: 't-spss', name: 'IBM SPSS Statistics', category: 'stats', url: 'https://www.ibm.com/products/spss-statistics', desc: 'البرنامج الإحصائي الأكثر استخدامًا في العلوم الاجتماعية والإنسانية لتحليل البيانات واختبار الفرضيات.', pinned: false },
    { id: 't-jasp', name: 'JASP', category: 'stats', url: 'https://jasp-stats.org/', desc: 'بديل إحصائي مجاني ومفتوح المصدر سهل الاستخدام يدعم التحليلات الكلاسيكية والبيزية.', pinned: false },
    { id: 't-turnitin', name: 'Turnitin', category: 'stats', url: 'https://www.turnitin.com/', desc: 'الأداة الأكاديمية المعتمدة لفحص نسبة التشابه والاستلال العلمي وضمان النزاهة البحثية.', pinned: false }
  ];

  /* ------------------------------------------------------------------------
     Clearly Labeled Illustrative Placeholders (NO Fake Studies/Citations)
     ------------------------------------------------------------------------ */
  const DEMO_STUDIES = [
    {
      id: 'demo-study-ar',
      title: '[مثال توضيحي] عنوان دراسة عربية افتراضية لمعاينة شكل الجدول',
      author: '[مثال توضيحي] اسم الباحث',
      year: '2025',
      lang: 'ar',
      link: '',
      apa: '[مثال توضيحي] اسم الباحث. (2025). عنوان الدراسة العربية الافتراضية. اسم المجلة العلمية، 1(1)، 1-15.',
      apaHtml: '[مثال توضيحي] اسم الباحث. (2025). عنوان الدراسة العربية الافتراضية. <em>اسم المجلة العلمية</em>، <em>1</em>(1)، 1-15.',
      notes: 'هذا صف توضيحي فقط لتجربة البحث والفلترة والتصدير إلى Excel. يمكنك حذفه بضغطة زر من أعلى الخزنة.',
      project: 'مثال توضيحي, تجربة الواجهة',
      isDemo: true
    },
    {
      id: 'demo-study-en',
      title: '[مثال توضيحي] Sample Placeholder English Study Entry',
      author: '[مثال توضيحي] Author, A.',
      year: '2024',
      lang: 'en',
      link: '',
      apa: '[مثال توضيحي] Author, A. (2024). Sample placeholder English study entry. Placeholder Journal Name, 1(1), 1–10.',
      apaHtml: '[مثال توضيحي] Author, A. (2024). Sample placeholder English study entry. <em>Placeholder Journal Name</em>, <em>1</em>(1), 1–10.',
      notes: 'Placeholder row only to preview bilingual layout. Delete all demo entries anytime with one click.',
      project: 'مثال توضيحي, English Sample',
      isDemo: true
    }
  ];

  const DEMO_GLOSSARY = [
    {
      id: 'demo-term-1',
      ar: '[مثال توضيحي] التعلم النشط',
      en: 'Active Learning',
      synonyms: 'التعلم التفاعلي, student-centered learning, participatory learning',
      isDemo: true
    },
    {
      id: 'demo-term-2',
      ar: '[مثال توضيحي] التحول الرقمي',
      en: 'Digital Transformation',
      synonyms: 'الرقمنة, digitalization, digital adoption',
      isDemo: true
    }
  ];

  /* ------------------------------------------------------------------------
     Unified Search Sources Definition
     ------------------------------------------------------------------------ */
  const SEARCH_SOURCES = {
    arabic: [
      {
        id: 'ekb',
        name: 'بنك المعرفة المصري (EKB)',
        sub: 'ينسخ البحث ويفتح البوابة',
        copyOnlyNotice: true,
        buildUrl: () => 'https://www.ekb.eg/ar'
      },
      {
        id: 'mandumah',
        name: 'دار المنظومة',
        sub: 'دوريات ورسائل عربية',
        buildUrl: (ctx) => `https://search.mandumah.com/Search/Results?lookfor=${encodeURIComponent(ctx.query)}&type=AllFields`
      },
      {
        id: 'shamaa',
        name: 'قاعدة بيانات شمعة',
        sub: 'أبحاث تربوية عربية',
        buildUrl: (ctx) => `https://search.shamaa.org/home?page=Search&SearchValueTBX=${encodeURIComponent(ctx.query)}&SearchTypeDDL=All`
      },
      {
        id: 'almanhal',
        name: 'المنهل (Al Manhal)',
        sub: 'ينسخ البحث ويفتح المنصة',
        copyOnlyNotice: true,
        buildUrl: (ctx) => `https://platform.almanhal.com/Search/Result?q=${encodeURIComponent(ctx.query)}`
      },
      {
        id: 'scholar-ar',
        name: 'الباحث العلمي (عربي)',
        sub: 'Google Scholar AR',
        buildUrl: (ctx) => {
          const q = ctx.pdf ? `${ctx.query} filetype:pdf` : ctx.query;
          const params = new URLSearchParams({ hl: 'ar', q });
          if (ctx.yearFrom) params.set('as_ylo', ctx.yearFrom);
          if (ctx.yearTo) params.set('as_yhi', ctx.yearTo);
          return `https://scholar.google.com/scholar?${params.toString()}`;
        }
      }
    ],
    foreign: [
      {
        id: 'scholar',
        name: 'Google Scholar',
        sub: 'شامل + PDF + سنوات',
        buildUrl: (ctx) => {
          const q = ctx.pdf ? `${ctx.query} filetype:pdf` : ctx.query;
          const params = new URLSearchParams({ q });
          if (ctx.yearFrom) params.set('as_ylo', ctx.yearFrom);
          if (ctx.yearTo) params.set('as_yhi', ctx.yearTo);
          return `https://scholar.google.com/scholar?${params.toString()}`;
        }
      },
      {
        id: 'pubmed',
        name: 'PubMed',
        sub: 'علوم طبية وصحية',
        buildUrl: (ctx) => {
          const params = new URLSearchParams({ term: ctx.query });
          if (ctx.yearFrom || ctx.yearTo) {
            const from = ctx.yearFrom || '1900';
            const to = ctx.yearTo || '2030';
            params.set('filter', `years.${from}-${to}`);
          }
          return `https://pubmed.ncbi.nlm.nih.gov/?${params.toString()}`;
        }
      },
      {
        id: 'semantic',
        name: 'Semantic Scholar',
        sub: 'بحث دلالي بالذكاء الاصطناعي',
        buildUrl: (ctx) => {
          const params = new URLSearchParams({ q: ctx.query });
          if (ctx.yearFrom) params.set('year[0]', ctx.yearFrom);
          if (ctx.yearTo) params.set('year[1]', ctx.yearTo);
          if (ctx.pdf) params.set('pdf', 'true');
          return `https://www.semanticscholar.org/search?${params.toString()}`;
        }
      },
      {
        id: 'sciencedirect',
        name: 'ScienceDirect',
        sub: 'مجلات Elsevier المحكمة',
        buildUrl: (ctx) => {
          const params = new URLSearchParams({ qs: ctx.query });
          if (ctx.yearFrom || ctx.yearTo) {
            params.set('date', `${ctx.yearFrom || '1990'}-${ctx.yearTo || new Date().getFullYear()}`);
          }
          return `https://www.sciencedirect.com/search?${params.toString()}`;
        }
      },
      {
        id: 'researchgate',
        name: 'ResearchGate',
        sub: 'شبكة الباحثين والأوراق',
        buildUrl: (ctx) => `https://www.researchgate.net/search/publication?q=${encodeURIComponent(ctx.query)}`
      },
      {
        id: 'eric',
        name: 'ERIC',
        sub: 'أبحاث التربية والتعليم',
        buildUrl: (ctx) => {
          const params = new URLSearchParams({ q: ctx.query });
          if (ctx.pdf) params.set('ff1', 'pubFull Text Available on ERIC');
          return `https://eric.ed.gov/?${params.toString()}`;
        }
      },
      {
        id: 'openalex',
        name: 'OpenAlex',
        sub: 'فهرس علمي مفتوح',
        buildUrl: (ctx) => {
          const filters = [`title_abstract_keywords.search:${ctx.query}`];
          if (ctx.yearFrom && ctx.yearTo) {
            filters.push(`publication_year:${ctx.yearFrom}-${ctx.yearTo}`);
          } else if (ctx.yearFrom) {
            filters.push(`publication_year:${ctx.yearFrom}-${new Date().getFullYear() + 1}`);
          } else if (ctx.yearTo) {
            filters.push(`publication_year:1900-${ctx.yearTo}`);
          }
          if (ctx.pdf) filters.push('is_oa:true');
          return `https://openalex.org/works?page=1&filter=${encodeURIComponent(filters.join(','))}`;
        }
      }
    ]
  };

  /* ------------------------------------------------------------------------
     App State
     ------------------------------------------------------------------------ */
  const state = {
    tools: [],
    studies: [],
    glossary: [],
    activeToolCategory: 'all',
    toolsSearchQuery: '',
    lastDoiCitation: null,
    pendingImportData: null,
    confirmCallback: null,
    deferredInstallPrompt: null,
    liveSearch: {
      results: [],
      query: '',
      source: 'both',
      page: 1,
      yearFrom: '',
      yearTo: '',
      pdfOnly: false,
      totals: { doaj: 0, crossref: 0 },
      hasMore: false
    }
  };

  /* ------------------------------------------------------------------------
     Safe Storage & Helper Utilities
     ------------------------------------------------------------------------ */
  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      showToast('تعذّر الحفظ في LocalStorage (قد تكون المساحة ممتلئة).', 'error');
      return false;
    }
  }

  function uid(prefix = 'id') {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripHtmlTags(str) {
    if (!str) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = String(str);
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  }

  function sanitizeUrl(raw) {
    const val = String(raw ?? '').trim();
    if (!val) return '';
    // Convert plain DOI into full https://doi.org/ URL
    if (/^10\.\d{4,9}\/\S+$/i.test(val)) {
      return `https://doi.org/${val}`;
    }
    try {
      const parsed = new URL(val, 'https://example.invalid');
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return val.startsWith('http://') || val.startsWith('https://') ? parsed.href : `https://${val}`;
      }
      return '';
    } catch {
      return '';
    }
  }

  function normalizePages(raw) {
    return String(raw ?? '')
      .trim()
      .replace(/\s*[-–—]+\s*/g, '–');
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
    toast.innerHTML = `<span aria-hidden="true">${icon}</span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  async function copyToClipboard(plainText, htmlText = null) {
    try {
      if (htmlText && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        const item = new ClipboardItem({
          'text/plain': new Blob([plainText], { type: 'text/plain' }),
          'text/html': new Blob([`<div dir="${isLikelyArabic(plainText) ? 'rtl' : 'ltr'}">${htmlText}</div>`], { type: 'text/html' })
        });
        await navigator.clipboard.write([item]);
        return true;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(plainText);
        return true;
      }
    } catch {
      // Fallback below (e.g. file:// restrictions)
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = plainText;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.insetBlockStart = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }

  function isLikelyArabic(text) {
    return /[\u0600-\u06FF]/.test(String(text ?? ''));
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ------------------------------------------------------------------------
     Dialog Helpers & Light-Dismiss Fallback
     ------------------------------------------------------------------------ */
  function setupDialogs() {
    // Wire explicit close buttons
    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dlg = document.getElementById(btn.dataset.closeDialog);
        if (dlg && dlg.open) dlg.close('cancel');
      });
    });

    // Clear returnValue on close (prevents stale value leaking)
    document.querySelectorAll('dialog.modal').forEach((dlg) => {
      dlg.addEventListener('close', () => {
        if (dlg.id === 'confirm-dialog') {
          const val = dlg.returnValue;
          dlg.returnValue = '';
          if (val === 'confirm' && typeof state.confirmCallback === 'function') {
            state.confirmCallback();
          }
          state.confirmCallback = null;
        } else if (dlg.id === 'import-dialog') {
          const val = dlg.returnValue;
          dlg.returnValue = '';
          if ((val === 'merge' || val === 'replace') && state.pendingImportData) {
            applyImportedData(state.pendingImportData, val);
          }
          state.pendingImportData = null;
        } else {
          dlg.returnValue = '';
        }
      });
    });

    // Fallback light dismiss where closedby is not natively supported
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => {
          pressedOutside = outside(e, dialog);
        });
        dialog.addEventListener('pointerup', (e) => {
          if (pressedOutside && outside(e, dialog)) dialog.close('cancel');
        });
      });
    }
  }

  function openConfirmDialog(title, message, okLabel, onConfirm) {
    const dlg = document.getElementById('confirm-dialog');
    document.getElementById('confirm-dialog-title').textContent = title;
    document.getElementById('confirm-dialog-msg').textContent = message;
    document.getElementById('confirm-dialog-ok').textContent = okLabel || 'تأكيد';
    state.confirmCallback = onConfirm;
    dlg.showModal();
  }

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  function initTheme() {
    const btn = document.getElementById('btn-theme-toggle');
    const syncButton = () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      btn.setAttribute('aria-pressed', String(current === 'dark'));
      btn.title = current === 'dark' ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي';
    };
    syncButton();

    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch {
        // ignore
      }
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', next === 'dark' ? '#0b1220' : '#1e3a5f');
      syncButton();
    });

    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        let hasManual = false;
        try {
          const saved = localStorage.getItem(STORAGE_KEYS.theme);
          hasManual = saved === 'light' || saved === 'dark';
        } catch {
          hasManual = false;
        }
        if (!hasManual) {
          document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
          syncButton();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Navigation Highlighting
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const links = Array.from(document.querySelectorAll('.nav-link'));
    links.forEach((link) => {
      link.addEventListener('click', () => {
        links.forEach((l) => {
          l.classList.remove('is-active');
          l.removeAttribute('aria-current');
        });
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      });
    });

    if ('IntersectionObserver' in window) {
      const sections = links
        .map((l) => document.getElementById(l.dataset.nav))
        .filter(Boolean);
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (!visible) return;
          links.forEach((l) => {
            const match = l.dataset.nav === visible.target.id;
            l.classList.toggle('is-active', match);
            if (match) l.setAttribute('aria-current', 'page');
            else l.removeAttribute('aria-current');
          });
        },
        { rootMargin: '-120px 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Data Loading & Global Stats
     ------------------------------------------------------------------------ */
  function loadAllData() {
    const storedTools = readStorage(STORAGE_KEYS.tools, null);
    state.tools = Array.isArray(storedTools) && storedTools.length > 0 ? storedTools : DEFAULT_TOOLS.map((t) => ({ ...t }));
    if (!Array.isArray(storedTools)) {
      writeStorage(STORAGE_KEYS.tools, state.tools);
    }

    const storedStudies = readStorage(STORAGE_KEYS.studies, null);
    state.studies = Array.isArray(storedStudies) ? storedStudies : DEMO_STUDIES.map((s) => ({ ...s }));
    if (!Array.isArray(storedStudies)) {
      writeStorage(STORAGE_KEYS.studies, state.studies);
    }

    const storedGlossary = readStorage(STORAGE_KEYS.glossary, null);
    state.glossary = Array.isArray(storedGlossary) ? storedGlossary : DEMO_GLOSSARY.map((g) => ({ ...g }));
    if (!Array.isArray(storedGlossary)) {
      writeStorage(STORAGE_KEYS.glossary, state.glossary);
    }

    try {
      localStorage.setItem(STORAGE_KEYS.schemaVersion, '1');
    } catch {
      // ignore
    }
  }

  function updateDashboardStats() {
    document.getElementById('stat-studies').textContent = state.studies.length;
    document.getElementById('stat-tools').textContent = state.tools.length;
    document.getElementById('stat-pinned').textContent = state.tools.filter((t) => t.pinned).length;
    document.getElementById('stat-terms').textContent = state.glossary.length;

    const hasDemoStudies = state.studies.some((s) => s.isDemo);
    const hasDemoGlossary = state.glossary.some((g) => g.isDemo);
    document.getElementById('demo-banner').hidden = !(hasDemoStudies || hasDemoGlossary);
    document.getElementById('btn-clear-demo-vault').hidden = !hasDemoStudies;
    document.getElementById('btn-clear-demo-glossary').hidden = !hasDemoGlossary;
  }

  function clearDemoData(scope = 'all') {
    const label =
      scope === 'vault'
        ? 'هل تريد حذف الصفوف التوضيحية من خزنة الدراسات؟'
        : scope === 'glossary'
          ? 'هل تريد حذف المصطلحات التوضيحية من القاموس؟'
          : 'هل تريد حذف جميع الأمثلة التوضيحية من خزنة الدراسات وقاموس المصطلحات؟';

    openConfirmDialog('حذف الأمثلة التوضيحية', label, 'حذف الأمثلة', () => {
      if (scope === 'all' || scope === 'vault') {
        state.studies = state.studies.filter((s) => !s.isDemo);
        writeStorage(STORAGE_KEYS.studies, state.studies);
        renderVaultFilters();
        renderVault();
      }
      if (scope === 'all' || scope === 'glossary') {
        state.glossary = state.glossary.filter((g) => !g.isDemo);
        writeStorage(STORAGE_KEYS.glossary, state.glossary);
        renderGlossary();
      }
      updateDashboardStats();
      showToast('تم حذف الأمثلة التوضيحية بنجاح.', 'success');
    });
  }

  /* ------------------------------------------------------------------------
     Module A: Unified Research Launcher
     ------------------------------------------------------------------------ */
  function getSearchContext() {
    const raw = document.getElementById('unified-query').value.trim();
    const exact = document.getElementById('filter-exact').checked;
    const pdf = document.getElementById('filter-pdf').checked;
    const yearFrom = document.getElementById('filter-year-from').value.trim();
    const yearTo = document.getElementById('filter-year-to').value.trim();

    let query = raw;
    const hasBooleanOrQuotes = /\b(AND|OR|NOT)\b|"|\(|\)/.test(query);
    if (query && exact && !hasBooleanOrQuotes) {
      query = `"${query.replace(/^"|"$/g, '')}"`;
    }
    return { raw, query, exact, pdf, yearFrom, yearTo, exactSkippedForBoolean: exact && hasBooleanOrQuotes };
  }

  function updateQueryPreview() {
    const ctx = getSearchContext();
    const preview = document.getElementById('final-query-preview');
    if (!ctx.query) {
      preview.textContent = 'اكتب كلمات البحث بالأعلى لتظهر المعادلة هنا…';
      return;
    }
    let display = ctx.query;
    const extras = [];
    if (ctx.yearFrom || ctx.yearTo) {
      extras.push(`السنة: ${ctx.yearFrom || '…'}–${ctx.yearTo || '…'}`);
    }
    if (ctx.pdf) extras.push('PDF فقط');
    if (ctx.exactSkippedForBoolean) extras.push('معادلة منطقية — استخدم التنصيص حول كل عبارة منفردة');
    preview.textContent = extras.length ? `${display}   |   [${extras.join(' • ')}]` : display;
  }

  function insertAtCursor(input, text) {
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    const before = input.value.slice(0, start);
    const after = input.value.slice(end);
    input.value = `${before}${text}${after}`;
    const pos = start + text.length;
    input.focus();
    input.setSelectionRange(pos, pos);
    updateQueryPreview();
  }

  function renderLaunchButtons() {
    const buildGrid = (containerId, list, isArabic) => {
      const container = document.getElementById(containerId);
      container.innerHTML = '';
      list.forEach((src) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `launch-btn ${isArabic ? 'launch-btn-ar' : ''}`;
        btn.innerHTML = `
          <span>
            <span>${escapeHtml(src.name)}</span>
            <span class="launch-btn-sub">${escapeHtml(src.sub)}</span>
          </span>
          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        `;
        btn.addEventListener('click', async () => {
          const ctx = getSearchContext();
          if (!ctx.query) {
            showToast('اكتب عنوان البحث أو الكلمات المفتاحية أولًا.', 'error');
            document.getElementById('unified-query').focus();
            return;
          }
          if (ctx.yearFrom && ctx.yearTo && Number(ctx.yearFrom) > Number(ctx.yearTo)) {
            showToast('تنبيه: قيمة «من سنة» أكبر من «إلى سنة».', 'error');
            document.getElementById('filter-year-from').focus();
            return;
          }
          const url = src.buildUrl(ctx);
          if (src.copyOnlyNotice) {
            const copied = await copyToClipboard(ctx.query);
            showToast(
              copied
                ? `تم نسخ المعادلة وفتح ${src.name} — الصقها في خانة البحث بعد تسجيل الدخول.`
                : `جاري فتح ${src.name}.`,
              'info'
            );
          } else {
            showToast(`تم إطلاق البحث في ${src.name}`, 'success');
          }
          window.open(url, '_blank', 'noopener,noreferrer');
        });
        container.appendChild(btn);
      });
    };

    buildGrid('launch-arabic', SEARCH_SOURCES.arabic, true);
    buildGrid('launch-foreign', SEARCH_SOURCES.foreign, false);
  }

  function initSearchLauncher() {
    const queryInput = document.getElementById('unified-query');
    ['input', 'change'].forEach((ev) => {
      queryInput.addEventListener(ev, updateQueryPreview);
      document.getElementById('filter-year-from').addEventListener(ev, updateQueryPreview);
      document.getElementById('filter-year-to').addEventListener(ev, updateQueryPreview);
      document.getElementById('filter-pdf').addEventListener(ev, updateQueryPreview);
      document.getElementById('filter-exact').addEventListener(ev, updateQueryPreview);
    });

    document.getElementById('btn-clear-query').addEventListener('click', () => {
      queryInput.value = '';
      document.getElementById('filter-exact').checked = false;
      updateQueryPreview();
      queryInput.focus();
    });

    document.getElementById('btn-copy-query').addEventListener('click', async () => {
      const ctx = getSearchContext();
      if (!ctx.query) {
        showToast('لا توجد معادلة لنسخها بعد.', 'error');
        return;
      }
      const ok = await copyToClipboard(ctx.query);
      showToast(ok ? 'تم نسخ معادلة البحث بنجاح.' : 'تعذّر النسخ تلقائيًا.', ok ? 'success' : 'error');
    });

    // Quick Boolean Chips
    document.querySelectorAll('.chip-btn').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (chip.dataset.wrapQuotes) {
          const start = queryInput.selectionStart ?? 0;
          const end = queryInput.selectionEnd ?? 0;
          if (end > start) {
            const selected = queryInput.value.slice(start, end);
            queryInput.value = `${queryInput.value.slice(0, start)}"${selected}"${queryInput.value.slice(end)}`;
            queryInput.focus();
            updateQueryPreview();
          } else {
            insertAtCursor(queryInput, '""');
            const pos = Math.max(0, queryInput.selectionStart - 1);
            queryInput.setSelectionRange(pos, pos);
          }
        } else if (chip.dataset.insert) {
          insertAtCursor(queryInput, chip.dataset.insert);
        }
      });
    });

    // Structured Boolean Row Builder
    document.getElementById('btn-bool-add').addEventListener('click', () => {
      const op = document.getElementById('bool-operator').value;
      const termInput = document.getElementById('bool-term');
      const wrapExact = document.getElementById('bool-exact-term').checked;
      let term = termInput.value.trim();
      if (!term) {
        showToast('اكتب المصطلح أولًا لإضافته للمعادلة.', 'error');
        termInput.focus();
        return;
      }
      if (wrapExact && !/^".*"$/.test(term)) {
        term = `"${term}"`;
      }
      const current = queryInput.value.trim();
      queryInput.value = current ? `${current} ${op} ${term}` : (op === 'NOT' ? `NOT ${term}` : term);
      termInput.value = '';
      updateQueryPreview();
      showToast(`أُضيف المصطلح باستخدام المعامل ${op}`, 'success');
    });

    document.getElementById('bool-term').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('btn-bool-add').click();
      }
    });

    document.getElementById('btn-live-search').addEventListener('click', () => runLiveSearch(1, false));
    queryInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        runLiveSearch(1, false);
      }
    });
    document.getElementById('live-sort').addEventListener('change', () => renderLiveSearchResults());
    document.getElementById('btn-clear-live-results').addEventListener('click', () => {
      document.getElementById('live-search-section').hidden = true;
      state.liveSearch.results = [];
    });
    document.getElementById('btn-live-load-more').addEventListener('click', () => {
      runLiveSearch(state.liveSearch.page + 1, true);
    });

    renderLaunchButtons();
    updateQueryPreview();
  }

  /* ------------------------------------------------------------------------
     Live In-App Scholarly Search (DOAJ + CrossRef Public APIs, Zero Key)
     ------------------------------------------------------------------------ */
  function showLiveSearchStatus(kind, htmlMessage) {
    const box = document.getElementById('live-search-status');
    box.hidden = false;
    box.className = `status-box status-${kind}`;
    const prefix = kind === 'loading'
      ? '<span class="spinner" aria-hidden="true"></span>'
      : kind === 'error'
        ? '<span aria-hidden="true">❌</span>'
        : '<span aria-hidden="true">✅</span>';
    box.innerHTML = `${prefix}<div>${htmlMessage}</div>`;
  }

  function buildGenericApa7(paper) {
    const lang = isLikelyArabic(paper.title) ? 'ar' : 'en';
    const year = paper.year || (lang === 'ar' ? 'د.ت.' : 'n.d.');
    const title = paper.title || (lang === 'ar' ? 'بدون عنوان' : 'Untitled');
    const authors = paper.author || (lang === 'ar' ? 'بدون مؤلف' : 'Unknown Author');
    const container = paper.container || '';
    const volume = paper.volume || '';
    const issue = paper.issue || '';
    const pages = normalizePages(paper.pages || '');
    const doiUrl = paper.doi ? `https://doi.org/${paper.doi}` : '';
    const linkUrl = doiUrl || sanitizeUrl(paper.url || '');

    let plain = '';
    let html = '';

    if (lang === 'ar') {
      const aEnd = authors.endsWith('.') ? '' : '.';
      plain += `${authors}${aEnd} (${year}). ${title}${/[.؟!]$/.test(title) ? '' : '.'}`;
      html += `${escapeHtml(authors)}${aEnd} (${escapeHtml(year)}). ${escapeHtml(title)}${/[.؟!]$/.test(title) ? '' : '.'}`;
      if (container) {
        plain += ` ${container}`;
        html += ` <em>${escapeHtml(container)}</em>`;
        if (volume) {
          plain += `، ${volume}`;
          html += `، <em>${escapeHtml(volume)}</em>`;
          if (issue) {
            plain += `(${issue})`;
            html += `(${escapeHtml(issue)})`;
          }
        }
        if (pages) {
          plain += `، ${pages}`;
          html += `، ${escapeHtml(pages)}`;
        }
        plain += '.';
        html += '.';
      }
      if (linkUrl) {
        plain += ` ${linkUrl}`;
        html += ` <a href="${escapeHtml(linkUrl)}" dir="ltr" target="_blank" rel="noopener noreferrer">${escapeHtml(linkUrl)}</a>`;
      }
    } else {
      const titleSent = toApaSentenceCase(title);
      const aEnd = authors.endsWith('.') ? '' : '.';
      plain += `${authors}${aEnd} (${year}). ${titleSent}${/[.?!]$/.test(titleSent) ? '' : '.'}`;
      html += `${escapeHtml(authors)}${aEnd} (${escapeHtml(year)}). ${escapeHtml(titleSent)}${/[.?!]$/.test(titleSent) ? '' : '.'}`;
      if (container) {
        plain += ` ${container}`;
        html += ` <em>${escapeHtml(container)}</em>`;
        if (volume) {
          plain += `, ${volume}`;
          html += `, <em>${escapeHtml(volume)}</em>`;
          if (issue) {
            plain += `(${issue})`;
            html += `(${escapeHtml(issue)})`;
          }
        }
        if (pages) {
          plain += `, ${pages}`;
          html += `, ${escapeHtml(pages)}`;
        }
        plain += '.';
        html += '.';
      }
      if (linkUrl) {
        plain += ` ${linkUrl}`;
        html += ` <a href="${escapeHtml(linkUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(linkUrl)}</a>`;
      }
    }
    return { lang, plain: plain.trim(), html: html.trim() };
  }

  async function fetchDoajArticles(ctx, page, signal) {
    const cleanQ = ctx.raw.replace(/[()]/g, ' ').trim();
    const url = `https://doaj.org/api/search/articles/${encodeURIComponent(cleanQ)}?page=${page}&pageSize=8`;
    const res = await fetch(url, { headers: { Accept: 'application/json' }, signal });
    if (!res.ok) throw new Error(`DOAJ HTTP ${res.status}`);
    const data = await res.json();
    const total = Number(data?.total || 0);
    const items = (data?.results || []).map((entry) => {
      const b = entry?.bibjson || {};
      const title = stripHtmlTags(b.title || '');
      const authorNames = (b.author || []).map((a) => String(a?.name || '').trim()).filter(Boolean);
      const isAr = isLikelyArabic(title);
      const authorStr = authorNames.length <= 1
        ? (authorNames[0] || '')
        : isAr
          ? `${authorNames.slice(0, -1).join('، ')}، و${authorNames[authorNames.length - 1]}`
          : authorNames.length === 2
            ? `${authorNames[0]}, & ${authorNames[1]}`
            : `${authorNames.slice(0, -1).join(', ')}, & ${authorNames[authorNames.length - 1]}`;
      const doiObj = (b.identifier || []).find((id) => String(id?.type || '').toLowerCase() === 'doi');
      const doi = doiObj ? cleanDoiInput(doiObj.id) : '';
      const links = b.link || [];
      const pdfLinkObj = links.find((l) => /pdf/i.test(String(l?.content_type || '')) || /\.pdf(\?|$)/i.test(String(l?.url || '')));
      const anyLinkObj = pdfLinkObj || links[0];
      const pages = b.start_page ? (b.end_page ? `${b.start_page}-${b.end_page}` : String(b.start_page)) : '';
      const rawYear = String(b.year || '').trim();
      const paper = {
        id: `doaj-${entry?.id || uid('p')}`,
        source: 'DOAJ',
        title,
        author: authorStr,
        year: rawYear,
        container: stripHtmlTags(b.journal?.title || ''),
        volume: String(b.journal?.volume || '').trim(),
        issue: String(b.journal?.number || '').trim(),
        pages,
        doi,
        url: sanitizeUrl(anyLinkObj?.url || (doi ? `https://doi.org/${doi}` : '')),
        pdfUrl: sanitizeUrl(pdfLinkObj?.url || ''),
        hasFullText: Boolean(anyLinkObj?.url),
        abstract: stripHtmlTags(b.abstract || ''),
        citedBy: null
      };
      const apa = buildGenericApa7(paper);
      return { ...paper, lang: apa.lang, apaPlain: apa.plain, apaHtml: apa.html };
    }).filter((p) => {
      if (!p.title) return false;
      const y = Number(p.year);
      if (ctx.yearFrom && y && y < Number(ctx.yearFrom)) return false;
      if (ctx.yearTo && y && y > Number(ctx.yearTo)) return false;
      return true;
    });
    return { items, total, hasMore: page * 8 < total };
  }

  async function fetchCrossRefArticles(ctx, page, signal) {
    const rows = 8;
    const offset = (page - 1) * rows;
    const params = new URLSearchParams({
      query: ctx.query,
      rows: String(rows),
      offset: String(offset)
    });
    const filters = [];
    if (ctx.yearFrom) filters.push(`from-pub-date:${ctx.yearFrom}`);
    if (ctx.yearTo) filters.push(`until-pub-date:${ctx.yearTo}`);
    if (filters.length) params.set('filter', filters.join(','));

    const url = `https://api.crossref.org/works?${params.toString()}`;
    const res = await fetch(url, { headers: { Accept: 'application/json' }, signal });
    if (!res.ok) throw new Error(`CrossRef HTTP ${res.status}`);
    const data = await res.json();
    const total = Number(data?.message?.['total-results'] || 0);
    const items = (data?.message?.items || []).map((work) => {
      const doi = cleanDoiInput(work.DOI || '');
      const titleRaw = Array.isArray(work.title) ? work.title[0] : work.title;
      const isAr = isLikelyArabic(titleRaw);
      const apaCross = buildApa7FromCrossRef(work, doi);
      const links = Array.isArray(work.link) ? work.link : [];
      const pdfObj = links.find((l) => /pdf/i.test(String(l?.['content-type'] || '')) && l?.URL);
      const cited = Number(work['is-referenced-by-count']);
      const paper = {
        id: `cr-${doi || uid('p')}`,
        source: 'CrossRef',
        title: apaCross.title,
        author: isAr ? apaCross.author.replace(/,\s*&\s*/g, '، و').replace(/,\s*/g, '، ') : apaCross.author,
        year: apaCross.year === 'n.d.' ? '' : apaCross.year,
        container: apaCross.container === '—' ? '' : apaCross.container,
        volume: apaCross.volume === '—' ? '' : apaCross.volume,
        issue: apaCross.issue === '—' ? '' : apaCross.issue,
        pages: apaCross.pages === '—' ? '' : apaCross.pages,
        doi,
        url: doi ? `https://doi.org/${doi}` : sanitizeUrl(work.URL || ''),
        pdfUrl: sanitizeUrl(pdfObj?.URL || ''),
        hasFullText: Boolean(pdfObj?.URL),
        abstract: stripHtmlTags(work.abstract || ''),
        citedBy: Number.isFinite(cited) ? cited : null,
        lang: isAr ? 'ar' : 'en',
        apaPlain: apaCross.plain,
        apaHtml: apaCross.html
      };
      if (isAr) {
        const arApa = buildGenericApa7(paper);
        paper.apaPlain = arApa.plain;
        paper.apaHtml = arApa.html;
      }
      return paper;
    }).filter((p) => Boolean(p.title));
    return { items, total, hasMore: offset + rows < total };
  }

  function mergeAndDedupePapers(existing, incoming) {
    const seen = new Set();
    const keyOf = (p) => {
      if (p.doi) return `doi:${p.doi.toLowerCase()}`;
      return `t:${String(p.title || '').toLowerCase().replace(/[\s\p{P}]+/gu, ' ').trim()}`;
    };
    const out = [];
    [...existing, ...incoming].forEach((p) => {
      const k = keyOf(p);
      if (seen.has(k)) return;
      seen.add(k);
      out.push(p);
    });
    return out;
  }

  function isPaperSavedInVault(paper) {
    const doiLower = paper.doi ? paper.doi.toLowerCase() : '';
    const titleLower = String(paper.title || '').trim().toLowerCase();
    return state.studies.some((s) => {
      if (doiLower && String(s.link || '').toLowerCase().includes(doiLower)) return true;
      return titleLower && String(s.title || '').trim().toLowerCase() === titleLower;
    });
  }

  function renderLiveSearchResults() {
    const grid = document.getElementById('live-results-grid');
    const meta = document.getElementById('live-results-meta');
    const loadMoreBtn = document.getElementById('btn-live-load-more');
    const sortMode = document.getElementById('live-sort').value;

    let list = [...state.liveSearch.results];
    if (state.liveSearch.pdfOnly) {
      const withPdf = list.filter((p) => p.pdfUrl || p.source === 'DOAJ');
      if (withPdf.length > 0) list = withPdf;
    }

    if (sortMode === 'newest') {
      list.sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0));
    } else if (sortMode === 'cited') {
      list.sort((a, b) => (b.citedBy ?? -1) - (a.citedBy ?? -1));
    }

    const parts = [`عرض ${list.length} دراسة`];
    if (state.liveSearch.totals.doaj > 0) parts.push(`DOAJ: ${state.liveSearch.totals.doaj.toLocaleString('en-US')}`);
    if (state.liveSearch.totals.crossref > 0) parts.push(`CrossRef: ${state.liveSearch.totals.crossref.toLocaleString('en-US')}`);
    meta.textContent = parts.join('  •  ');

    grid.innerHTML = '';
    loadMoreBtn.hidden = !state.liveSearch.hasMore;

    list.forEach((p) => {
      const saved = isPaperSavedInVault(p);
      const card = document.createElement('article');
      card.className = 'paper-card';
      const safeLink = sanitizeUrl(p.url || '');
      const safePdf = sanitizeUrl(p.pdfUrl || '');
      const dirAttr = p.lang === 'ar' ? 'rtl' : 'ltr';
      const abstractShort = p.abstract ? p.abstract.slice(0, 600) + (p.abstract.length > 600 ? '…' : '') : '';

      card.innerHTML = `
        <div class="paper-badges">
          <span class="badge ${p.source === 'DOAJ' ? 'badge-local' : 'badge-primary'}">${escapeHtml(p.source === 'DOAJ' ? 'DOAJ مجاني' : 'CrossRef DOI')}</span>
          <span class="badge ${p.lang === 'ar' ? 'badge-indigo' : 'badge-tag'}">${p.lang === 'ar' ? 'عربي' : 'إنجليزي'}</span>
          ${p.year ? `<span class="badge badge-tag">${escapeHtml(p.year)}</span>` : ''}
          ${p.citedBy !== null ? `<span class="badge badge-amber">استشهادات: ${escapeHtml(p.citedBy)}</span>` : ''}
          ${safePdf ? '<span class="badge badge-success">PDF مباشر</span>' : (p.source === 'DOAJ' && safeLink ? '<span class="badge badge-success">نص كامل مجاني</span>' : '')}
        </div>
        <h4 class="paper-title" dir="${dirAttr}">
          ${safeLink ? `<a href="${escapeHtml(safeLink)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.title)}</a>` : escapeHtml(p.title)}
        </h4>
        <div class="paper-meta" dir="${dirAttr}">
          ${p.author ? `<div>${escapeHtml(p.author)}</div>` : ''}
          ${p.container ? `<div class="paper-journal">${escapeHtml(p.container)}${p.volume ? `, ${escapeHtml(p.volume)}` : ''}${p.issue ? `(${escapeHtml(p.issue)})` : ''}${p.pages ? `, ${escapeHtml(p.pages)}` : ''}</div>` : ''}
        </div>
        ${abstractShort ? `<details class="paper-abstract"><summary>عرض الملخص</summary><p dir="${dirAttr}">${escapeHtml(abstractShort)}</p></details>` : ''}
        <div class="paper-actions">
          <button type="button" class="btn ${saved ? 'btn-outline' : 'btn-accent'} btn-xs btn-save-live-paper" data-id="${escapeHtml(p.id)}" ${saved ? 'disabled' : ''}>
            ${saved ? '✓ محفوظة بالخزنة' : 'حفظ في خزنة الدراسات'}
          </button>
          <button type="button" class="btn btn-outline btn-xs btn-copy-live-apa" data-id="${escapeHtml(p.id)}">نسخ APA 7</button>
          ${safePdf ? `<a href="${escapeHtml(safePdf)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs">فتح PDF ↗</a>` : (safeLink ? `<a href="${escapeHtml(safeLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-xs">فتح المقال ↗</a>` : '')}
          ${p.doi ? `<button type="button" class="btn btn-ghost btn-xs btn-verify-live-doi" data-doi="${escapeHtml(p.doi)}">توثيق DOI</button>` : ''}
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('.btn-save-live-paper').forEach((btn) => {
      btn.addEventListener('click', () => {
        const paper = state.liveSearch.results.find((item) => item.id === btn.dataset.id);
        if (!paper || isPaperSavedInVault(paper)) return;
        const notesText = paper.abstract ? `ملخص: ${paper.abstract.slice(0, 320)}${paper.abstract.length > 320 ? '…' : ''}` : '';
        state.studies.unshift({
          id: uid('study'),
          title: paper.title,
          author: paper.author || (paper.lang === 'ar' ? 'بدون مؤلف' : 'Unknown Author'),
          year: paper.year || '',
          lang: paper.lang,
          link: paper.doi ? `https://doi.org/${paper.doi}` : (paper.url || ''),
          apa: paper.apaPlain,
          apaHtml: paper.apaHtml,
          notes: notesText,
          project: state.liveSearch.query || 'بحث مباشر',
          isDemo: false
        });
        writeStorage(STORAGE_KEYS.studies, state.studies);
        renderVaultFilters();
        renderVault();
        updateDashboardStats();
        btn.disabled = true;
        btn.className = 'btn btn-outline btn-xs btn-save-live-paper';
        btn.textContent = '✓ محفوظة بالخزنة';
        showToast('تم حفظ الدراسة بتوثيق APA 7 في خزنة الدراسات.', 'success');
      });
    });

    grid.querySelectorAll('.btn-copy-live-apa').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const paper = state.liveSearch.results.find((item) => item.id === btn.dataset.id);
        if (!paper) return;
        const ok = await copyToClipboard(paper.apaPlain, paper.apaHtml);
        showToast(ok ? 'تم نسخ توثيق APA 7 مع التنسيق المائل.' : 'تعذّر النسخ.', ok ? 'success' : 'error');
      });
    });

    grid.querySelectorAll('.btn-verify-live-doi').forEach((btn) => {
      btn.addEventListener('click', () => {
        const doiTab = document.getElementById('tab-doi');
        if (doiTab) doiTab.click();
        const doiInput = document.getElementById('doi-input');
        doiInput.value = btn.dataset.doi;
        document.getElementById('section-citation').scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => document.getElementById('doi-form').requestSubmit(), 280);
      });
    });
  }

  async function runLiveSearch(page = 1, append = false) {
    const ctx = getSearchContext();
    if (!ctx.raw) {
      showToast('اكتب عنوان البحث أو الكلمات المفتاحية أولًا.', 'error');
      document.getElementById('unified-query').focus();
      return;
    }
    if (ctx.yearFrom && ctx.yearTo && Number(ctx.yearFrom) > Number(ctx.yearTo)) {
      showToast('تنبيه: قيمة «من سنة» أكبر من «إلى سنة».', 'error');
      document.getElementById('filter-year-from').focus();
      return;
    }

    const source = document.getElementById('live-search-source').value;
    const section = document.getElementById('live-search-section');
    const searchBtn = document.getElementById('btn-live-search');
    const loadMoreBtn = document.getElementById('btn-live-load-more');
    section.hidden = false;

    if (typeof navigator.onLine === 'boolean' && !navigator.onLine) {
      showLiveSearchStatus('error', 'لا يوجد اتصال بالإنترنت حاليًا. أعد المحاولة عند عودة الاتصال.');
      return;
    }

    if (!append) {
      state.liveSearch.results = [];
      state.liveSearch.totals = { doaj: 0, crossref: 0 };
      document.getElementById('live-results-grid').innerHTML = '';
      document.getElementById('live-results-meta').textContent = '';
      loadMoreBtn.hidden = true;
    }
    state.liveSearch.query = ctx.raw;
    state.liveSearch.source = source;
    state.liveSearch.page = page;
    state.liveSearch.yearFrom = ctx.yearFrom;
    state.liveSearch.yearTo = ctx.yearTo;
    state.liveSearch.pdfOnly = ctx.pdf;

    searchBtn.disabled = true;
    loadMoreBtn.disabled = true;
    showLiveSearchStatus('loading', `جاري البحث المباشر عن «${escapeHtml(ctx.raw)}» في المصادر الأكاديمية المفتوحة…`);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 16000);

    try {
      const tasks = [];
      if (source === 'both' || source === 'doaj') {
        tasks.push(fetchDoajArticles(ctx, page, controller.signal).then((r) => ({ source: 'doaj', ...r })));
      }
      if (source === 'both' || source === 'crossref') {
        tasks.push(fetchCrossRefArticles(ctx, page, controller.signal).then((r) => ({ source: 'crossref', ...r })));
      }

      const settled = await Promise.allSettled(tasks);
      clearTimeout(timeoutId);

      const newItems = [];
      const errors = [];
      let anyMore = false;

      settled.forEach((res) => {
        if (res.status === 'fulfilled') {
          state.liveSearch.totals[res.value.source] = res.value.total;
          newItems.push(...res.value.items);
          if (res.value.hasMore) anyMore = true;
        } else {
          errors.push(res.reason?.message || 'تعذّر الاتصال بأحد المصادر');
        }
      });

      state.liveSearch.results = append
        ? mergeAndDedupePapers(state.liveSearch.results, newItems)
        : mergeAndDedupePapers([], newItems);
      state.liveSearch.hasMore = anyMore;

      renderLiveSearchResults();

      if (state.liveSearch.results.length === 0) {
        if (errors.length === tasks.length) {
          showLiveSearchStatus('error', 'تعذّر الاتصال بقواعد البيانات حاليًا. تحقّق من الإنترنت أو جرّب أزرار البحث الخارجية بالأسفل.');
        } else {
          showLiveSearchStatus('error', 'لم نجد أبحاثًا مطابقة بهذه الصيغة. جرّب كلمات أقصر أو ابحث بالإنجليزية، أو وسّع نطاق السنوات.');
        }
      } else if (errors.length > 0) {
        showLiveSearchStatus('success', `تم عرض نتائج حقيقية بنجاح (${errors.length} مصدر لم يستجب مؤقتًا).`);
      } else {
        document.getElementById('live-search-status').hidden = true;
      }

      if (!append) {
        section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    } catch {
      clearTimeout(timeoutId);
      showLiveSearchStatus('error', 'انتهت مهلة الاتصال أو تعذّر الوصول للإنترنت. أعد المحاولة أو استخدم أزرار الفتح الخارجي.');
    } finally {
      searchBtn.disabled = false;
      loadMoreBtn.disabled = false;
    }
  }

  function transferToUnifiedSearch(termText) {
    const queryInput = document.getElementById('unified-query');
    queryInput.value = termText;
    document.getElementById('filter-exact').checked = false;
    updateQueryPreview();
    document.getElementById('section-search').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      queryInput.focus();
      queryInput.select();
    }, 320);
    showToast('تم نقل المصطلح إلى شريط البحث الموحّد.', 'success');
  }

  /* ------------------------------------------------------------------------
     Module B: Tools Directory
     ------------------------------------------------------------------------ */
  function renderTools() {
    const grid = document.getElementById('tools-grid');
    const empty = document.getElementById('tools-empty');
    const q = state.toolsSearchQuery.trim().toLowerCase();

    const filtered = state.tools
      .filter((t) => {
        if (state.activeToolCategory === 'pinned' && !t.pinned) return false;
        if (state.activeToolCategory !== 'all' && state.activeToolCategory !== 'pinned' && t.category !== state.activeToolCategory) return false;
        if (q) {
          const hay = `${t.name} ${t.desc} ${CATEGORY_LABELS[t.category] || ''}`.toLowerCase();
          return hay.includes(q);
        }
        return true;
      })
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

    grid.innerHTML = '';
    empty.hidden = filtered.length > 0;

    filtered.forEach((tool) => {
      const safeUrl = sanitizeUrl(tool.url);
      const card = document.createElement('article');
      card.className = `tool-card${tool.pinned ? ' is-pinned' : ''}`;
      card.innerHTML = `
        <div class="tool-card-top">
          <div>
            <span class="badge ${CATEGORY_BADGES[tool.category] || 'badge-primary'}">${escapeHtml(CATEGORY_LABELS[tool.category] || 'أداة')}</span>
            <h3 class="tool-card-title" style="margin-block-start:0.4rem">${escapeHtml(tool.name)}</h3>
          </div>
          <button type="button" class="btn-icon btn-icon-sm btn-pin ${tool.pinned ? 'is-pinned' : ''}" data-id="${escapeHtml(tool.id)}" aria-label="${tool.pinned ? 'إلغاء تثبيت الأداة من المفضلة' : 'تثبيت الأداة في المفضلة'}" title="${tool.pinned ? 'مثبتة في المفضلة' : 'تثبيت في المفضلة'}">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="${tool.pinned ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </button>
        </div>
        <p class="tool-card-desc">${escapeHtml(tool.desc)}</p>
        <div class="tool-card-footer">
          ${safeUrl ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-xs">
            <span>فتح الأداة</span>
            <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>` : '<span class="text-sm text-muted">رابط غير صالح</span>'}
          <div class="tool-actions">
            <button type="button" class="btn btn-ghost btn-xs btn-edit-tool" data-id="${escapeHtml(tool.id)}">تعديل</button>
            <button type="button" class="btn btn-ghost btn-xs btn-delete-tool" data-id="${escapeHtml(tool.id)}" style="color:var(--danger)">حذف</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('.btn-pin').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = state.tools.find((t) => t.id === btn.dataset.id);
        if (!item) return;
        item.pinned = !item.pinned;
        writeStorage(STORAGE_KEYS.tools, state.tools);
        renderTools();
        updateDashboardStats();
        showToast(item.pinned ? `تم تثبيت ${item.name} في المفضلة.` : `تم إلغاء تثبيت ${item.name}.`, 'info');
      });
    });

    grid.querySelectorAll('.btn-edit-tool').forEach((btn) => {
      btn.addEventListener('click', () => openToolDialog(btn.dataset.id));
    });

    grid.querySelectorAll('.btn-delete-tool').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = state.tools.find((t) => t.id === btn.dataset.id);
        if (!item) return;
        openConfirmDialog('حذف أداة', `هل أنت متأكد من حذف «${item.name}» من مكتبة الأدوات؟`, 'حذف', () => {
          state.tools = state.tools.filter((t) => t.id !== item.id);
          writeStorage(STORAGE_KEYS.tools, state.tools);
          renderTools();
          updateDashboardStats();
          showToast('تم حذف الأداة بنجاح.', 'success');
        });
      });
    });
  }

  function openToolDialog(id = null) {
    const dlg = document.getElementById('tool-dialog');
    const title = document.getElementById('tool-dialog-title');
    if (id) {
      const tool = state.tools.find((t) => t.id === id);
      if (!tool) return;
      title.textContent = 'تعديل بيانات الأداة';
      document.getElementById('tool-id').value = tool.id;
      document.getElementById('tool-name').value = tool.name;
      document.getElementById('tool-category').value = tool.category;
      document.getElementById('tool-url').value = tool.url;
      document.getElementById('tool-desc').value = tool.desc;
      document.getElementById('tool-pinned').checked = Boolean(tool.pinned);
    } else {
      title.textContent = 'إضافة أداة بحثية جديدة';
      document.getElementById('tool-form').reset();
      document.getElementById('tool-id').value = '';
    }
    dlg.showModal();
  }

  function initToolsDirectory() {
    document.getElementById('btn-add-tool').addEventListener('click', () => openToolDialog(null));

    document.querySelectorAll('#tool-category-filters .pill-btn').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#tool-category-filters .pill-btn').forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        state.activeToolCategory = pill.dataset.category;
        renderTools();
      });
    });

    document.getElementById('tools-search').addEventListener('input', (e) => {
      state.toolsSearchQuery = e.target.value;
      renderTools();
    });

    document.getElementById('tool-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('tool-id').value;
      const name = document.getElementById('tool-name').value.trim();
      const category = document.getElementById('tool-category').value;
      const urlRaw = document.getElementById('tool-url').value.trim();
      const url = sanitizeUrl(urlRaw);
      const desc = document.getElementById('tool-desc').value.trim();
      const pinned = document.getElementById('tool-pinned').checked;

      if (!url) {
        showToast('أدخل رابطًا رسميًا صحيحًا يبدأ بـ https:// أو http://', 'error');
        return;
      }

      if (id) {
        const idx = state.tools.findIndex((t) => t.id === id);
        if (idx >= 0) state.tools[idx] = { id, name, category, url, desc, pinned };
        showToast('تم تحديث الأداة بنجاح.', 'success');
      } else {
        state.tools.unshift({ id: uid('tool'), name, category, url, desc, pinned });
        showToast('تمت إضافة الأداة إلى المكتبة.', 'success');
      }
      writeStorage(STORAGE_KEYS.tools, state.tools);
      renderTools();
      updateDashboardStats();
      document.getElementById('tool-dialog').close('saved');
    });

    renderTools();
  }

  /* ------------------------------------------------------------------------
     Module C: Verified APA 7 Citation Generator (CrossRef + Arabic)
     ------------------------------------------------------------------------ */
  function initTabs() {
    const tablist = document.querySelector('#citation-tabs [role="tablist"]');
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) => document.querySelector(`[aria-labelledby="${tab.id}"]`));

    function selectTab(targetTab, focusTab = false) {
      tabs.forEach((tab, idx) => {
        const selected = tab === targetTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        const panel = panels[idx];
        if (panel) {
          if (selected) {
            panel.hidden = false;
            panel.tabIndex = 0;
          } else {
            panel.hidden = 'until-found';
            panel.removeAttribute('tabindex');
          }
        }
      });
      if (focusTab) {
        targetTab.focus();
        targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectTab(tab));
      tab.addEventListener('keydown', (e) => {
        const isRtl = document.documentElement.dir === 'rtl';
        let nextIdx = null;
        if (e.key === 'ArrowRight') nextIdx = (idx + (isRtl ? -1 : 1) + tabs.length) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx + (isRtl ? 1 : -1) + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          selectTab(tabs[nextIdx], true);
        }
      });
    });

    panels.forEach((panel, idx) => {
      panel.addEventListener('beforematch', () => selectTab(tabs[idx]));
    });
  }

  function cleanDoiInput(raw) {
    return String(raw ?? '')
      .trim()
      .replace(/^https?:\/\/(dx\.)?doi\.org\//i, '')
      .replace(/^doi:\s*/i, '')
      .trim();
  }

  function isValidDoi(doi) {
    return /^10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+$/.test(doi);
  }

  function formatGivenInitials(given) {
    if (!given) return '';
    return given
      .trim()
      .split(/[\s]+/)
      .filter(Boolean)
      .map((part) => {
        // Keep hyphenated initials like J.-P.
        if (part.includes('-')) {
          return part
            .split('-')
            .filter(Boolean)
            .map((p) => `${p.charAt(0).toUpperCase()}.`)
            .join('-');
        }
        return `${part.charAt(0).toUpperCase()}.`;
      })
      .join(' ');
  }

  function formatCrossRefAuthors(authors) {
    if (!Array.isArray(authors) || authors.length === 0) return '';
    const formatted = authors
      .map((a) => {
        if (a.family) {
          const initials = formatGivenInitials(a.given);
          return initials ? `${a.family.trim()}, ${initials}` : a.family.trim();
        }
        if (a.name) return a.name.trim();
        return '';
      })
      .filter(Boolean);

    if (formatted.length === 0) return '';
    if (formatted.length === 1) return formatted[0];
    if (formatted.length === 2) return `${formatted[0]}, & ${formatted[1]}`;
    if (formatted.length <= 20) {
      return `${formatted.slice(0, -1).join(', ')}, & ${formatted[formatted.length - 1]}`;
    }
    // APA 7 rule for 21+ authors: first 19, ellipsis, final author
    return `${formatted.slice(0, 19).join(', ')}, . . . ${formatted[formatted.length - 1]}`;
  }

  function extractCrossRefYear(work) {
    const candidates = [
      work['published-print'],
      work['published-online'],
      work.published,
      work.issued,
      work.created
    ];
    for (const c of candidates) {
      const year = c?.['date-parts']?.[0]?.[0];
      if (year && Number.isInteger(Number(year))) return String(year);
    }
    return 'n.d.';
  }

  function toApaSentenceCase(title) {
    const clean = stripHtmlTags(title);
    if (!clean) return '';
    // Keep acronyms (2+ uppercase letters) while converting normal title-case words
    const lowerSegment = (segment) => {
      const words = segment.split(/(\s+)/);
      let isFirstWord = true;
      return words
        .map((token) => {
          if (/^\s+$/.test(token) || !token) return token;
          const stripped = token.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
          const isAcronym = stripped.length >= 2 && stripped === stripped.toUpperCase() && /[A-Z]/.test(stripped);
          const hasInternalUpper = /[a-z][A-Z]/.test(stripped);
          if (isAcronym || hasInternalUpper) {
            isFirstWord = false;
            return token;
          }
          if (isFirstWord) {
            isFirstWord = false;
            return token.charAt(0).toUpperCase() + token.slice(1).toLowerCase();
          }
          return token.toLowerCase();
        })
        .join('');
    };

    // Capitalize first letter of main title and subtitle (after colon or question mark)
    return clean
      .split(/([:?!]\s+)/)
      .map((part, idx) => (idx % 2 === 0 ? lowerSegment(part) : part))
      .join('');
  }

  function buildApa7FromCrossRef(work, doi) {
    const authorsStr = formatCrossRefAuthors(work.author);
    const year = extractCrossRefYear(work);
    const rawTitle = Array.isArray(work.title) ? work.title[0] : work.title;
    const rawSubtitle = Array.isArray(work.subtitle) ? work.subtitle[0] : work.subtitle;
    const combinedTitle = rawSubtitle && rawTitle && !rawTitle.includes(rawSubtitle)
      ? `${rawTitle}: ${rawSubtitle}`
      : (rawTitle || 'Untitled');
    const titleSentence = toApaSentenceCase(combinedTitle);
    const container = stripHtmlTags((Array.isArray(work['container-title']) ? work['container-title'][0] : work['container-title']) || '');
    const publisher = stripHtmlTags(work.publisher || '');
    const volume = String(work.volume || '').trim();
    const issue = String(work.issue || '').trim();
    const pages = normalizePages(work.page || work['article-number'] || '');
    const doiUrl = `https://doi.org/${doi}`;
    const workType = work.type || 'journal-article';

    const titleEnd = /[.?!]$/.test(titleSentence) ? '' : '.';
    const isBook = workType === 'book' || workType === 'monograph' || workType === 'edited-book';

    let plain = '';
    let html = '';

    // Authors + Year
    if (authorsStr) {
      const authorEnd = authorsStr.endsWith('.') ? '' : '.';
      plain += `${authorsStr}${authorEnd} (${year}). `;
      html += `${escapeHtml(authorsStr)}${authorEnd} (${escapeHtml(year)}). `;
    } else {
      plain += `(${year}). `;
      html += `(${escapeHtml(year)}). `;
    }

    if (isBook) {
      plain += `${titleSentence}${titleEnd} `;
      html += `<em>${escapeHtml(titleSentence)}</em>${titleEnd} `;
      if (publisher) {
        plain += `${publisher}. `;
        html += `${escapeHtml(publisher)}. `;
      }
    } else {
      plain += `${titleSentence}${titleEnd} `;
      html += `${escapeHtml(titleSentence)}${titleEnd} `;
      if (container) {
        if (volume) {
          plain += `${container}, ${volume}`;
          html += `<em>${escapeHtml(container)}</em>, <em>${escapeHtml(volume)}</em>`;
          if (issue) {
            plain += `(${issue})`;
            html += `(${escapeHtml(issue)})`;
          }
          if (pages) {
            plain += `, ${pages}. `;
            html += `, ${escapeHtml(pages)}. `;
          } else {
            plain += '. ';
            html += '. ';
          }
        } else {
          plain += `${container}`;
          html += `<em>${escapeHtml(container)}</em>`;
          if (pages) {
            plain += `, ${pages}. `;
            html += `, ${escapeHtml(pages)}. `;
          } else {
            plain += '. ';
            html += '. ';
          }
        }
      } else if (publisher) {
        plain += `${publisher}. `;
        html += `${escapeHtml(publisher)}. `;
      }
    }

    plain += doiUrl;
    html += `<a href="${escapeHtml(doiUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(doiUrl)}</a>`;

    return {
      title: stripHtmlTags(combinedTitle),
      author: authorsStr || 'Unknown Author',
      year,
      container: container || publisher || '—',
      volume: volume || '—',
      issue: issue || '—',
      pages: pages || '—',
      doi,
      doiUrl,
      workType,
      plain: plain.trim(),
      html: html.trim(),
      lang: 'en'
    };
  }

  function showDoiStatus(kind, htmlMessage) {
    const box = document.getElementById('doi-status');
    box.hidden = false;
    box.className = `status-box status-${kind}`;
    const prefix = kind === 'loading'
      ? '<span class="spinner" aria-hidden="true"></span>'
      : kind === 'error'
        ? '<span aria-hidden="true">❌</span>'
        : '<span aria-hidden="true">✅</span>';
    box.innerHTML = `${prefix}<div>${htmlMessage}</div>`;
  }

  async function handleFetchDoi(e) {
    e.preventDefault();
    const raw = document.getElementById('doi-input').value;
    const doi = cleanDoiInput(raw);
    const resultWrap = document.getElementById('doi-result');
    const fetchBtn = document.getElementById('btn-fetch-doi');

    if (!doi) {
      resultWrap.hidden = true;
      showDoiStatus('error', 'الرجاء إدخال رقم الـ DOI أولًا (مثل <code dir="ltr">10.xxxx/xxxxx</code>).');
      document.getElementById('doi-input').focus();
      return;
    }

    if (!isValidDoi(doi)) {
      resultWrap.hidden = true;
      showDoiStatus('error', 'صيغة الـ DOI غير صحيحة. يجب أن تبدأ بـ <code dir="ltr">10.</code> متبوعة برقم الناشر ثم شرطة مائلة ومعرّف المقال (مثال: <code dir="ltr">10.1037/amp0000722</code>).');
      return;
    }

    if (typeof navigator.onLine === 'boolean' && !navigator.onLine) {
      resultWrap.hidden = true;
      showDoiStatus('error', 'لا يوجد اتصال بالإنترنت حاليًا. تعذّر الاتصال بخدمة CrossRef الرسمية. يمكنك إعادة المحاولة عند عودة الاتصال أو إدخال المرجع يدويًا.');
      return;
    }

    fetchBtn.disabled = true;
    resultWrap.hidden = true;
    showDoiStatus('loading', `جاري الاتصال بقاعدة بيانات CrossRef لجلب بيانات <code dir="ltr">${escapeHtml(doi)}</code>…`);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const endpoint = `https://api.crossref.org/works/${encodeURIComponent(doi)}`;
      const res = await fetch(endpoint, {
        headers: { Accept: 'application/json' },
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.status === 404) {
        showDoiStatus('error', `لم يُعثر على بحث مسجّل بالرقم <code dir="ltr">${escapeHtml(doi)}</code> في قاعدة بيانات CrossRef. تأكد من صحة الرقم أو جرّب إضافة الدراسة يدويًا.`);
        return;
      }
      if (res.status === 429) {
        showDoiStatus('error', 'تم إرسال طلبات كثيرة لخادم CrossRef مؤقتًا. انتظر قليلًا ثم أعد المحاولة.');
        return;
      }
      if (!res.ok) {
        showDoiStatus('error', `حدث خطأ من خادم CrossRef (رمز الحالة: ${res.status}). أعد المحاولة بعد قليل.`);
        return;
      }

      const json = await res.json();
      const work = json?.message;
      if (!work) {
        showDoiStatus('error', 'عاد الخادم باستجابة غير متوقعة. تأكد من رقم الـ DOI وحاول مجددًا.');
        return;
      }

      const parsed = buildApa7FromCrossRef(work, doi);
      state.lastDoiCitation = parsed;

      const metaGrid = document.getElementById('doi-meta-grid');
      metaGrid.innerHTML = `
        <div class="meta-item"><dt>العنوان</dt><dd dir="ltr">${escapeHtml(parsed.title)}</dd></div>
        <div class="meta-item"><dt>المؤلفون</dt><dd dir="ltr">${escapeHtml(parsed.author)}</dd></div>
        <div class="meta-item"><dt>السنة</dt><dd>${escapeHtml(parsed.year)}</dd></div>
        <div class="meta-item"><dt>المجلة / المصدر</dt><dd dir="ltr">${escapeHtml(parsed.container)}</dd></div>
        <div class="meta-item"><dt>المجلد / العدد</dt><dd dir="ltr">${escapeHtml(parsed.volume)}${parsed.issue !== '—' ? ` (${escapeHtml(parsed.issue)})` : ''}</dd></div>
        <div class="meta-item"><dt>الصفحات</dt><dd dir="ltr">${escapeHtml(parsed.pages)}</dd></div>
      `;

      document.getElementById('doi-type-badge').textContent = parsed.workType;
      document.getElementById('doi-apa-preview').innerHTML = parsed.html;
      resultWrap.hidden = false;
      showDoiStatus('success', 'تم جلب البيانات الرسمية من CrossRef وتوليد التوثيق بنظام APA 7 بنجاح.');
    } catch (err) {
      clearTimeout(timeoutId);
      if (err && err.name === 'AbortError') {
        showDoiStatus('error', 'انتهت مهلة الاتصال بـ CrossRef (15 ثانية). تحقّق من سرعة الإنترنت ثم أعد المحاولة.');
      } else {
        showDoiStatus('error', 'تعذّر الاتصال بخدمة CrossRef (تحقّق من اتصال الإنترنت أو إعدادات الحماية/الشبكة). يمكنك إعادة المحاولة أو الحفظ يدويًا.');
      }
    } finally {
      fetchBtn.disabled = false;
    }
  }

  /* Arabic APA 7 Formatter */
  function formatArabicAuthors(rawAuthors) {
    const parts = String(rawAuthors ?? '')
      .split(/[؛;]/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return '';
    if (parts.length === 1) return parts[0];
    if (parts.length === 2) return `${parts[0]}، و${parts[1]}`;
    return `${parts.slice(0, -1).join('، ')}، و${parts[parts.length - 1]}`;
  }

  function buildArabicApa7() {
    const type = document.getElementById('ar-source-type').value;
    const rawAuthor = document.getElementById('ar-author').value.trim();
    const author = formatArabicAuthors(rawAuthor);
    const year = document.getElementById('ar-year').value.trim() || 'د.ت.';
    const title = document.getElementById('ar-title').value.trim();
    const container = document.getElementById('ar-container').value.trim();
    const degree = document.getElementById('ar-degree').value;
    const volume = document.getElementById('ar-volume').value.trim();
    const issue = document.getElementById('ar-issue').value.trim();
    const pages = normalizePages(document.getElementById('ar-pages').value);
    const url = sanitizeUrl(document.getElementById('ar-url').value.trim());

    if (!author && !title) return null;

    let plain = '';
    let html = '';

    if (author) {
      const endDot = author.endsWith('.') ? '' : '.';
      plain += `${author}${endDot} (${year}). `;
      html += `${escapeHtml(author)}${endDot} (${escapeHtml(year)}). `;
    } else {
      plain += `(${year}). `;
      html += `(${escapeHtml(year)}). `;
    }

    if (type === 'article') {
      if (title) {
        const end = /[.؟!]$/.test(title) ? '' : '.';
        plain += `${title}${end} `;
        html += `${escapeHtml(title)}${end} `;
      }
      if (container) {
        plain += container;
        html += `<em>${escapeHtml(container)}</em>`;
        if (volume) {
          plain += `، ${volume}`;
          html += `، <em>${escapeHtml(volume)}</em>`;
          if (issue) {
            plain += `(${issue})`;
            html += `(${escapeHtml(issue)})`;
          }
        } else if (issue) {
          plain += `، (${issue})`;
          html += `، (${escapeHtml(issue)})`;
        }
        if (pages) {
          plain += `، ${pages}.`;
          html += `، ${escapeHtml(pages)}.`;
        } else {
          plain += '.';
          html += '.';
        }
      }
    } else if (type === 'thesis') {
      if (title) {
        plain += `${title} [${degree}]. `;
        html += `<em>${escapeHtml(title)}</em> [${escapeHtml(degree)}]. `;
      }
      if (container) {
        plain += `${container}.`;
        html += `${escapeHtml(container)}.`;
      }
    } else {
      // book
      if (title) {
        const end = /[.؟!]$/.test(title) ? '' : '.';
        plain += `${title}${end} `;
        html += `<em>${escapeHtml(title)}</em>${end} `;
      }
      if (container) {
        plain += `${container}.`;
        html += `${escapeHtml(container)}.`;
      }
    }

    if (url) {
      plain += ` ${url}`;
      html += ` <a href="${escapeHtml(url)}" dir="ltr" target="_blank" rel="noopener noreferrer">${escapeHtml(url)}</a>`;
    }

    return {
      title: title || 'بدون عنوان',
      author: author || 'بدون مؤلف',
      year,
      link: url,
      plain: plain.trim(),
      html: html.trim(),
      lang: 'ar'
    };
  }

  function syncArabicFormFields() {
    const type = document.getElementById('ar-source-type').value;
    const containerLabel = document.getElementById('ar-container-label');
    const containerInput = document.getElementById('ar-container');
    const degreeWrap = document.getElementById('ar-degree-wrap');
    const volWrap = document.getElementById('ar-volume-wrap');
    const issueWrap = document.getElementById('ar-issue-wrap');
    const pagesWrap = document.getElementById('ar-pages-wrap');

    if (type === 'article') {
      containerLabel.textContent = 'اسم المجلة العلمية';
      containerInput.placeholder = 'مثال: المجلة العربية للعلوم التربوية';
      degreeWrap.hidden = true;
      volWrap.hidden = false;
      issueWrap.hidden = false;
      pagesWrap.hidden = false;
    } else if (type === 'thesis') {
      containerLabel.textContent = 'الجامعة والكلية';
      containerInput.placeholder = 'مثال: كلية التربية، جامعة القاهرة';
      degreeWrap.hidden = false;
      volWrap.hidden = true;
      issueWrap.hidden = true;
      pagesWrap.hidden = true;
    } else {
      containerLabel.textContent = 'دار النشر';
      containerInput.placeholder = 'مثال: دار الفكر العربي';
      degreeWrap.hidden = true;
      volWrap.hidden = true;
      issueWrap.hidden = true;
      pagesWrap.hidden = true;
    }
    updateArabicCitationPreview();
  }

  function updateArabicCitationPreview() {
    const preview = document.getElementById('ar-apa-preview');
    const built = buildArabicApa7();
    if (!built) {
      preview.textContent = 'املأ بيانات المؤلف والعنوان بالأعلى لتوليد التوثيق تلقائيًا.';
      return;
    }
    preview.innerHTML = built.html;
  }

  function initCitationGenerator() {
    initTabs();

    document.getElementById('doi-form').addEventListener('submit', handleFetchDoi);

    document.getElementById('btn-copy-doi-apa').addEventListener('click', async () => {
      if (!state.lastDoiCitation) return;
      const ok = await copyToClipboard(state.lastDoiCitation.plain, state.lastDoiCitation.html);
      showToast(ok ? 'تم نسخ توثيق APA 7 مع التنسيق المائل.' : 'تعذّر النسخ.', ok ? 'success' : 'error');
    });

    document.getElementById('btn-copy-doi-plain').addEventListener('click', async () => {
      if (!state.lastDoiCitation) return;
      const ok = await copyToClipboard(state.lastDoiCitation.plain);
      showToast(ok ? 'تم نسخ التوثيق كنص عادي.' : 'تعذّر النسخ.', ok ? 'success' : 'error');
    });

    document.getElementById('btn-save-doi-vault').addEventListener('click', () => {
      if (!state.lastDoiCitation) return;
      const c = state.lastDoiCitation;
      state.studies.unshift({
        id: uid('study'),
        title: c.title,
        author: c.author,
        year: c.year === 'n.d.' ? '' : c.year,
        lang: 'en',
        link: c.doiUrl,
        apa: c.plain,
        apaHtml: c.html,
        notes: '',
        project: 'مراجع DOI',
        isDemo: false
      });
      writeStorage(STORAGE_KEYS.studies, state.studies);
      renderVaultFilters();
      renderVault();
      updateDashboardStats();
      showToast('تم حفظ الدراسة في خزنة الدراسات السابقة.', 'success');
    });

    // Arabic form listeners
    document.getElementById('ar-source-type').addEventListener('change', syncArabicFormFields);
    ['ar-author', 'ar-year', 'ar-title', 'ar-container', 'ar-degree', 'ar-volume', 'ar-issue', 'ar-pages', 'ar-url'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateArabicCitationPreview);
      document.getElementById(id).addEventListener('change', updateArabicCitationPreview);
    });

    document.getElementById('btn-copy-ar-apa').addEventListener('click', async () => {
      const built = buildArabicApa7();
      if (!built) {
        showToast('أدخل بيانات المرجع العربي أولًا.', 'error');
        return;
      }
      const ok = await copyToClipboard(built.plain, built.html);
      showToast(ok ? 'تم نسخ التوثيق العربي مع التنسيق.' : 'تعذّر النسخ.', ok ? 'success' : 'error');
    });

    document.getElementById('btn-copy-ar-plain').addEventListener('click', async () => {
      const built = buildArabicApa7();
      if (!built) {
        showToast('أدخل بيانات المرجع العربي أولًا.', 'error');
        return;
      }
      const ok = await copyToClipboard(built.plain);
      showToast(ok ? 'تم نسخ التوثيق كنص عادي.' : 'تعذّر النسخ.', ok ? 'success' : 'error');
    });

    document.getElementById('btn-save-ar-vault').addEventListener('click', () => {
      const built = buildArabicApa7();
      if (!built || !document.getElementById('ar-title').value.trim()) {
        showToast('أدخل اسم المؤلف وعنوان الدراسة قبل الحفظ في الخزنة.', 'error');
        document.getElementById('ar-title').focus();
        return;
      }
      state.studies.unshift({
        id: uid('study'),
        title: built.title,
        author: built.author,
        year: built.year === 'د.ت.' ? '' : built.year,
        lang: 'ar',
        link: built.link,
        apa: built.plain,
        apaHtml: built.html,
        notes: '',
        project: 'مراجع عربية',
        isDemo: false
      });
      writeStorage(STORAGE_KEYS.studies, state.studies);
      renderVaultFilters();
      renderVault();
      updateDashboardStats();
      showToast('تم حفظ المرجع العربي في خزنة الدراسات السابقة.', 'success');
    });

    document.getElementById('btn-reset-ar-form').addEventListener('click', () => {
      document.getElementById('arabic-cite-form').reset();
      syncArabicFormFields();
    });

    syncArabicFormFields();
  }

  /* ------------------------------------------------------------------------
     Module D: My Research Vault & UTF-8 BOM CSV Export
     ------------------------------------------------------------------------ */
  function extractUniqueProjects() {
    const set = new Set();
    state.studies.forEach((s) => {
      String(s.project || '')
        .split(/[,،]/)
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((tag) => set.add(tag));
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'ar'));
  }

  function extractUniqueYears() {
    const set = new Set();
    state.studies.forEach((s) => {
      const y = String(s.year || '').trim();
      if (y) set.add(y);
    });
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }

  function renderVaultFilters() {
    const projSel = document.getElementById('vault-filter-project');
    const yearSel = document.getElementById('vault-filter-year');
    const curProj = projSel.value;
    const curYear = yearSel.value;

    projSel.innerHTML = '<option value="all">كل المشاريع والوسوم</option>';
    extractUniqueProjects().forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p;
      opt.textContent = p;
      projSel.appendChild(opt);
    });
    if (Array.from(projSel.options).some((o) => o.value === curProj)) projSel.value = curProj;

    yearSel.innerHTML = '<option value="all">كل السنوات</option>';
    extractUniqueYears().forEach((y) => {
      const opt = document.createElement('option');
      opt.value = y;
      opt.textContent = y;
      yearSel.appendChild(opt);
    });
    if (Array.from(yearSel.options).some((o) => o.value === curYear)) yearSel.value = curYear;
  }

  function getFilteredStudies() {
    const q = document.getElementById('vault-search').value.trim().toLowerCase();
    const proj = document.getElementById('vault-filter-project').value;
    const lang = document.getElementById('vault-filter-lang').value;
    const year = document.getElementById('vault-filter-year').value;

    return state.studies.filter((s) => {
      if (lang !== 'all' && s.lang !== lang) return false;
      if (year !== 'all' && String(s.year || '').trim() !== year) return false;
      if (proj !== 'all') {
        const tags = String(s.project || '').split(/[,،]/).map((t) => t.trim());
        if (!tags.includes(proj)) return false;
      }
      if (q) {
        const hay = `${s.title} ${s.author} ${s.year} ${s.apa} ${s.notes} ${s.project} ${s.link}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }

  function renderVault() {
    const tbody = document.getElementById('vault-tbody');
    const empty = document.getElementById('vault-empty');
    const countLabel = document.getElementById('vault-count-label');
    const filtered = getFilteredStudies();

    countLabel.textContent = `عرض ${filtered.length} من أصل ${state.studies.length} دراسة`;
    tbody.innerHTML = '';
    empty.hidden = filtered.length > 0;

    filtered.forEach((s) => {
      const tr = document.createElement('tr');
      if (s.isDemo) tr.className = 'is-demo-row';

      const safeLink = sanitizeUrl(s.link);
      const tags = String(s.project || '')
        .split(/[,،]/)
        .map((t) => t.trim())
        .filter(Boolean);

      const apaDisplay = s.apaHtml ? s.apaHtml : escapeHtml(s.apa || '—');
      const linkHtml = safeLink
        ? `<a href="${escapeHtml(safeLink)}" target="_blank" rel="noopener noreferrer" dir="ltr">فتح الرابط ↗</a>`
        : '<span class="text-muted">—</span>';

      tr.innerHTML = `
        <th scope="row">
          <div>${escapeHtml(s.title)}</div>
          ${s.isDemo ? '<span class="badge badge-demo" style="margin-block-start:0.35rem">مثال توضيحي</span>' : ''}
        </th>
        <td>${escapeHtml(s.author || '—')}</td>
        <td>${escapeHtml(s.year || '—')}</td>
        <td><span class="badge ${s.lang === 'ar' ? 'badge-local' : 'badge-primary'}">${s.lang === 'ar' ? 'عربي' : 'إنجليزي'}</span></td>
        <td>${linkHtml}</td>
        <td class="cell-citation">
          <div dir="${s.lang === 'en' ? 'ltr' : 'rtl'}">${apaDisplay}</div>
          ${s.apa ? `<button type="button" class="btn btn-outline btn-xs btn-copy-row-apa" data-id="${escapeHtml(s.id)}" style="margin-block-start:0.4rem">نسخ APA</button>` : ''}
        </td>
        <td class="cell-notes">${escapeHtml(s.notes || '—')}</td>
        <td>
          <div class="tags-wrap">
            ${tags.length ? tags.map((tag) => `<span class="badge badge-tag">${escapeHtml(tag)}</span>`).join('') : '<span class="text-muted">—</span>'}
          </div>
        </td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-outline btn-xs btn-edit-study" data-id="${escapeHtml(s.id)}">تعديل</button>
            <button type="button" class="btn btn-danger-soft btn-xs btn-delete-study" data-id="${escapeHtml(s.id)}">حذف</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll('.btn-copy-row-apa').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const s = state.studies.find((item) => item.id === btn.dataset.id);
        if (!s || !s.apa) return;
        const ok = await copyToClipboard(s.apa, s.apaHtml || escapeHtml(s.apa));
        showToast(ok ? 'تم نسخ توثيق الدراسة.' : 'تعذّر النسخ.', ok ? 'success' : 'error');
      });
    });

    tbody.querySelectorAll('.btn-edit-study').forEach((btn) => {
      btn.addEventListener('click', () => openStudyDialog(btn.dataset.id));
    });

    tbody.querySelectorAll('.btn-delete-study').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = state.studies.find((item) => item.id === btn.dataset.id);
        if (!s) return;
        openConfirmDialog('حذف دراسة', `هل تريد حذف الدراسة «${s.title}» من الخزنة؟`, 'حذف', () => {
          state.studies = state.studies.filter((item) => item.id !== s.id);
          writeStorage(STORAGE_KEYS.studies, state.studies);
          renderVaultFilters();
          renderVault();
          updateDashboardStats();
          showToast('تم حذف الدراسة من الخزنة.', 'success');
        });
      });
    });
  }

  function openStudyDialog(id = null) {
    const dlg = document.getElementById('study-dialog');
    const title = document.getElementById('study-dialog-title');
    if (id) {
      const s = state.studies.find((item) => item.id === id);
      if (!s) return;
      title.textContent = 'تعديل بيانات الدراسة';
      document.getElementById('study-id').value = s.id;
      document.getElementById('study-is-demo').value = s.isDemo ? 'true' : 'false';
      document.getElementById('study-title').value = s.title;
      document.getElementById('study-author').value = s.author || '';
      document.getElementById('study-year').value = s.year || '';
      document.getElementById('study-lang').value = s.lang || 'ar';
      document.getElementById('study-link').value = s.link || '';
      document.getElementById('study-project').value = s.project || '';
      document.getElementById('study-apa').value = s.apa || '';
      document.getElementById('study-notes').value = s.notes || '';
    } else {
      title.textContent = 'إضافة دراسة إلى الخزنة';
      document.getElementById('study-form').reset();
      document.getElementById('study-id').value = '';
      document.getElementById('study-is-demo').value = 'false';
    }
    dlg.showModal();
  }

  function csvEscapeCell(val) {
    let str = String(val ?? '').replace(/\r?\n/g, ' ');
    // Protect Excel from formula injection while keeping normal citations/URLs intact
    if (/^[=+\-@\t\r]/.test(str) && !/^\[/.test(str)) {
      str = `'${str}`;
    }
    return `"${str.replace(/"/g, '""')}"`;
  }

  function buildVaultCsv(rows) {
    const headers = [
      'عنوان الدراسة',
      'المؤلف',
      'السنة',
      'اللغة',
      'الرابط / DOI',
      'التوثيق (APA 7)',
      'ملاحظاتي / ملخصي',
      'المشروع / الوسوم'
    ];
    const lines = [headers.map(csvEscapeCell).join(',')];
    rows.forEach((s) => {
      lines.push(
        [
          s.title,
          s.author,
          s.year,
          s.lang === 'ar' ? 'عربي' : 'إنجليزي',
          s.link,
          s.apa,
          s.notes,
          s.project
        ]
          .map(csvEscapeCell)
          .join(',')
      );
    });
    // Prepend UTF-8 BOM (\uFEFF) so Microsoft Excel opens Arabic text cleanly
    return '\uFEFF' + lines.join('\r\n');
  }

  function initVault() {
    document.getElementById('btn-add-study').addEventListener('click', () => openStudyDialog(null));
    document.getElementById('btn-clear-demo-vault').addEventListener('click', () => clearDemoData('vault'));

    ['vault-search', 'vault-filter-project', 'vault-filter-lang', 'vault-filter-year'].forEach((id) => {
      const el = document.getElementById(id);
      el.addEventListener('input', renderVault);
      el.addEventListener('change', renderVault);
    });

    document.getElementById('btn-reset-vault-filters').addEventListener('click', () => {
      document.getElementById('vault-search').value = '';
      document.getElementById('vault-filter-project').value = 'all';
      document.getElementById('vault-filter-lang').value = 'all';
      document.getElementById('vault-filter-year').value = 'all';
      renderVault();
    });

    document.getElementById('btn-export-csv').addEventListener('click', () => {
      const rows = getFilteredStudies();
      if (rows.length === 0) {
        showToast('لا توجد دراسات لتصديرها حاليًا.', 'error');
        return;
      }
      const csvContent = buildVaultCsv(rows);
      const dateStr = new Date().toISOString().slice(0, 10);
      downloadFile(`academic-research-vault-${dateStr}.csv`, csvContent, 'text/csv;charset=utf-8;');
      showToast(`تم تصدير ${rows.length} دراسة إلى ملف Excel (CSV) بترميز UTF-8 BOM.`, 'success');
    });

    document.getElementById('study-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('study-id').value;
      const apaPlain = document.getElementById('study-apa').value.trim();
      const entry = {
        id: id || uid('study'),
        title: document.getElementById('study-title').value.trim(),
        author: document.getElementById('study-author').value.trim(),
        year: document.getElementById('study-year').value.trim(),
        lang: document.getElementById('study-lang').value,
        link: document.getElementById('study-link').value.trim(),
        project: document.getElementById('study-project').value.trim(),
        apa: apaPlain,
        apaHtml: '',
        notes: document.getElementById('study-notes').value.trim(),
        isDemo: false
      };

      if (id) {
        const idx = state.studies.findIndex((s) => s.id === id);
        if (idx >= 0) {
          // Preserve HTML italics if user did not change plain APA text
          if (state.studies[idx].apa === apaPlain && state.studies[idx].apaHtml) {
            entry.apaHtml = state.studies[idx].apaHtml;
          }
          state.studies[idx] = entry;
        }
        showToast('تم تحديث بيانات الدراسة.', 'success');
      } else {
        state.studies.unshift(entry);
        showToast('تمت إضافة الدراسة إلى الخزنة.', 'success');
      }

      writeStorage(STORAGE_KEYS.studies, state.studies);
      renderVaultFilters();
      renderVault();
      updateDashboardStats();
      document.getElementById('study-dialog').close('saved');
    });

    renderVaultFilters();
    renderVault();
  }

  /* ------------------------------------------------------------------------
     Module E: Bilingual Keyword Mapper
     ------------------------------------------------------------------------ */
  function renderGlossary() {
    const grid = document.getElementById('glossary-grid');
    const empty = document.getElementById('glossary-empty');
    const q = document.getElementById('glossary-search').value.trim().toLowerCase();

    const filtered = state.glossary.filter((term) => {
      if (!q) return true;
      return `${term.ar} ${term.en} ${term.synonyms || ''}`.toLowerCase().includes(q);
    });

    grid.innerHTML = '';
    empty.hidden = filtered.length > 0;

    filtered.forEach((term) => {
      const syns = String(term.synonyms || '')
        .split(/[,،]/)
        .map((s) => s.trim())
        .filter(Boolean);

      const cleanAr = term.ar.replace(/^\[مثال توضيحي\]\s*/, '');
      const booleanGroup = [`"${cleanAr}"`, `"${term.en}"`, ...syns.map((s) => `"${s}"`)].join(' OR ');

      const card = document.createElement('article');
      card.className = `term-card${term.isDemo ? ' is-demo-card' : ''}`;
      card.innerHTML = `
        <div class="term-head">
          <div>
            <h3 class="term-ar">${escapeHtml(term.ar)}</h3>
            <p class="term-en" dir="ltr" lang="en">${escapeHtml(term.en)}</p>
          </div>
          ${term.isDemo ? '<span class="badge badge-demo">مثال توضيحي</span>' : ''}
        </div>
        ${syns.length ? `<div class="term-synonyms">${syns.map((s) => `<span class="badge badge-tag">${escapeHtml(s)}</span>`).join('')}</div>` : ''}
        <div class="term-actions">
          <button type="button" class="btn btn-primary btn-xs btn-send-ar" data-val="${escapeHtml(cleanAr)}">بحث عربي</button>
          <button type="button" class="btn btn-outline btn-xs btn-send-en" data-val="${escapeHtml(term.en)}">بحث إنجليزي</button>
          ${syns.length ? `<button type="button" class="btn btn-accent btn-xs btn-send-or" data-val="${escapeHtml(booleanGroup)}" title="إرسال معادلة OR شاملة لجميع المرادفات">بحث شامل (OR)</button>` : ''}
          <button type="button" class="btn btn-ghost btn-xs btn-edit-term" data-id="${escapeHtml(term.id)}" style="margin-inline-start:auto">تعديل</button>
          <button type="button" class="btn btn-ghost btn-xs btn-delete-term" data-id="${escapeHtml(term.id)}" style="color:var(--danger)">حذف</button>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('.btn-send-ar, .btn-send-en, .btn-send-or').forEach((btn) => {
      btn.addEventListener('click', () => transferToUnifiedSearch(btn.dataset.val));
    });

    grid.querySelectorAll('.btn-edit-term').forEach((btn) => {
      btn.addEventListener('click', () => openTermDialog(btn.dataset.id));
    });

    grid.querySelectorAll('.btn-delete-term').forEach((btn) => {
      btn.addEventListener('click', () => {
        const term = state.glossary.find((item) => item.id === btn.dataset.id);
        if (!term) return;
        openConfirmDialog('حذف مصطلح', `هل تريد حذف المصطلح «${term.ar}»؟`, 'حذف', () => {
          state.glossary = state.glossary.filter((item) => item.id !== term.id);
          writeStorage(STORAGE_KEYS.glossary, state.glossary);
          renderGlossary();
          updateDashboardStats();
          showToast('تم حذف المصطلح.', 'success');
        });
      });
    });
  }

  function openTermDialog(id = null) {
    const dlg = document.getElementById('term-dialog');
    const title = document.getElementById('term-dialog-title');
    if (id) {
      const term = state.glossary.find((item) => item.id === id);
      if (!term) return;
      title.textContent = 'تعديل مصطلح بحثي';
      document.getElementById('term-id').value = term.id;
      document.getElementById('term-is-demo').value = term.isDemo ? 'true' : 'false';
      document.getElementById('term-ar').value = term.ar;
      document.getElementById('term-en').value = term.en;
      document.getElementById('term-synonyms').value = term.synonyms || '';
    } else {
      title.textContent = 'إضافة مصطلح بحثي';
      document.getElementById('term-form').reset();
      document.getElementById('term-id').value = '';
      document.getElementById('term-is-demo').value = 'false';
    }
    dlg.showModal();
  }

  function initGlossary() {
    document.getElementById('btn-add-term').addEventListener('click', () => openTermDialog(null));
    document.getElementById('btn-clear-demo-glossary').addEventListener('click', () => clearDemoData('glossary'));
    document.getElementById('glossary-search').addEventListener('input', renderGlossary);

    document.getElementById('term-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('term-id').value;
      const entry = {
        id: id || uid('term'),
        ar: document.getElementById('term-ar').value.trim(),
        en: document.getElementById('term-en').value.trim(),
        synonyms: document.getElementById('term-synonyms').value.trim(),
        isDemo: false
      };

      if (id) {
        const idx = state.glossary.findIndex((t) => t.id === id);
        if (idx >= 0) state.glossary[idx] = entry;
        showToast('تم تحديث المصطلح.', 'success');
      } else {
        state.glossary.unshift(entry);
        showToast('تمت إضافة المصطلح إلى القاموس.', 'success');
      }
      writeStorage(STORAGE_KEYS.glossary, state.glossary);
      renderGlossary();
      updateDashboardStats();
      document.getElementById('term-dialog').close('saved');
    });

    renderGlossary();
  }

  /* ------------------------------------------------------------------------
     Backup & Restore (Export / Import JSON)
     ------------------------------------------------------------------------ */
  function buildBackupPayload() {
    return {
      app: 'Dr. Mustafa Research Hub',
      version: 1,
      exportedAt: new Date().toISOString(),
      theme: document.documentElement.getAttribute('data-theme') || 'light',
      tools: state.tools,
      studies: state.studies,
      glossary: state.glossary
    };
  }

  function validateBackupPayload(obj) {
    if (!obj || typeof obj !== 'object') return false;
    const hasTools = Array.isArray(obj.tools);
    const hasStudies = Array.isArray(obj.studies);
    const hasGlossary = Array.isArray(obj.glossary);
    return hasTools || hasStudies || hasGlossary;
  }

  function mergeById(existing, incoming) {
    const map = new Map();
    existing.forEach((item) => {
      if (item && item.id) map.set(item.id, item);
    });
    incoming.forEach((item) => {
      if (item && typeof item === 'object') {
        const id = item.id || uid('imp');
        map.set(id, { ...item, id });
      }
    });
    return Array.from(map.values());
  }

  function applyImportedData(data, mode) {
    if (mode === 'replace') {
      if (Array.isArray(data.tools)) state.tools = data.tools;
      if (Array.isArray(data.studies)) state.studies = data.studies;
      if (Array.isArray(data.glossary)) state.glossary = data.glossary;
    } else {
      if (Array.isArray(data.tools)) state.tools = mergeById(state.tools, data.tools);
      if (Array.isArray(data.studies)) state.studies = mergeById(state.studies, data.studies);
      if (Array.isArray(data.glossary)) state.glossary = mergeById(state.glossary, data.glossary);
    }
    if (data.theme === 'light' || data.theme === 'dark') {
      document.documentElement.setAttribute('data-theme', data.theme);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, data.theme);
      } catch {
        // ignore
      }
    }
    writeStorage(STORAGE_KEYS.tools, state.tools);
    writeStorage(STORAGE_KEYS.studies, state.studies);
    writeStorage(STORAGE_KEYS.glossary, state.glossary);

    renderTools();
    renderVaultFilters();
    renderVault();
    renderGlossary();
    updateDashboardStats();
    showToast(mode === 'replace' ? 'تم استبدال البيانات واستعادة النسخة الاحتياطية بنجاح.' : 'تم دمج بيانات النسخة الاحتياطية بنجاح.', 'success');
  }

  function initBackupRestore() {
    const fileInput = document.getElementById('import-file-input');

    document.getElementById('btn-export-json').addEventListener('click', () => {
      const payload = buildBackupPayload();
      const dateStr = new Date().toISOString().slice(0, 10);
      downloadFile(`academic-research-hub-backup-${dateStr}.json`, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
      showToast('تم تنزيل النسخة الاحتياطية الكاملة (JSON).', 'success');
    });

    document.getElementById('btn-import-json').addEventListener('click', () => {
      fileInput.value = '';
      fileInput.click();
    });

    fileInput.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          if (!validateBackupPayload(parsed)) {
            showToast('ملف JSON غير مطابق لبنية النسخ الاحتياطي للمنصة.', 'error');
            return;
          }
          state.pendingImportData = parsed;
          const tCount = Array.isArray(parsed.tools) ? parsed.tools.length : 0;
          const sCount = Array.isArray(parsed.studies) ? parsed.studies.length : 0;
          const gCount = Array.isArray(parsed.glossary) ? parsed.glossary.length : 0;
          document.getElementById('import-dialog-summary').textContent =
            `تم قراءة الملف بنجاح ويحتوي على: ${sCount} دراسة، و${tCount} أداة، و${gCount} مصطلح. اختر طريقة الاستعادة:`;
          document.getElementById('import-dialog').showModal();
        } catch {
          showToast('تعذّرت قراءة ملف JSON — تأكد أنه ملف نصي صالح غير تالف.', 'error');
        }
      };
      reader.onerror = () => showToast('حدث خطأ أثناء قراءة الملف.', 'error');
      reader.readAsText(file, 'utf-8');
    });

    document.getElementById('btn-clear-demo-global').addEventListener('click', () => clearDemoData('all'));
  }

  /* ------------------------------------------------------------------------
     PWA Registration (Only on http/https localhost, never on file://)
     ------------------------------------------------------------------------ */
  function initPwa() {
    const installBtn = document.getElementById('btn-install-pwa');

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      installBtn.hidden = false;
    });

    installBtn.addEventListener('click', async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      installBtn.hidden = true;
    });

    window.addEventListener('appinstalled', () => {
      installBtn.hidden = true;
      showToast('تم تثبيت منصة دكتور مصطفى للبحث العلمي على جهازك بنجاح.', 'success');
    });

    if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silent fail if sw.js unavailable
      });
    }
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    loadAllData();
    initTheme();
    setupDialogs();
    initNavigation();
    initSearchLauncher();
    initToolsDirectory();
    initCitationGenerator();
    initVault();
    initGlossary();
    initBackupRestore();
    updateDashboardStats();
    initPwa();
  }

  // Expose minimal pure helpers only for automated unit verification if needed
  window.__ARH_TEST_API__ = {
    cleanDoiInput,
    isValidDoi,
    buildApa7FromCrossRef,
    buildVaultCsv,
    validateBackupPayload,
    toApaSentenceCase
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
