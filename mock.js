/* بيانات عرض محلي فقط (شاشات الموافقة) — مش بتتوصل بأي شيت ولا بتتكتب في أي مكان. */
(function () {
  /* تعديلات مانيوال محلية للعرض بس */
  var EDITS = { '2026-12-05': { ops: { to: 27000, from: 26550, by: 'محمد', at: '2026-12-20T02:31:00Z' },
                                netCash: { to: 3200, from: 3050, by: 'محمد', at: '2026-12-20T02:34:00Z' } },
                '2026-12-07': { fawry: { to: 2400, from: 1850, by: 'محمد', at: '2026-12-20T02:40:00Z' } } };
  /* أيام اتسجلت بالإيد في العرض المحلي */
  var MD = { '2026-12-24': { 'رشدي': { date: '2026-12-24', branch: 'رشدي', cars: 19, ops: 16200, films: 0,
      acc: 1800, other: 500, total: 18500, opsNet: 16200, netCash: 15000, fawry: 3500, valu: null,
      credit: null, amaan: null, src: 'manual', by: 'محمد', closedAt: '2026-12-24T21:10:00Z',
      postClose: false, orig: null, edited: [], edits: [] } } };
  var SEED = {
    'رشدي': { jobs: 27, services: [['غسيل داخلى و خارجى', 21, 4200], ['تلميع بولش', 2, 2500], ['غسيل كيماوى فالكامل', 1, 950], ['غسيل خارجي فقط', 3, 360], ['اسكرين بروتكشن', 1, 3800]], other: 900, acc: 3500,
      exp: [['إيجار', 1800], ['مواد ومستلزمات', 1450], ['كهرباء ومياه', 320], ['نسبة فني بولش', 500]], adv: 800, days: 1.5, cash: 6900, fawry: 2100, valu: 1450, bank: 900, amaan: 0 },
    'الشاطبي': { jobs: 74, services: [['غسيل داخلى و خارجى', 58, 11600], ['غسيل خارجي فقط', 9, 1080], ['غسيل داخلي فقط', 5, 600], ['تلميع بولش', 1, 1250], ['رفع السياره فقط و غسيل الشاسيه', 1, 100]], other: 0, acc: 0,
      exp: [['إيجار', 4200], ['مواد ومستلزمات', 1600], ['كهرباء ومياه', 640]], adv: 300, days: 0.5, cash: 9200, fawry: 2400, valu: 1100, bank: 0, amaan: 350 },
    'مصر الجديدة': { jobs: 9, services: [['غسيل داخلى و خارجى', 7, 1400], ['تلميع بولش', 1, 1250], ['طبقة واكس', 1, 600]], other: 0, acc: 0,
      exp: [['إيجار', 2500], ['كهرباء ومياه', 210]], adv: 0, days: 0, cash: 2100, fawry: 0, valu: 600, bank: 0, amaan: 0 }
  };
  var PEOPLE = [
    ['يحيى محمد', 4200, 'رشدي'], ['احمد مصطفى', 3900, 'رشدي'], ['محمد رجب', 3600, 'رشدي'], ['السيد فاروق', 3400, 'رشدي'],
    ['عمرو طارق', 3400, 'الشاطبي'], ['مصطفى على', 3300, 'الشاطبي'], ['ياسين اسامة', 3300, 'الشاطبي'], ['سعيد جاد', 3200, 'الشاطبي'],
    ['فارس سمير', 3200, 'مصر الجديدة'], ['مازن تامر', 3000, 'مصر الجديدة'],
    ['مصطفى مجدى', 5000, 'رشدي'], ['هشام ابراهيم', 4600, 'رشدي'], ['محمد عادل', 4600, 'الشاطبي'], ['مهند ابراهيم', 4400, 'مصر الجديدة'],
    ['yoyo', 3500, 'رشدي']
  ];
  function B(p) { return p.branch || 'رشدي'; }
  function mix(a, b, br) { return br === 'رشدي' ? a : br === 'الشاطبي' ? b : Math.round((a + b) / 4); }
  var TEST_EXPS = [];
  window.mockCall = function (m, p) {
    var br = B(p), s = SEED[br] || SEED['رشدي'];
    if (m === 'adminLogin') return { ok: true, token: 'mock' };
    if (m === 'login') return (String(p.pass || '') === '1234') ? { ok: true, token: 'mocktok', branch: br, kind: 'branch', branches: [br] } : { ok: false, error: 'bad' };
    if (m === 'empLogin') return (String(p.username || '') === 'admin') ? { ok: true, admin: true, adm: 'mock', branch: br, employee: { name: 'الإدارة', username: 'admin', role: 'الإدارة', branch: br } } : { ok: true, employee: { name: 'موظف', username: p.username, role: 'موظف', branch: br } };
    if (m === 'acctSettings') return { ok: true, branches: [{ branch: 'رشدي', pull: true }, { branch: 'الشاطبي', pull: true }, { branch: 'مصر الجديدة', pull: false }] };
    if (m === 'acctSettingSave') return { ok: true, branch: p.branch, pull: !!p.pull };
    if (m === 'acctDayPreview') return { ok: true, date: p.date, branch: br, pull: true,
      tabs: [{ name: 'الإيجار', count: 2, total: 6000 }, { name: 'خامات تشغيل', count: 3, total: 1450 }, { name: 'أفلام الحماية', count: 1, total: 900 }],
      wallet: { count: 4, in: 6900, out: 2400 }, dayrev: { total: 38300, ops: 31250, acc: 3500, other: 900, cars: 22 } };
    if (m === 'acctDayCancel') return { ok: true, date: p.date, branch: br, rows: 6, moves: 4, dayrev: true };
    if (m === 'acctDayPull') return { ok: true, date: p.date, branch: br };
    if (m === 'day') {
      var services = s.services.map(function (x) { return { label: x[0], total: x[2], count: x[1] }; });
      var jobs = []; for (var i = 0; i < s.jobs; i++) jobs.push({ id: 'j' + i });
      var expTotal = s.exp.reduce(function (a, x) { return a + x[1]; }, 0);
      var total = services.reduce(function (a, x) { return a + x.total; }, 0);
      return { ok: true, date: p.date, jobs: jobs, totals: {
        total: total, grand: total + s.other, other: s.other, acc: s.acc, petty: 0,
        services: services,
        methods: [{ key: 'cash', label: 'كاش', total: s.cash }, { key: 'fawry', label: 'فوري (فيزا)', total: s.fawry },
          { key: 'valu', label: 'فاليو', total: s.valu }, { key: 'credit', label: 'كريديت أجريكول', total: s.bank },
          { key: 'amaan', label: 'أمان', total: s.amaan }],
        expenses: expTotal, expenseList: s.exp.map(function (x) { return { item: x[0], amount: x[1], branch: br, note: '' }; }),
        advances: s.adv, cashTotal: s.cash - expTotal - s.adv, dedDays: s.days
      } };
    }
    if (m === 'monthly') {
      var list = (p.branch ? [p.branch] : Object.keys(SEED));
      var agg = { services: {}, exp: {}, revenue: 0, other: 0, acc: 0, advances: 0, workers: [] };
      list.forEach(function (b) {
        var x = SEED[b];
        x.services.forEach(function (v) { var k = v[0]; agg.services[k] = agg.services[k] || { label: k, total: 0, count: 0 }; agg.services[k].total += v[2] * 22; agg.services[k].count += v[1] * 22; });
        x.exp.forEach(function (v) { agg.exp[v[0]] = (agg.exp[v[0]] || 0) + v[1] * 30; });
        agg.revenue += x.services.reduce(function (a, v) { return a + v[2]; }, 0) * 22;
        agg.other += x.other * 22; agg.acc += x.acc * 22; agg.advances += x.adv * 4;
        agg.workers.push({ worker: b === 'رشدي' ? 'محمد رجب' : b === 'الشاطبي' ? 'عمرو طارق' : 'فارس سمير', advance: x.adv, days: x.days });
      });
      var expList = Object.keys(agg.exp).map(function (k) { return { item: k, typeLabel: k, amount: agg.exp[k], date: p.month + '-10', branch: br }; });
      return { ok: true, month: p.month, branch: p.branch, jobs: 2140, revenue: Math.round(agg.revenue),
        revenueAll: Math.round(agg.revenue + agg.other), other: Math.round(agg.other), acc: Math.round(agg.acc),
        services: Object.keys(agg.services).map(function (k) { return agg.services[k]; }).sort(function (a, b) { return b.total - a.total; }),
        expenses: expList.reduce(function (a, x) { return a + x.amount; }, 0), expenseList: expList,
        advances: agg.advances, workers: agg.workers };
    }
    if (m === 'admSalaries') {
      var pp = PEOPLE.map(function (x) { return { name: x[0], salary: x[1], branch: x[2] }; });
      if (p.branch) pp = pp.filter(function (x) { return x.branch === p.branch; });
      return { ok: true, people: pp };
    }
    if (m === 'acctCats') return { ok: true, cats: [['rent', 'ايجار'], ['materials', 'مواد ومستلزمات'], ['utilities', 'كهرباء ومياه'], ['pct_polish', 'نسبة فني بولش'], ['transport', 'مصاريف نقل']].map(function (x) { return { k: x[0], label: x[1], used: 0 }; }) };
    if (m === 'acctExpenses') {
      var rows = [], byW = {}, fromS = 0, manN = 0;
      var WAL = ['cash', 'valu', 'fawry', 'cash', 'credit'];
      var LBL = { cash: 'كاش', fawry: 'فوري', valu: 'فاليو', credit: 'كريدي أجريكول', amaan: 'أمان' };
      (p.branch ? [p.branch] : Object.keys(SEED)).forEach(function (b) {
        SEED[b].exp.forEach(function (x, ix) {
          var wk = WAL[ix % WAL.length];
          var src = ix === 3 ? 'acct' : 'staff';
          var inCash = (wk === 'cash') && src !== 'acct';
          rows.push({ id: 'exp-' + b + '-' + ix, date: p.month + '-12', branch: b, amount: ix === 0 ? x[1] - 200 : x[1], item: x[0], catLabel: x[0], note: '',
                      paidBy: '', src: src, by: src === 'acct' ? 'محمد يوسف' : '', wallet: wk,
                      walletLabel: LBL[wk], inCash: inCash, locked: false,
                      edited: ix === 0, editBy: ix === 0 ? 'محمد يوسف' : '',
                      orig: ix === 0 ? { amount: x[1], item: null, note: null } : null,
                      staffAmount: x[1] });
          if (src === 'acct') manN++; else fromS++;
          if (!byW[wk]) byW[wk] = { key: wk, label: LBL[wk], total: 0, count: 0 };
          byW[wk].total += x[1]; byW[wk].count++;
        });
      });
      return { ok: true, month: p.month, branch: p.branch, rows: rows, fromStaff: fromS, manual: manN,
        inCash: rows.filter(function (r) { return r.inCash; }).length, posted: rows.filter(function (r) { return !r.inCash; }).length,
        lockedBlocked: 0, byWallet: Object.keys(byW).map(function (k) { return byW[k]; }) };
    }
    var AROWS0 = [
      { date: p.month + '-04', branch: 'رشدي', worker: 'محمد رجب', amount: 800 },
      { date: p.month + '-09', branch: 'رشدي', worker: 'يحيى محمد', amount: 1200 },
      { date: p.month + '-11', branch: 'الشاطبي', worker: 'عمرو طارق', amount: 300 },
      { date: p.month + '-14', branch: 'الشاطبي', worker: 'مصطفى على', amount: 500 },
      { date: p.month + '-16', branch: 'رشدي', worker: 'محمد رجب', amount: 400 },
      { date: p.month + '-18', branch: 'رشدي', worker: 'احمد مصطفى', amount: 900 }
    ];
    var DROWS0 = [
      { date: p.month + '-06', branch: 'رشدي', worker: 'محمد رجب', days: 1.5 },
      { date: p.month + '-12', branch: 'رشدي', worker: 'يحيى محمد', days: 0.5 },
      { date: p.month + '-15', branch: 'الشاطبي', worker: 'عمرو طارق', days: 0.5 }
    ];
    if (m === 'acctDeductions') {
      var DROWS = [
        { date: p.month + '-06', branch: 'رشدي', worker: 'محمد رجب', days: 1.5, reason: 'تأخير', src: 'staff', by: '' },
        { date: p.month + '-12', branch: 'رشدي', worker: 'يحيى محمد', days: 0.5, reason: 'غياب نص يوم', src: 'acct', by: 'محمد يوسف' },
        { date: p.month + '-15', branch: 'الشاطبي', worker: 'عمرو طارق', days: 0.5, reason: 'تأخير', src: 'staff', by: '' }
      ];
      var dr = DROWS.filter(function (x) { return !p.branch || x.branch === p.branch; });
      var dW = {}, dDays = 0, dMoney = 0, dFrom = 0, dMan = 0, dNoSal = 0;
      var salOf = {};
      PEOPLE.forEach(function (x) { salOf[x[0]] = x[1]; });
      function dl(d) { return d === 0.5 ? 'نص يوم' : d === 1 ? 'يوم' : d === 2 ? 'يومين' : (d + ' أيام'); }
      var dOut = dr.map(function (x) {
        var sal = salOf[x.worker] == null ? null : salOf[x.worker];
        var dr2 = sal == null ? null : Math.round(sal / 30 * 100) / 100;
        var money = sal == null ? null : Math.round(x.days * dr2 * 100) / 100;
        dDays = Math.round((dDays + x.days) * 100) / 100;
        if (money == null) dNoSal++; else dMoney = Math.round((dMoney + money) * 100) / 100;
        if (x.src === 'acct') dMan++; else dFrom++;
        if (!dW[x.worker]) dW[x.worker] = { name: x.worker, days: 0, money: 0, count: 0, last: '', branch: x.branch, salary: sal };
        dW[x.worker].days = Math.round((dW[x.worker].days + x.days) * 100) / 100;
        if (money != null) dW[x.worker].money = Math.round((dW[x.worker].money + money) * 100) / 100;
        dW[x.worker].count++;
        if (x.date > dW[x.worker].last) dW[x.worker].last = x.date;
        return { id: 'ded-' + x.date + '-' + x.worker, date: x.date, dateAr: x.date, branch: x.branch, worker: x.worker,
                 days: x.days, daysLabel: dl(x.days), reason: x.reason, src: x.src, by: x.by, salary: sal, money: money,
                 edited: x.worker === 'محمد رجب', editBy: x.worker === 'محمد رجب' ? 'محمد يوسف' : '',
                 orig: x.worker === 'محمد رجب' ? { days: 2, reason: null } : null, staffDays: x.days };
      }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      return { ok: true, month: p.month, branch: p.branch, rows: dOut, count: dOut.length,
               fromStaff: dFrom, manual: dMan, totalDays: dDays, totalMoney: dMoney, noSalary: dNoSal,
               byWorker: Object.keys(dW).map(function (k) { return dW[k]; }).sort(function (a, b) { return b.days - a.days; }),
               people: PEOPLE.filter(function (x) { return !p.branch || x[2] === p.branch; }).map(function (x) { return x[0]; }) };
    }
    if (m === 'acctDeductionAdd') return { ok: true, id: 'mock-ded', days: Number(p.days) || 1 };
    if (m === 'acctStaffRowEdit') return { ok: true, id: p.id, tab: p.tab, changed: [{ field: 'amount', old: 1, val: 2 }], by: 'محمد يوسف' };
    if (m === 'acctSupPct') {
      var monthEnd = p.month + '-31';
      var SCALC = [
        { sup: 'مصطفى مجدى', sum: 12000, cars: 8, deduct: 1600, rest: 10400, pct: 1040, prot: 500 },
        { sup: 'هشام ابراهيم', sum: 9000, cars: 6, deduct: 1200, rest: 7800, pct: 780, prot: 0 }
      ];
      var sRows = [], sBy = {}, sStaff = 0, sMan = 0, sPost = 0;
      var SPAID = { 'هشام ابراهيم': { date: p.month + '-21', wallet: 'fawry', label: 'فوري' } };
      SCALC.forEach(function (c) {
        var amt = c.pct + c.prot;
        sStaff += amt;
        sRows.push({ id: 'sup-' + c.sup, date: monthEnd, dateAr: (typeof dateAr === 'function' ? dateAr(monthEnd) : monthEnd),
                     branch: p.branch || 'رشدي', sup: c.sup, reason: 'نسبة مشرفين الشهر', amount: amt,
                     src: 'staff', by: '', wallet: '', walletLabel: '',
                     sum: c.sum, cars: c.cars, deduct: c.deduct, rest: c.rest, pct: c.pct, prot: c.prot, bonusOff: false, note: '',
                     paid: !!SPAID[c.sup], paidDate: SPAID[c.sup] ? SPAID[c.sup].date : '',
                     paidDateAr: SPAID[c.sup] ? (typeof dateAr === 'function' ? dateAr(SPAID[c.sup].date) : SPAID[c.sup].date) : '',
                     paidWallet: SPAID[c.sup] ? SPAID[c.sup].wallet : '', paidWalletLabel: SPAID[c.sup] ? SPAID[c.sup].label : '',
                     paidAmount: SPAID[c.sup] ? amt : 0 });
        sBy[c.sup] = { name: c.sup, total: amt, staffTotal: amt, manualTotal: 0, count: 1, last: monthEnd };
      });
      var mRow = { id: 'supman-1', date: p.month + '-20', dateAr: (typeof dateAr === 'function' ? dateAr(p.month + '-20') : p.month + '-20'),
                   branch: p.branch || 'رشدي', sup: 'محمد عادل', reason: 'نسبة مشرفين', amount: 400,
                   src: 'acct', by: 'محمد يوسف', wallet: 'cash', walletLabel: 'الخزينة', note: 'نسبة إضافية' };
      sRows.push(mRow); sMan += 400; sPost++;
      if (!sBy[mRow.sup]) sBy[mRow.sup] = { name: mRow.sup, total: 0, staffTotal: 0, manualTotal: 0, count: 0, last: mRow.date };
      sBy[mRow.sup].total += 400; sBy[mRow.sup].manualTotal += 400; sBy[mRow.sup].count++;
      sRows.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      return { ok: true, month: p.month, branch: p.branch, rows: sRows, count: sRows.length,
               totalStaff: sStaff, totalManual: sMan, total: sStaff + sMan, posted: sPost, monthEnd: monthEnd,
               bySup: Object.keys(sBy).map(function (k) { return sBy[k]; }).sort(function (a, b) { return b.total - a.total; }),
               sups: ['مصطفى مجدى', 'هشام ابراهيم', 'محمد عادل', 'مهند ابراهيم'] };
    }
    if (m === 'acctSupPctAdd') return { ok: true, id: 'mock-sup', wallet: p.wallet || 'cash' };
    if (m === 'acctSupPctPay') return { ok: true, id: 'mock-pay', amount: 1540, wallet: p.wallet || 'cash', date: p.date };
    if (m === 'acctLog') {
      var L = [
        { date: p.month + '-20', src: 'إقفال يوم', desc: 'إيراد اليوم · 22 عربية', amount: 31250, dir: 'in', wallet: '', by: 'التشغيل' },
        { date: p.month + '-19', src: 'خامات تشغيل', desc: 'شامبو غسيل · 4 × 850', amount: 3400, dir: 'out', wallet: 'الخزينة', by: 'محمد يوسف' },
        { date: p.month + '-19', src: 'مصروف', desc: 'إيجار', amount: 1800, dir: 'out', wallet: 'الخزينة', by: 'محمد يوسف' },
        { date: p.month + '-18', src: 'سلفة', desc: 'محمد رجب · سلفة نص الشهر', amount: 500, dir: 'out', wallet: 'فوري', by: 'محمد يوسف' },
        { date: p.month + '-17', src: 'بونص يومي', desc: 'بونص المشرفين · من التشغيل · شريحة 2', amount: 600, dir: '', wallet: '', by: 'محمد يوسف' },
        { date: p.month + '-17', src: 'نسبة فني', desc: 'نسبة فني بولش — محمد رجب', amount: 450, dir: 'out', wallet: 'الخزينة', by: 'محمد يوسف', edited: true },
        { date: p.month + '-16', src: 'مشتريات', desc: 'مواد غسيل وكيماوي · الشركة المصرية', amount: 5400, dir: 'out', wallet: 'فوري', by: 'محمد يوسف' },
        { date: p.month + '-15', src: 'جزاء', desc: 'محمد رجب · تأخير · 1.5 يوم', amount: 0, dir: '', wallet: '', by: 'التشغيل' },
        { date: p.month + '-13', src: 'دفع نسبة مشرف', desc: 'مصطفى مجدى · نسبة مشرفين · مدفوعة', amount: 1540, dir: 'out', wallet: 'الخزينة', by: 'محمد يوسف' },
        { date: p.month + '-12', src: 'حساب شخص', desc: 'مهند · مدفوع له · مسدد', amount: 3000, dir: 'out', wallet: 'الخزينة', by: 'محمد يوسف' },
        { date: p.month + '-11', src: 'حركة محفظة', desc: 'تحويل من الدرج لفوري', amount: 2000, dir: 'out', wallet: 'الخزينة', by: 'محمد يوسف' },
        { date: p.month + '-09', src: 'بونص يومي', desc: 'بونص المشرفين · من محفظة · شريحة 2', amount: 600, dir: 'out', wallet: 'فوري', by: 'محمد يوسف' }
      ];
      var srcs = [];
      L.forEach(function (x) {
        x.id = 'log-' + x.date + x.src;
        if (srcs.indexOf(x.src) < 0) srcs.push(x.src);
      });
      var rows = p.src ? L.filter(function (x) { return x.src === p.src; }) : L;
      if (p.limit) rows = rows.slice(0, Number(p.limit));
      return { ok: true, month: p.month, branch: p.branch || 'رشدي', rows: rows, count: rows.length,
               total: L.length, srcs: srcs };
    }
    if (m === 'acctMust') {
      var WL3 = { cash: 'الخزينة', fawry: 'فوري', valu: 'فاليو', credit: 'كريدي أجريكول', amaan: 'أمان' };
      var MU = [
        { date: p.month + '-03', item: 'اكسسوارات متنوعة', amount: 1800, wallet: 'cash', note: 'بضاعة من مصطفى' },
        { date: p.month + '-11', item: 'معطرات وشمع', amount: 1250, wallet: 'fawry', note: '' },
        { date: p.month + '-20', item: 'فوطة وشرابات', amount: 900, wallet: 'valu', note: 'دفعة تانية' }
      ];
      var mt = 0, bw3 = {};
      MU.forEach(function (x) {
        x.id = 'must-' + x.date + x.amount; x.branch = p.branch || 'رشدي';
        x.walletLabel = WL3[x.wallet] || '';
        x.by = 'محمد';
        x.dateAr = (typeof dateAr === 'function' ? dateAr(x.date) : x.date);
        mt += x.amount; bw3[x.wallet] = (bw3[x.wallet] || 0) + x.amount;
      });
      return { ok: true, month: p.month, branch: p.branch || 'رشدي', rows: MU, count: MU.length,
               total: mt, byWallet: Object.keys(bw3).map(function (k) { return { k: k, label: WL3[k], amount: bw3[k] }; }) };
    }
    if (m === 'acctMustSave') return { ok: true, id: 'mock-must', amount: Number(p.amount) || 0, wallet: p.wallet || '' };
    if (m === 'acctMustDel') return { ok: true };
    if (m === 'acctVendors') {
      var WL6 = { cash: 'الخزينة', fawry: 'فوري', valu: 'فاليو', credit: 'كريدي أجريكول', amaan: 'أمان' };
      var V = [
        { date: p.month + '-04', supplier: 'Jet', item: 'فيلم حماية — رول', qty: 3, total: 6000, paid: 4000, wallet: 'cash', note: '' },
        { date: p.month + '-12', supplier: 'Jet', item: 'فيلم حماية — رول', qty: 2, total: 4000, paid: 0, wallet: '', note: 'على الحساب' },
        { date: p.month + '-08', supplier: 'شركة 3M مصر', item: 'اسكرين بروتكشن', qty: 5, total: 4500, paid: 4500, wallet: 'fawry', note: '' }
      ];
      var vT = 0, vP = 0, vD = 0, bs = {}, bw6 = {};
      V.forEach(function (x) {
        x.id = 'v-' + x.date + x.supplier; x.branch = p.branch || 'رشدي';
        x.walletLabel = WL6[x.wallet] || ''; x.by = 'محمد';
        x.due = Math.round((x.total - x.paid) * 100) / 100;
        x.dateAr = (typeof dateAr === 'function' ? dateAr(x.date) : x.date);
        if (!bs[x.supplier]) bs[x.supplier] = { name: x.supplier, phone: '', count: 0, total: 0, paid: 0, due: 0 };
        bs[x.supplier].count++; bs[x.supplier].total += x.total; bs[x.supplier].paid += x.paid; bs[x.supplier].due += x.due;
        vT += x.total; vP += x.paid; vD += x.due;
        if (x.wallet && x.paid) bw6[x.wallet] = (bw6[x.wallet] || 0) + x.paid;
      });
      return { ok: true, month: p.month, branch: p.branch || 'رشدي', rows: V, count: V.length,
               suppliers: Object.keys(bs).map(function (k) { return bs[k]; }),
               total: vT, paid: vP, due: vD,
               byWallet: Object.keys(bw6).map(function (k) { return { k: k, label: WL6[k], amount: bw6[k] }; }) };
    }
    if (m === 'acctVendorSave') return { ok: true, id: 'mock-v', name: p.name };
    if (m === 'acctVendorDel') return { ok: true };
    if (m === 'acctVendorRowSave') return { ok: true, id: 'mock-vr', total: Number(p.total) || 0, paid: Number(p.paid) || 0,
                                             due: (Number(p.total) || 0) - (Number(p.paid) || 0), wallet: p.wallet || '' };
    if (m === 'acctVendorRowDel') return { ok: true };
    if (m === 'acctFilms') {
      var WL5 = { cash: 'الخزينة', fawry: 'فوري', valu: 'فاليو', credit: 'كريدي أجريكول', amaan: 'أمان' };
      var PF = [
        { date: p.month + '-05', jobId: 'j1', line: 0, order: 1284, customer: 'احمد سمير', phone: '01001234567',
          car: 'تويوتا كورولا · ط ب س ٤٢١', service: 'اسكرين بروتكشن', sale: 2500, method: 'cash',
          filmType: 'اسكرين بروتكشن 3M', warranty: 'سنة', supplier: 'شركة 3M مصر', filmCost: 900, filmPaid: 900, filmMethod: 'cash',
          labor: 300, laborPaid: 300, laborMethod: 'cash', fit: 100, commission: 50, note: '' },
        { date: p.month + '-11', jobId: 'j2', line: 0, order: 1291, customer: 'منى فؤاد', phone: '01112345678',
          car: 'كيا سيراتو · ر ن م ٧٧', service: 'اجزاء اسكرين بروتكشن', sale: 5000, method: 'fawry',
          filmType: 'اجزاء بروتكشن شفاف', warranty: 'سنتين', supplier: 'مورد اسكندرية — عمرو', filmCost: 1800, filmPaid: 1000, filmMethod: 'cash',
          labor: 600, laborPaid: 400, laborMethod: 'fawry', fit: 200, commission: 100, note: 'فيلم كامل' },
        { date: p.month + '-16', jobId: 'j3', line: 1, order: 1305, customer: 'كريم عز', phone: '01298765432',
          car: 'هيونداي النترا · س د ق ١٩', service: 'اسكرين بروتكشن', sale: 2500, method: 'valu',
          filmType: '', warranty: '', supplier: '', filmCost: 0, filmPaid: 0, filmMethod: '',
          labor: 0, laborPaid: 0, laborMethod: '', fit: 0, commission: 0, note: '' }
      ];
      var sale = 0, fc = 0, lb = 0, ft = 0, cm = 0, fl = 0, ll = 0, bw5 = {}, bySup5 = {};
      PF.forEach(function (x) {
        x.id = 'pf-' + x.jobId; x.branch = p.branch || 'رشدي';
        x.methodLabel = WL5[x.method] || '';
        x.filmMethodLabel = WL5[x.filmMethod] || '';
        x.laborMethodLabel = WL5[x.laborMethod] || '';
        x.filmLeft = Math.round((x.filmCost - x.filmPaid) * 100) / 100;
        x.laborLeft = Math.round((x.labor - x.laborPaid) * 100) / 100;
        if (x.fitAuto === undefined) x.fitAuto = (x.jobId === 'j2') ? 150 : x.fit;
        if (x.fitSrc === undefined) x.fitSrc = (x.jobId === 'j2') ? 'manual' : 'auto';
        x.profit = Math.round((x.sale - x.filmCost - x.labor - x.fit - x.commission) * 100) / 100;
        x.saved = !!(x.filmCost || x.labor || x.filmType);
        x.dateAr = (typeof dateAr === 'function' ? dateAr(x.date) : x.date);
        x.tech = 'محمد رجب'; x.sup = 'مصطفى مجدى';
        sale += x.sale; fc += x.filmCost; lb += x.labor; ft += x.fit; cm += x.commission;
        fl += x.filmLeft; ll += x.laborLeft;
        bw5[x.method] = (bw5[x.method] || 0) + x.sale;
        if (x.supplier || x.filmCost) {
          var sn = x.supplier || 'بدون مورد';
          if (!bySup5[sn]) bySup5[sn] = { name: sn, count: 0, filmCost: 0, filmPaid: 0, filmLeft: 0 };
          bySup5[sn].count++; bySup5[sn].filmCost += x.filmCost; bySup5[sn].filmPaid += x.filmPaid;
          bySup5[sn].filmLeft += x.filmLeft;
        }
      });
      return { ok: true, month: p.month, branch: p.branch || 'رشدي', rows: PF, count: PF.length,
               sale: sale, filmCost: fc, labor: lb, fit: ft, commission: cm,
               filmLeft: fl, laborLeft: ll,
               profit: Math.round((sale - fc - lb - ft - cm) * 100) / 100,
               withData: PF.filter(function (x) { return x.saved; }).length,
               byWallet: Object.keys(bw5).map(function (k) { return { k: k, label: WL5[k], amount: bw5[k] }; }),
               bySupplier: Object.keys(bySup5).map(function (k) { return bySup5[k]; }) };
    }
    if (m === 'acctFilmSave') return { ok: true, id: 'mock-pf', matCost: Number(p.matCost) || 0, labor: Number(p.labor) || 0 };
    if (m === 'acctFilmDel') return { ok: true };
    if (m === 'acctAccBuy') {
      var WL2 = { cash: 'الخزينة', fawry: 'فوري', valu: 'فاليو', credit: 'كريدي أجريكول', amaan: 'أمان' };
      var AB = [
        { date: p.month + '-08', item: 'اكسسوارات داخلية', qty: 20, price: 120, wallet: 'cash', note: '', by: 'محمد يوسف' },
        { date: p.month + '-12', item: 'معطر جو', qty: 30, price: 45, wallet: 'fawry', note: '', by: 'محمد يوسف' },
        { date: p.month + '-18', item: 'شمعة واكس', qty: 12, price: 75, wallet: 'valu', note: 'عرض', by: 'محمد يوسف' }
      ];
      var atot = 0, aw = {}, ai = {};
      AB.forEach(function (x) {
        x.id = 'ab-' + x.date; x.branch = p.branch || 'رشدي';
        x.total = Math.round(x.qty * x.price * 100) / 100;
        x.walletLabel = WL2[x.wallet] || '';
        x.dateAr = (typeof dateAr === 'function' ? dateAr(x.date) : x.date);
        atot += x.total; aw[x.wallet] = (aw[x.wallet] || 0) + x.total; ai[x.item] = x.total;
      });
      return { ok: true, month: p.month, branch: p.branch || 'رشدي', rows: AB, count: AB.length, total: atot,
               byWallet: Object.keys(aw).map(function (k) { return { k: k, label: WL2[k], amount: aw[k] }; })
                 .sort(function (a, b) { return b.amount - a.amount; }),
               byItem: Object.keys(ai).map(function (k) { return { item: k, amount: ai[k] }; }) };
    }
    if (m === 'acctAccBuySave') return { ok: true, id: 'mock-ab', total: Number(p.total) || (Number(p.qty) * Number(p.price)), wallet: p.wallet || '' };
    if (m === 'acctAccBuyDel') return { ok: true };
    if (m === 'acctRent') {
      var RR = [
        { date: p.month + '-01', item: 'إيجار المحل — ديسمبر', amount: 4200, wallet: 'cash', note: '', by: 'محمد يوسف' },
        { date: p.month + '-01', item: 'إيجار المخزن', amount: 1200, wallet: 'fawry', note: 'مخزن الخامات', by: 'محمد يوسف' }
      ];
      var rtot = 0, rw = {}, WL = { cash: 'الخزينة', fawry: 'فوري', valu: 'فاليو', credit: 'كريدي أجريكول', amaan: 'أمان' };
      RR.forEach(function (x) {
        x.id = 'rent-' + x.date + x.amount; x.branch = p.branch || 'رشدي';
        x.walletLabel = WL[x.wallet] || '';
        x.dateAr = (typeof dateAr === 'function' ? dateAr(x.date) : x.date);
        rtot += x.amount; rw[x.wallet] = (rw[x.wallet] || 0) + x.amount;
      });
      return { ok: true, month: p.month, branch: p.branch || 'رشدي', rows: RR, count: RR.length, total: rtot,
               byWallet: Object.keys(rw).map(function (k) { return { k: k, label: WL[k], amount: rw[k] }; }) };
    }
    if (m === 'acctRentSave') return { ok: true, id: 'mock-rent', amount: Number(p.amount) || 0, wallet: p.wallet || '' };
    if (m === 'acctRentDel') return { ok: true };
    if (m === 'acctCust') {
      var CL = { cash: 'الخزينة', fawry: 'فوري', valu: 'فاليو', credit: 'كريدي أجريكول', amaan: 'أمان' };
      var C = [
        { date: p.month + '-03', holder: 'محمد رجب', kind: 'hand', amount: 3000, wallet: 'cash', note: 'عهدة خامات', by: 'محمد يوسف' },
        { date: p.month + '-07', holder: 'عمرو طارق', kind: 'hand', amount: 2000, wallet: 'fawry', note: 'عهدة تشغيل', by: 'محمد يوسف' },
        { date: p.month + '-10', holder: 'محمد رجب', kind: 'settle', amount: 1800, wallet: '', note: 'فواتير خامات', by: 'محمد يوسف' },
        { date: p.month + '-14', holder: 'عمرو طارق', kind: 'back', amount: 500, wallet: 'fawry', note: 'رد جزء', by: 'محمد يوسف' },
        { date: p.month + '-18', holder: 'محمد رجب', kind: 'back', amount: 200, wallet: 'cash', note: 'رد كاش', by: 'محمد يوسف' }
      ];
      var byH = {}, totOut = 0, totBack = 0;
      C.forEach(function (x) {
        x.id = 'cust-' + x.date + x.holder; x.branch = p.branch || 'رشدي';
        x.walletLabel = CL[x.wallet] || '';
        x.dateAr = (typeof dateAr === 'function' ? dateAr(x.date) : x.date);
        if (!byH[x.holder]) byH[x.holder] = { holder: x.holder, hand: 0, back: 0, settle: 0, remaining: 0, count: 0 };
        var h = byH[x.holder];
        if (x.kind === 'hand') { h.hand += x.amount; totOut += x.amount; }
        else if (x.kind === 'back') { h.back += x.amount; totBack += x.amount; }
        else { h.settle += x.amount; }
        h.remaining = h.hand - h.back - h.settle;
        h.count++;
      });
      var holders = Object.keys(byH).map(function (k) { return byH[k]; }).sort(function (a, b) { return b.remaining - a.remaining; });
      return { ok: true, month: p.month, branch: p.branch || 'رشدي', rows: C, count: C.length,
               byHolder: holders, totalHand: totOut, totalBack: totBack,
               totalSettle: holders.reduce(function (a, x) { return a + x.settle; }, 0),
               remaining: holders.reduce(function (a, x) { return a + x.remaining; }, 0),
               people: ['محمد رجب', 'عمرو طارق', 'يحيى محمد', 'مهند ابراهيم'] };
    }
    if (m === 'acctCustSave') return { ok: true, id: 'mock-cust', kind: p.kind, amount: Number(p.amount) || 0, wallet: p.wallet || '' };
    if (m === 'acctCustDel') return { ok: true };
    if (m === 'acctMats') {
      var MR = [
        { date: p.month + '-19', item: 'شامبو غسيل', qty: 4, price: 850, wallet: 'cash', note: '', by: 'محمد يوسف' },
        { date: p.month + '-16', item: 'واكس سائل', qty: 2, price: 620, wallet: 'fawry', note: '', by: 'محمد يوسف' },
        { date: p.month + '-11', item: 'إسفنج وفرش', qty: 10, price: 45, wallet: 'cash', note: '', by: 'محمد يوسف' },
        { date: p.month + '-06', item: 'معطر داخلي', qty: 12, price: 95, wallet: 'valu', note: 'عرض المورد', by: 'محمد يوسف' }
      ];
      var mtot = 0, mw = {}, mi = {};
      MR.forEach(function (x) {
        x.id = 'mat-' + x.date; x.branch = p.branch || 'رشدي';
        x.total = Math.round(x.qty * x.price * 100) / 100;
        x.walletLabel = ({ cash: 'الخزينة', fawry: 'فوري', valu: 'فاليو', credit: 'كريدي أجريكول', amaan: 'أمان' })[x.wallet] || '';
        x.dateAr = (typeof dateAr === 'function' ? dateAr(x.date) : x.date);
        mtot += x.total; mw[x.wallet] = (mw[x.wallet] || 0) + x.total; mi[x.item] = x.total;
      });
      return { ok: true, month: p.month, branch: p.branch || 'رشدي', rows: MR, count: MR.length,
               total: mtot,
               byWallet: Object.keys(mw).map(function (k) {
                 return { k: k, label: ({ cash: 'الخزينة', fawry: 'فوري', valu: 'فاليو', credit: 'كريدي أجريكول', amaan: 'أمان' })[k], amount: mw[k] };
               }).sort(function (a, b) { return b.amount - a.amount; }),
               byItem: Object.keys(mi).map(function (k) { return { item: k, amount: mi[k] }; }) };
    }
    if (m === 'acctMatSave') return { ok: true, id: 'mock-mat', total: Number(p.total) || (Number(p.qty) * Number(p.price)), wallet: p.wallet || '' };
    if (m === 'acctSupDaily') {
      var SUPS = ['مصطفى مجدى', 'هشام ابراهيم', 'محمد عادل'];
      /* المشرفين اللي شغالين فعلاً كل يوم — من عمليات اليوم في برنامج التشغيل */
      var WORKED = {
        '20': [],
        '17': ['مصطفى مجدى', 'محمد عادل'],
        '13': ['مصطفى مجدى', 'هشام ابراهيم', 'محمد عادل'],
        '09': ['هشام ابراهيم', 'محمد عادل']
      };
      var SD = [
        { date: p.month + '-20', ops: 31250, dayBonus: 0, tier: 0, reachedAt: 0, next: { t: 35000, left: 3750 } },
        { date: p.month + '-17', ops: 38400, dayBonus: 600, tier: 2, reachedAt: 35000, next: null },
        { date: p.month + '-13', ops: 42600, dayBonus: 800, tier: 3, reachedAt: 40000, next: null },
        { date: p.month + '-09', ops: 36100, dayBonus: 600, tier: 2, reachedAt: 35000, next: null }
      ];
      var PAID = {}; PAID[p.month + '-17'] = 'ops'; PAID[p.month + '-13'] = 'wallet';
      var paidDays = 0, openDays = 0;
      SD.forEach(function (x) {
        x.dateAr = (typeof dateAr === 'function' ? dateAr(x.date) : x.date);
        var day = String(x.date).slice(8);
        var names = (WORKED[day] && WORKED[day].length) ? WORKED[day] : SUPS;
        x.sups = names;
        x.supCount = names.length;
        x.fromStaff = !!(WORKED[day] && WORKED[day].length);
        var how = PAID[x.date] || '';
        x.how = ''; x.wallet = ''; x.walletLabel = ''; x.payDate = ''; x.payDateAr = ''; x.by = ''; x.note = '';
        if (how === 'ops') { x.how = 'ops'; x.by = 'محمد يوسف'; paidDays++; }
        else if (how === 'wallet') {
          x.how = 'wallet'; x.wallet = 'fawry'; x.walletLabel = 'فوري';
          x.payDate = p.month + '-14';
          x.payDateAr = (typeof dateAr === 'function' ? dateAr(x.payDate) : x.payDate);
          x.by = 'محمد يوسف'; paidDays++;
        } else if (x.dayBonus > 0) openDays++;
      });
      return { ok: true, month: p.month, branch: p.branch || 'رشدي', days: SD, count: SD.length,
               sups: SUPS, supCount: SUPS.length, paidDays: paidDays, openDays: openDays, bonusOff: false,
               tiers: [{ t: 30000, b: 400 }, { t: 35000, b: 600 }, { t: 40000, b: 800 }, { t: 45000, b: 1000 }] };
    }
    if (m === 'acctSupDailyPay') return { ok: true, id: 'mock-sd', date: p.date, sup: p.sup, amount: 200, how: p.how, wallet: p.wallet || '' };
    if (m === 'acctSupDailyShare') return { ok: true, id: 'mock-sd', amount: Number(p.amount) || 200 };
    if (m === 'acctMatSave') return { ok: true, id: 'mock-mat', total: Number(p.total) || (Number(p.qty) * Number(p.price)), wallet: p.wallet || '' };
    if (m === 'acctSupDaily') {
      var SD = [
        { date: p.month + '-20', ops: 31250, amount: 0, tier: 0, reachedAt: 0, next: { t: 35000, left: 3750 } },
        { date: p.month + '-17', ops: 38400, amount: 600, tier: 2, reachedAt: 35000, next: null },
        { date: p.month + '-13', ops: 42600, amount: 800, tier: 3, reachedAt: 40000, next: null },
        { date: p.month + '-09', ops: 36100, amount: 600, tier: 2, reachedAt: 35000, next: null },
        { date: p.month + '-04', ops: 44900, amount: 800, tier: 3, reachedAt: 40000, next: null }
      ];
      var sTot = 0, sOps = 0, sWal = 0, sUn = 0;
      SD.forEach(function (x) {
        x.dateAr = (typeof dateAr === 'function' ? dateAr(x.date) : x.date);
        x.branch = p.branch || 'رشدي';
        x.how = ''; x.wallet = ''; x.walletLabel = ''; x.payDate = ''; x.payDateAr = ''; x.by = ''; x.note = '';
        if (x.date === p.month + '-13') { x.how = 'ops'; x.by = 'محمد يوسف'; sOps += x.amount; }
        else if (x.date === p.month + '-09') {
          x.how = 'wallet'; x.wallet = 'fawry'; x.walletLabel = 'فوري';
          x.payDate = p.month + '-10'; x.payDateAr = (typeof dateAr === 'function' ? dateAr(x.payDate) : x.payDate);
          x.by = 'محمد يوسف'; sWal += x.amount;
        } else if (x.amount > 0) sUn += x.amount;
        sTot += x.amount;
      });
      return { ok: true, month: p.month, branch: p.branch || 'رشدي', rows: SD, count: SD.length,
               totalBonus: sTot, paidOps: sOps, paidWallet: sWal, unpaid: sUn,
               sups: ['مصطفى مجدى', 'هشام ابراهيم', 'محمد عادل'], supCount: 3, bonusOff: false,
               tiers: [{ t: 30000, b: 400 }, { t: 35000, b: 600 }, { t: 40000, b: 800 }, { t: 45000, b: 1000 }] };
    }
    if (m === 'acctSupDailyPay') return { ok: true, id: 'mock-sd', date: p.date, amount: 800, tier: 3, how: p.how, wallet: p.wallet || '' };
    if (m === 'acctTechPct') {
      var TROWS = [
        { date: p.month + '-05', branch: 'رشدي', tech: 'محمد رجب', reason: 'نسبة فني بولش', type: 'pct_polish', amount: 500, src: 'staff', by: '', wallet: 'cash' },
        { date: p.month + '-08', branch: 'رشدي', tech: 'يحيى محمد', reason: 'نسبة فني كيماوي', type: 'pct_chem', amount: 320, src: 'staff', by: '', wallet: 'cash' },
        { date: p.month + '-13', branch: 'رشدي', tech: 'محمد رجب', reason: 'نسبة فني بولش', type: 'pct_polish', amount: 450, src: 'acct', by: 'محمد يوسف', wallet: 'fawry' },
        { date: p.month + '-17', branch: 'رشدي', tech: 'احمد مصطفى', reason: 'نسبة فني نانو', type: 'pct_nanz', amount: 700, src: 'staff', by: '', wallet: 'cash' },
        { date: p.month + '-17', branch: 'رشدي', tech: 'يحيى محمد', reason: 'نسبة فني بولش', type: 'pct_polish', amount: 260, src: 'staff', by: '', wallet: 'cash' },
        { date: p.month + '-17', branch: 'رشدي', tech: 'محمد رجب', reason: 'نسبة فني كيماوي', type: 'pct_chem', amount: 140, src: 'acct', by: 'محمد يوسف', wallet: 'cash' },
        { date: p.month + '-19', branch: 'الشاطبي', tech: 'عمرو طارق', reason: 'نسبة فني بولش', type: 'pct_polish', amount: 400, src: 'staff', by: '', wallet: 'cash' }
      ];
      var tr = TROWS.filter(function (x) { return !p.branch || x.branch === p.branch; });
      var tW = {}, tTot = 0, tFrom = 0, tMan = 0;
      var tOut = tr.map(function (x) {
        tTot = Math.round((tTot + x.amount) * 100) / 100;
        if (x.src === 'acct') tMan++; else tFrom++;
        if (!tW[x.tech]) tW[x.tech] = { name: x.tech, total: 0, count: 0, last: '' };
        tW[x.tech].total = Math.round((tW[x.tech].total + x.amount) * 100) / 100;
        tW[x.tech].count++;
        if (x.date > tW[x.tech].last) tW[x.tech].last = x.date;
        return { id: 'tpexp-' + x.date + '-' + x.tech, date: x.date, dateAr: (typeof dateAr === 'function' ? dateAr(x.date) : x.date), branch: x.branch, tech: x.tech,
                 reason: x.reason, type: x.type, amount: x.amount, staffAmount: x.amount, note: '',
                 src: x.src, by: x.by, wallet: x.wallet, walletLabel: (x.wallet === 'fawry' ? 'فوري' : 'الخزينة'),
                 edited: false, editBy: '', orig: null };
      }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      var tDay = {};
      tOut.forEach(function (x) {
        if (!tDay[x.date]) tDay[x.date] = { date: x.date, dateAr: (typeof dateAr === 'function' ? dateAr(x.date) : x.date), total: 0, count: 0, byTech: {}, rows: [] };
        tDay[x.date].total = Math.round((tDay[x.date].total + x.amount) * 100) / 100;
        tDay[x.date].count++;
        tDay[x.date].byTech[x.tech] = Math.round(((tDay[x.date].byTech[x.tech] || 0) + x.amount) * 100) / 100;
        tDay[x.date].rows.push(x);
      });
      var tDays = Object.keys(tDay).map(function (k) {
        var d = tDay[k];
        d.byTech = Object.keys(d.byTech).map(function (n) { return { name: n, total: d.byTech[n] }; })
          .sort(function (a, b) { return b.total - a.total; });
        return d;
      }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      return { ok: true, month: p.month, branch: p.branch, rows: tOut, count: tOut.length, byDay: tDays,
               total: tTot, fromStaff: tFrom, manual: tMan,
               byTech: Object.keys(tW).map(function (k) { return tW[k]; }).sort(function (a, b) { return b.total - a.total; }),
               techs: ['محمد رجب', 'يحيى محمد', 'احمد مصطفى', 'عمرو طارق', 'مصطفى على', 'ياسين اسامة'],
               cats: [{ k: 'pct_polish', label: 'نسبة فني بولش' }, { k: 'pct_nanz', label: 'نسبة فني نانو' }, { k: 'pct_chem', label: 'نسبة فني كيماوي' }] };
    }
    if (m === 'acctPayroll') {
      var ADVBY = { 'محمد رجب': 1200, 'يحيى محمد': 1200, 'احمد مصطفى': 900, 'عمرو طارق': 300, 'مصطفى على': 500 };
      var DAYSBY = { 'محمد رجب': 1.5, 'عمرو طارق': 0.5 };
      var prs = PEOPLE.map(function (x) {
        var sal = x[1], adv = ADVBY[x[0]] || 0, days = DAYSBY[x[0]] || 0;
        var dayRate = Math.round(sal / 30 * 100) / 100, dedM = Math.round(days * dayRate * 100) / 100;
        return { name: x[0], branch: x[2], salary: sal, advance: adv, days: days, dayRate: dayRate,
                 dedMoney: dedM, due: Math.round((sal - adv - dedM) * 100) / 100 };
      }).filter(function (x) { return !p.branch || x.branch === p.branch; });
      var tS = 0, tA = 0, tD = 0, tU = 0;
      prs.forEach(function (x) { tS += x.salary; tA += x.advance; tD += x.dedMoney; tU += x.due; });
      prs.sort(function (a, b) { return b.due - a.due; });
      return { ok: true, month: p.month, branch: p.branch, rows: prs, count: prs.length,
               totalSalary: tS, totalAdvance: tA, totalDeduction: Math.round(tD * 100) / 100,
               totalDue: Math.round(tU * 100) / 100, noSalary: 0, noBranch: 0, source: 'staff' };
    }
    if (m === 'acctAdvances') {
      var AROWS = [
        { date: p.month + '-04', branch: 'رشدي', worker: 'محمد رجب', amount: 800, wallet: 'cash', src: 'staff', by: '', note: 'سلفة نص الشهر' },
        { date: p.month + '-09', branch: 'رشدي', worker: 'يحيى محمد', amount: 1200, wallet: 'fawry', src: 'acct', by: 'محمد يوسف', note: 'تحويل فوري' },
        { date: p.month + '-11', branch: 'الشاطبي', worker: 'عمرو طارق', amount: 300, wallet: 'cash', src: 'staff', by: '', note: '' },
        { date: p.month + '-14', branch: 'الشاطبي', worker: 'مصطفى على', amount: 500, wallet: 'valu', src: 'acct', by: 'محمد يوسف', note: 'سلفة من فاليو' },
        { date: p.month + '-16', branch: 'رشدي', worker: 'محمد رجب', amount: 400, wallet: 'cash', src: 'staff', by: '', note: '' },
        { date: p.month + '-18', branch: 'رشدي', worker: 'احمد مصطفى', amount: 900, wallet: 'amaan', src: 'acct', by: 'محمد يوسف', note: 'سلفة من أمان' }
      ];
      var ar2 = AROWS.filter(function (x) { return !p.branch || x.branch === p.branch; });
      var aW = {}, aWk = {}, aTot = 0, aFrom = 0, aMan = 0, aIn = 0;
      var ALBL = { cash: 'الخزينة', fawry: 'فوري', valu: 'فاليو', credit: 'كريدي أجريكول', amaan: 'أمان' };
      var aOut = ar2.map(function (x) {
        var inC = x.wallet === 'cash';
        aTot = Math.round((aTot + x.amount) * 100) / 100;
        if (x.src === 'acct') aMan++; else aFrom++;
        if (inC) aIn++;
        if (!aW[x.wallet]) aW[x.wallet] = { key: x.wallet, label: ALBL[x.wallet], total: 0, count: 0 };
        aW[x.wallet].total = Math.round((aW[x.wallet].total + x.amount) * 100) / 100; aW[x.wallet].count++;
        if (!aWk[x.worker]) aWk[x.worker] = { name: x.worker, total: 0, count: 0, last: '', branch: x.branch };
        aWk[x.worker].total = Math.round((aWk[x.worker].total + x.amount) * 100) / 100; aWk[x.worker].count++;
        if (x.date > aWk[x.worker].last) aWk[x.worker].last = x.date;
        return { id: 'adv-' + x.date + '-' + x.worker, date: x.date, dateAr: x.date, branch: x.branch,
                 worker: x.worker, amount: x.amount, note: x.note, src: x.src, by: x.by,
                 wallet: x.wallet, walletLabel: ALBL[x.wallet], inCash: inC, locked: false,
                 edited: x.amount === 400, editBy: x.amount === 400 ? 'محمد يوسف' : '',
                 orig: x.amount === 400 ? { amount: 500, note: null } : null, staffAmount: x.amount };
      }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      var ap = PEOPLE.filter(function (x) { return !p.branch || x[2] === p.branch; }).map(function (x) { return x[0]; });
      var caps = PEOPLE.map(function (x) {
        var sal = x[1], dd = 0, tk = 0;
        DROWS0.forEach(function (r) { if (r.worker === x[0]) dd += r.days; });
        AROWS0.forEach(function (r) { if (r.worker === x[0]) tk += r.amount; });
        var dedM = Math.round(dd * (sal / 30) * 100) / 100;
        var base = Math.round((sal - dedM) * 100) / 100;
        var cap = Math.round(base * 0.7 * 100) / 100;
        var left = Math.round((cap - tk) * 100) / 100;
        if (left < 0) left = 0;
        return { ok: true, name: x[0], month: p.month, salary: sal, days: dd, deduction: dedM,
                 base: base, rate: 70, cap: cap, taken: tk, left: left };
      });
      return { ok: true, month: p.month, branch: p.branch, rows: aOut, total: aTot, count: aOut.length,
               fromStaff: aFrom, manual: aMan, inCash: aIn, posted: aOut.length - aIn, lockedBlocked: 0,
               caps: caps,
               people: ap.length ? ap : PEOPLE.map(function (x) { return x[0]; }),
               byWallet: ['cash', 'fawry', 'valu', 'credit', 'amaan'].filter(function (k) { return !!aW[k]; }).map(function (k) { return aW[k]; }),
               byWorker: Object.keys(aWk).map(function (k) { return aWk[k]; }).sort(function (a, b) { return b.total - a.total; }) };
    }
    if (m === 'acctAdvanceAdd') {
      var sal0 = null, dd0 = 0, tk0 = 0;
      PEOPLE.forEach(function (x) { if (x[0] === p.worker) sal0 = x[1]; });
      if (sal0 == null) return { ok: false, error: 'nosalary', msg: 'مفيش مرتب متسجل للموظف — مفيش سلفة لحد ما المرتب يتسجل في برنامج الموظفين' };
      DROWS0.forEach(function (r) { if (r.worker === p.worker) dd0 += r.days; });
      AROWS0.forEach(function (r) { if (r.worker === p.worker) tk0 += r.amount; });
      var dedM0 = Math.round(dd0 * (sal0 / 30) * 100) / 100;
      var base0 = Math.round((sal0 - dedM0) * 100) / 100;
      var cap0 = Math.round(base0 * 0.7 * 100) / 100;
      var left0 = Math.round((cap0 - tk0) * 100) / 100;
      if (left0 < 0) left0 = 0;
      if (Number(p.amount) > left0 + 0.001) {
        return { ok: false, error: 'advcap', max: left0, salary: sal0, deduction: dedM0,
                 base: base0, cap: cap0, taken: tk0, rate: 70 };
      }
      return { ok: true, id: 'mock-new', wallet: p.wallet || 'cash' };
    }
    if (m === 'acctExpenseAdd') return { ok: true, id: 'mock-new', wallet: p.wallet || 'cash' };
    if (m === 'petyReport') return { ok: true, opening: 3400, inTotal: 4200, outTotal: 2850, closing: 4750,
      rows: [{ date: p.from, item: 'عهدة الصبح', inAmt: 4200, outAmt: '', note: '' },
             { date: p.from, item: 'مواد ومستلزمات', inAmt: '', outAmt: 1450, note: 'فاتورة' },
             { date: p.from, item: 'سلفة محمد رجب', inAmt: '', outAmt: 800, note: '' },
             { date: p.from, item: 'مصاريف نقل', inAmt: '', outAmt: 600, note: '' }], counted: null };
    if (m === 'acctProfit') {
      var WL4 = { cash: 'الخزينة', fawry: 'فوري', valu: 'فاليو', credit: 'كريدي أجريكول', amaan: 'أمان' };
      var net = 41200;
      var PR = [
        { date: p.month + '-10', item: 'توزيع أرباح — نوفمبر', amount: 8000, wallet: 'cash', note: '', by: 'محمد' },
        { date: p.month + '-18', item: 'توزيع أرباح — دفعة تانية', amount: 4000, wallet: 'fawry', note: '', by: 'محمد' }
      ];
      var tot = 0, bw4 = {};
      PR.forEach(function (x) {
        x.id = 'profit-' + x.date; x.branch = p.branch || 'رشدي';
        x.walletLabel = WL4[x.wallet] || ''; x.dateAr = x.date;
        tot += x.amount; bw4[x.wallet] = (bw4[x.wallet] || 0) + x.amount;
      });
      return { ok: true, month: p.month, branch: p.branch || 'رشدي', net: net,
               revenueAll: 96400, costTotal: 55200, rows: PR, count: PR.length, total: tot,
               remaining: net - tot,
               byWallet: Object.keys(bw4).map(function (k) { return { k: k, label: WL4[k], amount: bw4[k] }; }) };
    }
    if (m === 'acctPartners') return { ok: true, partners: [
        { name: 'محمد يوسف', share: 40, total: 14000, count: 1 },
        { name: 'رامي صبري', share: 30, total: 10500, count: 1 },
        { name: 'أبو ساجدة', share: 30, total: 10500, count: 1 }],
      withdrawals: [{ date: p.month + '-06', who: 'محمد يوسف', amount: 6000, branch: 'رشدي', note: 'سحب شخصي' },
                    { date: base + '-18', who: 'محمد يوسف', amount: 4000, branch: 'الشاطبي', note: '' }] };
    if (m === 'acctPurchases') {
      var prs = [{ date: p.month + '-03', branch: 'رشدي', item: 'مواد غسيل وكيماوي', qty: 12, amount: 5400, supplier: 'الشركة المصرية', note: '' },
                 { date: p.month + '-07', branch: 'رشدي', item: 'أكياس ومستلزمات', qty: 200, amount: 1250, supplier: 'ورق ومستلزمات', note: '' },
                 { date: p.month + '-11', branch: 'الشاطبي', item: 'مواد غسيل', qty: 18, amount: 7200, supplier: 'الشركة المصرية', note: '' },
                 { date: p.month + '-15', branch: 'مصر الجديدة', item: 'كيماوي فرش', qty: 4, amount: 1800, supplier: 'كيميكالز', note: '' }];
      if (p.branch) prs = prs.filter(function (x) { return x.branch === p.branch; });
      return { ok: true, month: p.month, branch: p.branch, rows: prs, total: prs.reduce(function (a, x) { return a + x.amount; }, 0) };
    }
    if (m === 'acctMonthState') {
      return { ok: true, month: p.month, mode: 'trial', branches: ['رشدي', 'الشاطبي', 'مصر الجديدة'].map(function (b) {
        return { branch: b, closed: p.month === '2026-11', at: '', by: '' }; }) };
    }
    if (m === 'acctOpening') return { ok: true, mode: 'trial', trialCount: 8, realCount: 0,
      cash: [{ asOf: '2026-12-31', type: 'cash', branch: 'رشدي', amount: 12500 },
             { asOf: '2026-12-31', type: 'cash', branch: 'الشاطبي', amount: 8200 },
             { asOf: '2026-12-31', type: 'cash', branch: 'مصر الجديدة', amount: 3000 }],
      advances: [{ asOf: '2026-12-31', type: 'advance', ref: 'محمد رجب', amount: 1500 },
                 { asOf: '2026-12-31', type: 'advance', ref: 'عمرو طارق', amount: 800 }],
      capital: [{ asOf: '2026-12-31', type: 'capital', ref: 'محمد يوسف', amount: 250000 },
                { asOf: '2026-12-31', type: 'capital', ref: 'رامي صبري', amount: 150000 },
                { asOf: '2026-12-31', type: 'capital', ref: 'أبو ساجدة', amount: 150000 }] };
    if (m === 'acctPL') {
      var rev = [
        ['غسيل', 380000, 2140], ['افلام حماية', 90000, 14], ['اكسسوارات', 45000, 0],
        ['هيدروجين', 20000, 0], ['ريداتير', 15000, 0], ['pdr', 12000, 0],
        ['بيبو', 9000, 0], ['xy auto', 8000, 0], ['pdroid', 6000, 0]
      ];
      var cost = [
        ['مرتبات', 56600], ['ايجار', 75000], ['مشتريات خامات', 38000], ['مصروفات', 42000],
        ['تكلفة أفلام حماية', 40000], ['توزيع ارباح شركاء', 35000], ['مدفوع نسبة بولش', 9000],
        ['نسبة كيماوي', 4000], ['نسبة مشرفين', 18000], ['مسحوبات مصطفي', 22000],
        ['مسحوبات بيبو', 6000], ['مسحوبات ابو حمزة', 5000], ['pdr مهند', 8000],
        ['مدفوع هيدروجين', 6000], ['مدفوع pdroid', 5000], ['xy auto', 8000],
        ['عمولة بيع سكرين', 4000], ['حل و تركيب للسكرين', 9000], ['مصنعية سكرين او نانو', 30000],
        ['معدات و صيانة معدات', 2000], ['مشتريات اكسسوارات', 6000], ['مسدد لموردين', 10000]
      ];
      var revAll = rev.reduce(function (a, x) { return a + x[1]; }, 0);
      var costAll = cost.reduce(function (a, x) { return a + x[1]; }, 0);
      return { ok: true, month: p.month, branch: p.branch, beforeStart: p.month < '2027-01', pl: {
        revenueLines: rev.map(function (x) { return { label: x[0], amount: x[1], count: x[2] }; }),
        revenueAll: revAll,
        costLines: cost.map(function (x) { return { label: x[0], amount: x[1] }; }),
        costTotal: costAll,
        net: revAll - costAll,
        films: { dayClose: 76000, statement: 90000 },
        below: [{ label: 'سلف (كاش خرج)', amount: 4400 }, { label: 'توزيعات الشركاء', amount: 35000 }, { label: 'سحوبات المالك', amount: 10000 }],
        liabilities: [{ label: 'مستحق للموردين', amount: 6000 }], vendorPaid: 8500, vendorDue: 6000,
        jobs: 2140, beforeStart: p.month < '2027-01' } };
    }
    if (m === 'acctPLines') {
      var names = ['مرتبات','ايجار','مشتريات خامات','مصروفات','تكلفة أفلام حماية','توزيع ارباح شركاء',
        'مدفوع نسبة بولش','نسبة كيماوي','نسبة مشرفين','مسحوبات مصطفي','مسحوبات بيبو','مسحوبات ابو حمزة',
        'pdr مهند','مدفوع هيدروجين','مدفوع pdroid','xy auto','عمولة بيع سكرين','حل و تركيب للسكرين',
        'مصنعية سكرين او نانو','معدات و صيانة معدات','مشتريات اكسسوارات','مسدد لموردين'];
      return { ok: true, lines: names.map(function (n, i) { return { k: 'k' + i, label: n, active: true, order: i + 1 }; }) };
    }
    if (m === 'acctPPF') {
      var rows = [
        { date: p.month + '-04', branch: 'رشدي', customer: 'محمد شلبي', car: 'ميجان 4', warranty: 10, sale: 32000, filmType: 'tpu mass', filmCost: 18000, labor: 3500, laborPaid: 3500, fit: 800, commission: 0, profit: 6200 },
        { date: p.month + '-09', branch: 'الشاطبي', customer: 'مصطفي', car: 'تويوتا بيلتا', warranty: 10, sale: 35000, filmType: 'tpu mass', filmCost: 19000, labor: 3500, laborPaid: 3500, fit: 1000, commission: 250, profit: 7750 },
        { date: p.month + '-16', branch: 'رشدي', customer: 'كريم', car: 'سكودا', warranty: 5, sale: 40000, filmType: 'tpu plus', filmCost: 22000, labor: 3500, laborPaid: 2000, fit: 900, commission: 500, profit: 11100 }
      ];
      if (p.branch) rows = rows.filter(function (x) { return x.branch === p.branch; });
      var t = { sale: 0, film: 0, labor: 0, paid: 0, fit: 0, comm: 0, profit: 0 };
      rows.forEach(function (x) { t.sale += x.sale; t.film += x.filmCost; t.labor += x.labor; t.paid += x.laborPaid; t.fit += x.fit; t.comm += x.commission; t.profit += x.profit; });
      return { ok: true, month: p.month, branch: p.branch, rows: rows, totals: t };
    }
    if (m === 'acctChannels') {
      var chs = [
        { k: 'cash', label: 'كاش', fee: 0, sales: 11300, inExtra: 0, out: 4250, commission: 0, net: 7050 },
        { k: 'fawry', label: 'فوري', fee: 1.8, sales: 4500, inExtra: 0, out: 3000, commission: 81, net: 1419 },
        { k: 'valu', label: 'فاليو', fee: 1.8, sales: 3150, inExtra: 0, out: 2000, commission: 56.7, net: 1093.3 },
        { k: 'amaan', label: 'امان', fee: 2, sales: 350, inExtra: 0, out: 0, commission: 7, net: 343 },
        { k: 'credit', label: 'بنك كريدي اجريكول', fee: 0, sales: 900, inExtra: 0, out: 500, commission: 0, net: 400 },
        { k: 'bebo', label: 'بيبو', fee: 0, sales: 0, inExtra: 0, out: 0, commission: 0, net: 0 }
      ];
      return { ok: true, month: p.month, branch: p.branch, channels: chs, moves: [
        { date: p.month + '-05', channel: 'فوري', dir: 'out', amount: 3000, note: 'تحويل لبنك كريدي' },
        { date: p.month + '-05', channel: 'فوري', dir: 'out', amount: 81, note: 'عمولة فوري ١.٨٪' },
        { date: p.month + '-09', channel: 'كاش', dir: 'out', amount: 4250, note: 'ايداع ببنك كريدي' },
        { date: p.month + '-12', channel: 'فاليو', dir: 'out', amount: 2000, note: 'تحويل لبنك' },
        { date: p.month + '-12', channel: 'فاليو', dir: 'out', amount: 56.7, note: 'عمولة فاليو' },
        { date: base + '-18', channel: 'بنك كريدي اجريكول', dir: 'out', amount: 500, note: 'سداد مورد' }
      ] };
    }
    if (m === 'acctPeople') return { ok: true, month: p.month, people: [
      { person: 'مصطفى مجدى', kind: 'sup', due: 4200, paid: 4200, balance: 0 },
      { person: 'محمد رجب', kind: 'tech', due: 1800, paid: 2600, balance: -800 },
      { person: 'إبراهيم', kind: 'partner', due: 35000, paid: 20000, balance: 15000 },
      { person: 'jet', kind: 'supplier', due: 0, paid: 3000, balance: -3000 },
      { person: 'مهند', kind: 'tech', due: 5200, paid: 1500, balance: 3700 },
      { person: 'محمد يوسف', kind: 'owner', due: 0, paid: 10000, balance: -10000 } ] };
    if (m === 'acctDayRevEdit') {
      var de = EDITS[p.date] || (EDITS[p.date] = {});
      var prev = de[p.field] ? de[p.field].to : null;
      de[p.field] = { to: p.value, from: prev == null ? p.value : prev, by: 'محمد', at: new Date().toISOString() };
      return { ok: true, date: p.date, branch: p.branch, field: p.field, value: p.value };
    }
    if (m === 'acctDayRevReset') return { ok: true, cleared: 1 };
    if (m === 'acctMDaySave') {
      var kk2 = (p.branch || 'رشدي') + '|' + p.date;
      MD[p.date] = MD[p.date] || {};
      MD[p.date][p.branch || 'رشدي'] = { date: p.date, branch: p.branch || 'رشدي', cars: Number(p.cars) || 0,
        ops: Number(p.ops) || 0, films: 0, acc: Number(p.acc) || 0, other: Number(p.other) || 0,
        total: (Number(p.ops) || 0) + (Number(p.acc) || 0) + (Number(p.other) || 0),
        opsNet: Number(p.ops) || 0, netCash: p.netCash == null ? '' : Number(p.netCash),
        fawry: p.fawry == null ? null : Number(p.fawry), valu: p.valu == null ? null : Number(p.valu),
        credit: p.credit == null ? null : Number(p.credit), amaan: p.amaan == null ? null : Number(p.amaan),
        src: 'manual', by: 'محمد', closedAt: new Date().toISOString(), postClose: false,
        orig: null, edited: [], edits: [] };
      return { ok: true, date: p.date, branch: p.branch, manual: true, total: MD[p.date][p.branch || 'رشدي'].total };
    }
    if (m === 'acctMDays') {
      var mrows = [], kk3;
      for (kk3 in MD) if (Object.prototype.hasOwnProperty.call(MD, kk3)) {
        var vv = MD[kk3][p.branch || 'رشدي'];
        if (vv && (!p.month || String(vv.date).slice(0, 7) === p.month)) mrows.push(vv);
      }
      mrows.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      var mt = { cars: 0, ops: 0, acc: 0, other: 0, total: 0 };
      mrows.forEach(function (x) { mt.cars += x.cars; mt.ops += x.ops; mt.acc += x.acc; mt.other += x.other; mt.total += x.total; });
      return { ok: true, month: p.month, branch: p.branch, rows: mrows, days: mrows.length, totals: mt };
    }
    if (m === 'acctDayRev') {
      var base = p.month || (p.date ? String(p.date).slice(0, 7) : '2026-12');
      var rows = [];
      for (var dd = 1; dd <= 20; dd++) {
        var ds = base + '-' + (dd < 10 ? '0' + dd : dd);
        rows.push({ date: ds, branch: p.branch || 'رشدي', cars: 24 + (dd % 5), ops: 26550, films: 3800, acc: 2250, other: 450,
                    total: 29250, closedAt: ds + 'T23:30:00Z', by: 'محمد', src: 'staff', postClose: false,
                    netCash: dd === 5 ? 3050 : 2030, fawry: dd === 7 ? 1850 : 1850, credit: 900, valu: 600, amaan: 350 });
      }
      rows.forEach(function (x) {
        var e = EDITS[x.date], ed = [], log = [];
        var orig = { ops: x.ops, films: x.films, acc: x.acc, other: x.other, cars: x.cars };
        if (e) {
          for (var kk in e) if (Object.prototype.hasOwnProperty.call(e, kk)) {
            x[kk] = e[kk].to; ed.push(kk);
            log.push({ field: kk, from: e[kk].from, to: e[kk].to, by: e[kk].by, at: e[kk].at, note: '' });
          }
          x.total = x.ops + x.acc + x.other;
        }
        x.opsNet = x.ops - x.films;
        x.orig = orig; x.edited = ed; x.edits = log;
      });
      if (p.date) {
        var one = null;
        for (var i = 0; i < rows.length; i++) if (rows[i].date === p.date) one = rows[i];
        var mv2 = MD[p.date] && MD[p.date][p.branch || 'رشدي'];
        if (mv2) one = mv2;
        return { ok: true, branch: p.branch, date: p.date, month: '', rows: one ? [one] : [], day: one,
                 days: one ? 1 : 0,
                 totals: one ? { cars: one.cars, ops: one.ops, films: one.films, opsNet: one.ops - one.films, acc: one.acc, other: one.other, total: one.total } : { cars: 0, ops: 0, films: 0, opsNet: 0, acc: 0, other: 0, total: 0 },
                 postCloseDays: [] };
      }
      var t = { cars: 0, ops: 0, films: 0, opsNet: 0, acc: 0, other: 0, total: 0 };
      rows.forEach(function (x) { t.cars += x.cars; t.ops += x.ops; t.films += x.films; t.opsNet += (x.ops - x.films); t.acc += x.acc; t.other += x.other; t.total += x.total; });
      return { ok: true, branch: p.branch, date: '', month: p.month, rows: rows, day: null, days: rows.length, totals: t, postCloseDays: [] };
    }
    if (m === 'acctPLineSave' || m === 'acctOpenPromote' || m === 'acctOpenClear' || m === 'acctPurchaseSave' || m === 'acctOpeningSave' || m === 'acctMonthClose' || m === 'acctMonthReopen' || m === 'acctExpenseAdd') return { ok: true };
    if (m === 'acctCash') {
      var mth = p.month || String(p.date).slice(0, 7);
      var wKey = p.wallet || 'cash';
      var CONF = { cash: { label: 'الخزينة', open: 12500, day: 2030, fld: 'netCash', pre: 'صافي كاش إقفال يوم ', fee: 0 },
                   fawry: { label: 'فوري', open: 6400, day: 1850, fld: 'fawry', pre: 'فوري إقفال يوم ', fee: 1.5 },
                   credit: { label: 'كريدي أجريكول', open: 18500, day: 900, fld: 'credit', pre: 'كريدي أجريكول إقفال يوم ', fee: 0 },
                   valu: { label: 'فاليو', open: 3200, day: 600, fld: 'valu', pre: 'فاليو إقفال يوم ', fee: 1 },
                   amaan: { label: 'أمان', open: 1200, day: 350, fld: 'amaan', pre: 'أمان إقفال يوم ', fee: 1 } };
      var cf = CONF[wKey] || CONF.cash;
      function ledgerOf(k) {
        var cc = CONF[k], rows2 = [], cd, cds, e, amt;
        for (cd = 1; cd <= 20; cd++) {
          cds = mth + '-' + (cd < 10 ? '0' + cd : cd);
          e = EDITS[cds] && EDITS[cds][cc.fld];
          amt = k === 'cash' ? (cds === '2026-12-05' ? 3050 : 2030) : cc.day;
          var gross = e ? e.to : amt;
          var rate = (k === 'fawry' && cd === 3) ? 1.8 : cc.fee;
          var parts = (k === 'fawry' && !e) ? [['ops', 700], ['films', 500], ['acc', 500], ['other', 150]]
                    : (k === 'cash' && !e) ? [['ops', gross - 250], ['films', 250]] : [['total', gross]];
          parts.forEach(function (pt, pti) {
            var g2 = pt[0] === 'total' ? gross : pt[1];
            var cm2 = rate ? Math.round(g2 * rate) / 100 : 0;
            var nt2 = Math.round((g2 - cm2) * 100) / 100;
            rows2.push({ id: k + '-day-' + cds + '-' + pt[0] + pti, date: cds, branch: p.branch, kind: 'in',
                         source: 'day', ref: cds, rtype: pt[0], amount: nt2, gross: g2, comm: cm2, rate: rate,
                         note: cc.pre + cds + (pt[0] !== 'total' ? (' · ' + pt[0]) : ''), by: 'محمد', active: true,
                         createdAt: cds + 'T21:30:00Z', wallet: k,
                         edited: !!e, origAmount: e ? e.from : null,
                         oldRate: (k === 'fawry' && cd === 3) ? 1.8 : null });
          });
        }
        if (k === 'cash') {
          rows2.push({ id: 'man-1', date: mth + '-02', branch: p.branch, kind: 'in', source: 'manual', ref: '',
                       amount: 10000, note: 'إيداع من المالك', by: 'محمد يوسف', active: true, createdAt: mth + '-02T10:00:00Z', wallet: k });
          rows2.push({ id: 'man-2', date: mth + '-08', branch: p.branch, kind: 'out', source: 'manual', ref: '',
                       amount: 5000, note: 'سحب للإدارة', by: 'محمد يوسف', active: true, createdAt: mth + '-08T12:00:00Z', wallet: k });
        } else if (k === 'fawry') {
          rows2.push({ id: 'fw-1', date: mth + '-03', branch: p.branch, kind: 'out', source: 'manual', ref: '',
                       amount: 8000, note: 'تحويل لبنك كريدي', by: 'محمد يوسف', active: true, createdAt: mth + '-03T11:00:00Z', wallet: k });
          rows2.push({ id: 'fw-2', date: mth + '-12', branch: p.branch, kind: 'out', source: 'manual', ref: '',
                       amount: 1500, note: 'عمولة فوري', by: 'محمد يوسف', active: true, createdAt: mth + '-12T11:00:00Z', wallet: k });
          rows2.push({ id: 'fw-3', date: mth + '-09', branch: p.branch, kind: 'out', source: 'adv', ref: 'adv-1',
                       amount: 1200, note: 'سلفة: يحيى محمد — تحويل فوري', by: 'محمد يوسف', active: true, createdAt: mth + '-09T10:00:00Z', wallet: k });
        } else if (k === 'credit') {
          rows2.push({ id: 'cr-1', date: mth + '-03', branch: p.branch, kind: 'in', source: 'manual', ref: '',
                       amount: 8000, note: 'تحويل من فوري', by: 'محمد يوسف', active: true, createdAt: mth + '-03T11:00:00Z', wallet: k });
          rows2.push({ id: 'cr-2', date: mth + '-12', branch: p.branch, kind: 'out', source: 'manual', ref: '',
                       amount: 3200, note: 'سداد مورد — الشركة المصرية', by: 'محمد يوسف', active: true, createdAt: mth + '-12T11:00:00Z', wallet: k });
        } else {
          rows2.push({ id: k + '-m1', date: mth + '-06', branch: p.branch, kind: 'out', source: 'manual', ref: '',
                       amount: Math.round(cc.day * 6), note: 'تحويل للبنك', by: 'محمد يوسف', active: true, createdAt: mth + '-06T12:00:00Z', wallet: k });
          rows2.push({ id: k + '-m2', date: mth + '-18', branch: p.branch, kind: 'out', source: 'manual', ref: '',
                       amount: 250, note: 'عمولة', by: 'محمد يوسف', active: true, createdAt: mth + '-18T12:00:00Z', wallet: k });
        }
        rows2.sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : (a.source < b.source ? -1 : 1)); });
        var run2 = cc.open, dayIn = 0, manIn = 0, manOut = 0, inT = 0, outT = 0, grossT = 0, commT = 0, stale = 0;
        var byT = {};
        rows2.forEach(function (r) {
          if (r.source === 'day') {
            grossT += r.gross; commT += r.comm; if (r.oldRate != null) stale++;
            var rk = r.rtype || 'total';
            if (!byT[rk]) byT[rk] = { key: rk, label: rk === 'ops' ? 'عمليات' : rk === 'films' ? 'أفلام حماية' : rk === 'acc' ? 'اكسسوارات' : rk === 'other' ? 'إيرادات أخرى' : 'إجمالي اليوم', gross: 0, comm: 0, net: 0, count: 0 };
            byT[rk].gross += r.gross; byT[rk].comm += r.comm; byT[rk].net += (r.gross - r.comm); byT[rk].count++;
          }
          if (r.kind === 'out') { outT += r.amount; manOut += r.amount; run2 -= r.amount; }
          else { inT += r.amount; if (r.source === 'day') dayIn += r.amount; else manIn += r.amount; run2 += r.amount; }
          r.run = run2;
        });
        return { month: mth, branch: p.branch, wallet: k, label: cc.label, mode: 'trial', opening: cc.open, rows: rows2,
                 inTotal: inT, outTotal: outT, dayIn: dayIn, manualIn: manIn, manualOut: manOut, closing: run2,
                 fee: cc.fee, feeOn: cc.fee > 0, grossTotal: grossT, commTotal: commT,
                 netTotal: Math.round((grossT - commT) * 100) / 100, staleDays: stale,
                 byType: ['ops', 'films', 'acc', 'other', 'total'].filter(function (k) { return !!byT[k]; }).map(function (k) {
                   var t = byT[k];
                   return { key: t.key, label: t.label, count: t.count, gross: Math.round(t.gross * 100) / 100,
                            comm: Math.round(t.comm * 100) / 100, net: Math.round(t.net * 100) / 100 };
                 }) };
      }
      var led = ledgerOf(wKey);
      TEST_EXPS.forEach(function (e, ix) {
        if (String(e.wallet || '') !== String(wKey)) return;
        led.rows.push({ date: e.date, source: 'exp', kind: 'out', amount: e.amount, gross: e.amount, comm: 0,
                        rate: 0, note: 'مصروف: ' + e.item, ref: 'test-' + ix, by: 'محمد', branch: p.branch,
                        wallet: wKey, active: true });
        led.closing = Math.round((led.closing - e.amount) * 100) / 100;
        led.outTotal = Math.round((led.outTotal + e.amount) * 100) / 100;
        led.rows.sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : 0); });
      });
      var ledCash = ledgerOf('cash'), ledFawry = ledgerOf('fawry'), ledCredit = ledgerOf('credit'),
          ledValu = ledgerOf('valu'), ledAman = ledgerOf('amaan');
      return { ok: true, date: p.date, branch: p.branch, mode: 'trial',
        base: cf.open, opening: 15900, inTotal: 4200, outTotal: 2850, closing: 17250, counted: null, diff: null,
        month: mth, wallet: wKey, walletLabel: cf.label,
        wallets: [{ key: 'cash', label: 'الخزينة', on: true, closing: ledCash.closing },
                  { key: 'fawry', label: 'فوري', on: true, closing: ledFawry.closing },
                  { key: 'credit', label: 'كريدي أجريكول', on: true, closing: ledCredit.closing },
                  { key: 'valu', label: 'فاليو', on: true, closing: ledValu.closing },
                  { key: 'amaan', label: 'أمان', on: true, closing: ledAman.closing }],
        dayWallet: wKey === 'cash' ? 3050 : (wKey === 'credit' ? 900 : wKey === 'valu' ? 600 : wKey === 'amaan' ? 350 : 1850),
        fee: cf.fee, feeDefault: cf.fee, feeOn: cf.fee > 0,
        ledger: led,
        rows: [{ date: p.date, item: 'عهدة الصبح', inAmt: 4200, outAmt: '', note: '' },
               { date: p.date, item: 'مواد ومستلزمات', inAmt: '', outAmt: 1450, note: 'فاتورة' },
               { date: p.date, item: 'سلفة محمد رجب', inAmt: '', outAmt: 800, note: '' },
               { date: p.date, item: 'مصاريف نقل', inAmt: '', outAmt: 600, note: '' }] };
    }
    if (m === 'acctExpenseAdd') {
      var e1 = { date: p.date, branch: p.branch, amount: Number(p.amount) || 0,
                 item: (p.catText || p.note || 'مصروف'), wallet: String(p.wallet || '') };
      TEST_EXPS.push(e1);
      return { ok: true, id: 'test-' + TEST_EXPS.length, wallet: e1.wallet, rev: e1.wallet === 'rev',
               move: e1.wallet ? { id: 'mv' + TEST_EXPS.length, wallet: e1.wallet } : null, pre: false };
    }
    if (m === 'acctCashMoveSave' || m === 'acctCashMoveDel') return { ok: true };
    if (m === 'acctWalletFeeSave') return { ok: true, wallet: p.wallet, rate: Number(p.rate) };
    /* ميزان الفرع في المعاينة: أرقام متسقة عشان الشريط يبان زي البرنامج الحقيقي
       (كان ناقص فالمعاينة كانت بتطلع «مش قادر أحسب دلوقتي» — وده خطأ معاينة مش البرنامج) */
    if (m === 'acctBalance') {
      var tSum = 0; TEST_EXPS.forEach(function (e) { if (String(e.wallet || '') === 'cash') tSum += e.amount; });
      var revM = 8000, walM = Math.round((8000 - tSum) * 100) / 100;
      return { ok: true, month: p.month, branch: p.branch, revenue: revM, wallets: walM, cost: 0,
               comm: 0, chanComm: 0, dayComm: 0, seed: 0, owed: 0, owedLines: [], filmOwed: 0,
               costPaid: 0, revExpPaid: 0, advOut: 0, inComm: 0, outTotal: 0,
               expReg: Math.round(tSum * 100) / 100, purReg: 0, rentReg: 0, matReg: 0, filmReg: 0, dedReg: 0,
               result: Math.round((revM - walM) * 100) / 100, expected: Math.round((revM - walM) * 100) / 100, sum: walM, diff: 0, diffRaw: 0, balanced: true,
               gap: 0, gapDays: [], walletsDetail: [] };
    }
    /* دفتر المحفظة في المعاينة (نفس اللي طرق الدفع بتقراه) */
    if (m === 'acctCash') {
      var mo = p.month || '2026-12';
      var rw = [
        { date: mo + '-05', kind: 'in', source: 'day', amount: 2000, note: 'عمليات' },
        { date: mo + '-11', kind: 'in', source: 'manual', amount: 5000, note: 'شيكا' },
        { date: mo + '-14', kind: 'out', source: 'exp', amount: 1500, note: 'مصروفات عسل و ليمون' },
        { date: mo + '-20', kind: 'out', source: 'manual', amount: 2000, note: 'صرف للفيلم' }
      ];
      var iT = 7000, oT = 3500;
      return { ok: true, month: mo, wallet: p.wallet || 'cash', fee: 0, feeOn: true,
               ledger: { month: mo, mode: 'real', opening: 0, inTotal: iT, outTotal: oT,
                         closing: iT - oT, dayIn: 2000, manualIn: 5000, manualOut: 2000, rows: rw } };
    }
    return { ok: false, error: 'mock_missing' };
  };
})();
