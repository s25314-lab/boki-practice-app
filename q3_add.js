// 第3問 フルサイズ決算書・精算表 追加問題パック（統合完全版：17題 No.304〜No.320）
// q3.js（3題）と合わせて、追加ファイルなしでそのまま全20題になります
Q3_QUESTIONS.push(
  // =========================================================================
  // 第3問 No.304：8桁精算表の全体作成（現金過不足・貯蔵品・未払費用）
  // =========================================================================
  {
    id: 304,
    type: "worksheet",
    category: "8桁精算表の全体作成（現金過不足・貯蔵品・未払費用）",
    prompt: "次の【決算整理事項等】にもとづき、下記の8桁精算表の空欄（全23枠）をすべて埋めて完成させなさい（会計期間：×1年4月1日〜×2年3月31日）。",
    adjustments: [
      "1. 現金過不足（借方残高 5,000円）について調査したところ、水道光熱費の支払い 3,200円 の記入漏れが判明し、残額は原因不明のため雑損として処理する。",
      "2. 期末未使用の郵便切手 1,800円 と収入印紙 2,200円 が手元に残っている（購入時は通信費・租税公課で処理済み）。",
      "3. 期末商品棚卸高は 82,000円 である（売上原価は「仕入」の行で計算すること）。",
      "4. 売掛金期末残高 350,000円 に対し 2% の貸倒引当金を差額補充法により設定する。",
      "5. 建物（取得原価 3,000,000円、耐用年数 25年、残存価額 10%、定額法）の減価償却を行う。",
      "6. 給料の当月未払分が 45,000円 ある。"
    ],
    rows: [
      { name: "現金及び預金", tbDr: 410000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 410000, bsCr: null },
      { name: "現金過不足", tbDr: 5000, tbCr: null, adjDr: null, adjCr: { ans: 5000 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { name: "売掛金", tbDr: 350000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 350000, bsCr: null },
      { name: "繰越商品", tbDr: 70000, tbCr: null, adjDr: { ans: 82000 }, adjCr: { ans: 70000 }, plDr: null, plCr: null, bsDr: { ans: 82000 }, bsCr: null },
      { name: "建物", tbDr: 3000000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 3000000, bsCr: null },
      { name: "建物減価償却累計額", tbDr: null, tbCr: 648000, adjDr: null, adjCr: { ans: 108000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 756000 } },
      { name: "貸倒引当金", tbDr: null, tbCr: 4500, adjDr: null, adjCr: { ans: 2500 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 7000 } },
      { name: "買掛金", tbDr: null, tbCr: 290000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 290000 },
      { name: "資本金", tbDr: null, tbCr: 2000000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 2000000 },
      { name: "繰越利益剰余金", tbDr: null, tbCr: 312500, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 312500 },
      { name: "売上", tbDr: null, tbCr: 1850000, adjDr: null, adjCr: null, plDr: null, plCr: 1850000, bsDr: null, bsCr: null },
      { name: "仕入", tbDr: 920000, tbCr: null, adjDr: { ans: 70000 }, adjCr: { ans: 82000 }, plDr: { ans: 908000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "給料", tbDr: 260000, tbCr: null, adjDr: { ans: 45000 }, adjCr: null, plDr: { ans: 305000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "水道光熱費", tbDr: 48000, tbCr: null, adjDr: { ans: 3200 }, adjCr: null, plDr: { ans: 51200 }, plCr: null, bsDr: null, bsCr: null },
      { name: "通信費", tbDr: 24000, tbCr: null, adjDr: null, adjCr: { ans: 1800 }, plDr: { ans: 22200 }, plCr: null, bsDr: null, bsCr: null },
      { name: "租税公課", tbDr: 18000, tbCr: null, adjDr: null, adjCr: { ans: 2200 }, plDr: { ans: 15800 }, plCr: null, bsDr: null, bsCr: null },
      { name: "雑損", tbDr: null, tbCr: null, adjDr: { ans: 1800 }, adjCr: null, plDr: { ans: 1800 }, plCr: null, bsDr: null, bsCr: null },
      { name: "貯蔵品", tbDr: null, tbCr: null, adjDr: { ans: 4000 }, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 4000 }, bsCr: null },
      { name: "貸倒引当金繰入", tbDr: null, tbCr: null, adjDr: { ans: 2500 }, adjCr: null, plDr: { ans: 2500 }, plCr: null, bsDr: null, bsCr: null },
      { name: "減価償却費", tbDr: null, tbCr: null, adjDr: { ans: 108000 }, adjCr: null, plDr: { ans: 108000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "未払給料", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 45000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 45000 } }
    ],
    footerRows: [
      { label: "修正記入 合計", isTotal: false, adjDr: { ans: 316500 }, adjCr: { ans: 316500 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { label: "当期純利益", isTotal: false, adjDr: null, adjCr: null, plDr: { ans: 435500 }, plCr: null, bsDr: null, bsCr: { ans: 435500 } },
      { label: "合計", isTotal: true, adjDr: null, adjCr: null, plDr: { ans: 1850000 }, plCr: { ans: 1850000 }, bsDr: { ans: 3846000 }, bsCr: { ans: 3846000 } }
    ],
    explanation: "【計算プロセス】\n① 現金過不足：5,000円のうち3,200円を水道光熱費へ、残り1,800円を雑損へ振り替えます。\n② 貯蔵品：切手1,800円（通信費減少）＋印紙2,200円（租税公課減少）＝貯蔵品 4,000円。\n③ 売上原価：920,000＋70,000－82,000＝908,000円。\n④ 貸倒引当金：350,000×2%＝7,000円 － 残高4,500円 ＝ 2,500円繰入。\n⑤ 建物減価償却：3,000,000×0.9÷25年＝108,000円（累計額 648,000＋108,000＝756,000円）。\n⑥ 当期純利益：売上1,850,000 － 費用合計1,414,500 ＝ 435,500円。"
  },

  // =========================================================================
  // 第3問 No.305：損益計算書・貸借対照表の全体作成（還付消費税・棚卸減耗・月割償却）
  // =========================================================================
  {
    id: 305,
    type: "financial_statements",
    category: "損益計算書・貸借対照表の全体作成（応用）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書（P/L）および貸借対照表（B/S）の空欄（全21枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "530,000", credit: "" },
      { item: "受取手形", debit: "150,000", credit: "" },
      { item: "売掛金", debit: "250,000", credit: "" },
      { item: "繰越商品", debit: "90,000", credit: "" },
      { item: "備品", debit: "600,000", credit: "" },
      { item: "備品減価償却累計額", debit: "", credit: "120,000" },
      { item: "貸倒引当金", debit: "", credit: "9,000" },
      { item: "買掛金", debit: "", credit: "240,000" },
      { item: "仮受消費税", debit: "", credit: "110,000" },
      { item: "仮払消費税", debit: "128,000", credit: "" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "169,000" },
      { item: "売上", debit: "", credit: "1,500,000" },
      { item: "仕入", debit: "960,000", credit: "" },
      { item: "給料", debit: "320,000", credit: "" },
      { item: "支払家賃", debit: "120,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品の帳簿棚卸高は 110,000円（220個・@500円）であるが、実地棚卸数量は 212個 であった（棚卸減耗損は独立表示とする）。",
      "2. 受取手形と売掛金の期末残高合計に対して 2% の貸倒引当金を差額補充法により設定する。",
      "3. 備品のうち 240,000円 は当期8月1日に取得したものである。すべて定額法（耐用年数 6年、残存価額ゼロ）により償却する（決算日は3月31日）。",
      "4. 消費税の精算を行う（税抜方式）。",
      "5. 法人税、住民税及び事業税 40,000円 を未払法人税等として計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 1500000, rowType: "normal" },
      { label: "Ⅱ 売上原価（減耗損算入前）", val: { ans: 940000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 560000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: null, rowType: "banner" },
      { label: " 給料", val: 320000, rowType: "indent" },
      { label: " 支払家賃", val: 120000, rowType: "indent" },
      { label: " 棚卸減耗損", val: { ans: 4000 }, rowType: "indent" },
      { label: " 減価償却費", val: { ans: 86667 }, rowType: "indent" },
      { label: "営業利益", val: { ans: 29333 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（貸倒引当金戻入）", val: { ans: 1000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 30333 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 40000, rowType: "normal" },
      { label: "当期純損失（マイナスは△なしで入力）", val: { ans: 9667 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 530000, rowType: "normal" },
      { label: "受取手形及び売掛金（貸倒引当金 8,000円 控除後）", val: { ans: 392000 }, rowType: "normal" },
      { label: "商品（実地棚卸高）", val: { ans: 106000 }, rowType: "normal" },
      { label: "未収還付消費税", val: { ans: 18000 }, rowType: "normal" },
      { label: "備品（純額：累計額 206,667円 控除後）", val: { ans: 393333 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1439333 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 240000, rowType: "normal" },
      { label: "未払法人税等", val: 40000, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末：純損失控除後）", val: { ans: 159333 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1439333 }, rowType: "total" }
    ],
    explanation: "【計算のポイント】\n・減価償却費：旧備品(600,000－240,000＝360,000)÷6年＝60,000円 ＋ 新備品240,000÷6年×8/12（8月〜3月）＝26,667円（円未満四捨五入）＝ 86,667円。\n・棚卸減耗損：(220－212)×@500＝4,000円。B/S商品＝106,000円。\n・貸倒引当金：(150,000＋250,000)×2%＝8,000円 ＜ 残高9,000円 → 戻入益 1,000円。\n・未収還付消費税：仮払128,000－仮受110,000＝18,000円。\n・当期純損失：税引前利益30,333－法人税等40,000＝△9,667円。期末繰越利益剰余金＝169,000－9,667＝159,333円。"
  },

  // =========================================================================
  // 第3問 No.306：8桁精算表の全体作成（当期純損失パターン・全21解答枠）
  // =========================================================================
  {
    id: 306,
    type: "worksheet",
    category: "8桁精算表の全体作成（当期純損失パターン）",
    prompt: "次の【決算整理事項等】にもとづき、下記の8桁精算表の空欄（全21枠）をすべて埋めて完成させなさい（当期は当期純損失が生じている点に注意すること）。",
    adjustments: [
      "1. 期末商品棚卸高は 50,000円 である（売上原価は「仕入」の行で計算すること）。",
      "2. 売掛金 200,000円 のうち、前期発生分 10,000円 が貸し倒れた（貸倒引当金残高 6,000円 を充当し、不足分は貸倒損失とする）。残額に対し 2% の貸倒引当金を設定する。",
      "3. 備品（取得原価 500,000円、耐用年数 5年、残存価額ゼロ、定額法）の減価償却を行う。",
      "4. 借入金 400,000円（年利率 3%、借入日は当期10月1日、利払日は毎年9月末日）の当期分利息を見越し計上する。"
    ],
    rows: [
      { name: "現金及び預金", tbDr: 280000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 280000, bsCr: null },
      { name: "売掛金", tbDr: 200000, tbCr: null, adjDr: null, adjCr: { ans: 10000 }, plDr: null, plCr: null, bsDr: { ans: 190000 }, bsCr: null },
      { name: "繰越商品", tbDr: 65000, tbCr: null, adjDr: { ans: 50000 }, adjCr: { ans: 65000 }, plDr: null, plCr: null, bsDr: { ans: 50000 }, bsCr: null },
      { name: "備品", tbDr: 500000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 500000, bsCr: null },
      { name: "備品減価償却累計額", tbDr: null, tbCr: 200000, adjDr: null, adjCr: { ans: 100000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 300000 } },
      { name: "貸倒引当金", tbDr: null, tbCr: 6000, adjDr: { ans: 6000 }, adjCr: { ans: 3800 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 3800 } },
      { name: "買掛金", tbDr: null, tbCr: 150000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 150000 },
      { name: "借入金", tbDr: null, tbCr: 400000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 400000 },
      { name: "資本金", tbDr: null, tbCr: 300000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 300000 },
      { name: "繰越利益剰余金", tbDr: null, tbCr: 49000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 49000 },
      { name: "売上", tbDr: null, tbCr: 820000, adjDr: null, adjCr: null, plDr: null, plCr: 820000, bsDr: null, bsCr: null },
      { name: "仕入", tbDr: 590000, tbCr: null, adjDr: { ans: 65000 }, adjCr: { ans: 50000 }, plDr: { ans: 605000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "給料", tbDr: 290000, tbCr: null, adjDr: null, adjCr: null, plDr: 290000, plCr: null, bsDr: null, bsCr: null },
      { name: "貸倒損失", tbDr: null, tbCr: null, adjDr: { ans: 4000 }, adjCr: null, plDr: { ans: 4000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "貸倒引当金繰入", tbDr: null, tbCr: null, adjDr: { ans: 3800 }, adjCr: null, plDr: { ans: 3800 }, plCr: null, bsDr: null, bsCr: null },
      { name: "減価償却費", tbDr: null, tbCr: null, adjDr: { ans: 100000 }, adjCr: null, plDr: { ans: 100000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "支払利息", tbDr: null, tbCr: null, adjDr: { ans: 6000 }, adjCr: null, plDr: { ans: 6000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "未払利息", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 6000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 6000 } }
    ],
    footerRows: [
      { label: "修正記入 合計", isTotal: false, adjDr: { ans: 234800 }, adjCr: { ans: 234800 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { label: "当期純損失", isTotal: false, adjDr: null, adjCr: null, plDr: null, plCr: { ans: 188800 }, bsDr: { ans: 188800 }, bsCr: null },
      { label: "合計", isTotal: true, adjDr: null, adjCr: null, plDr: { ans: 1008800 }, plCr: { ans: 1008800 }, bsDr: { ans: 1208800 }, bsCr: { ans: 1208800 } }
    ],
    explanation: "【当期純損失の精算表】\n・貸倒処理：貸倒引当金 6,000・貸倒損失 4,000 / 売掛金 10,000。残売掛金190,000×2%＝3,800円を新たに繰り入れます。\n・支払利息：400,000×3%×6/12＝6,000円（未払利息 6,000円）。\n・当期純損失：P/L借方合計(605,000＋290,000＋4,000＋3,800＋100,000＋6,000＝1,008,800) － P/L貸方820,000 ＝ 188,800円。当期純損失は「P/L貸方」と「B/S借方」に記入して合計を一致させます。"
  },

  // =========================================================================
  // 第3問 No.307：損益計算書・貸借対照表の全体作成（固定資産売却・前払・前受）
  // =========================================================================
  {
    id: 307,
    type: "financial_statements",
    category: "損益計算書・貸借対照表の全体作成（標準〜応用）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書（P/L）および貸借対照表（B/S）の空欄（全20枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "620,000", credit: "" },
      { item: "売掛金", debit: "400,000", credit: "" },
      { item: "繰越商品", debit: "110,000", credit: "" },
      { item: "車両運搬具", debit: "1,000,000", credit: "" },
      { item: "車両運搬具減価償却累計額", debit: "", credit: "400,000" },
      { item: "貸倒引当金", debit: "", credit: "5,000" },
      { item: "買掛金", debit: "", credit: "280,000" },
      { item: "資本金", debit: "", credit: "1,200,000" },
      { item: "繰越利益剰余金", debit: "", credit: "145,000" },
      { item: "売上", debit: "", credit: "1,600,000" },
      { item: "仕入", debit: "980,000", credit: "" },
      { item: "給料", debit: "340,000", credit: "" },
      { item: "広告宣伝費", debit: "60,000", credit: "" },
      { item: "支払保険料", debit: "48,000", credit: "" },
      { item: "受取手数料", debit: "", credit: "36,000" },
      { item: "固定資産売却損", debit: "18,000", credit: "" },
      { item: "仮払法人税等", debit: "90,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 130,000円 である。",
      "2. 売掛金期末残高に対して 2% の貸倒引当金を差額補充法により設定する。",
      "3. 車両運搬具について定額法（耐用年数 5年、残存価額 10%）により減価償却を行う。",
      "4. 支払保険料 48,000円 は当期1月1日に向こう1年分を支払ったものである（決算日は3月31日）。",
      "5. 受取手数料のうち 9,000円 は翌期分である。",
      "6. 法人税、住民税及び事業税の年税額は 130,000円 と確定した。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 1600000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 960000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 640000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: null, rowType: "banner" },
      { label: " 給料", val: 340000, rowType: "indent" },
      { label: " 広告宣伝費", val: 60000, rowType: "indent" },
      { label: " 支払保険料", val: { ans: 12000 }, rowType: "indent" },
      { label: " 貸倒引当金繰入", val: { ans: 3000 }, rowType: "indent" },
      { label: " 減価償却費", val: { ans: 180000 }, rowType: "indent" },
      { label: "営業利益", val: { ans: 45000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（受取手数料）", val: { ans: 27000 }, rowType: "normal" },
      { label: "経常利益", val: { ans: 72000 }, rowType: "subtotal" },
      { label: "Ⅴ 特別損失（固定資産売却損）", val: 18000, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 54000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 130000, rowType: "normal" },
      { label: "当期純損失（マイナスは△なしで入力）", val: { ans: 76000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 620000, rowType: "normal" },
      { label: "売掛金（純額：貸倒引当金 8,000円 控除後）", val: { ans: 392000 }, rowType: "normal" },
      { label: "商品", val: { ans: 130000 }, rowType: "normal" },
      { label: "前払保険料", val: { ans: 36000 }, rowType: "normal" },
      { label: "車両運搬具（純額：累計額 580,000円 控除後）", val: { ans: 420000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1598000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 280000, rowType: "normal" },
      { label: "前受手数料", val: { ans: 9000 }, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 40000 }, rowType: "normal" },
      { label: "資本金", val: 1200000, rowType: "normal" },
      { label: "繰越利益剰余金（期末：純損失控除後）", val: { ans: 69000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1598000 }, rowType: "total" }
    ],
    explanation: "【計算のポイント】\n・売上原価：110,000＋980,000－130,000＝960,000円 → 売上総利益 640,000円。\n・支払保険料：1月〜3月の3か月分（48,000×3/12＝12,000円）が当期費用、残り9か月分36,000円が前払保険料。\n・車両減価償却費：1,000,000×0.9÷5年＝180,000円（累計額 400,000＋180,000＝580,000円、純額 420,000円）。\n・特別損失（固定資産売却損 18,000円）は経常利益72,000円から差し引いて税引前当期純利益54,000円を求めます。\n・当期純損失：54,000－法人税等130,000＝△76,000円 → 期末繰越利益剰余金＝145,000－76,000＝69,000円。"
  },

  // =========================================================================
  // 第3問 No.308：8桁精算表の全体作成（総まとめ総合問題・全25解答枠）
  // =========================================================================
  {
    id: 308,
    type: "worksheet",
    category: "8桁精算表の全体作成（本試験総まとめ）",
    prompt: "次の【決算整理事項等】にもとづき、下記の8桁精算表の空欄（全25枠）をすべて埋めて本試験総まとめの精算表を完成させなさい（消費税は税抜方式）。",
    adjustments: [
      "1. 期末商品棚卸高は 120,000円 である（売上原価は「仕入」の行で計算すること）。",
      "2. 受取手形と売掛金の期末残高合計に対して 2% の貸倒引当金を差額補充法により設定する。",
      "3. 建物（取得原価 4,000,000円、耐用年数 20年、残存価額 10%、定額法）の減価償却を行う。",
      "4. 貸付金 600,000円（年利率 2%、貸付日は当期9月1日、利払日は年1回8月末日）について当期分利息を見越し計上する（決算日は3月31日）。",
      "5. 仮受消費税と仮払消費税を相殺し、差額を未払消費税とする。",
      "6. 法人税、住民税及び事業税の年税額 150,000円 を計上する。"
    ],
    rows: [
      { name: "現金及び預金", tbDr: 740000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 740000, bsCr: null },
      { name: "受取手形", tbDr: 150000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 150000, bsCr: null },
      { name: "売掛金", tbDr: 350000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 350000, bsCr: null },
      { name: "繰越商品", tbDr: 100000, tbCr: null, adjDr: { ans: 120000 }, adjCr: { ans: 100000 }, plDr: null, plCr: null, bsDr: { ans: 120000 }, bsCr: null },
      { name: "貸付金", tbDr: 600000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 600000, bsCr: null },
      { name: "建物", tbDr: 4000000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 4000000, bsCr: null },
      { name: "建物減価償却累計額", tbDr: null, tbCr: 900000, adjDr: null, adjCr: { ans: 180000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 1080000 } },
      { name: "貸倒引当金", tbDr: null, tbCr: 8000, adjDr: null, adjCr: { ans: 2000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 10000 } },
      { name: "買掛金", tbDr: null, tbCr: 420000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 420000 },
      { name: "仮受消費税", tbDr: null, tbCr: 160000, adjDr: { ans: 160000 }, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { name: "仮払消費税", tbDr: 125000, tbCr: null, adjDr: null, adjCr: { ans: 125000 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { name: "仮払法人税等", tbDr: 70000, tbCr: null, adjDr: null, adjCr: { ans: 70000 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { name: "資本金", tbDr: null, tbCr: 3000000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 3000000 },
      { name: "繰越利益剰余金", tbDr: null, tbCr: 497000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 497000 },
      { name: "売上", tbDr: null, tbCr: 2400000, adjDr: null, adjCr: null, plDr: null, plCr: 2400000, bsDr: null, bsCr: null },
      { name: "仕入", tbDr: 1250000, tbCr: null, adjDr: { ans: 100000 }, adjCr: { ans: 120000 }, plDr: { ans: 1230000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "貸倒引当金繰入", tbDr: null, tbCr: null, adjDr: { ans: 2000 }, adjCr: null, plDr: { ans: 2000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "減価償却費", tbDr: null, tbCr: null, adjDr: { ans: 180000 }, adjCr: null, plDr: { ans: 180000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "未収利息", tbDr: null, tbCr: null, adjDr: { ans: 7000 }, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 7000 }, bsCr: null },
      { name: "受取利息", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 7000 }, plDr: null, plCr: { ans: 7000 }, bsDr: null, bsCr: null },
      { name: "未払消費税", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 35000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 35000 } },
      { name: "法人税、住民税及び事業税", tbDr: null, tbCr: null, adjDr: { ans: 150000 }, adjCr: null, plDr: { ans: 150000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "未払法人税等", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 80000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 80000 } }
    ],
    footerRows: [
      { label: "修正記入 合計", isTotal: false, adjDr: { ans: 719000 }, adjCr: { ans: 719000 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { label: "当期純利益", isTotal: false, adjDr: null, adjCr: null, plDr: { ans: 845000 }, plCr: null, bsDr: null, bsCr: { ans: 845000 } },
      { label: "合計", isTotal: true, adjDr: null, adjCr: null, plDr: { ans: 2407000 }, plCr: { ans: 2407000 }, bsDr: { ans: 5967000 }, bsCr: { ans: 5967000 } }
    ],
    explanation: "【総まとめ計算チェック】\n① 売上原価：1,250,000＋100,000－120,000＝1,230,000円。\n② 貸倒引当金：(150,000＋350,000)×2%＝10,000円 － 残高8,000円 ＝ 2,000円繰入。\n③ 建物減価償却費：4,000,000×0.9÷20年＝180,000円（累計額 900,000＋180,000＝1,080,000円）。\n④ 受取利息（未収利息）：600,000×2%×7/12（9月〜3月）＝7,000円。\n⑤ 未払消費税：160,000－125,000＝35,000円。\n⑥ 未払法人税等：150,000－仮払70,000＝80,000円。\n⑦ 当期純利益：P/L貸方合計(2,400,000＋7,000＝2,407,000) － P/L借方合計(1,230,000＋2,000＋180,000＋150,000＝1,562,000) ＝ 845,000円。"
  },

  // =========================================================================
  // 第3問 No.309：8桁精算表の全体作成（未収収益・前払費用・貸倒引当金）
  // =========================================================================
  {
    id: 309,
    type: "worksheet",
    category: "8桁精算表の全体作成（経過勘定・標準）",
    prompt: "次の【決算整理事項等】にもとづき、下記の8桁精算表の空欄（入力枠）をすべて埋めて完成させなさい（会計期間：×1年4月1日〜×2年3月31日）。",
    adjustments: [
      "1. 期末商品棚卸高は 88,000円 である（売上原価は「仕入」の行で計算すること）。",
      "2. 売掛金期末残高 280,000円 に対し 2% の貸倒引当金を差額補充法により設定する。",
      "3. 備品（取得原価 450,000円、耐用年数 5年、残存価額ゼロ、定額法）の減価償却を行う。",
      "4. 貸付金 300,000円（年利率 2%、貸付日は当期10月1日、利払日は毎年9月末日）について当期分利息を見越し計上する。",
      "5. 支払家賃のうち 25,000円 は翌期4月分として前払いしたものである。"
    ],
    rows: [
      { name: "現金及び預金", tbDr: 390000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 390000, bsCr: null },
      { name: "売掛金", tbDr: 280000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 280000, bsCr: null },
      { name: "繰越商品", tbDr: 72000, tbCr: null, adjDr: { ans: 88000 }, adjCr: { ans: 72000 }, plDr: null, plCr: null, bsDr: { ans: 88000 }, bsCr: null },
      { name: "貸付金", tbDr: 300000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 300000, bsCr: null },
      { name: "備品", tbDr: 450000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 450000, bsCr: null },
      { name: "備品減価償却累計額", tbDr: null, tbCr: 180000, adjDr: null, adjCr: { ans: 90000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 270000 } },
      { name: "貸倒引当金", tbDr: null, tbCr: 3200, adjDr: null, adjCr: { ans: 2400 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 5600 } },
      { name: "買掛金", tbDr: null, tbCr: 195000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 195000 },
      { name: "資本金", tbDr: null, tbCr: 600000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 600000 },
      { name: "繰越利益剰余金", tbDr: null, tbCr: 118800, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 118800 },
      { name: "売上", tbDr: null, tbCr: 1200000, adjDr: null, adjCr: null, plDr: null, plCr: 1200000, bsDr: null, bsCr: null },
      { name: "仕入", tbDr: 610000, tbCr: null, adjDr: { ans: 72000 }, adjCr: { ans: 88000 }, plDr: { ans: 594000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "支払家賃", tbDr: 195000, tbCr: null, adjDr: null, adjCr: { ans: 25000 }, plDr: { ans: 170000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "貸倒引当金繰入", tbDr: null, tbCr: null, adjDr: { ans: 2400 }, adjCr: null, plDr: { ans: 2400 }, plCr: null, bsDr: null, bsCr: null },
      { name: "減価償却費", tbDr: null, tbCr: null, adjDr: { ans: 90000 }, adjCr: null, plDr: { ans: 90000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "未収利息", tbDr: null, tbCr: null, adjDr: { ans: 3000 }, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 3000 }, bsCr: null },
      { name: "受取利息", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 3000 }, plDr: null, plCr: { ans: 3000 }, bsDr: null, bsCr: null },
      { name: "前払家賃", tbDr: null, tbCr: null, adjDr: { ans: 25000 }, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 25000 }, bsCr: null }
    ],
    footerRows: [
      { label: "修正記入 合計", isTotal: false, adjDr: { ans: 280400 }, adjCr: { ans: 280400 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { label: "当期純利益", isTotal: false, adjDr: null, adjCr: null, plDr: { ans: 346600 }, plCr: null, bsDr: null, bsCr: { ans: 346600 } },
      { label: "合計", isTotal: true, adjDr: null, adjCr: null, plDr: { ans: 1203000 }, plCr: { ans: 1203000 }, bsDr: { ans: 1536000 }, bsCr: { ans: 1536000 } }
    ],
    explanation: "【計算チェック】\n・売上原価：610,000＋72,000－88,000＝594,000円。\n・貸倒引当金：280,000×2%＝5,600円 － 残高3,200円 ＝ 2,400円繰入。\n・減価償却費：450,000÷5年＝90,000円（累計額 180,000＋90,000＝270,000円）。\n・受取利息：300,000×2%×6/12＝3,000円。\n・当期純利益：P/L貸方合計(1,200,000＋3,000＝1,203,000) － P/L借方合計(594,000＋170,000＋2,400＋90,000＝856,400) ＝ 346,600円。"
  },

  // =========================================================================
  // 第3問 No.310：損益計算書・貸借対照表の全体作成（標準商業簿記）
  // =========================================================================
  {
    id: 310,
    type: "financial_statements",
    category: "損益計算書・貸借対照表の全体作成（標準）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書（P/L）および貸借対照表（B/S）の空欄（全20枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "480,000", credit: "" },
      { item: "受取手形", debit: "120,000", credit: "" },
      { item: "売掛金", debit: "230,000", credit: "" },
      { item: "繰越商品", debit: "65,000", credit: "" },
      { item: "備品", debit: "500,000", credit: "" },
      { item: "備品減価償却累計額", debit: "", credit: "200,000" },
      { item: "貸倒引当金", debit: "", credit: "5,000" },
      { item: "支払手形", debit: "", credit: "110,000" },
      { item: "買掛金", debit: "", credit: "190,000" },
      { item: "資本金", debit: "", credit: "700,000" },
      { item: "繰越利益剰余金", debit: "", credit: "110,000" },
      { item: "売上", debit: "", credit: "1,300,000" },
      { item: "仕入", debit: "760,000", credit: "" },
      { item: "給料", debit: "280,000", credit: "" },
      { item: "通信費", debit: "40,000", credit: "" },
      { item: "支払保険料", debit: "60,000", credit: "" },
      { item: "仮払法人税等", debit: "80,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 80,000円 である。",
      "2. 受取手形と売掛金の期末残高合計に対して 2% の貸倒引当金を差額補充法により設定する。",
      "3. 備品は定額法（耐用年数 5年、残存価額 10%）により償却する。",
      "4. 通信費のうち 3,000円 は未使用の郵便切手である。",
      "5. 支払保険料のうち 15,000円 は翌期分である。",
      "6. 法人税、住民税及び事業税の年税額は 120,000円 と確定した。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 1300000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 745000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 555000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: null, rowType: "banner" },
      { label: " 給料", val: 280000, rowType: "indent" },
      { label: " 通信費", val: { ans: 37000 }, rowType: "indent" },
      { label: " 支払保険料", val: { ans: 45000 }, rowType: "indent" },
      { label: " 貸倒引当金繰入", val: { ans: 2000 }, rowType: "indent" },
      { label: " 減価償却費", val: { ans: 90000 }, rowType: "indent" },
      { label: "営業利益（＝税引前当期純利益）", val: { ans: 101000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 120000, rowType: "normal" },
      { label: "当期純損失（マイナスは△なしで入力）", val: { ans: 19000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 480000, rowType: "normal" },
      { label: "受取手形及び売掛金（貸倒引当金 7,000円 控除後）", val: { ans: 343000 }, rowType: "normal" },
      { label: "商品", val: { ans: 80000 }, rowType: "normal" },
      { label: "貯蔵品", val: { ans: 3000 }, rowType: "normal" },
      { label: "前払保険料", val: { ans: 15000 }, rowType: "normal" },
      { label: "備品（純額：累計額 290,000円 控除後）", val: { ans: 210000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1131000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "支払手形及び買掛金", val: 300000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 40000 }, rowType: "normal" },
      { label: "資本金", val: 700000, rowType: "normal" },
      { label: "繰越利益剰余金（期末：純損失控除後）", val: { ans: 91000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1131000 }, rowType: "total" }
    ],
    explanation: "【計算ポイント】\n・売上原価：65,000＋760,000－80,000＝745,000円 → 売上総利益 555,000円。\n・貸倒引当金：(120,000＋230,000)×2%＝7,000円 － 残高5,000円 ＝ 2,000円繰入。\n・減価償却費：500,000×0.9÷5年＝90,000円（累計額 290,000円、備品純額 210,000円）。\n・当期純損失：101,000－法人税等120,000＝△19,000円 → 期末繰越利益剰余金＝110,000－19,000＝91,000円。"
  },

  // =========================================================================
  // 第3問 No.311：8桁精算表の全体作成（棚卸減耗損・商品評価損・売上原価内訳）
  // =========================================================================
  {
    id: 311,
    type: "worksheet",
    category: "8桁精算表の全体作成（棚卸減耗損・商品評価損）",
    prompt: "次の【決算整理事項等】にもとづき、下記の8桁精算表の空欄（入力枠）をすべて埋めて完成させなさい（減耗損・評価損は独立表示とする）。",
    adjustments: [
      "1. 期末商品の帳簿棚卸高は 120,000円（150個・@800円）であるが、実地棚卸数量は 145個、正味売却価額は @760円 であった。",
      "2. 売掛金期末残高 400,000円 に対し 2% の貸倒引当金を差額補充法により設定する。",
      "3. 車両運搬具（取得原価 1,200,000円、耐用年数 6年、残存価額ゼロ、定額法）の減価償却を行う。",
      "4. 水道光熱費の当月未払分が 12,000円 ある。"
    ],
    rows: [
      { name: "現金及び預金", tbDr: 520000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 520000, bsCr: null },
      { name: "売掛金", tbDr: 400000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 400000, bsCr: null },
      { name: "繰越商品", tbDr: 95000, tbCr: null, adjDr: { ans: 120000 }, adjCr: { ans: 104800 }, plDr: null, plCr: null, bsDr: { ans: 110200 }, bsCr: null },
      { name: "車両運搬具", tbDr: 1200000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 1200000, bsCr: null },
      { name: "車両運搬具減価償却累計額", tbDr: null, tbCr: 400000, adjDr: null, adjCr: { ans: 200000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 600000 } },
      { name: "貸倒引当金", tbDr: null, tbCr: 6000, adjDr: null, adjCr: { ans: 2000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 8000 } },
      { name: "買掛金", tbDr: null, tbCr: 310000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 310000 },
      { name: "資本金", tbDr: null, tbCr: 800000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 800000 },
      { name: "繰越利益剰余金", tbDr: null, tbCr: 199000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 199000 },
      { name: "売上", tbDr: null, tbCr: 1800000, adjDr: null, adjCr: null, plDr: null, plCr: 1800000, bsDr: null, bsCr: null },
      { name: "仕入", tbDr: 980000, tbCr: null, adjDr: { ans: 95000 }, adjCr: { ans: 120000 }, plDr: { ans: 955000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "給料", tbDr: 260000, tbCr: null, adjDr: null, adjCr: null, plDr: 260000, plCr: null, bsDr: null, bsCr: null },
      { name: "水道光熱費", tbDr: 60000, tbCr: null, adjDr: { ans: 12000 }, adjCr: null, plDr: { ans: 72000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "棚卸減耗損", tbDr: null, tbCr: null, adjDr: { ans: 4000 }, adjCr: null, plDr: { ans: 4000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "商品評価損", tbDr: null, tbCr: null, adjDr: { ans: 5800 }, adjCr: null, plDr: { ans: 5800 }, plCr: null, bsDr: null, bsCr: null },
      { name: "貸倒引当金繰入", tbDr: null, tbCr: null, adjDr: { ans: 2000 }, adjCr: null, plDr: { ans: 2000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "減価償却費", tbDr: null, tbCr: null, adjDr: { ans: 200000 }, adjCr: null, plDr: { ans: 200000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "未払水道光熱費", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 12000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 12000 } }
    ],
    footerRows: [
      { label: "修正記入 合計", isTotal: false, adjDr: { ans: 438800 }, adjCr: { ans: 438800 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { label: "当期純利益", isTotal: false, adjDr: null, adjCr: null, plDr: { ans: 301200 }, plCr: null, bsDr: null, bsCr: { ans: 301200 } },
      { label: "合計", isTotal: true, adjDr: null, adjCr: null, plDr: { ans: 1800000 }, plCr: { ans: 1800000 }, bsDr: { ans: 2230200 }, bsCr: { ans: 2230200 } }
    ],
    explanation: "【計算チェック】\n・棚卸減耗損：(150－145)×@800＝4,000円。\n・商品評価損：145個×(@800－@760)＝5,800円。\n・繰越商品の修正貸方：期首95,000＋減耗損4,000＋評価損5,800＝104,800円。最終B/S残高＝145個×@760＝110,200円。\n・売上原価：980,000＋95,000－120,000＝955,000円。"
  },

  // =========================================================================
  // 第3問 No.312：損益計算書・貸借対照表の全体作成（月割償却・貸倒処理・前受収益）
  // =========================================================================
  {
    id: 312,
    type: "financial_statements",
    category: "損益計算書・貸借対照表の全体作成（月割償却・貸倒）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書（P/L）および貸借対照表（B/S）の空欄をすべて埋めて完成させなさい（会計期間：4月1日〜3月31日）。",
    trialBalance: [
      { item: "現金及び預金", debit: "650,000", credit: "" },
      { item: "売掛金", debit: "420,000", credit: "" },
      { item: "繰越商品", debit: "90,000", credit: "" },
      { item: "車両運搬具", debit: "1,500,000", credit: "" },
      { item: "車両運搬具減価償却累計額", debit: "", credit: "300,000" },
      { item: "貸倒引当金", debit: "", credit: "12,000" },
      { item: "買掛金", debit: "", credit: "260,000" },
      { item: "借入金", debit: "", credit: "600,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "248,000" },
      { item: "売上", debit: "", credit: "1,750,000" },
      { item: "仕入", debit: "1,020,000", credit: "" },
      { item: "給料", debit: "380,000", credit: "" },
      { item: "受取家賃", debit: "", credit: "96,000" },
      { item: "仮払法人税等", debit: "206,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 105,000円 である。",
      "2. 売掛金のうち 20,000円 は前期発生分であり、回収不能となったため貸倒処理する。残額に対し 2% の貸倒引当金を設定する。",
      "3. 車両運搬具のうち 600,000円 は当期10月1日に取得したものである。すべて定額法（耐用年数 6年、残存価額ゼロ）により償却する。",
      "4. 受取家賃のうち 16,000円 は翌期分である。",
      "5. 借入金 600,000円（年利率 2%、借入日は当期12月1日、利払日は年1回11月末日）について当期分（4か月分）の利息を見越し計上する。",
      "6. 法人税、住民税及び事業税の年税額は 150,000円 と確定した（仮払超過分は未収還付法人税等とする）。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 1750000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1005000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 745000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: null, rowType: "banner" },
      { label: " 給料", val: 380000, rowType: "indent" },
      { label: " 貸倒損失", val: { ans: 8000 }, rowType: "indent" },
      { label: " 貸倒引当金繰入", val: { ans: 8000 }, rowType: "indent" },
      { label: " 減価償却費", val: { ans: 200000 }, rowType: "indent" },
      { label: "営業利益", val: { ans: 149000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（受取家賃）", val: { ans: 80000 }, rowType: "normal" },
      { label: "Ⅴ 営業外費用（支払利息）", val: { ans: 4000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 225000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 150000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 75000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 650000, rowType: "normal" },
      { label: "売掛金（純額：貸倒引当金 8,000円 控除後）", val: { ans: 392000 }, rowType: "normal" },
      { label: "商品", val: { ans: 105000 }, rowType: "normal" },
      { label: "未収還付法人税等", val: { ans: 56000 }, rowType: "normal" },
      { label: "車両運搬具（純額：累計額 500,000円 控除後）", val: { ans: 1000000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2203000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 260000, rowType: "normal" },
      { label: "借入金", val: 600000, rowType: "normal" },
      { label: "前受家賃", val: { ans: 16000 }, rowType: "normal" },
      { label: "未払利息", val: { ans: 4000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 323000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2203000 }, rowType: "total" }
    ],
    explanation: "【計算チェック】\n・貸倒処理：20,000円のうち引当金12,000円を充当し、不足8,000円が貸倒損失。残売掛金400,000×2%＝8,000円を新規繰入。\n・減価償却費：旧車両900,000÷6年＝150,000円 ＋ 新車両600,000÷6年×6/12＝50,000円 ＝ 200,000円。\n・支払利息：600,000×2%×4/12＝4,000円。\n・法人税等：仮払206,000円＞年税額150,000円のため、差額56,000円が未収還付法人税等。"
  },

  // =========================================================================
  // 第3問 No.313：8桁精算表の全体作成（貸倒引当金戻入・仮受仮払消費税）
  // =========================================================================
  {
    id: 313,
    type: "worksheet",
    category: "8桁精算表の全体作成（戻入益・消費税精算）",
    prompt: "次の【決算整理事項等】にもとづき、下記の8桁精算表の空欄をすべて埋めて完成させなさい（消費税は税抜方式）。",
    adjustments: [
      "1. 期末商品棚卸高は 68,000円 である（売上原価は「仕入」の行で計算すること）。",
      "2. 売掛金期末残高 250,000円 に対し 2% の貸倒引当金を差額補充法により設定する。",
      "3. 備品（取得原価 400,000円、耐用年数 5年、残存価額 10%、定額法）の減価償却を行う。",
      "4. 仮受消費税と仮払消費税を相殺し、差額を未払消費税に振り替える。",
      "5. 法人税、住民税及び事業税の年税額 80,000円 を計上する。"
    ],
    rows: [
      { name: "現金及び預金", tbDr: 430000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 430000, bsCr: null },
      { name: "売掛金", tbDr: 250000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 250000, bsCr: null },
      { name: "繰越商品", tbDr: 55000, tbCr: null, adjDr: { ans: 68000 }, adjCr: { ans: 55000 }, plDr: null, plCr: null, bsDr: { ans: 68000 }, bsCr: null },
      { name: "備品", tbDr: 400000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 400000, bsCr: null },
      { name: "備品減価償却累計額", tbDr: null, tbCr: 144000, adjDr: null, adjCr: { ans: 72000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 216000 } },
      { name: "貸倒引当金", tbDr: null, tbCr: 6500, adjDr: { ans: 1500 }, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 5000 } },
      { name: "買掛金", tbDr: null, tbCr: 170000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 170000 },
      { name: "仮受消費税", tbDr: null, tbCr: 95000, adjDr: { ans: 95000 }, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { name: "仮払消費税", tbDr: 72000, tbCr: null, adjDr: null, adjCr: { ans: 72000 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { name: "仮払法人税等", tbDr: 35000, tbCr: null, adjDr: null, adjCr: { ans: 35000 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { name: "資本金", tbDr: null, tbCr: 500000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 500000 },
      { name: "繰越利益剰余金", tbDr: null, tbCr: 96500, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 96500 },
      { name: "売上", tbDr: null, tbCr: 1100000, adjDr: null, adjCr: null, plDr: null, plCr: 1100000, bsDr: null, bsCr: null },
      { name: "仕入", tbDr: 570000, tbCr: null, adjDr: { ans: 55000 }, adjCr: { ans: 68000 }, plDr: { ans: 557000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "給料", tbDr: 300000, tbCr: null, adjDr: null, adjCr: null, plDr: 300000, plCr: null, bsDr: null, bsCr: null },
      { name: "貸倒引当金戻入", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 1500 }, plDr: null, plCr: { ans: 1500 }, bsDr: null, bsCr: null },
      { name: "減価償却費", tbDr: null, tbCr: null, adjDr: { ans: 72000 }, adjCr: null, plDr: { ans: 72000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "未払消費税", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 23000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 23000 } },
      { name: "法人税、住民税及び事業税", tbDr: null, tbCr: null, adjDr: { ans: 80000 }, adjCr: null, plDr: { ans: 80000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "未払法人税等", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 45000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 45000 } }
    ],
    footerRows: [
      { label: "修正記入 合計", isTotal: false, adjDr: { ans: 371500 }, adjCr: { ans: 371500 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { label: "当期純利益", isTotal: false, adjDr: null, adjCr: null, plDr: { ans: 92500 }, plCr: null, bsDr: null, bsCr: { ans: 92500 } },
      { label: "合計", isTotal: true, adjDr: null, adjCr: null, plDr: { ans: 1101500 }, plCr: { ans: 1101500 }, bsDr: { ans: 1148000 }, bsCr: { ans: 1148000 } }
    ],
    explanation: "【計算チェック】\n・貸倒引当金：目標5,000円 ＜ 残高6,500円 → 差額1,500円を貸倒引当金戻入（営業外収益）とします。\n・減価償却費：400,000×0.9÷5年＝72,000円。\n・未払消費税：95,000－72,000＝23,000円。\n・未払法人税等：80,000－仮払35,000＝45,000円。"
  },

  // =========================================================================
  // 第3問 No.314：損益計算書・貸借対照表の全体作成（貯蔵品・現金過不足・当期純利益）
  // =========================================================================
  {
    id: 314,
    type: "financial_statements",
    category: "損益計算書・貸借対照表の全体作成（現金過不足・貯蔵品）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書（P/L）および貸借対照表（B/S）の空欄をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "590,000", credit: "" },
      { item: "現金過不足", debit: "", credit: "4,000" },
      { item: "売掛金", debit: "360,000", credit: "" },
      { item: "繰越商品", debit: "85,000", credit: "" },
      { item: "建物", debit: "2,400,000", credit: "" },
      { item: "建物減価償却累計額", debit: "", credit: "720,000" },
      { item: "貸倒引当金", debit: "", credit: "5,000" },
      { item: "買掛金", debit: "", credit: "250,000" },
      { item: "資本金", debit: "", credit: "1,500,000" },
      { item: "繰越利益剰余金", debit: "", credit: "221,000" },
      { item: "売上", debit: "", credit: "1,650,000" },
      { item: "仕入", debit: "910,000", credit: "" },
      { item: "給料", debit: "330,000", credit: "" },
      { item: "租税公課", debit: "35,000", credit: "" },
      { item: "消耗品費", debit: "40,000", credit: "" }
    ],
    adjustments: [
      "1. 現金過不足（貸方残高 4,000円）は決算日まで原因が判明しなかったため雑益とする。",
      "2. 期末未使用の収入印紙 3,000円 と消耗品 7,000円 が手元にある。",
      "3. 期末商品棚卸高は 100,000円 である。",
      "4. 売掛金期末残高に対して 2% の貸倒引当金を差額補充法により設定する。",
      "5. 建物は定額法（耐用年数 30年、残存価額 10%）により償却する。",
      "6. 法人税、住民税及び事業税 110,000円 を未払法人税等として計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 1650000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 895000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 755000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: null, rowType: "banner" },
      { label: " 給料", val: 330000, rowType: "indent" },
      { label: " 租税公課", val: { ans: 32000 }, rowType: "indent" },
      { label: " 消耗品費", val: { ans: 33000 }, rowType: "indent" },
      { label: " 貸倒引当金繰入", val: { ans: 2200 }, rowType: "indent" },
      { label: " 減価償却費", val: { ans: 72000 }, rowType: "indent" },
      { label: "営業利益", val: { ans: 285800 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（雑益）", val: { ans: 4000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 289800 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 110000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 179800 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 590000, rowType: "normal" },
      { label: "売掛金（純額：貸倒引当金 7,200円 控除後）", val: { ans: 352800 }, rowType: "normal" },
      { label: "商品", val: { ans: 100000 }, rowType: "normal" },
      { label: "貯蔵品", val: { ans: 3000 }, rowType: "normal" },
      { label: "消耗品", val: { ans: 7000 }, rowType: "normal" },
      { label: "建物（純額：累計額 792,000円 控除後）", val: { ans: 1608000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2660800 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 250000, rowType: "normal" },
      { label: "未払法人税等", val: 110000, rowType: "normal" },
      { label: "資本金", val: 1500000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 400800 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2660800 }, rowType: "total" }
    ],
    explanation: "【計算チェック】\n・未使用の収入印紙は「貯蔵品（3,000円）」、未使用の消耗品は「消耗品（7,000円）」に振り替えます。\n・建物減価償却費：2,400,000×0.9÷30年＝72,000円（累計額 720,000＋72,000＝792,000円）。\n・期末繰越利益剰余金：期首221,000＋当期純利益179,800＝400,800円。"
  },

  // =========================================================================
  // 第3問 No.315：8桁精算表の全体作成（前払・未払・未収・前受の4種総復習）
  // =========================================================================
  {
    id: 315,
    type: "worksheet",
    category: "8桁精算表の全体作成（経過勘定4種総復習）",
    prompt: "次の【決算整理事項等】にもとづき、下記の8桁精算表の空欄をすべて埋めて完成させなさい（会計期間：×1年4月1日〜×2年3月31日）。",
    adjustments: [
      "1. 期末商品棚卸高は 90,000円 である（売上原価は「仕入」の行で計算すること）。",
      "2. 売掛金期末残高 320,000円 に対し 2% の貸倒引当金を差額補充法により設定する。",
      "3. 備品（取得原価 600,000円、耐用年数 5年、残存価額ゼロ、定額法）の減価償却を行う。",
      "4. 支払保険料 48,000円 は×1年11月1日に1年分を支払ったものである。",
      "5. 受取家賃のうち 30,000円 は翌期分である。",
      "6. 給料の当月未払分が 50,000円 あり、受取利息の当期分未収額が 4,000円 ある。"
    ],
    rows: [
      { name: "現金及び預金", tbDr: 440000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 440000, bsCr: null },
      { name: "売掛金", tbDr: 320000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 320000, bsCr: null },
      { name: "繰越商品", tbDr: 80000, tbCr: null, adjDr: { ans: 90000 }, adjCr: { ans: 80000 }, plDr: null, plCr: null, bsDr: { ans: 90000 }, bsCr: null },
      { name: "備品", tbDr: 600000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 600000, bsCr: null },
      { name: "備品減価償却累計額", tbDr: null, tbCr: 240000, adjDr: null, adjCr: { ans: 120000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 360000 } },
      { name: "貸倒引当金", tbDr: null, tbCr: 4400, adjDr: null, adjCr: { ans: 2000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 6400 } },
      { name: "買掛金", tbDr: null, tbCr: 220000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 220000 },
      { name: "資本金", tbDr: null, tbCr: 600000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 600000 },
      { name: "繰越利益剰余金", tbDr: null, tbCr: 153600, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 153600 },
      { name: "売上", tbDr: null, tbCr: 1450000, adjDr: null, adjCr: null, plDr: null, plCr: 1450000, bsDr: null, bsCr: null },
      { name: "仕入", tbDr: 820000, tbCr: null, adjDr: { ans: 80000 }, adjCr: { ans: 90000 }, plDr: { ans: 810000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "給料", tbDr: 360000, tbCr: null, adjDr: { ans: 50000 }, adjCr: null, plDr: { ans: 410000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "支払保険料", tbDr: 48000, tbCr: null, adjDr: null, adjCr: { ans: 28000 }, plDr: { ans: 20000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "受取家賃", tbDr: null, tbCr: 180000, adjDr: { ans: 30000 }, adjCr: null, plDr: null, plCr: { ans: 150000 }, bsDr: null, bsCr: null },
      { name: "受取利息", tbDr: null, tbCr: 20000, adjDr: null, adjCr: { ans: 4000 }, plDr: null, plCr: { ans: 24000 }, bsDr: null, bsCr: null },
      { name: "貸倒引当金繰入", tbDr: null, tbCr: null, adjDr: { ans: 2000 }, adjCr: null, plDr: { ans: 2000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "減価償却費", tbDr: null, tbCr: null, adjDr: { ans: 120000 }, adjCr: null, plDr: { ans: 120000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "前払保険料", tbDr: null, tbCr: null, adjDr: { ans: 28000 }, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 28000 }, bsCr: null },
      { name: "前受家賃", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 30000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 30000 } },
      { name: "未払給料", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 50000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 50000 } },
      { name: "未収利息", tbDr: null, tbCr: null, adjDr: { ans: 4000 }, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 4000 }, bsCr: null }
    ],
    footerRows: [
      { label: "修正記入 合計", isTotal: false, adjDr: { ans: 404000 }, adjCr: { ans: 404000 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { label: "当期純利益", isTotal: false, adjDr: null, adjCr: null, plDr: { ans: 262000 }, plCr: null, bsDr: null, bsCr: { ans: 262000 } },
      { label: "合計", isTotal: true, adjDr: null, adjCr: null, plDr: { ans: 1624000 }, plCr: { ans: 1624000 }, bsDr: { ans: 1482000 }, bsCr: { ans: 1482000 } }
    ],
    explanation: "【経過勘定の整理】\n・支払保険料：11月〜3月の5か月分（20,000円）が当期費用、翌期7か月分（48,000×7/12＝28,000円）が前払保険料。\n・受取家賃：180,000－前受30,000＝150,000円。\n・給料：360,000＋未払50,000＝410,000円。\n・受取利息：20,000＋未収4,000＝24,000円。"
  },

  // =========================================================================
  // 第3問 No.316：損益計算書・貸借対照表の全体作成（棚卸減耗・評価損あり）
  // =========================================================================
  {
    id: 316,
    type: "financial_statements",
    category: "損益計算書・貸借対照表の全体作成（減耗損・評価損）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書（P/L）および貸借対照表（B/S）の空欄をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "700,000", credit: "" },
      { item: "売掛金", debit: "500,000", credit: "" },
      { item: "繰越商品", debit: "120,000", credit: "" },
      { item: "建物", debit: "3,000,000", credit: "" },
      { item: "建物減価償却累計額", debit: "", credit: "900,000" },
      { item: "貸倒引当金", debit: "", credit: "8,000" },
      { item: "買掛金", debit: "", credit: "380,000" },
      { item: "資本金", debit: "", credit: "2,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "422,000" },
      { item: "売上", debit: "", credit: "2,200,000" },
      { item: "仕入", debit: "1,150,000", credit: "" },
      { item: "給料", debit: "440,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品の帳簿棚卸高は 150,000円（300個・@500円）であるが、実地棚卸数量は 290個、正味売却価額は @480円 であった（減耗損・評価損は独立表示）。",
      "2. 売掛金期末残高に対して 2% の貸倒引当金を差額補充法により設定する。",
      "3. 建物は定額法（耐用年数 25年、残存価額 10%）により償却する。",
      "4. 法人税、住民税及び事業税 160,000円 を未払法人税等として計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2200000, rowType: "normal" },
      { label: "Ⅱ 売上原価（減耗損・評価損算入前）", val: { ans: 1120000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1080000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: null, rowType: "banner" },
      { label: " 給料", val: 440000, rowType: "indent" },
      { label: " 棚卸減耗損", val: { ans: 5000 }, rowType: "indent" },
      { label: " 商品評価損", val: { ans: 5800 }, rowType: "indent" },
      { label: " 貸倒引当金繰入", val: { ans: 2000 }, rowType: "indent" },
      { label: " 減価償却費", val: { ans: 108000 }, rowType: "indent" },
      { label: "営業利益（＝税引前当期純利益）", val: { ans: 519200 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 160000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 359200 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 700000, rowType: "normal" },
      { label: "売掛金（純額：貸倒引当金 10,000円 控除後）", val: { ans: 490000 }, rowType: "normal" },
      { label: "商品（実地・正味売却価額評価後）", val: { ans: 139200 }, rowType: "normal" },
      { label: "建物（純額：累計額 1,008,000円 控除後）", val: { ans: 1992000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 3321200 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 380000, rowType: "normal" },
      { label: "未払法人税等", val: 160000, rowType: "normal" },
      { label: "資本金", val: 2000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 781200 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 3321200 }, rowType: "total" }
    ],
    explanation: "【計算チェック】\n・棚卸減耗損：(300－290)×@500＝5,000円。商品評価損：290個×(@500－@480)＝5,800円。\n・B/S商品：290個×@480＝139,200円。\n・建物減価償却費：3,000,000×0.9÷25年＝108,000円（累計額 1,008,000円、純額 1,992,000円）。"
  },

  // =========================================================================
  // 第3問 No.317：8桁精算表の全体作成（当期純損失・月割償却・貸倒処理）
  // =========================================================================
  {
    id: 317,
    type: "worksheet",
    category: "8桁精算表の全体作成（月割償却・当期純損失）",
    prompt: "次の【決算整理事項等】にもとづき、下記の8桁精算表の空欄をすべて埋めて完成させなさい（会計期間：×1年4月1日〜×2年3月31日）。",
    adjustments: [
      "1. 期末商品棚卸高は 60,000円 である（売上原価は「仕入」の行で計算すること）。",
      "2. 売掛金期末残高 240,000円 に対し 2% の貸倒引当金を差額補充法により設定する。",
      "3. 備品（取得原価 360,000円、当期9月1日取得、耐用年数 5年、残存価額ゼロ、定額法）について月割で減価償却を行う。",
      "4. 支払地代のうち 18,000円 は翌期分である。"
    ],
    rows: [
      { name: "現金及び預金", tbDr: 310000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 310000, bsCr: null },
      { name: "売掛金", tbDr: 240000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 240000, bsCr: null },
      { name: "繰越商品", tbDr: 75000, tbCr: null, adjDr: { ans: 60000 }, adjCr: { ans: 75000 }, plDr: null, plCr: null, bsDr: { ans: 60000 }, bsCr: null },
      { name: "備品", tbDr: 360000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 360000, bsCr: null },
      { name: "備品減価償却累計額", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 42000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 42000 } },
      { name: "貸倒引当金", tbDr: null, tbCr: 3000, adjDr: null, adjCr: { ans: 1800 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 4800 } },
      { name: "買掛金", tbDr: null, tbCr: 180000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 180000 },
      { name: "資本金", tbDr: null, tbCr: 700000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 700000 },
      { name: "繰越利益剰余金", tbDr: null, tbCr: 122000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 122000 },
      { name: "売上", tbDr: null, tbCr: 780000, adjDr: null, adjCr: null, plDr: null, plCr: 780000, bsDr: null, bsCr: null },
      { name: "仕入", tbDr: 520000, tbCr: null, adjDr: { ans: 75000 }, adjCr: { ans: 60000 }, plDr: { ans: 535000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "給料", tbDr: 210000, tbCr: null, adjDr: null, adjCr: null, plDr: 210000, plCr: null, bsDr: null, bsCr: null },
      { name: "支払地代", tbDr: 70000, tbCr: null, adjDr: null, adjCr: { ans: 18000 }, plDr: { ans: 52000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "貸倒引当金繰入", tbDr: null, tbCr: null, adjDr: { ans: 1800 }, adjCr: null, plDr: { ans: 1800 }, plCr: null, bsDr: null, bsCr: null },
      { name: "減価償却費", tbDr: null, tbCr: null, adjDr: { ans: 42000 }, adjCr: null, plDr: { ans: 42000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "前払地代", tbDr: null, tbCr: null, adjDr: { ans: 18000 }, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 18000 }, bsCr: null }
    ],
    footerRows: [
      { label: "修正記入 合計", isTotal: false, adjDr: { ans: 196800 }, adjCr: { ans: 196800 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { label: "当期純損失", isTotal: false, adjDr: null, adjCr: null, plDr: null, plCr: { ans: 60800 }, bsDr: { ans: 60800 }, bsCr: null },
      { label: "合計", isTotal: true, adjDr: null, adjCr: null, plDr: { ans: 840800 }, plCr: { ans: 840800 }, bsDr: { ans: 1048800 }, bsCr: { ans: 1048800 } }
    ],
    explanation: "【計算チェック】\n・月割減価償却：360,000÷5年×7/12（9月〜3月）＝42,000円。\n・当期純損失：P/L借方合計(535,000＋210,000＋52,000＋1,800＋42,000＝840,800) － 売上780,000 ＝ 60,800円。"
  },

  // =========================================================================
  // 第3問 No.318：損益計算書・貸借対照表の全体作成（消費税・法人税・未収収益）
  // =========================================================================
  {
    id: 318,
    type: "financial_statements",
    category: "損益計算書・貸借対照表の全体作成（消費税・法人税）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書（P/L）および貸借対照表（B/S）の空欄をすべて埋めて完成させなさい（消費税は税抜方式）。",
    trialBalance: [
      { item: "現金及び預金", debit: "810,000", credit: "" },
      { item: "売掛金", debit: "450,000", credit: "" },
      { item: "繰越商品", debit: "100,000", credit: "" },
      { item: "貸付金", debit: "400,000", credit: "" },
      { item: "備品", debit: "600,000", credit: "" },
      { item: "備品減価償却累計額", debit: "", credit: "240,000" },
      { item: "貸倒引当金", debit: "", credit: "7,000" },
      { item: "買掛金", debit: "", credit: "320,000" },
      { item: "仮受消費税", debit: "", credit: "180,000" },
      { item: "仮払消費税", debit: "142,000", credit: "" },
      { item: "仮払法人税等", debit: "100,000", credit: "" },
      { item: "資本金", debit: "", credit: "1,500,000" },
      { item: "繰越利益剰余金", debit: "", credit: "235,000" },
      { item: "売上", debit: "", credit: "1,900,000" },
      { item: "仕入", debit: "1,120,000", credit: "" },
      { item: "給料", debit: "460,000", credit: "" },
      { item: "水道光熱費", debit: "110,000", credit: "" },
      { item: "受取利息", debit: "", credit: "10,000" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 130,000円 である。",
      "2. 売掛金期末残高に対して 2% の貸倒引当金を差額補充法により設定する。",
      "3. 備品は定額法（耐用年数 5年、残存価額ゼロ）により償却する。",
      "4. 貸付金 400,000円（年利率 3%、貸付日は当期11月1日、利払日は年1回10月末日）の当期分（5か月分）利息を見越し計上する。",
      "5. 水道光熱費の当月未払分が 9,000円 ある。",
      "6. 消費税の精算を行い、法人税、住民税及び事業税の年税額 140,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 1900000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1090000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 810000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: null, rowType: "banner" },
      { label: " 給料", val: 460000, rowType: "indent" },
      { label: " 水道光熱費", val: { ans: 119000 }, rowType: "indent" },
      { label: " 貸倒引当金繰入", val: { ans: 2000 }, rowType: "indent" },
      { label: " 減価償却費", val: { ans: 120000 }, rowType: "indent" },
      { label: "営業利益", val: { ans: 109000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（受取利息）", val: { ans: 15000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 124000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 140000, rowType: "normal" },
      { label: "当期純損失（マイナスは△なしで入力）", val: { ans: 16000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 810000, rowType: "normal" },
      { label: "売掛金（純額：貸倒引当金 9,000円 控除後）", val: { ans: 441000 }, rowType: "normal" },
      { label: "商品", val: { ans: 130000 }, rowType: "normal" },
      { label: "未収利息", val: { ans: 5000 }, rowType: "normal" },
      { label: "貸付金", val: 400000, rowType: "normal" },
      { label: "備品（純額：累計額 360,000円 控除後）", val: { ans: 240000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2026000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 320000, rowType: "normal" },
      { label: "未払水道光熱費", val: { ans: 9000 }, rowType: "normal" },
      { label: "未払消費税", val: { ans: 38000 }, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 40000 }, rowType: "normal" },
      { label: "資本金", val: 1500000, rowType: "normal" },
      { label: "繰越利益剰余金（期末：純損失控除後）", val: { ans: 119000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2026000 }, rowType: "total" }
    ],
    explanation: "【計算チェック】\n・受取利息：400,000×3%×5/12＝5,000円（未収利息）。試算表10,000＋5,000＝15,000円。\n・未払消費税：180,000－142,000＝38,000円。\n・未払法人税等：140,000－仮払100,000＝40,000円。\n・当期純損失：124,000－140,000＝△16,000円 → 期末繰越利益剰余金＝235,000－16,000＝119,000円。"
  },

  // =========================================================================
  // 第3問 No.319：8桁精算表の全体作成（貯蔵品・前受収益・未払費用・減価償却）
  // =========================================================================
  {
    id: 319,
    type: "worksheet",
    category: "8桁精算表の全体作成（貯蔵品・経過勘定）",
    prompt: "次の【決算整理事項等】にもとづき、下記の8桁精算表の空欄をすべて埋めて完成させなさい。",
    adjustments: [
      "1. 期末商品棚卸高は 78,000円 である（売上原価は「仕入」の行で計算すること）。",
      "2. 売掛金期末残高 260,000円 に対し 2% の貸倒引当金を差額補充法により設定する。",
      "3. 建物（取得原価 2,000,000円、耐用年数 25年、残存価額 10%、定額法）の減価償却を行う。",
      "4. 通信費のうち 2,500円 は未使用の郵便切手である。",
      "5. 受取地代のうち 15,000円 は翌期分であり、給料の当月未払分が 32,000円 ある。"
    ],
    rows: [
      { name: "現金及び預金", tbDr: 380000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 380000, bsCr: null },
      { name: "売掛金", tbDr: 260000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 260000, bsCr: null },
      { name: "繰越商品", tbDr: 64000, tbCr: null, adjDr: { ans: 78000 }, adjCr: { ans: 64000 }, plDr: null, plCr: null, bsDr: { ans: 78000 }, bsCr: null },
      { name: "建物", tbDr: 2000000, tbCr: null, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: 2000000, bsCr: null },
      { name: "建物減価償却累計額", tbDr: null, tbCr: 432000, adjDr: null, adjCr: { ans: 72000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 504000 } },
      { name: "貸倒引当金", tbDr: null, tbCr: 4000, adjDr: null, adjCr: { ans: 1200 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 5200 } },
      { name: "買掛金", tbDr: null, tbCr: 210000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 210000 },
      { name: "資本金", tbDr: null, tbCr: 1500000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 1500000 },
      { name: "繰越利益剰余金", tbDr: null, tbCr: 248000, adjDr: null, adjCr: null, plDr: null, plCr: null, bsDr: null, bsCr: 248000 },
      { name: "売上", tbDr: null, tbCr: 1320000, adjDr: null, adjCr: null, plDr: null, plCr: 1320000, bsDr: null, bsCr: null },
      { name: "仕入", tbDr: 740000, tbCr: null, adjDr: { ans: 64000 }, adjCr: { ans: 78000 }, plDr: { ans: 726000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "給料", tbDr: 320000, tbCr: null, adjDr: { ans: 32000 }, adjCr: null, plDr: { ans: 352000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "通信費", tbDr: 40000, tbCr: null, adjDr: null, adjCr: { ans: 2500 }, plDr: { ans: 37500 }, plCr: null, bsDr: null, bsCr: null },
      { name: "受取地代", tbDr: null, tbCr: 90000, adjDr: { ans: 15000 }, adjCr: null, plDr: null, plCr: { ans: 75000 }, bsDr: null, bsCr: null },
      { name: "貯蔵品", tbDr: null, tbCr: null, adjDr: { ans: 2500 }, adjCr: null, plDr: null, plCr: null, bsDr: { ans: 2500 }, bsCr: null },
      { name: "貸倒引当金繰入", tbDr: null, tbCr: null, adjDr: { ans: 1200 }, adjCr: null, plDr: { ans: 1200 }, plCr: null, bsDr: null, bsCr: null },
      { name: "減価償却費", tbDr: null, tbCr: null, adjDr: { ans: 72000 }, adjCr: null, plDr: { ans: 72000 }, plCr: null, bsDr: null, bsCr: null },
      { name: "前受地代", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 15000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 15000 } },
      { name: "未払給料", tbDr: null, tbCr: null, adjDr: null, adjCr: { ans: 32000 }, plDr: null, plCr: null, bsDr: null, bsCr: { ans: 32000 } }
    ],
    footerRows: [
      { label: "修正記入 合計", isTotal: false, adjDr: { ans: 264700 }, adjCr: { ans: 264700 }, plDr: null, plCr: null, bsDr: null, bsCr: null },
      { label: "当期純利益", isTotal: false, adjDr: null, adjCr: null, plDr: { ans: 206300 }, plCr: null, bsDr: null, bsCr: { ans: 206300 } },
      { label: "合計", isTotal: true, adjDr: null, adjCr: null, plDr: { ans: 1395000 }, plCr: { ans: 1395000 }, bsDr: { ans: 2720500 }, bsCr: { ans: 2720500 } }
    ],
    explanation: "【計算チェック】\n・建物減価償却費：2,000,000×0.9÷25年＝72,000円。\n・貸倒引当金：260,000×2%＝5,200円 － 残高4,000円 ＝ 1,200円繰入。\n・当期純利益：P/L貸方合計(1,320,000＋75,000＝1,395,000) － P/L借方合計(726,000＋352,000＋37,500＋1,200＋72,000＝1,188,700) ＝ 206,300円。"
  },

  // =========================================================================
  // 第3問 No.320：損益計算書・貸借対照表の全体作成（ファイナル総決算）
  // =========================================================================
  {
    id: 320,
    type: "financial_statements",
    category: "損益計算書・貸借対照表の全体作成（ファイナル総決算）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書（P/L）および貸借対照表（B/S）の空欄をすべて埋めてファイナル総決算を完成させなさい（消費税は税抜方式）。",
    trialBalance: [
      { item: "現金及び預金", debit: "950,000", credit: "" },
      { item: "受取手形", debit: "200,000", credit: "" },
      { item: "売掛金", debit: "500,000", credit: "" },
      { item: "繰越商品", debit: "140,000", credit: "" },
      { item: "建物", debit: "4,000,000", credit: "" },
      { item: "建物減価償却累計額", debit: "", credit: "1,080,000" },
      { item: "備品", debit: "800,000", credit: "" },
      { item: "備品減価償却累計額", debit: "", credit: "320,000" },
      { item: "貸倒引当金", debit: "", credit: "11,000" },
      { item: "買掛金", debit: "", credit: "410,000" },
      { item: "仮受消費税", debit: "", credit: "220,000" },
      { item: "仮払消費税", debit: "175,000", credit: "" },
      { item: "仮払法人税等", debit: "130,000", credit: "" },
      { item: "資本金", debit: "", credit: "3,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "534,000" },
      { item: "売上", debit: "", credit: "2,800,000" },
      { item: "仕入", debit: "1,520,000", credit: "" },
      { item: "給料", debit: "540,000", credit: "" },
      { item: "支払保険料", debit: "72,000", credit: "" },
      { item: "受取家賃", debit: "", credit: "180,000" },
      { item: "現金過不足", debit: "", credit: "2,000" },
      { item: "固定資産売却益", debit: "", credit: "470,000" }
    ],
    adjustments: [
      "1. 現金過不足（貸方残高 2,000円）は原因不明のため雑益とする。",
      "2. 期末商品棚卸高は 160,000円 である。",
      "3. 受取手形と売掛金の期末残高合計に対して 2% の貸倒引当金を差額補充法により設定する。",
      "4. 建物は定額法（耐用年数 25年、残存価額 10%）、備品は定額法（耐用年数 5年、残存価額ゼロ）により償却する。",
      "5. 支払保険料のうち 24,000円 は翌期分であり、受取家賃のうち 30,000円 は翌期分である。",
      "6. 消費税の精算を行い、法人税、住民税及び事業税の年税額 250,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2800000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1500000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1300000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: null, rowType: "banner" },
      { label: " 給料", val: 540000, rowType: "indent" },
      { label: " 支払保険料", val: { ans: 48000 }, rowType: "indent" },
      { label: " 貸倒引当金繰入", val: { ans: 3000 }, rowType: "indent" },
      { label: " 減価償却費（建物・備品合計）", val: { ans: 304000 }, rowType: "indent" },
      { label: "営業利益", val: { ans: 405000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（受取家賃・雑益合計）", val: { ans: 152000 }, rowType: "normal" },
      { label: "経常利益", val: { ans: 557000 }, rowType: "subtotal" },
      { label: "Ⅴ 特別利益（固定資産売却益）", val: 470000, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 1027000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 250000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 777000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 950000, rowType: "normal" },
      { label: "受取手形及び売掛金（貸倒引当金 14,000円 控除後）", val: { ans: 686000 }, rowType: "normal" },
      { label: "商品", val: { ans: 160000 }, rowType: "normal" },
      { label: "前払保険料", val: { ans: 24000 }, rowType: "normal" },
      { label: "建物（純額：累計額 1,224,000円 控除後）", val: { ans: 2776000 }, rowType: "normal" },
      { label: "備品（純額：累計額 480,000円 控除後）", val: { ans: 320000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 4916000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 410000, rowType: "normal" },
      { label: "前受家賃", val: { ans: 30000 }, rowType: "normal" },
      { label: "未払消費税", val: { ans: 45000 }, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 120000 }, rowType: "normal" },
      { label: "資本金", val: 3000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 1311000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 4916000 }, rowType: "total" }
    ],
    explanation: "【ファイナル総決算の計算チェック】\n・減価償却費：建物(4,000,000×0.9÷25年＝144,000円) ＋ 備品(800,000÷5年＝160,000円) ＝ 304,000円。\n・営業外収益：受取家賃(180,000－前受30,000＝150,000円) ＋ 雑益 2,000円 ＝ 152,000円。\n・特別利益（固定資産売却益 470,000円）を加算して税引前当期純利益 1,027,000円。\n・当期純利益：1,027,000－法人税等250,000＝777,000円 → 期末繰越利益剰余金＝534,000＋777,000＝1,311,000円。"
  }
);