'use strict';
/* Markbook — quiz marks out of 10.
   Everything lives in this file and in localStorage on the phone. No account, no server. */

(function () {
  var STORE_KEY = 'markbook.v1';
  var APP_VERSION = '1.0.1';
  var PASS = 5;

  /* ------------------------------------------------------------------ strings */

  var EN = {
    appName: 'Markbook',
    tagline: 'Quiz marks out of 10, saved on this phone.',
    yourClasses: 'Your classes',
    newClass: 'New class',
    className: 'Class name',
    classNameHint: '1BACSH-1',
    pasteList: 'Student list',
    pasteHint: 'One name per line. For an Arabic name too, put it after a |',
    pasteExample: 'Youssef El Amrani | يوسف العمراني',
    create: 'Create',
    cancel: 'Cancel',
    save: 'Save',
    close: 'Close',
    back: 'Back',
    students: 'students',
    studentsOne: 'student',
    quizzes: 'quizzes',
    quizzesOne: 'quiz',
    noClassesTitle: 'No classes yet',
    noClassesBody: 'Add a class and paste your list once. After that, marking a quiz takes about a minute.',
    addStudents: 'Add students',
    addStudentsHint: 'Paste names, one name per line.',
    add: 'Add',
    duplicates: 'Already in this class',
    duplicatesBody: 'These names are already here, so they were skipped:',
    noStudents: 'No students yet',
    studentOptions: 'Student options',
    removeStudent: 'Remove from class',
    removeStudentQ: 'Remove this student?',
    removeStudentBody: 'Their marks in every quiz will be removed from this phone.',
    remove: 'Remove',
    needName: 'Add at least one name.',
    needClassName: 'Give the class a name.',
    classAverage: 'Class average',
    below5: 'Below 5',
    noQuizzes: 'No quizzes yet',
    noQuizzesBody: 'Tap New quiz, then mark the whole class with the number pad.',
    newQuiz: 'New quiz',
    quizName: 'Quiz name',
    quizNameHint: 'Quiz 1',
    date: 'Date',
    markedOf: '{n} of {m} marked',
    done: 'Done',
    absent: 'Absent',
    clear: 'Clear',
    undo: 'Undo',
    undid: 'Undone',
    average: 'Average',
    passed: '{n} of {m} passed',
    passMark: 'Pass mark 5',
    distribution: 'Marks',
    editMarks: 'Edit marks',
    exportCsv: 'Export Excel',
    exportBackup: 'Export a backup',
    restoreBackup: 'Restore a backup',
    settings: 'Settings',
    language: 'Language',
    theme: 'Appearance',
    auto: 'Auto',
    light: 'Light',
    dark: 'Dark',
    privacy: 'Your data stays on this phone. No account, no server, no sign-up.',
    install: 'Install on this phone',
    installHint: 'In your browser menu, choose "Add to Home screen".',
    trend: 'Trend',
    noMarks: 'No marks yet',
    byName: 'A–Z',
    weakest: 'Weakest first',
    deleteClass: 'Delete class',
    deleteClassQ: 'Delete this class?',
    deleteClassBody: 'Its students and every quiz in it will be removed from this phone. This cannot be undone.',
    delete: 'Delete',
    deleteQuizQ: 'Delete this quiz?',
    deleteQuizBody: 'The marks in it will be removed from this phone.',
    restoreQ: 'Restore this backup?',
    restoreBody: 'This replaces everything on the phone now: {classes} classes and {students} students.',
    restore: 'Restore',
    badFile: 'That file is not a Markbook backup.',
    saved: 'Saved',
    markedAll: 'All marked',
    studentAvg: 'Average',
    quizzesTaken: 'Quizzes marked',
    passCount: 'Passes',
    bestMark: 'Best',
    csvStudent: 'Student',
    csvNameAr: 'Arabic name',
    csvAverage: 'Average',
    csvPasses: 'Passes',
    csvAbsent: 'Absent',
    notMarked: 'Not marked',
    pickStudent: 'Tap a name to start',
    keypadHint: 'Tap a number and it moves to the next student.',
    mark: 'Mark',
    storageFull: 'This phone has no space left to save.',
    fileCsvNote: 'Open this file in Excel or Google Sheets.',
    classOptions: 'Class options',
    quizOptions: 'Quiz options',
    rename: 'Rename',
    studentCount: 'Students',
    quizCount: 'Quizzes',
    thisQuiz: 'This quiz',
    allClasses: 'All classes',
    updated: 'Saved on this phone',
    installReady: 'Install Markbook?',
    installDone: 'Installed'
  };

  var AR = {
    appName: 'دفتر النقط',
    tagline: 'نقط الفروض من 10، محفوظة على هذا الهاتف.',
    yourClasses: 'أقسامك',
    newClass: 'قسم جديد',
    className: 'اسم القسم',
    classNameHint: '1BACSH-1',
    pasteList: 'لائحة التلاميذ',
    pasteHint: 'اسم واحد في كل سطر. ولإضافة الاسم بالعربية أيضًا، ضعه بعد |',
    pasteExample: 'Youssef El Amrani | يوسف العمراني',
    create: 'إنشاء',
    cancel: 'إلغاء',
    save: 'حفظ',
    close: 'إغلاق',
    back: 'رجوع',
    students: 'تلميذ',
    studentsOne: 'تلميذ',
    quizzes: 'فرض',
    quizzesOne: 'فرض',
    noClassesTitle: 'لا يوجد قسم بعد',
    noClassesBody: 'أضف قسمًا والصق لائحته مرة واحدة. بعد ذلك لا يستغرق تنقيط الفرض أكثر من دقيقة.',
    addStudents: 'إضافة تلاميذ',
    addStudentsHint: 'الصق الأسماء، اسمًا في كل سطر.',
    add: 'إضافة',
    duplicates: 'موجودون في القسم',
    duplicatesBody: 'هذه الأسماء موجودة أصلًا، لذلك تم تجاهلها:',
    noStudents: 'لا تلاميذ بعد',
    studentOptions: 'خيارات التلميذ',
    removeStudent: 'إزالة من القسم',
    removeStudentQ: 'إزالة هذا التلميذ؟',
    removeStudentBody: 'ستُحذف نقطهم في كل الفروض من هذا الهاتف.',
    remove: 'إزالة',
    needName: 'أضف اسمًا واحدًا على الأقل.',
    needClassName: 'أعطِ القسم اسمًا.',
    classAverage: 'معدل القسم',
    below5: 'أقل من 5',
    noQuizzes: 'لا يوجد فرض بعد',
    noQuizzesBody: 'اضغط «فرض جديد» ثم نقط القسم كله بلوحة الأرقام.',
    newQuiz: 'فرض جديد',
    quizName: 'اسم الفرض',
    quizNameHint: 'الفرض الأول',
    date: 'التاريخ',
    markedOf: '{n} من {m} مُنقّط',
    done: 'تم',
    absent: 'غائب',
    clear: 'مسح',
    undo: 'تراجع',
    undid: 'تم التراجع',
    average: 'المعدل',
    passed: 'نجح {n} من {m}',
    passMark: 'نقطة النجاح 5',
    distribution: 'توزيع النقط',
    editMarks: 'تعديل النقط',
    exportCsv: 'تصدير إكسل',
    exportBackup: 'تصدير نسخة احتياطية',
    restoreBackup: 'استعادة نسخة احتياطية',
    settings: 'الإعدادات',
    language: 'اللغة',
    theme: 'المظهر',
    auto: 'تلقائي',
    light: 'فاتح',
    dark: 'داكن',
    privacy: 'بياناتك تبقى على هذا الهاتف. لا حساب، لا خادم، لا تسجيل.',
    install: 'ثبّت على هذا الهاتف',
    installHint: 'من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية».',
    trend: 'التطور',
    noMarks: 'لا نقط بعد',
    byName: 'أبجديًا',
    weakest: 'الأضعف أولًا',
    deleteClass: 'حذف القسم',
    deleteClassQ: 'حذف هذا القسم؟',
    deleteClassBody: 'سيُحذف تلاميذه وكل فروضه من هذا الهاتف. لا يمكن التراجع.',
    delete: 'حذف',
    deleteQuizQ: 'حذف هذا الفرض؟',
    deleteQuizBody: 'ستُحذف نقط هذا الفرض من هذا الهاتف.',
    restoreQ: 'استعادة هذه النسخة؟',
    restoreBody: 'سيستبدل هذا كل ما على الهاتف الآن: {classes} أقسام و{students} تلاميذ.',
    restore: 'استعادة',
    badFile: 'هذا الملف ليس نسخة احتياطية من دفتر النقط.',
    saved: 'تم الحفظ',
    markedAll: 'تم تنقيط الجميع',
    studentAvg: 'المعدل',
    quizzesTaken: 'فروض منقّطة',
    passCount: 'النجاحات',
    bestMark: 'أعلى نقطة',
    csvStudent: 'التلميذ',
    csvNameAr: 'الاسم بالعربية',
    csvAverage: 'المعدل',
    csvPasses: 'النجاحات',
    csvAbsent: 'غائب',
    notMarked: 'غير منقّط',
    pickStudent: 'اضغط على اسم لتبدأ',
    keypadHint: 'اضغط رقمًا فينتقل إلى التلميذ التالي.',
    mark: 'النقطة',
    storageFull: 'لا توجد مساحة كافية في هذا الهاتف للحفظ.',
    fileCsvNote: 'افتح هذا الملف في إكسل أو Google Sheets.',
    classOptions: 'خيارات القسم',
    quizOptions: 'خيارات الفرض',
    rename: 'تغيير الاسم',
    studentCount: 'التلاميذ',
    quizCount: 'الفروض',
    thisQuiz: 'هذا الفرض',
    allClasses: 'كل الأقسام',
    updated: 'محفوظ على هذا الهاتف',
    installReady: 'تثبيت دفتر النقط؟',
    installDone: 'تم التثبيت'
  };

  var LANG = 'en';
  function t(key, vars) {
    var dict = LANG === 'ar' ? AR : EN;
    var s = dict[key];
    if (s === undefined) s = EN[key];
    if (s === undefined) s = key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(String(vars[k]));
      });
    }
    return s;
  }

  /* ------------------------------------------------------------------ store */

  var db = loadDb();
  var ui = {
    sort: 'name',
    selected: null,
    undo: [],
    sheet: null,
    sheetError: '',
    toast: null,
    toastTimer: null,
    deferredPrompt: null,
    pendingImport: null
  };

  function freshDb() {
    return { version: 1, settings: { lang: 'en', theme: 'auto' }, classes: [] };
  }

  function loadDb() {
    var data;
    try {
      data = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    } catch (e) {
      data = null;
    }
    return normalizeDb(data);
  }

  function normalizeDb(data) {
    if (!data || typeof data !== 'object') return freshDb();
    var out = freshDb();
    if (data.settings && typeof data.settings === 'object') {
      out.settings.lang = data.settings.lang === 'ar' ? 'ar' : 'en';
      out.settings.theme = ['auto', 'light', 'dark'].indexOf(data.settings.theme) >= 0 ? data.settings.theme : 'auto';
    }
    if (Array.isArray(data.classes)) {
      out.classes = data.classes.map(normalizeClass).filter(Boolean);
    }
    return out;
  }

  function normalizeClass(c) {
    if (!c || typeof c !== 'object') return null;
    var cls = {
      id: typeof c.id === 'string' && c.id ? c.id : uid('c'),
      name: String(c.name || '').trim() || 'Class',
      createdAt: c.createdAt || new Date().toISOString(),
      students: [],
      quizzes: []
    };
    if (Array.isArray(c.students)) {
      cls.students = c.students.map(function (s) {
        if (!s || typeof s !== 'object') return null;
        var name = String(s.name || '').trim();
        if (!name) return null;
        return {
          id: typeof s.id === 'string' && s.id ? s.id : uid('s'),
          name: name,
          nameAr: String(s.nameAr || '').trim()
        };
      }).filter(Boolean);
    }
    if (Array.isArray(c.quizzes)) {
      cls.quizzes = c.quizzes.map(function (q) {
        if (!q || typeof q !== 'object') return null;
        var marks = {};
        if (q.marks && typeof q.marks === 'object') {
          Object.keys(q.marks).forEach(function (sid) {
            var m = q.marks[sid];
            if (m === 'A' || m === 'a') marks[sid] = 'A';
            else if (typeof m === 'number' && m >= 0 && m <= 10) marks[sid] = Math.round(m * 10) / 10;
          });
        }
        return {
          id: typeof q.id === 'string' && q.id ? q.id : uid('q'),
          name: String(q.name || '').trim() || 'Quiz',
          date: /^\d{4}-\d{2}-\d{2}$/.test(q.date || '') ? q.date : todayIso(),
          marks: marks
        };
      }).filter(Boolean);
    }
    return cls;
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(db));
      return true;
    } catch (e) {
      toast(t('storageFull'));
      return false;
    }
  }

  function uid(prefix) {
    return prefix + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function todayIso() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function getClass(id) {
    for (var i = 0; i < db.classes.length; i++) if (db.classes[i].id === id) return db.classes[i];
    return null;
  }

  function getQuiz(cls, id) {
    for (var i = 0; i < cls.quizzes.length; i++) if (cls.quizzes[i].id === id) return cls.quizzes[i];
    return null;
  }

  function getStudent(cls, id) {
    for (var i = 0; i < cls.students.length; i++) if (cls.students[i].id === id) return cls.students[i];
    return null;
  }

  /* ------------------------------------------------------------------ numbers */

  function isNum(v) { return typeof v === 'number' && isFinite(v); }

  function mean(list) {
    if (!list.length) return null;
    var sum = 0;
    for (var i = 0; i < list.length; i++) sum += list[i];
    return sum / list.length;
  }

  function round1(n) {
    if (n === null || n === undefined) return null;
    return Math.round(n * 10) / 10;
  }

  function plural(n, key) {
    return n + ' ' + t(n === 1 ? key + 'One' : key);
  }

  function fmt(n) {
    var r = round1(n);
    if (r === null) return '–';
    return (Math.abs(r - Math.round(r)) < 0.05 ? String(Math.round(r)) : r.toFixed(1));
  }

  function quizStats(cls, quiz) {
    var values = [], absent = 0, entered = 0;
    cls.students.forEach(function (s) {
      var m = quiz.marks[s.id];
      if (m === undefined) return;
      entered++;
      if (m === 'A') { absent++; return; }
      if (isNum(m)) values.push(m);
    });
    return {
      average: mean(values),
      values: values,
      passes: values.filter(function (v) { return v >= PASS; }).length,
      marked: values.length,
      absent: absent,
      entered: entered,
      total: cls.students.length
    };
  }

  function classStats(cls) {
    var values = [], below = 0, counted = 0;
    cls.students.forEach(function (s) {
      var st = studentStats(cls, s.id);
      if (st.average !== null) {
        counted++;
        values.push(st.average);
        if (st.average < PASS) below++;
      }
    });
    return { average: mean(values), below: below, counted: counted };
  }

  function studentStats(cls, sid) {
    var marks = [];
    cls.quizzes.forEach(function (q) {
      var m = q.marks[sid];
      if (isNum(m)) marks.push({ quiz: q, mark: m });
    });
    var nums = marks.map(function (x) { return x.mark; });
    return {
      marks: marks,
      average: mean(nums),
      passes: nums.filter(function (v) { return v >= PASS; }).length,
      best: nums.length ? Math.max.apply(null, nums) : null,
      lowest: nums.length ? Math.min.apply(null, nums) : null
    };
  }

  /* ------------------------------------------------------------------ helpers */

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function icon(name) {
    var paths = {
      back: '<path d="M15 5l-7 7 7 7" stroke-linecap="round" stroke-linejoin="round"/>',
      chevron: '<path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" stroke-linecap="round" stroke-linejoin="round"/>',
      plus: '<path d="M12 5v14M5 12h14" stroke-linecap="round"/>',
      more: '<circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/>',
      download: '<path d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" stroke-linecap="round" stroke-linejoin="round"/>',
      grid: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">' + (paths[name] || '') + '</svg>';
  }

  function initials(name) {
    var parts = String(name).trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '·';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function nameHtml(s, sub) {
    var html = '<span class="row-name">' + esc(s.name) + '</span>';
    if (sub !== false) {
      var second = s.nameAr || '';
      if (second) html += '<span class="row-sub" lang="ar">' + esc(second) + '</span>';
    }
    return html;
  }

  function dateLabel(iso) {
    if (!iso) return '';
    var parts = iso.split('-');
    if (parts.length !== 3) return iso;
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (isNaN(d.getTime())) return iso;
    try {
      return d.toLocaleDateString(LANG === 'ar' ? 'ar-MA' : undefined, { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return iso;
    }
  }

  /* ------------------------------------------------------------------ routing */

  var app = document.getElementById('app');

  function parseHash() {
    var raw = (location.hash || '').replace(/^#\/?/, '');
    var p = raw.split('/').filter(Boolean);
    if (p[0] === 'settings') return { name: 'settings' };
    if (p[0] === 'class' && p[1]) {
      if (p[2] === 'quiz' && p[3]) {
        return { name: p[4] === 'results' ? 'quizResults' : 'quizEdit', classId: p[1], quizId: p[3] };
      }
      if (p[2] === 'student' && p[3]) return { name: 'student', classId: p[1], studentId: p[3] };
      return { name: 'class', classId: p[1] };
    }
    return { name: 'classes' };
  }

  function go(hash) {
    if (location.hash === hash) { render(); return; }
    location.hash = hash;
  }

  /* ------------------------------------------------------------------ boot ui */

  function applySettings() {
    LANG = db.settings.lang;
    var root = document.documentElement;
    root.lang = LANG === 'ar' ? 'ar' : 'en';
    root.dir = LANG === 'ar' ? 'rtl' : 'ltr';
    if (db.settings.theme === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', db.settings.theme);
    var dark = db.settings.theme === 'dark' ||
      (db.settings.theme === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0f1213' : '#f4f2ed');
  }

  /* ------------------------------------------------------------------ render */

  function topbar(opts) {
    var left = opts.back
      ? '<a class="iconbtn plain" href="' + opts.back + '" aria-label="' + esc(t('back')) + '">' + icon('back') + '</a>'
      : '';
    return '<header class="topbar"><div class="topbar-row">' + left +
      '<div class="topbar-titles"><h1>' + esc(opts.title) + '</h1>' +
      (opts.sub ? '<div class="sub">' + esc(opts.sub) + '</div>' : '') + '</div>' +
      (opts.right || '') + '</div></header>';
  }

  function render() {
    applySettings();
    var r = parseHash();
    var cls = r.classId ? getClass(r.classId) : null;
    if (r.classId && !cls) { location.hash = '#/'; return; }
    var html;
    if (r.name === 'class') html = viewClass(cls);
    else if (r.name === 'quizEdit') {
      var q = getQuiz(cls, r.quizId);
      if (!q) { location.hash = '#/class/' + cls.id; return; }
      html = viewQuizEdit(cls, q);
    } else if (r.name === 'quizResults') {
      var q2 = getQuiz(cls, r.quizId);
      if (!q2) { location.hash = '#/class/' + cls.id; return; }
      html = viewQuizResults(cls, q2);
    } else if (r.name === 'student') {
      var s = getStudent(cls, r.studentId);
      if (!s) { location.hash = '#/class/' + cls.id; return; }
      html = viewStudent(cls, s);
    } else if (r.name === 'settings') html = viewSettings();
    else html = viewClasses();
    app.innerHTML = html + sheetHtml() + toastHtml();
    afterRender(r);
  }

  function afterRender(r) {
    if (r.name === 'quizEdit' && ui.selected) {
      var row = app.querySelector('.mark-row.is-selected');
      if (row && row.scrollIntoView) row.scrollIntoView({ block: 'center' });
    }
    var input = app.querySelector('.sheet input.input');
    if (input && window.matchMedia('(min-width: 620px)').matches) input.focus();
  }

  /* ------------------------------------------------------------------ classes */

  function viewClasses() {
    var count = db.classes.length;
    var list;
    if (!count) {
      list = '<div class="card"><div class="empty"><div class="glyph">' + icon('grid') + '</div>' +
        '<h3>' + esc(t('noClassesTitle')) + '</h3><p>' + esc(t('noClassesBody')) + '</p></div></div>';
    } else {
      list = '<div class="card">' + db.classes.map(function (c) {
        var st = classStats(c);
        var meta = [plural(c.students.length, 'students'), plural(c.quizzes.length, 'quizzes')];
        if (st.average !== null) meta.push(t('average') + ' ' + fmt(st.average));
        return '<a class="class-card" href="#/class/' + c.id + '">' +
          '<span class="mono-badge">' + esc(initials(c.name)) + '</span>' +
          '<span class="body"><span class="name">' + esc(c.name) + '</span>' +
          '<span class="meta">' + esc(meta.join(' · ')) + '</span></span>' +
          '<span class="chev">' + icon('chevron') + '</span></a>';
      }).join('') + '</div>';
    }
    return topbar({
      title: t('appName'),
      sub: t('tagline'),
      right: '<a class="iconbtn" href="#/settings" aria-label="' + esc(t('settings')) + '">' + icon('gear') + '</a>'
    }) +
      '<main class="main">' +
        '<div class="section"><div class="section-head"><h2>' + esc(t('yourClasses')) + '</h2></div>' + list + '</div>' +
        '<div class="btnrow"><button class="btn primary block" data-act="new-class">' + icon('plus') + esc(t('newClass')) + '</button></div>' +
      '</main>';
  }

  /* ------------------------------------------------------------------ one class */

  function viewClass(cls) {
    var st = classStats(cls);
    var quizzes;
    if (!cls.quizzes.length) {
      quizzes = '<div class="card"><div class="empty"><div class="glyph">' + icon('grid') + '</div>' +
        '<h3>' + esc(t('noQuizzes')) + '</h3><p>' + esc(t('noQuizzesBody')) + '</p></div></div>';
    } else {
      quizzes = '<div class="card">' + cls.quizzes.slice().reverse().map(function (q) {
        var qs = quizStats(cls, q);
        return '<a class="row" href="#/class/' + cls.id + '/quiz/' + q.id + '/results">' +
          '<span class="row-body"><span class="row-name">' + esc(q.name) + '</span>' +
          '<span class="row-sub">' + esc(dateLabel(q.date) + ' · ' + t('markedOf', { n: qs.entered, m: qs.total })) + '</span></span>' +
          '<span class="row-end"><span class="value' + (qs.average === null ? ' muted' : '') + '">' + fmt(qs.average) + '</span>' +
          '<span class="chev">' + icon('chevron') + '</span></span></a>';
      }).join('') + '</div>';
    }

    var students = cls.students.slice();
    if (ui.sort === 'weak') {
      students.sort(function (a, b) {
        var A = studentStats(cls, a.id).average, B = studentStats(cls, b.id).average;
        if (A === null && B === null) return 0;
        if (A === null) return 1;
        if (B === null) return -1;
        return A - B;
      });
    }

    var studentsHtml;
    if (!cls.students.length) {
      studentsHtml = '<div class="card"><div class="empty"><h3>' + esc(t('noStudents')) + '</h3>' +
        '<p>' + esc(t('addStudentsHint')) + '</p>' +
        '<div class="btnrow"><button class="btn small" data-act="add-students">' + esc(t('addStudents')) + '</button></div></div></div>';
    } else {
      studentsHtml = '<div class="card">' + students.map(function (s, i) {
        var ss = studentStats(cls, s.id);
        var tag = ss.average !== null && ss.average < PASS ? '<span class="tag">' + esc(t('below5')) + '</span>' : '';
        return '<a class="row" href="#/class/' + cls.id + '/student/' + s.id + '">' +
          '<span class="row-idx">' + (i + 1) + '</span>' +
          '<span class="row-body">' + nameHtml(s) + '</span>' +
          '<span class="row-end">' + tag + '<span class="value' + (ss.average === null ? ' muted' : '') + '">' + fmt(ss.average) + '</span></span></a>';
      }).join('') + '</div>';
    }

    return topbar({
      title: cls.name,
      sub: plural(cls.students.length, 'students') + ' · ' + plural(cls.quizzes.length, 'quizzes'),
      back: '#/',
      right: '<button class="iconbtn" data-act="class-menu" aria-label="' + esc(t('classOptions')) + '">' + icon('more') + '</button>'
    }) +
      '<main class="main">' +
        '<div class="stats">' +
          '<div class="stat"><div class="v">' + cls.students.length + '</div><div class="k">' + esc(t('studentCount')) + '</div></div>' +
          '<div class="stat"><div class="v">' + cls.quizzes.length + '</div><div class="k">' + esc(t('quizCount')) + '</div></div>' +
          '<div class="stat"><div class="v">' + fmt(st.average) + '</div><div class="k">' + esc(t('average')) + '</div></div>' +
          '<div class="stat"><div class="v">' + st.below + '</div><div class="k">' + esc(t('below5')) + '</div></div>' +
        '</div>' +
        '<div class="section"><div class="section-head"><h2>' + esc(t('quizzes')) + '</h2>' +
          '<button class="linkbtn" data-act="new-quiz">' + esc(t('newQuiz')) + '</button></div>' + quizzes + '</div>' +
        '<div class="section"><div class="section-head"><h2>' + esc(t('students')) + '</h2>' +
          '<button class="linkbtn" data-act="toggle-sort">' + esc(ui.sort === 'name' ? t('weakest') : t('byName')) + '</button></div>' +
          studentsHtml + '</div>' +
      '</main>';
  }

  /* ------------------------------------------------------------------ quiz editor */

  function viewQuizEdit(cls, quiz) {
    var qs = quizStats(cls, quiz);
    var pct = qs.total ? Math.round((qs.entered / qs.total) * 100) : 0;
    var rows = cls.students.map(function (s, i) {
      var m = quiz.marks[s.id];
      var pillClass = 'mark-pill', text;
      if (m === undefined) { pillClass += ' is-empty'; text = '–'; }
      else if (m === 'A') { pillClass += ' is-absent'; text = t('absent'); }
      else text = String(m);
      var spoken = m === undefined ? t('notMarked') : (m === 'A' ? t('absent') : m + ' / 10');
      return '<button class="row mark-row' + (ui.selected === s.id ? ' is-selected' : '') + '" data-act="pick" data-id="' + s.id + '" ' +
        'aria-label="' + esc(s.name + ', ' + spoken) + '">' +
        '<span class="row-idx">' + (i + 1) + '</span>' +
        '<span class="row-body">' + nameHtml(s) + '</span>' +
        '<span class="row-end"><span class="' + pillClass + '">' + esc(text) + '</span></span></button>';
    }).join('');

    var sel = ui.selected ? getStudent(cls, ui.selected) : null;
    var padHead = sel
      ? '<span>' + esc(t('mark')) + ': <strong>' + esc(sel.name) + '</strong></span>' +
        '<span class="pad-actions">' +
        (ui.undo.length ? '<button class="linkbtn" data-act="undo">' + esc(t('undo')) + '</button>' : '') +
        '<button class="linkbtn" data-act="clear-mark">' + esc(t('clear')) + '</button></span>'
      : '<span>' + esc(t('pickStudent')) + '</span><span class="muted small">' + esc(t('keypadHint')) + '</span>';
    var keys = '';
    for (var n = 0; n <= 10; n++) {
      keys += '<button class="key" data-act="key" data-val="' + n + '"' + (sel ? '' : ' disabled') + '>' + n + '</button>';
    }
    keys += '<button class="key wide" data-act="key" data-val="A"' + (sel ? '' : ' disabled') + '>' + esc(t('absent')) + '</button>';

    return topbar({
      title: quiz.name,
      sub: dateLabel(quiz.date) + ' · ' + t('markedOf', { n: qs.entered, m: qs.total }),
      back: '#/class/' + cls.id,
      right: '<button class="btn small" data-act="done">' + esc(t('done')) + '</button>'
    }) +
      '<main class="main">' +
        '<div class="progress-line"><span class="progress-track"><span class="progress-fill" style="width:' + pct + '%"></span></span>' +
          '<span>' + qs.entered + '/' + qs.total + '</span></div>' +
        '<div class="list">' + rows + '</div>' +
        '<div class="editor-pad"><div class="pad-head">' + padHead + '</div><div class="keypad">' + keys + '</div></div>' +
      '</main>';
  }

  /* ------------------------------------------------------------------ quiz results */

  function viewQuizResults(cls, quiz) {
    var qs = quizStats(cls, quiz);
    var counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    qs.values.forEach(function (v) { counts[Math.round(v)] += 1; });
    var max = Math.max.apply(null, counts.concat([1]));
    var bars = counts.map(function (c, i) {
      return '<div class="dist-col' + (i === PASS ? ' pass-start' : '') + '"><div class="bar-wrap"><div class="dist-bar' + (c ? '' : ' zero') + '" style="height:' +
        Math.max(2, Math.round((c / max) * 100)) + '%"></div></div><div class="dist-k">' + i + '</div></div>';
    }).join('');

    var rows = cls.students.map(function (s, i) {
      var m = quiz.marks[s.id];
      var text = m === undefined ? t('notMarked') : (m === 'A' ? t('absent') : String(m));
      var tag = isNum(m) && m < PASS ? '<span class="tag">' + esc(t('below5')) + '</span>' : '';
      return '<a class="row" href="#/class/' + cls.id + '/student/' + s.id + '">' +
        '<span class="row-idx">' + (i + 1) + '</span>' +
        '<span class="row-body">' + nameHtml(s) + '</span>' +
        '<span class="row-end">' + tag + '<span class="value' + (m === undefined || m === 'A' ? ' muted' : '') + '">' + esc(text) + '</span></span></a>';
    }).join('');

    return topbar({
      title: quiz.name,
      sub: dateLabel(quiz.date),
      back: '#/class/' + cls.id,
      right: '<button class="iconbtn" data-act="quiz-menu" aria-label="' + esc(t('quizOptions')) + '">' + icon('more') + '</button>'
    }) +
      '<main class="main">' +
        '<div class="card"><div class="big-average"><div class="n">' + fmt(qs.average) + '<small>/10</small></div>' +
          '<div class="side">' + esc(t('passed', { n: qs.passes, m: qs.marked })) +
          (qs.absent ? '<br>' + esc(qs.absent + ' ' + t('absent').toLowerCase()) : '') + '</div></div>' +
          '<div class="dist">' + bars + '</div>' +
          '<div class="dist-legend">' + esc(t('distribution') + ' · ' + t('passMark')) + '</div>' +
        '</div>' +
        '<div class="btnrow"><a class="btn" href="#/class/' + cls.id + '/quiz/' + quiz.id + '">' + esc(t('editMarks')) + '</a>' +
          '<button class="btn primary" data-act="export-csv" data-id="' + quiz.id + '">' + icon('download') + esc(t('exportCsv')) + '</button></div>' +
        '<div class="section"><div class="section-head"><h2>' + esc(t('students')) + '</h2></div>' +
          '<div class="list">' + rows + '</div></div>' +
      '</main>';
  }

  /* ------------------------------------------------------------------ student */

  function viewStudent(cls, s) {
    var ss = studentStats(cls, s.id);
    var rows = cls.quizzes.slice().reverse().map(function (q) {
      var m = q.marks[s.id];
      var text = m === undefined ? t('notMarked') : (m === 'A' ? t('absent') : String(m));
      var muted = m === undefined || m === 'A';
      return '<div class="row"><span class="row-body"><span class="row-name">' + esc(q.name) + '</span>' +
        '<span class="row-sub">' + esc(dateLabel(q.date)) + '</span></span>' +
        '<span class="row-end"><span class="value' + (muted ? ' muted' : '') + '">' + esc(text) + '</span></span></div>';
    }).join('');

    var chart = ss.marks.length >= 2 ? trendSvg(ss.marks) : '';
    var chartBlock = chart
      ? '<div class="card"><div class="section-head" style="margin:14px 16px 0"><h2>' + esc(t('trend')) + '</h2></div>' +
        '<div style="padding:6px 14px 16px">' + chart + '</div></div>'
      : '';

    return topbar({
      title: s.name,
      sub: s.nameAr || '',
      back: '#/class/' + cls.id,
      right: '<button class="iconbtn" data-act="student-menu" aria-label="' + esc(t('studentOptions')) + '">' + icon('more') + '</button>'
    }) +
      '<main class="main">' +
        '<div class="card"><div class="big-average"><div class="n">' + fmt(ss.average) + '<small>/10</small></div>' +
          '<div class="side">' + esc(plural(ss.marks.length, 'quizzes')) + '<br>' +
          esc(t('passCount') + ' ' + ss.passes) + (ss.best !== null ? ' · ' + esc(t('bestMark') + ' ' + ss.best) : '') + '</div></div></div>' +
        chartBlock +
        '<div class="section"><div class="section-head"><h2>' + esc(t('quizzes')) + '</h2></div>' +
          (cls.quizzes.length ? '<div class="list">' + rows + '</div>'
            : '<div class="card"><div class="empty"><p>' + esc(t('noQuizzes')) + '</p></div></div>') +
        '</div>' +
      '</main>';
  }

  function trendSvg(marks) {
    var w = 300, h = 96, pad = 16, n = marks.length;
    var vals = marks.map(function (d) { return d.mark; });
    var lo = Math.max(0, Math.min(Math.min.apply(null, vals), PASS) - 1);
    var hi = Math.min(10, Math.max(Math.max.apply(null, vals), PASS) + 1);
    if (hi - lo < 2) hi = Math.min(10, lo + 2);
    function x(i) { return n === 1 ? w / 2 : pad + (i * (w - 2 * pad)) / (n - 1); }
    function y(m) { return h - pad - ((m - lo) / (hi - lo)) * (h - 2 * pad); }
    var pts = marks.map(function (d, i) { return x(i).toFixed(1) + ',' + y(d.mark).toFixed(1); }).join(' ');
    var dots = marks.map(function (d, i) {
      return '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(d.mark).toFixed(1) + '" r="3.4"></circle>';
    }).join('');
    return '<svg class="trend" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(t('trend')) + '">' +
      '<line class="guide" x1="0" y1="' + y(PASS).toFixed(1) + '" x2="' + w + '" y2="' + y(PASS).toFixed(1) + '"></line>' +
      '<polyline points="' + pts + '"></polyline>' + dots + '</svg>';
  }

  /* ------------------------------------------------------------------ settings */

  function viewSettings() {
    var langs = [['en', 'English'], ['ar', 'العربية']].map(function (l) {
      return '<button data-act="set-lang" data-val="' + l[0] + '" aria-pressed="' + (db.settings.lang === l[0]) + '">' + l[1] + '</button>';
    }).join('');
    var themes = [['auto', t('auto')], ['light', t('light')], ['dark', t('dark')]].map(function (th) {
      return '<button data-act="set-theme" data-val="' + th[0] + '" aria-pressed="' + (db.settings.theme === th[0]) + '">' + th[1] + '</button>';
    }).join('');

    return topbar({ title: t('settings'), back: '#/' }) +
      '<main class="main">' +
        '<div class="section"><div class="section-head"><h2>' + esc(t('language')) + '</h2></div>' +
          '<div class="seg">' + langs + '</div></div>' +
        '<div class="section"><div class="section-head"><h2>' + esc(t('theme')) + '</h2></div>' +
          '<div class="seg">' + themes + '</div></div>' +
        '<div class="section"><div class="section-head"><h2>' + esc(t('allClasses')) + '</h2></div>' +
          '<div class="card">' +
            '<button class="rowlink" data-act="export-backup"><span class="k">' + esc(t('exportBackup')) + '</span><span class="v">JSON</span></button>' +
            '<button class="rowlink" data-act="import-backup"><span class="k">' + esc(t('restoreBackup')) + '</span><span class="v">' + icon('chevron') + '</span></button>' +
            '<button class="rowlink" data-act="export-all-csv"><span class="k">' + esc(t('exportCsv')) + '</span><span class="v">CSV</span></button>' +
            '<button class="rowlink" data-act="install"><span class="k">' + esc(t('install')) + '</span><span class="v">' + icon('download') + '</span></button>' +
          '</div>' +
          '<p class="hint">' + esc(t('installHint')) + '</p>' +
        '</div>' +
        '<div class="section"><p class="hint">' + esc(t('privacy')) + '</p>' +
          '<p class="hint">Markbook ' + APP_VERSION + '</p></div>' +
        '<input type="file" id="import-file" accept=".json,application/json" class="sr">' +
      '</main>';
  }

  /* ------------------------------------------------------------------ sheets */

  function sheetHtml() {
    var s = ui.sheet;
    if (!s) return '';
    var cls = s.classId ? getClass(s.classId) : null;
    var quiz = cls && s.quizId ? getQuiz(cls, s.quizId) : null;
    var body = '';

    if (s.type === 'new-class') {
      body = '<div class="sheet-grab"></div><h2>' + esc(t('newClass')) + '</h2>' +
        '<p class="lede">' + esc(t('noClassesBody')) + '</p>' +
        '<div class="field"><label class="lab" for="f-name">' + esc(t('className')) + '</label>' +
        '<input class="input" id="f-name" autocomplete="off" placeholder="' + esc(t('classNameHint')) + '"></div>' +
        '<div class="field"><label class="lab" for="f-list">' + esc(t('pasteList')) + '</label>' +
        '<textarea class="textarea" id="f-list" placeholder="Amina Bennis&#10;Youssef El Amrani | يوسف العمراني&#10;Salma Idrissi"></textarea>' +
        '<p class="hint">' + esc(t('pasteHint')) + '</p></div>' +
        '<div class="btnrow"><button class="btn" data-act="close-sheet">' + esc(t('cancel')) + '</button>' +
        '<button class="btn primary" data-act="create-class">' + esc(t('create')) + '</button></div>';
    } else if (s.type === 'add-students') {
      body = '<div class="sheet-grab"></div><h2>' + esc(t('addStudents')) + '</h2>' +
        '<p class="lede">' + esc(t('addStudentsHint')) + '</p>' +
        '<div class="field"><textarea class="textarea" id="f-list" placeholder="Amina Bennis&#10;Youssef El Amrani | يوسف العمراني"></textarea>' +
        '<p class="hint">' + esc(t('pasteHint')) + '</p></div>' +
        '<div class="btnrow"><button class="btn" data-act="close-sheet">' + esc(t('cancel')) + '</button>' +
        '<button class="btn primary" data-act="save-students">' + esc(t('add')) + '</button></div>';
    } else if (s.type === 'rename-class') {
      body = '<div class="sheet-grab"></div><h2>' + esc(t('rename')) + '</h2>' +
        '<div class="field"><label class="lab" for="f-name">' + esc(t('className')) + '</label>' +
        '<input class="input" id="f-name" value="' + esc(cls ? cls.name : '') + '"></div>' +
        '<div class="btnrow"><button class="btn" data-act="close-sheet">' + esc(t('cancel')) + '</button>' +
        '<button class="btn primary" data-act="save-rename-class">' + esc(t('save')) + '</button></div>';
    } else if (s.type === 'new-quiz' || s.type === 'rename-quiz') {
      var isNew = s.type === 'new-quiz';
      body = '<div class="sheet-grab"></div><h2>' + esc(isNew ? t('newQuiz') : t('rename')) + '</h2>' +
        '<div class="field"><label class="lab" for="f-qname">' + esc(t('quizName')) + '</label>' +
        '<input class="input" id="f-qname" autocomplete="off" value="' + esc(quiz ? quiz.name : '') + '" placeholder="' + esc(t('quizNameHint')) + '"></div>' +
        '<div class="field"><label class="lab" for="f-date">' + esc(t('date')) + '</label>' +
        '<input class="input" id="f-date" type="date" value="' + esc(quiz ? quiz.date : todayIso()) + '"></div>' +
        '<div class="btnrow"><button class="btn" data-act="close-sheet">' + esc(t('cancel')) + '</button>' +
        '<button class="btn primary" data-act="' + (isNew ? 'create-quiz' : 'save-rename-quiz') + '">' + esc(isNew ? t('create') : t('save')) + '</button></div>';
    } else if (s.type === 'class-menu') {
      body = '<div class="sheet-grab"></div><h2>' + esc(cls.name) + '</h2>' +
        '<div class="card" style="margin-top:14px">' +
          '<button class="rowlink" data-act="rename-class"><span class="k">' + esc(t('rename')) + '</span><span class="v">' + icon('chevron') + '</span></button>' +
          '<button class="rowlink" data-act="add-students"><span class="k">' + esc(t('addStudents')) + '</span><span class="v">' + icon('chevron') + '</span></button>' +
          '<button class="rowlink" data-act="export-class-csv"><span class="k">' + esc(t('exportCsv')) + '</span><span class="v">CSV</span></button>' +
          '<button class="rowlink" data-act="confirm-delete-class"><span class="k">' + esc(t('deleteClass')) + '</span><span class="v">' + icon('chevron') + '</span></button>' +
        '</div>' +
        '<div class="btnrow"><button class="btn block" data-act="close-sheet">' + esc(t('close')) + '</button></div>';
    } else if (s.type === 'quiz-menu') {
      body = '<div class="sheet-grab"></div><h2>' + esc(quiz ? quiz.name : '') + '</h2>' +
        '<div class="card" style="margin-top:14px">' +
          '<button class="rowlink" data-act="rename-quiz"><span class="k">' + esc(t('rename')) + '</span><span class="v">' + icon('chevron') + '</span></button>' +
          '<button class="rowlink" data-act="export-quiz-csv"><span class="k">' + esc(t('exportCsv')) + '</span><span class="v">CSV</span></button>' +
          '<button class="rowlink" data-act="confirm-delete-quiz"><span class="k">' + esc(t('delete')) + '</span><span class="v">' + icon('chevron') + '</span></button>' +
        '</div>' +
        '<div class="btnrow"><button class="btn block" data-act="close-sheet">' + esc(t('close')) + '</button></div>';
    } else if (s.type === 'confirm-delete-class') {
      body = '<div class="sheet-grab"></div><h2>' + esc(t('deleteClassQ')) + '</h2>' +
        '<p class="lede">' + esc(t('deleteClassBody')) + '</p>' +
        '<div class="btnrow"><button class="btn" data-act="close-sheet">' + esc(t('cancel')) + '</button>' +
        '<button class="btn primary" data-act="delete-class">' + esc(t('delete')) + '</button></div>';
    } else if (s.type === 'confirm-delete-quiz') {
      body = '<div class="sheet-grab"></div><h2>' + esc(t('deleteQuizQ')) + '</h2>' +
        '<p class="lede">' + esc(t('deleteQuizBody')) + '</p>' +
        '<div class="btnrow"><button class="btn" data-act="close-sheet">' + esc(t('cancel')) + '</button>' +
        '<button class="btn primary" data-act="delete-quiz">' + esc(t('delete')) + '</button></div>';
    } else if (s.type === 'student-menu') {
      var smSt = s.studentId ? getStudent(cls, s.studentId) : null;
      body = '<div class="sheet-grab"></div><h2>' + esc(smSt ? smSt.name : '') + '</h2>' +
        '<div class="card" style="margin-top:14px">' +
          '<button class="rowlink" data-act="confirm-remove-student"><span class="k">' + esc(t('removeStudent')) + '</span><span class="v">' + icon('chevron') + '</span></button>' +
        '</div>' +
        '<div class="btnrow"><button class="btn block" data-act="close-sheet">' + esc(t('close')) + '</button></div>';
    } else if (s.type === 'confirm-remove-student') {
      body = '<div class="sheet-grab"></div><h2>' + esc(t('removeStudentQ')) + '</h2>' +
        '<p class="lede">' + esc(t('removeStudentBody')) + '</p>' +
        '<div class="btnrow"><button class="btn" data-act="close-sheet">' + esc(t('cancel')) + '</button>' +
        '<button class="btn primary" data-act="remove-student">' + esc(t('remove')) + '</button></div>';
    } else if (s.type === 'confirm-import') {
      var pend = ui.pendingImport || { classes: [] };
      var nStudents = pend.classes.reduce(function (a, c) { return a + c.students.length; }, 0);
      body = '<div class="sheet-grab"></div><h2>' + esc(t('restoreQ')) + '</h2>' +
        '<p class="lede">' + esc(t('restoreBody', { classes: pend.classes.length, students: nStudents })) + '</p>' +
        '<div class="btnrow"><button class="btn" data-act="close-sheet">' + esc(t('cancel')) + '</button>' +
        '<button class="btn primary" data-act="do-import">' + esc(t('restore')) + '</button></div>';
    }
    if (ui.sheetError) body += '<p class="hint" style="color:var(--ink)">' + esc(ui.sheetError) + '</p>';
    return '<div class="sheet-backdrop" data-act="backdrop"><div class="sheet" role="dialog" aria-modal="true" data-sheet>' + body + '</div></div>';
  }

  function toastHtml() {
    if (!ui.toast) return '';
    return '<div class="toast"><div class="inner"><span>' + esc(ui.toast.msg) + '</span>' +
      (ui.toast.action ? '<button data-act="toast-action">' + esc(ui.toast.action.label) + '</button>' : '') +
      '</div></div>';
  }

  function toast(msg, action) {
    ui.toast = { msg: msg, action: action || null };
    if (ui.toastTimer) clearTimeout(ui.toastTimer);
    ui.toastTimer = setTimeout(function () {
      ui.toast = null;
      render();
    }, 4200);
    render();
  }

  /* ------------------------------------------------------------------ names */

  function splitNames(text) {
    return String(text || '').split(/\r?\n/).map(function (line) {
      return line.trim();
    }).filter(Boolean).map(function (line) {
      var parts = line.split(line.indexOf('\t') >= 0 ? '\t' : '|');
      var latin = parts[0].replace(/^\s*\d+\s*[.)\-–]\s*/, '').trim();
      var arabic = parts.length > 1 ? parts.slice(1).join(' ').trim() : '';
      if (!latin && arabic) { latin = arabic; arabic = ''; }
      return { name: latin, nameAr: arabic };
    }).filter(function (x) { return x.name; });
  }

  function nameKey(n, a) {
    return String(n || '').trim().toLowerCase() + '|' + String(a || '').trim();
  }

  function mergeStudents(cls, list) {
    var seen = {};
    cls.students.forEach(function (s) { seen[nameKey(s.name, s.nameAr)] = true; });
    var added = 0, dups = [];
    list.forEach(function (x) {
      var k = nameKey(x.name, x.nameAr);
      if (seen[k]) { dups.push(x.name); return; }
      seen[k] = true;
      cls.students.push({ id: uid('s'), name: x.name, nameAr: x.nameAr || '' });
      added++;
    });
    return { added: added, dups: dups };
  }

  /* ------------------------------------------------------------------ csv + backup */

  function csvCell(v) {
    var s = v === undefined || v === null ? '' : String(v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function csvRows(rows) {
    return '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n') + '\r\n';
  }

  function hasArabic(cls) {
    return cls.students.some(function (s) { return !!s.nameAr; });
  }

  function csvForClass(cls) {
    var withAr = hasArabic(cls);
    var head = [t('csvStudent')];
    if (withAr) head.push(t('csvNameAr'));
    cls.quizzes.forEach(function (q) { head.push(q.name + ' (' + q.date + ')'); });
    head.push(t('csvAverage'), t('csvPasses'));
    var rows = [head];
    cls.students.forEach(function (s) {
      var row = [s.name];
      if (withAr) row.push(s.nameAr || '');
      cls.quizzes.forEach(function (q) {
        var m = q.marks[s.id];
        row.push(m === 'A' ? t('csvAbsent') : (isNum(m) ? m : ''));
      });
      var st = studentStats(cls, s.id);
      row.push(st.average === null ? '' : fmt(st.average));
      row.push(st.passes);
      rows.push(row);
    });
    return csvRows(rows);
  }

  function csvForQuiz(cls, quiz) {
    var withAr = hasArabic(cls);
    var head = [t('csvStudent')];
    if (withAr) head.push(t('csvNameAr'));
    head.push(quiz.name + ' (' + quiz.date + ')', t('csvAverage'));
    var rows = [head];
    cls.students.forEach(function (s) {
      var m = quiz.marks[s.id];
      var row = [s.name];
      if (withAr) row.push(s.nameAr || '');
      row.push(m === 'A' ? t('csvAbsent') : (isNum(m) ? m : ''));
      var st = studentStats(cls, s.id);
      row.push(st.average === null ? '' : fmt(st.average));
      rows.push(row);
    });
    return csvRows(rows);
  }

  function slug(s) {
    return String(s).replace(/[^\w\u0600-\u06FF]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'class';
  }

  function download(filename, text, mime) {
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
  }

  function backupJson() {
    return JSON.stringify({ app: 'markbook', version: 1, exportedAt: new Date().toISOString(), data: db }, null, 2);
  }

  function parseBackup(text) {
    var parsed;
    try { parsed = JSON.parse(text); } catch (e) { return null; }
    var data = parsed && parsed.data ? parsed.data : parsed;
    if (!data || !Array.isArray(data.classes)) return null;
    return normalizeDb(data);
  }

  function csvAllClasses() {
    var head = [t('allClasses'), t('csvStudent'), t('csvNameAr'), t('csvAverage'), t('csvPasses')];
    var rows = [head];
    db.classes.forEach(function (cls) {
      cls.students.forEach(function (s) {
        var st = studentStats(cls, s.id);
        rows.push([cls.name, s.name, s.nameAr || '', st.average === null ? '' : fmt(st.average), st.passes]);
      });
    });
    return csvRows(rows);
  }

  /* ------------------------------------------------------------------ marking */

  function currentQuizContext() {
    var r = parseHash();
    if (r.name !== 'quizEdit' && r.name !== 'quizResults') return null;
    var cls = getClass(r.classId);
    var quiz = cls ? getQuiz(cls, r.quizId) : null;
    return cls && quiz ? { cls: cls, quiz: quiz } : null;
  }

  function setMark(cls, quiz, sid, value) {
    var had = Object.prototype.hasOwnProperty.call(quiz.marks, sid);
    var prev = quiz.marks[sid];
    if (value === null) {
      if (!had) return;
      delete quiz.marks[sid];
    } else {
      quiz.marks[sid] = value;
    }
    ui.undo.push({ sid: sid, prev: prev, had: had });
    if (ui.undo.length > 30) ui.undo.shift();
    save();
    var idx = -1;
    for (var i = 0; i < cls.students.length; i++) if (cls.students[i].id === sid) { idx = i; break; }
    if (idx >= 0 && idx < cls.students.length - 1) ui.selected = cls.students[idx + 1].id;
    render();
  }

  /* ------------------------------------------------------------------ events */

  function fieldVal(sel) {
    var el = document.querySelector(sel);
    return el ? String(el.value || '') : '';
  }

  function handleAct(act, el) {
    var ctx = currentQuizContext();
    switch (act) {
      case 'close-sheet':
        ui.sheet = null; ui.sheetError = ''; render(); return;

      case 'new-class':
        ui.sheet = { type: 'new-class' }; ui.sheetError = ''; render(); return;

      case 'create-class': {
        var cname = fieldVal('#f-name').trim();
        var names = splitNames(fieldVal('#f-list'));
        if (!cname) { ui.sheetError = t('needClassName'); render(); return; }
        if (!names.length) { ui.sheetError = t('needName'); render(); return; }
        var nc = { id: uid('c'), name: cname, createdAt: new Date().toISOString(), students: [], quizzes: [] };
        mergeStudents(nc, names);
        db.classes.push(nc);
        save();
        ui.sheet = null;
        go('#/class/' + nc.id);
        return;
      }

      case 'add-students':
        ui.sheet = { type: 'add-students', classId: (ui.sheet && ui.sheet.classId) || parseHash().classId };
        ui.sheetError = ''; render(); return;

      case 'save-students': {
        var cls = getClass(ui.sheet.classId);
        var list = splitNames(fieldVal('#f-list'));
        if (!list.length) { ui.sheetError = t('needName'); render(); return; }
        var res = mergeStudents(cls, list);
        save();
        ui.sheet = null;
        render();
        if (res.dups.length) toast(t('duplicates') + ': ' + res.dups.length);
        else toast(t('saved'));
        return;
      }

      case 'rename-class':
        ui.sheet = { type: 'rename-class', classId: ui.sheet.classId }; ui.sheetError = ''; render(); return;

      case 'save-rename-class': {
        var c2 = getClass(ui.sheet.classId);
        var nn = fieldVal('#f-name').trim();
        if (!nn) { ui.sheetError = t('needClassName'); render(); return; }
        c2.name = nn;
        save();
        ui.sheet = null;
        render();
        return;
      }

      case 'new-quiz':
        ui.sheet = { type: 'new-quiz', classId: (ui.sheet && ui.sheet.classId) || parseHash().classId };
        ui.sheetError = ''; render(); return;

      case 'create-quiz': {
        var cq = getClass(ui.sheet.classId);
        var qname = fieldVal('#f-qname').trim() || t('quizNameHint');
        var qdate = fieldVal('#f-date') || todayIso();
        var quiz = { id: uid('q'), name: qname, date: qdate, marks: {} };
        cq.quizzes.push(quiz);
        save();
        ui.selected = cq.students.length ? cq.students[0].id : null;
        ui.undo = [];
        ui.sheet = null;
        go('#/class/' + cq.id + '/quiz/' + quiz.id);
        return;
      }

      case 'rename-quiz':
        ui.sheet = { type: 'rename-quiz', classId: ui.sheet.classId, quizId: ui.sheet.quizId };
        ui.sheetError = ''; render(); return;

      case 'save-rename-quiz': {
        var rq = getQuiz(getClass(ui.sheet.classId), ui.sheet.quizId);
        if (rq) {
          rq.name = fieldVal('#f-qname').trim() || rq.name;
          rq.date = fieldVal('#f-date') || rq.date;
          save();
        }
        ui.sheet = null; render(); return;
      }

      case 'class-menu':
        ui.sheet = { type: 'class-menu', classId: parseHash().classId }; render(); return;

      case 'quiz-menu':
        ui.sheet = { type: 'quiz-menu', classId: parseHash().classId, quizId: parseHash().quizId }; render(); return;

      case 'confirm-delete-class':
        ui.sheet = { type: 'confirm-delete-class', classId: ui.sheet.classId }; render(); return;

      case 'delete-class': {
        var dcId = ui.sheet.classId;
        db.classes = db.classes.filter(function (c) { return c.id !== dcId; });
        save();
        ui.sheet = null;
        go('#/');
        return;
      }

      case 'confirm-delete-quiz':
        ui.sheet = { type: 'confirm-delete-quiz', classId: ui.sheet.classId, quizId: ui.sheet.quizId }; render(); return;

      case 'delete-quiz': {
        var dqCls = getClass(ui.sheet.classId);
        dqCls.quizzes = dqCls.quizzes.filter(function (q) { return q.id !== ui.sheet.quizId; });
        save();
        ui.sheet = null;
        go('#/class/' + dqCls.id);
        return;
      }

      case 'student-menu':
        ui.sheet = { type: 'student-menu', classId: parseHash().classId, studentId: parseHash().studentId }; render(); return;

      case 'confirm-remove-student':
        ui.sheet = { type: 'confirm-remove-student', classId: ui.sheet.classId, studentId: ui.sheet.studentId }; render(); return;

      case 'remove-student': {
        var rmCls = getClass(ui.sheet.classId);
        var rmId = ui.sheet.studentId;
        rmCls.students = rmCls.students.filter(function (s) { return s.id !== rmId; });
        rmCls.quizzes.forEach(function (q) { delete q.marks[rmId]; });
        save();
        ui.sheet = null;
        go('#/class/' + rmCls.id);
        return;
      }

      case 'toggle-sort':
        ui.sort = ui.sort === 'name' ? 'weak' : 'name';
        render();
        return;

      case 'pick':
        ui.selected = el.dataset.id;
        render();
        return;

      case 'key': {
        if (!ctx || !ui.selected) return;
        var v = el.dataset.val === 'A' ? 'A' : Number(el.dataset.val);
        setMark(ctx.cls, ctx.quiz, ui.selected, v);
        return;
      }

      case 'clear-mark': {
        if (!ctx || !ui.selected) return;
        setMark(ctx.cls, ctx.quiz, ui.selected, null);
        return;
      }

      case 'undo': {
        var last = ui.undo.pop();
        if (!last || !ctx) return;
        if (last.had) ctx.quiz.marks[last.sid] = last.prev;
        else delete ctx.quiz.marks[last.sid];
        save();
        ui.selected = last.sid;
        render();
        return;
      }

      case 'toast-action':
        if (ui.toast && ui.toast.action) {
          var a = ui.toast.action;
          ui.toast = null;
          handleAct(a.act, el);
        }
        return;

      case 'done':
        if (!ctx) return;
        ui.selected = null;
        ui.undo = [];
        go('#/class/' + ctx.cls.id + '/quiz/' + ctx.quiz.id + '/results');
        return;

      case 'export-csv': {
        var r = parseHash();
        var ecls = getClass(r.classId);
        var eq = ecls ? getQuiz(ecls, r.quizId) : null;
        if (!ecls || !eq) return;
        download(slug(ecls.name) + '-' + slug(eq.name) + '-' + todayIso() + '.csv', csvForQuiz(ecls, eq), 'text/csv;charset=utf-8');
        return;
      }

      case 'export-quiz-csv': {
        var qcls = getClass(ui.sheet.classId);
        var qq = getQuiz(qcls, ui.sheet.quizId);
        if (!qq) return;
        download(slug(qcls.name) + '-' + slug(qq.name) + '-' + todayIso() + '.csv', csvForQuiz(qcls, qq), 'text/csv;charset=utf-8');
        return;
      }

      case 'export-class-csv': {
        var xcls = getClass(ui.sheet.classId);
        if (!xcls) return;
        download(slug(xcls.name) + '-marks-' + todayIso() + '.csv', csvForClass(xcls), 'text/csv;charset=utf-8');
        return;
      }

      case 'export-all-csv':
        download('markbook-all-classes-' + todayIso() + '.csv', csvAllClasses(), 'text/csv;charset=utf-8');
        return;

      case 'export-backup':
        download('markbook-backup-' + todayIso() + '.json', backupJson(), 'application/json');
        return;

      case 'import-backup': {
        var input = document.getElementById('import-file');
        if (input) input.click();
        return;
      }

      case 'do-import': {
        if (!ui.pendingImport) return;
        db = ui.pendingImport;
        ui.pendingImport = null;
        save();
        applySettings();
        ui.sheet = null;
        go('#/');
        return;
      }

      case 'set-lang':
        db.settings.lang = el.dataset.val === 'ar' ? 'ar' : 'en';
        save();
        render();
        return;

      case 'set-theme':
        db.settings.theme = el.dataset.val;
        save();
        render();
        return;

      case 'install':
        if (ui.deferredPrompt) {
          ui.deferredPrompt.prompt();
          ui.deferredPrompt = null;
        } else {
          toast(t('installHint'));
        }
        return;

      default:
        return;
    }
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act;
    if (act === 'backdrop') {
      if (e.target.closest('.sheet')) return;
      ui.sheet = null; ui.sheetError = ''; render(); return;
    }
    if (el.tagName === 'A' && el.getAttribute('href')) return;
    e.preventDefault();
    handleAct(act, el);
  });

  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || el.id !== 'import-file') return;
    var file = el.files && el.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var parsed = parseBackup(String(reader.result || ''));
      if (!parsed) { toast(t('badFile')); return; }
      ui.pendingImport = parsed;
      ui.sheet = { type: 'confirm-import' };
      ui.sheetError = '';
      render();
    };
    reader.readAsText(file);
    el.value = '';
  });

  document.addEventListener('keydown', function (e) {
    if (ui.sheet) {
      if (e.key === 'Escape') { ui.sheet = null; ui.sheetError = ''; render(); }
      return;
    }
    var ctx = currentQuizContext();
    if (!ctx || parseHash().name !== 'quizEdit') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (!ui.selected) return;
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      setMark(ctx.cls, ctx.quiz, ui.selected, Number(e.key));
    } else if (e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      setMark(ctx.cls, ctx.quiz, ui.selected, 'A');
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault();
      setMark(ctx.cls, ctx.quiz, ui.selected, null);
    } else if (e.key === 'ArrowDown' || e.key === 'Enter') {
      e.preventDefault();
      var list = ctx.cls.students, i = -1;
      for (var k = 0; k < list.length; k++) if (list[k].id === ui.selected) { i = k; break; }
      if (i >= 0 && i < list.length - 1) { ui.selected = list[i + 1].id; render(); }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      var l2 = ctx.cls.students, j = -1;
      for (var m = 0; m < l2.length; m++) if (l2[m].id === ui.selected) { j = m; break; }
      if (j > 0) { ui.selected = l2[j - 1].id; render(); }
    }
  });

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    ui.deferredPrompt = e;
  });

  window.addEventListener('hashchange', function () {
    if (parseHash().name !== 'quizEdit') { ui.selected = null; ui.undo = []; }
    render();
  });

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onScheme = function () { if (db.settings.theme === 'auto') applySettings(); };
    if (mq.addEventListener) mq.addEventListener('change', onScheme);
    else if (mq.addListener) mq.addListener(onScheme);
  }

  applySettings();
  render();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* offline caching is a bonus, never a blocker */ });
    });
  }
})();
