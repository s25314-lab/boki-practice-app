const Q3_QUESTIONS = [
  // =========================================================================
  // 第3問 No.301：8桁精算表の全体作成（全22解答枠）
  // =========================================================================
  {
    id: 301,
    type: "worksheet",
    category: "8桁精算表の全体作成（標準）",
    prompt: "次の【決算整理事項等】にもとづき、下記の8桁精算表の空欄（入力枠）をすべて埋めて精算表を完成させなさい（会計期間：×1年4月1日〜×2年3月31日）。",
    adjustments: [
      "1. 期末商品棚卸高は 75,000円 である（売上原価は「仕入」の行で計算すること）。",
      "2. 売掛金の期末残高に対して 2% の貸倒引当金を差額補充法により設定する。",
      "3. 備品について、定額法（耐用年数 5年、残存価額ゼロ）により減価償却を行う。",
      "4. 支払保険料 36,000円 は、×1年10月1日に向こう1年分を支払ったものである。",
      "5. 受取家賃のうち 20,000円 は翌期分として受け取ったものである。"
    ],
    // 8桁精算表の行定義（nullは網掛け空欄、数値は印字済み、{ ans: 数値 }は入力枠）
    rows: [
      { name: "現金及び預金", tbDr: 320000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 320000 }, bsCr: null },
      { name: "売掛金", tbDr: 250000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 250000 }, bsCr: null },
      { name: "繰越商品", tbDr: 60000, tbCr: null, adjDr: { ans: 75000 }, adjCr: { ans: 60000 }, plDr: null, plCr: null, bsDr: { ans: 75000 }, bsCr: null },
      { name: "備品", tbDr: 400000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 400000 }, bsCr: null },
      { name: "備品減価償却累計額", tbDr: null, tbCr: 160000, adjDr: null, adjCr: { ans: 80000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 240000 } },
      { name: "貸倒引当金", tbDr: null, tbCr: 3000, adjDr: null, adjCr: { ans: 2000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 5000 } },
      { name: "買掛金", tbDr: null, tbCr: 180000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 180000 },
      { name: "資本金", tbDr: null, tbCr: 400000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 400000 },
      { name: "繰越利益剰余金", tbDr: null, tbCr: 87000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 87000 },
      { name: "売上", tbDr: null, tbCr: 950000, adjDr: null, adjCr: null, plDr: null, plCr: 950000, bsDr: null, bsCr: null },
      { name: "仕入", tbDr: 580000, tbCr: null, adjDr: { ans: 60000 }, adjCr: { ans: 75000 }, plDr: { ans: 565000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "給料", tbDr: 254000, tbCr: null, adjDr: null, adjCr: null, plDr: 254000, plCr: null, bsDr: null, bsCr: null },
      { name: "支払保険料", tbDr: 36000, tbCr: null, adjDr: null, adjCr: { ans: 18000 }, plDr: { ans: 18000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "受取家賃", tbDr: null, tbCr: 120000, adjDr: { ans: 20000 }, adjCr: null, plDr: null, plCr: { ans: 100000 }, bsDr: null, bsCr: null },
      { name: "貸倒引当金繰入", tbDr: null, tbCr: null, adjDr: { ans: 2000 }, adjCr: null, plDr: { ans: 2000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "減価償却費", tbDr: null, tbCr: null, adjDr: { ans: 80000 }, adjCr: null, plDr: { ans: 80000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "前払保険料", tbDr: null, tbCr: null, adjDr: { ans: 18000 }, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 18000 }, bsCr: null },
      { name: "前受家賃", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 20000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 20000 } }
    ],
    // 下部の集計行（修正記入合計・当期純利益・P/L合計・B/S合計）
    footerRows: [
      { label: "修正記入 合計", isTotal: false, adjDr: { ans: 257000 }, adjCr: { ans: 257000 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { label: "当期純利益", isTotal: false, adjDr: null, adjCr: null, plDr: { ans: 131000 }, plCr: null, plCrNull: true, bsDr: null, bsCr: { ans: 131000 } },
      { label: "合計", isTotal: true, adjDr: null, adjCr: null, plDr: { ans: 1050000 }, plCr: { ans: 1050000 }, bsDr: { ans: 1063000 }, bsCr: { ans: 1063000 } }
    ],
    explanation: "【決算整理仕訳のまとめ】\n① 売上原価：仕入 60,000 / 繰越商品 60,000、繰越商品 75,000 / 仕入 75,000（P/L仕入＝580,000＋60,000－75,000＝565,000円）\n② 貸倒引当金：250,000×2%＝5,000円 － 残高3,000円 ＝ 貸倒引当金繰入 2,000 / 貸倒引当金 2,000\n③ 減価償却：400,000÷5年＝減価償却費 80,000 / 備品減価償却累計額 80,000（B/S累計額＝240,000円）\n④ 保険料繰延：36,000×6/12＝前払保険料 18,000 / 支払保険料 18,000\n⑤ 家賃繰延：受取家賃 20,000 / 前受家賃 20,000\n⑥ 当期純利益：P/L貸方合計(950,000＋100,000＝1,050,000) － P/L借方合計(565,000＋254,000＋18,000＋2,000＋80,000＝919,000) ＝ 131,000円"
  },

  // =========================================================================
  // 第3問 No.302：損益計算書・貸借対照表の全体作成（全20解答枠）
  // =========================================================================
  {
    id: 302,
    type: "financial_statements",
    category: "損益計算書・貸借対照表の全体作成",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、右側の【損益計算書】および【貸借対照表】の空欄（全20枠）をすべて埋めて財務諸表を完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "410,000", credit: "" },
      { item: "売掛金", debit: "300,000", credit: "" },
      { item: "繰越商品", debit: "80,000", credit: "" },
      { item: "建物", debit: "2,000,000", credit: "" },
      { item: "建物減価償却累計額", debit: "", credit: "540,000" },
      { item: "貸倒引当金", debit: "", credit: "4,000" },
      { item: "買掛金", debit: "", credit: "220,000" },
      { item: "借入金", debit: "", credit: "500,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "186,000" },
      { item: "売上", debit: "", credit: "1,400,000" },
      { item: "仕入", debit: "780,000", credit: "" },
      { item: "給料", debit: "210,000", credit: "" },
      { item: "消耗品費", debit: "25,000", credit: "" },
      { item: "仮払法人税等", debit: "45,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 95,000円 である。",
      "2. 売掛金期末残高に対して 2% の貸倒引当金を設定する（差額補充法）。",
      "3. 建物について定額法（耐用年数 20年、残存価額 10%）により減価償却を行う。",
      "4. 消耗品の期末未使用高が 6,000円 ある。",
      "5. 借入金 500,000円（年利率 2.4%、借入日は当期11月1日、利払日は年1回10月末日）について当期分（5か月分）の利息を見越し計上する。",
      "6. 法人税、住民税及び事業税の年税額は 110,000円 と確定した。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 1400000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 765000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 635000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: null, rowType: "banner" },
      { label: " 給料", val: 210000, rowType: "indent" },
      { label: " 消耗品費", val: { ans: 19000 }, rowType: "indent" },
      { label: " 貸倒引当金繰入", val: { ans: 2000 }, rowType: "indent" },
      { label: " 減価償却費", val: { ans: 90000 }, rowType: "indent" },
      { label: "営業利益", val: { ans: 314000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外費用（支払利息）", val: { ans: 5000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 309000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: { ans: 110000 }, rowType: "normal" },
      { label: "当期純利益", val: { ans: 199000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 410000, rowType: "normal" },
      { label: "売掛金（純額：貸倒引当金 6,000円 控除後）", val: { ans: 294000 }, rowType: "normal" },
      { label: "商品", val: { ans: 95000 }, rowType: "normal" },
      { label: "消耗品", val: { ans: 6000 }, rowType: "normal" },
      { label: "建物（純額：累計額 630,000円 控除後）", val: { ans: 1370000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2175000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 220000, rowType: "normal" },
      { label: "借入金", val: 500000, rowType: "normal" },
      { label: "未払利息", val: { ans: 5000 }, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 65000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 385000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2175000 }, rowType: "total" }
    ],
    explanation: "【損益計算書・貸借対照表の計算ポイント】\n・売上原価：80,000＋780,000－95,000＝765,000円 → 売上総利益：1,400,000－765,000＝635,000円\n・消耗品費：25,000－未使用6,000＝19,000円（B/S消耗品 6,000円）\n・貸倒引当金：300,000×2%＝6,000円（売掛金純額 294,000円）、繰入額 2,000円\n・減価償却費：2,000,000×0.9÷20年＝90,000円（累計額 540,000＋90,000＝630,000円、建物純額 1,370,000円）\n・支払利息（未払利息）：500,000×2.4%×5/12＝5,000円\n・未払法人税等：年税額110,000－仮払45,000＝65,000円\n・期末繰越利益剰余金：期首186,000＋当期純利益199,000＝385,000円（資産合計＝負債純資産合計＝2,175,000円）"
  },

  // =========================================================================
  // 第3問 No.303：8桁精算表の全体作成・応用版（全24解答枠）
  // =========================================================================
  {
    id: 303,
    type: "worksheet",
    category: "8桁精算表の全体作成（応用・減耗損/消費税/法人税）",
    prompt: "次の【決算整理事項等】にもとづき、下記の8桁精算表の空欄（全24枠）をすべて埋めて完成させなさい（消費税は税抜方式、棚卸減耗損・商品評価損は独立表示とする）。",
    adjustments: [
      "1. 期末商品の帳簿棚卸高は 100,000円（100個・@1,000円）であるが、実地棚卸数量は 96個、正味売却価額は @950円 であった。",
      "2. 売掛金期末残高 300,000円 に対し 2% の貸倒引当金を差額補充法により設定する。",
      "3. 車両運搬具（取得原価 900,000円、当期7月1日取得、耐用年数 6年、残存価額ゼロ、定額法）について月割で減価償却を行う。",
      "4. 仮受消費税と仮払消費税を相殺し、差額を未払消費税に振り替える。",
      "5. 法人税、住民税及び事業税の年税額 90,000円 を計上する。"
    ],
    rows: [
      { name: "現金及び預金", tbDr: 480000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 480000, bsCr: null },
      { name: "売掛金", tbDr: 300000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 300000, bsCr: null },
      { name: "繰越商品", tbDr: 85000, tbCr: null, adjDr: { ans: 100000 }, adjCr: { ans: 93800 }, plDr: null, plCr: null, bsDr: { ans: 91200 }, bsCr: null },
      { name: "車両運搬具", tbDr: 900000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 900000, bsCr: null },
      { name: "車両運搬具減価償却累計額", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 112500 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 112500 } },
      { name: "貸倒引当金", tbDr: null, tbCr: 7500, adjDr: { ans: 1500 }, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 6000 } },
      { name: "買掛金", tbDr: null, tbCr: 210000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 210000 },
      { name: "仮受消費税", tbDr: null, tbCr: 115000, adjDr: { ans: 115000 }, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { name: "仮払消費税", tbDr: 88000, tbCr: null, adjDr: null, adjCr: { ans: 88000 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { name: "仮払法人税等", tbDr: 40000, tbCr: null, adjDr: null, adjCr: { ans: 40000 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { name: "資本金", tbDr: null, tbCr: 700000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 700000 },
      { name: "繰越利益剰余金", tbDr: null, tbCr: 150500, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 150500 },
      { name: "売上", tbDr: null, tbCr: 1350000, adjDr: null, adjCr: null, plDr: null, plCr: 1350000, bsDr: null, bsCr: null },
      { name: "仕入", tbDr: 640000, tbCr: null, adjDr: { ans: 85000 }, adjCr: { ans: 100000 }, plDr: { ans: 625000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "棚卸減耗損", tbDr: null, tbCr: null, adjDr: { ans: 4000 }, adjCr: null, plDr: { ans: 4000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "商品評価損", tbDr: null, tbCr: null, adjDr: { ans: 4800 }, adjCr: null, plDr: { ans: 4800 }, plCr: null, bsDr: null, bsCr: null },
      { name: "貸倒引当金戻入", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 1500 }, plDr: null, plCr: { ans: 1500 }, bsDr: null, bsCr: null },
      { name: "減価償却費", tbDr: null, tbCr: null, adjDr: { ans: 112500 }, adjCr: null, plDr: { ans: 112500 }, plCr: null, bsDr: null, bsCr: null },
      { name: "未払消費税", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 27000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 27000 } },
      { name: "法人税、住民税及び事業税", tbDr: null, tbCr: null, adjDr: { ans: 90000 }, adjCr: null, plDr: { ans: 90000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "未払法人税等", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 50000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 50000 } }
    ],
    footerRows: [
      { label: "修正記入 合計", isTotal: false, adjDr: { ans: 512800 }, adjCr: { ans: 512800 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { label: "当期純利益", isTotal: false, adjDr: null, adjCr: null, plDr: { ans: 515200 }, plCr: null, bsDr: null, bsCr: { ans: 515200 } },
      { label: "合計", isTotal: true, adjDr: null, adjCr: null, plDr: { ans: 1351500 }, plCr: { ans: 1351500 }, bsDr: { ans: 1771200 }, bsCr: { ans: 1771200 } }
    ],
    explanation: "【精算表・応用論点の計算】\n① 繰越商品：期首85,000を貸方へ振替・期末100,000を借方へ計上。そこから減耗損4,000円((100－96)×@1,000)と評価損4,800円(96個×(@1,000－@950))を引くため、繰越商品の修正記入貸方は85,000＋4,000＋4,800＝93,800円、最終B/S残高は96個×@950＝91,200円。\n② 貸倒引当金：目標300,000×2%＝6,000円 ＜ 残高7,500円 → 1,500円の戻入益。\n③ 減価償却：900,000÷6年×9/12（7月〜3月）＝112,500円。\n④ 消費税：115,000－88,000＝未払消費税 27,000円。\n⑤ 法人税等：年税額90,000－仮払40,000＝未払法人税等 50,000円。"
  }
];

function initQ3Page() {
  // 追加問題ファイル（q3_add.js / q3_add2.js）があれば自動合算
  if (typeof Q3_ADD_QUESTIONS !== "undefined" && Array.isArray(Q3_ADD_QUESTIONS)) {
    Q3_ADD_QUESTIONS.forEach(item => {
      if (!Q3_QUESTIONS.some(q => q.id === item.id)) {
        Q3_QUESTIONS.push(item);
      }
    });
  }
  if (typeof Q3_ADD2_QUESTIONS !== "undefined" && Array.isArray(Q3_ADD2_QUESTIONS)) {
    Q3_ADD2_QUESTIONS.forEach(item => {
      if (!Q3_QUESTIONS.some(q => q.id === item.id)) {
        Q3_QUESTIONS.push(item);
      }
    });
  }

  const params = new URLSearchParams(window.location.search);
  let mode = params.get("mode") || "all";
  let selectedCategory = "all";
  let currentList = [];
  let currentIndex = 0;

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getWrongIds() {
    return JSON.parse(localStorage.getItem("boki3_q3_wrong_ids") || "[]");
  }
  function saveWrongIds(ids) {
    localStorage.setItem("boki3_q3_wrong_ids", JSON.stringify(ids));
  }
  function getCheckedIds() {
    return JSON.parse(localStorage.getItem("boki3_q3_checked_ids") || "[]");
  }
  function saveCheckedIds(ids) {
    localStorage.setItem("boki3_q3_checked_ids", JSON.stringify(ids));
  }

  const catFilter = document.getElementById("q3CategoryFilter");
  const categories = [...new Set(Q3_QUESTIONS.map(q => q.category))];
  categories.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    catFilter.appendChild(opt);
  });

  function rebuildAndShuffleList() {
    let list = [...Q3_QUESTIONS];
    if (mode === "review") {
      const wrong = getWrongIds();
      list = list.filter(q => wrong.includes(q.id));
    } else if (mode === "checked") {
      const checked = getCheckedIds();
      list = list.filter(q => checked.includes(q.id));
    }
    if (selectedCategory !== "all") {
      list = list.filter(q => q.category === selectedCategory);
    }
    currentList = shuffleArray(list);
    currentIndex = 0;
  }

  function updateStatusUI() {
    const wrong = getWrongIds();
    const checked = getCheckedIds();
    document.getElementById("q3WrongCount").textContent = wrong.length;
    document.getElementById("q3CheckedCount").textContent = checked.length;

    const badge = document.getElementById("q3ModeBadge");
    const toggleCheckedBtn = document.getElementById("q3ToggleCheckedBtn");
    if (mode === "review") {
      badge.textContent = "🔄 第3問 復習モード（ランダム）";
      badge.style.background = "#fee2e2";
      badge.style.color = "#b91c1c";
      toggleCheckedBtn.textContent = "チェック問題だけ解く";
    } else if (mode === "checked") {
      badge.textContent = "📌 第3問 チェック問題（ランダム）";
      badge.style.background = "#fef3c7";
      badge.style.color = "#92400e";
      toggleCheckedBtn.textContent = "全問題モードに戻る";
    } else {
      badge.textContent = "🔀 第3問 ランダム出題モード";
      badge.style.background = "#ede9fe";
      badge.style.color = "#5b21b6";
      toggleCheckedBtn.textContent = "チェック問題だけ解く";
    }

    const qSelect = document.getElementById("q3QuestionSelect");
    qSelect.innerHTML = currentList.map((q, idx) =>
      `<option value="${idx}" ${idx === currentIndex ? "selected" : ""}>${idx + 1}問目 [No.${q.id}]：${q.category}</option>`
    ).join("");
  }

  function renderWorksheetCell(val, hintId) {
    if (val === null || val === undefined) {
      return `<td>
        <input type="text" class="stmt-input q3-blank" data-ans="" data-hint="${hintId}" placeholder="">
        <span class="cell-hint" id="${hintId}"></span>
      </td>`;
    }
    if (typeof val === "object" && val.ans !== undefined) {
      return `<td>
        <input type="text" class="stmt-input q3-blank" data-ans="${val.ans}" data-hint="${hintId}" placeholder="">
        <span class="cell-hint" id="${hintId}"></span>
      </td>`;
    }
    return `<td class="num-fixed">${Number(val).toLocaleString()}</td>`;
  }

  function renderQuestion() {
    if (currentIndex >= currentList.length) currentIndex = 0;
    updateStatusUI();

    const mainEl = document.getElementById("q3Main");
    const emptyEl = document.getElementById("q3EmptySection");

    if (currentList.length === 0) {
      mainEl.classList.add("hidden");
      emptyEl.classList.remove("hidden");
      document.getElementById("q3ProgressText").textContent = "問題 0 / 0";
      if (mode === "checked") {
        document.getElementById("q3EmptyTitle").textContent = "📌 チェックした問題がありません";
        document.getElementById("q3EmptyDesc").textContent = "問題上部の「この問題にチェックを入れる」にチェックするとここに表示されます。";
      } else if (mode === "review") {
        document.getElementById("q3EmptyTitle").textContent = "🎉 第3問の復習リストは空です！";
        document.getElementById("q3EmptyDesc").textContent = "間違えた第3問はすべて克服しました。";
      } else {
        document.getElementById("q3EmptyTitle").textContent = "該当する問題がありません";
        document.getElementById("q3EmptyDesc").textContent = "別の出題形式を選択してください。";
      }
      return;
    }

    mainEl.classList.remove("hidden");
    emptyEl.classList.add("hidden");

    const q = currentList[currentIndex];
    document.getElementById("q3ProgressText").textContent = `問題 ${currentIndex + 1} / ${currentList.length}`;
    document.getElementById("q3CategoryBadge").textContent = q.category;
    document.getElementById("q3IdText").textContent = `No.${q.id}`;
    document.getElementById("q3PromptText").textContent = q.prompt;
    document.getElementById("q3CheckMark").checked = getCheckedIds().includes(q.id);

    const layoutEl = document.getElementById("q3LayoutArea");
    const matArea = document.getElementById("q3MaterialsArea");
    const wsArea = document.getElementById("q3WorksheetArea");

    if (q.type === "worksheet") {
      layoutEl.classList.remove("two-col");
      matArea.innerHTML = `
        <div class="info-panel">
          <h3>【決算整理事項等】</h3>
          <ul class="adj-list">${q.adjustments.map(a => `<li>${a}</li>`).join("")}</ul>
        </div>`;

      let html = `<div class="table-scroll-wrap"><table class="full-statement-table">
        <thead>
          <tr>
            <th rowspan="2" style="min-width:140px;">勘定科目</th>
            <th colspan="2">残高試算表</th>
            <th colspan="2">修正記入</th>
            <th colspan="2">損益計算書</th>
            <th colspan="2">貸借対照表</th>
          </tr>
          <tr>
            <th>借方</th><th>貸方</th>
            <th>借方</th><th>貸方</th>
            <th>借方</th><th>貸方</th>
            <th>借方</th><th>貸方</th>
          </tr>
        </thead><tbody>`;

      const cols = ["tbDr", "tbCr", "adjDr", "adjCr", "plDr", "plCr", "bsDr", "bsCr"];
      q.rows.forEach((row, rIdx) => {
        html += `<tr><td class="cell-left-fixed" style="font-weight:700;">${row.name}</td>`;
        cols.forEach((colKey, cIdx) => {
          html += renderWorksheetCell(row[colKey], `q3-ws-${rIdx}-${cIdx}`);
        });
        html += `</tr>`;
      });

      if (q.footerRows) {
        const fCols = ["adjDr", "adjCr", "plDr", "plCr", "bsDr", "bsCr"];
        q.footerRows.forEach((fRow, fIdx) => {
          html += `<tr${fRow.isTotal ? ' class="total-row"' : ""}>
            <td class="cell-left-fixed" style="font-weight:800;">${fRow.label}</td>
            <td class="num-empty"></td><td class="num-empty"></td>`;
          fCols.forEach((colKey, cIdx) => {
            html += renderWorksheetCell(fRow[colKey], `q3-ft-${fIdx}-${cIdx}`);
          });
          html += `</tr>`;
        });
      }

      html += `</tbody></table></div>`;
      wsArea.innerHTML = html;

    } else {
      layoutEl.classList.add("two-col");

      let tbHtml = `<div class="info-panel">
        <h3>【決算整理前残高試算表】</h3>
        <table class="full-statement-table" style="min-width:auto;">
          <thead><tr><th>借方</th><th>勘定科目</th><th>貸方</th></tr></thead><tbody>`;
      q.trialBalance.forEach(r => {
        tbHtml += `<tr>
          <td class="num-fixed">${r.debit || ""}</td>
          <td class="cell-center-fixed">${r.item}</td>
          <td class="num-fixed">${r.credit || ""}</td>
        </tr>`;
      });
      tbHtml += `</tbody></table></div>`;

      const adjHtml = `<div class="info-panel">
        <h3>【決算整理事項】</h3>
        <ul class="adj-list">${q.adjustments.map(a => `<li>${a}</li>`).join("")}</ul>
      </div>`;

      matArea.innerHTML = tbHtml + adjHtml;

      let fsHtml = `<div class="info-panel">
        <h3>【解答欄①：損益計算書】</h3>
        <table class="full-statement-table" style="min-width:auto;">
          <thead><tr><th>科目</th><th style="width:150px;">金額（円）</th></tr></thead><tbody>`;
      q.plRows.forEach((r, idx) => {
        const trCls = r.rowType === "banner" ? ' class="fs-banner"'
          : r.rowType === "subtotal" ? ' class="fs-subtotal"'
          : r.rowType === "total" ? ' class="total-row"'
          : r.rowType === "indent" ? ' class="fs-indent"' : "";
        const cellHtml = r.rowType === "banner" ? `<td class="num-empty"></td>` : renderWorksheetCell(r.val, `q3-pl-${idx}`);
        fsHtml += `<tr${trCls}>
          <td class="cell-left-fixed" style="font-weight:700;">${r.label}</td>
          ${cellHtml}
        </tr>`;
      });
      fsHtml += `</tbody></table></div>`;

      fsHtml += `<div class="info-panel">
        <h3>【解答欄②：貸借対照表】</h3>
        <table class="full-statement-table" style="min-width:auto;">
          <thead><tr><th>科目</th><th style="width:150px;">金額（円）</th></tr></thead><tbody>`;
      q.bsRows.forEach((r, idx) => {
        const trCls = r.rowType === "banner" ? ' class="fs-banner"'
          : r.rowType === "subtotal" ? ' class="fs-subtotal"'
          : r.rowType === "total" ? ' class="total-row"'
          : r.rowType === "indent" ? ' class="fs-indent"' : "";
        const cellHtml = r.rowType === "banner" ? `<td class="num-empty"></td>` : renderWorksheetCell(r.val, `q3-bs-${idx}`);
        fsHtml += `<tr${trCls}>
          <td class="cell-left-fixed" style="font-weight:700;">${r.label}</td>
          ${cellHtml}
        </tr>`;
      });
      fsHtml += `</tbody></table></div>`;

      wsArea.innerHTML = fsHtml;
    }

    document.getElementById("q3ResultSection").classList.add("hidden");
    document.getElementById("q3CheckBtn").classList.remove("hidden");
    document.getElementById("q3NextBtn").classList.add("hidden");
  }

  document.getElementById("q3ShuffleBtn").addEventListener("click", () => {
    rebuildAndShuffleList();
    renderQuestion();
  });

  document.getElementById("q3CheckMark").addEventListener("change", (e) => {
    const q = currentList[currentIndex];
    if (!q) return;
    let checked = getCheckedIds();
    if (e.target.checked) {
      if (!checked.includes(q.id)) checked.push(q.id);
    } else {
      checked = checked.filter(id => id !== q.id);
    }
    saveCheckedIds(checked);
    updateStatusUI();
  });

  document.getElementById("q3ToggleCheckedBtn").addEventListener("click", () => {
    mode = (mode === "checked") ? "all" : "checked";
    rebuildAndShuffleList();
    renderQuestion();
  });

  document.getElementById("q3ShowAllBtn").addEventListener("click", () => {
    mode = "all";
    selectedCategory = "all";
    catFilter.value = "all";
    rebuildAndShuffleList();
    renderQuestion();
  });

  catFilter.addEventListener("change", (e) => {
    selectedCategory = e.target.value;
    rebuildAndShuffleList();
    renderQuestion();
  });

  document.getElementById("q3QuestionSelect").addEventListener("change", (e) => {
    currentIndex = Number(e.target.value);
    renderQuestion();
  });

  document.getElementById("q3CheckBtn").addEventListener("click", () => {
    const q = currentList[currentIndex];
    const inputs = document.querySelectorAll(".q3-blank");
    let allCorrect = true;
    let targetTotal = 0;
    let targetCorrect = 0;

    inputs.forEach(inp => {
      const ansStr = inp.dataset.ans;
      const rawVal = inp.value.trim().replace(/[,，\s]/g, "").replace(/△/g, "-");
      const hintEl = document.getElementById(inp.dataset.hint);
      inp.classList.remove("input-correct", "input-wrong");

      if (ansStr === "") {
        const isBlankOk = rawVal === "" || rawVal === "0";
        if (isBlankOk) {
          if (hintEl) hintEl.textContent = "";
        } else {
          inp.classList.add("input-wrong");
          allCorrect = false;
          if (hintEl) hintEl.textContent = "空欄(不要)";
        }
      } else {
        targetTotal++;
        const ans = Number(ansStr);
        const isOk = rawVal !== "" && !isNaN(Number(rawVal)) && Number(rawVal) === ans;
        if (isOk) {
          inp.classList.add("input-correct");
          if (hintEl) hintEl.textContent = "";
          targetCorrect++;
        } else {
          inp.classList.add("input-wrong");
          allCorrect = false;
          if (hintEl) hintEl.textContent = `正解: ${ans.toLocaleString()}`;
        }
      }
      inp.disabled = true;
    });

    let wrong = getWrongIds();
    if (allCorrect) {
      wrong = wrong.filter(id => id !== q.id);
    } else {
      if (!wrong.includes(q.id)) wrong.push(q.id);
    }
    saveWrongIds(wrong);
    updateStatusUI();

    const judg = document.getElementById("q3JudgmentText");
    if (allCorrect) {
      judg.className = "judgment correct";
      judg.textContent = `⭕ 完全正解です！（必要箇所 ${targetCorrect} / ${targetTotal} 箇所すべて正解）`;
    } else {
      judg.className = "judgment incorrect";
      judg.textContent = `❌ 不正解があります（必要箇所 ${targetCorrect} / ${targetTotal} 箇所正解）赤枠の正解を確認しましょう`;
    }

    document.getElementById("q3ExplanationText").textContent = q.explanation;
    document.getElementById("q3ResultSection").classList.remove("hidden");
    document.getElementById("q3CheckBtn").classList.add("hidden");
    document.getElementById("q3NextBtn").classList.remove("hidden");
  });

  document.getElementById("q3NextBtn").addEventListener("click", () => {
    if (currentList.length === 0) {
      renderQuestion();
      return;
    }
    if (currentIndex + 1 >= currentList.length) {
      currentList = shuffleArray(currentList);
      currentIndex = 0;
    } else {
      currentIndex++;
    }
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  rebuildAndShuffleList();
  renderQuestion();
}