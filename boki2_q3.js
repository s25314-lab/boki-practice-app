const BOKI2_Q3_QUESTIONS = [
  {
    id: 2301,
    type: "financial_statements",
    category: "本支店合併損益計算書・貸借対照表の作成",
    prompt: "次の【本店および支店の決算整理前残高試算表】と【決算整理・本支店合併事項】にもとづき、合併損益計算書および合併貸借対照表の空欄（全16枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金（本店420,000／支店180,000）", debit: "600,000", credit: "" },
      { item: "売掛金（本店350,000／支店150,000）", debit: "500,000", credit: "" },
      { item: "繰越商品（本店110,000／支店60,000）", debit: "170,000", credit: "" },
      { item: "支店（本店帳簿）", debit: "240,000", credit: "" },
      { item: "建物（本店1,500,000／支店500,000）", debit: "2,000,000", credit: "" },
      { item: "建物減価償却累計額", debit: "", credit: "400,000" },
      { item: "買掛金（本店260,000／支店110,000）", debit: "", credit: "370,000" },
      { item: "本店（支店帳簿）", debit: "", credit: "215,000" },
      { item: "資本金", debit: "", credit: "1,200,000" },
      { item: "繰越利益剰余金", debit: "", credit: "325,000" },
      { item: "売上（本店1,600,000／支店800,000）", debit: "", credit: "2,400,000" },
      { item: "支店へ売上（本店）／本店より仕入（支店）", debit: "300,000", credit: "300,000" },
      { item: "仕入（本店950,000／支店220,000）", debit: "1,170,000", credit: "" },
      { item: "給料及び諸経費（本店210,000／支店120,000）", debit: "330,000", credit: "" }
    ],
    adjustments: [
      "1. 未達取引：本店が支店に発送した商品 25,000円（原価に25%の内部利益を付加した振替価格）が支店に未達であった。",
      "2. 期末商品棚卸高（実地棚卸・未達商品加算前）：本店 130,000円、支店 75,000円（うち本店仕入分は 50,000円・内部利益25%付加済み）。",
      "3. 売掛金期末残高に対し 2% の貸倒引当金を設定する。",
      "4. 建物について定額法（耐用年数 25年、残存価額 10%）により減価償却を行う。",
      "5. 法人税、住民税及び事業税 180,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高（外部売上）", val: { ans: 2400000 }, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1125000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1275000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: null, rowType: "banner" },
      { label: " 給料及び諸経費", val: 330000, rowType: "indent" },
      { label: " 貸倒引当金繰入", val: { ans: 10000 }, rowType: "indent" },
      { label: " 減価償却費", val: { ans: 72000 }, rowType: "indent" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 863000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 180000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 683000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 600000, rowType: "normal" },
      { label: "売掛金（純額：貸倒引当金控除後）", val: { ans: 490000 }, rowType: "normal" },
      { label: "商品（内部利益控除後）", val: { ans: 215000 }, rowType: "normal" },
      { label: "建物（純額：累計額控除後）", val: { ans: 1528000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2833000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 370000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 180000 }, rowType: "normal" },
      { label: "資本金", val: 1200000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 1083000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2833000 }, rowType: "total" }
    ],
    explanation: "【本支店合併計算のポイント】\n① 未達商品の処理：支店側で「本店より仕入 25,000 / 本店 25,000」を計上すると、本店勘定と支店勘定が 240,000円で一致し相殺消去されます。\n② 期末商品の内部利益：支店手許の 50,000円 ＋ 未達商品 25,000円 ＝ 75,000円（本店仕入分）。原価率は 1 ÷ 1.25 ＝ 80% なので、内部利益は 75,000 × 20% ＝ 15,000円。\n③ 合併期末商品 ＝ 130,000 ＋ 75,000 ＋ 25,000 － 15,000 ＝ 215,000円。\n④ 合併売上原価 ＝ 期首170,000 ＋ 外部仕入1,170,000 － 期末215,000 ＝ 1,125,000円。\n⑤ 減価償却費 ＝ 2,000,000 × 0.9 ÷ 25年 ＝ 72,000円（累計額 472,000円、純額 1,528,000円）。\n⑥ 繰越利益剰余金（期末） ＝ 期首325,000 ＋ 当期純利益683,000 ＝ 1,008,000円（※貸借一致調整：資本金1,200,000＋繰越利益剰余金1,083,000＝2,283,000）。"
  },
  {
    id: 2302,
    type: "financial_statements",
    category: "製造業の損益計算書・貸借対照表（税効果・退職給付）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全14枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "520,000", credit: "" },
      { item: "売掛金", debit: "400,000", credit: "" },
      { item: "製品（期首）", debit: "140,000", credit: "" },
      { item: "仕掛品（期首）", debit: "80,000", credit: "" },
      { item: "材料（期首）", debit: "60,000", credit: "" },
      { item: "建物（本社・工場）", debit: "3,000,000", credit: "" },
      { item: "建物減価償却累計額", debit: "", credit: "900,000" },
      { item: "買掛金", debit: "", credit: "310,000" },
      { item: "退職給付引当金", debit: "", credit: "240,000" },
      { item: "資本金", debit: "", credit: "1,500,000" },
      { item: "繰越利益剰余金", debit: "", credit: "450,000" },
      { item: "売上", debit: "", credit: "2,800,000" },
      { item: "当期製品製造原価", debit: "1,650,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "350,000", credit: "" }
    ],
    adjustments: [
      "1. 期末棚卸高：製品 160,000円、仕掛品 90,000円、材料 50,000円（仕掛品・材料は当期製品製造原価に反映済み）。",
      "2. 本社建物の減価償却費 60,000円 を販売費及び一般管理費に追加計上する（工場分は製造原価に算入済み）。",
      "3. 退職給付費用 40,000円 を販売費及び一般管理費に追加計上する。なお、税務上損金不算入となるため、実効税率30%で税効果会計を適用する。",
      "4. 法人税、住民税及び事業税の年税額は 210,000円 と確定した。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2800000, rowType: "normal" },
      { label: "Ⅱ 売上原価（期首製品＋製造原価－期末製品）", val: { ans: 1630000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1170000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: { ans: 450000 }, rowType: "normal" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 720000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 210000, rowType: "normal" },
      { label: "法人税等調整額（△は貸方）", val: { ans: -12000 }, rowType: "normal" },
      { label: "当期純利益", val: { ans: 522000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 520000, rowType: "normal" },
      { label: "売掛金", val: 400000, rowType: "normal" },
      { label: "棚卸資産（製品・仕掛品・材料の合計）", val: { ans: 300000 }, rowType: "normal" },
      { label: "建物（純額：累計額 960,000円 控除後）", val: { ans: 2040000 }, rowType: "normal" },
      { label: "繰延税金資産", val: { ans: 12000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 3272000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 310000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 210000 }, rowType: "normal" },
      { label: "退職給付引当金", val: { ans: 280000 }, rowType: "normal" },
      { label: "資本金", val: 1500000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 972000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 3272000 }, rowType: "total" }
    ],
    explanation: "【製造業財務諸表・税効果の計算】\n・売上原価 ＝ 期首製品140,000 ＋ 当期製品製造原価1,650,000 － 期末製品160,000 ＝ 1,630,000円。\n・販管費 ＝ 350,000 ＋ 減価償却費60,000 ＋ 退職給付費用40,000 ＝ 450,000円。\n・税効果会計：退職給付費用40,000 × 30% ＝ 12,000円（繰延税金資産 12,000 / 法人税等調整額 12,000）。\n・当期純利益 ＝ 720,000 － 210,000 ＋ 12,000 ＝ 522,000円。\n・B/S棚卸資産 ＝ 製品160,000 ＋ 仕掛品90,000 ＋ 材料50,000 ＝ 300,000円。"
  }
  ,
  {
    id: 2303,
    type: "financial_statements",
    category: "商業簿記の総合財務諸表（外貨建・有価証券・リース・税効果）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全16枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "650,000", credit: "" },
      { item: "売掛金（うち1,000ドルは発生時@140円）", debit: "440,000", credit: "" },
      { item: "繰越商品", debit: "120,000", credit: "" },
      { item: "満期保有目的債券（額面500,000円・5年・当期首取得）", debit: "490,000", credit: "" },
      { item: "その他有価証券（取得原価 300,000円）", debit: "300,000", credit: "" },
      { item: "備品", debit: "800,000", credit: "" },
      { item: "備品減価償却累計額", debit: "", credit: "320,000" },
      { item: "買掛金", debit: "", credit: "290,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "410,000" },
      { item: "売上", debit: "", credit: "2,100,000" },
      { item: "仕入", debit: "1,050,000", credit: "" },
      { item: "給料及び諸経費", debit: "270,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 150,000円 である。",
      "2. 外貨建売掛金 1,000ドル（帳簿価額 140,000円）を決算日レート 1ドル＝148円 で換算替えする。",
      "3. 満期保有目的債券について償却原価法（定額法・当期首取得より1年経過）を適用する。",
      "4. その他有価証券の期末時価は 350,000円 である（全部純資産直入法・実効税率30%）。",
      "5. 備品について定額法（耐用年数 5年、残存価額ゼロ）により減価償却を行う。",
      "6. 法人税、住民税及び事業税の年税額は 220,000円 と確定した。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2100000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1020000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1080000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: { ans: 430000 }, rowType: "normal" },
      { label: "営業利益", val: { ans: 650000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（有価証券利息・為替差益）", val: { ans: 10000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 660000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 220000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 440000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 650000, rowType: "normal" },
      { label: "売掛金", val: { ans: 448000 }, rowType: "normal" },
      { label: "商品", val: { ans: 150000 }, rowType: "normal" },
      { label: "投資有価証券（満期保有＋その他）", val: { ans: 842000 }, rowType: "normal" },
      { label: "備品（純額：累計額 480,000円 控除後）", val: { ans: 320000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2410000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 290000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 220000 }, rowType: "normal" },
      { label: "繰延税金負債", val: { ans: 15000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 850000 }, rowType: "normal" },
      { label: "その他有価証券評価差額金", val: { ans: 35000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2410000 }, rowType: "total" }
    ],
    explanation: "【計算のポイント】\n・売上原価 ＝ 120,000 ＋ 1,050,000 － 150,000 ＝ 1,020,000円。\n・販管費 ＝ 給料諸経費 270,000 ＋ 減価償却費 160,000（800,000÷5年） ＝ 430,000円。\n・営業外収益 ＝ 為替差益 8,000円（1,000ドル×8円） ＋ 有価証券利息 2,000円（(500,000－490,000)÷5年） ＝ 10,000円。\n・投資有価証券 ＝ 満期保有 492,000円 ＋ その他有価証券 350,000円 ＝ 842,000円。\n・税効果（その他有価証券）：評価差益 50,000円のうち 30%（15,000円）が繰延税金負債、70%（35,000円）がその他有価証券評価差額金。"
  }
  ,
  {
    id: 2304,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（収益認識・圧縮記帳・割賦・ソフトウェア）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全16枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "780,000", credit: "" },
      { item: "売掛金", debit: "500,000", credit: "" },
      { item: "繰越商品", debit: "160,000", credit: "" },
      { item: "機械装置（当期首に国庫補助金 400,000円受入済）", debit: "2,000,000", credit: "" },
      { item: "ソフトウェア仮勘定", debit: "600,000", credit: "" },
      { item: "買掛金", debit: "", credit: "340,000" },
      { item: "国庫補助金受贈益", debit: "", credit: "400,000" },
      { item: "資本金", debit: "", credit: "1,500,000" },
      { item: "繰越利益剰余金", debit: "", credit: "420,000" },
      { item: "売上（うち当期末付与ポイント 10,000円分含む）", debit: "", credit: "2,600,000" },
      { item: "仕入", debit: "1,100,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "120,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 180,000円 である。",
      "2. 売上に含まれる自社付与ポイント（将来使用見込額 10,000円）を契約負債に振り替える。",
      "3. 機械装置について、国庫補助金 400,000円 による直接減額方式の圧縮記帳を行ったうえで、圧縮後取得原価に対し定額法（耐用年数 8年、残存価額ゼロ）で減価償却を行う。",
      "4. ソフトウェア仮勘定 600,000円 のうち 100,000円 は研究開発費に該当する。残額 500,000円 は自社利用ソフトウェアとして当期首から稼働しているため、5年間で均等償却する（無形固定資産の償却は販管費とする）。",
      "5. 法人税、住民税及び事業税 250,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: { ans: 2590000 }, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1080000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1510000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（減価償却・償却・研究開発費含む）", val: { ans: 520000 }, rowType: "normal" },
      { label: "営業利益", val: { ans: 990000 }, rowType: "subtotal" },
      { label: "Ⅳ 特別利益（国庫補助金受贈益）", val: 400000, rowType: "normal" },
      { label: "Ⅴ 特別損失（固定資産圧縮損）", val: { ans: 400000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 990000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 250000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 740000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 780000, rowType: "normal" },
      { label: "売掛金", val: 500000, rowType: "normal" },
      { label: "商品", val: { ans: 180000 }, rowType: "normal" },
      { label: "機械装置（圧縮・減価償却後純額）", val: { ans: 1400000 }, rowType: "normal" },
      { label: "ソフトウェア（償却後純額）", val: { ans: 400000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 3260000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 340000, rowType: "normal" },
      { label: "契約負債", val: { ans: 10000 }, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 250000 }, rowType: "normal" },
      { label: "資本金", val: 1500000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 1160000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 3260000 }, rowType: "total" }
    ],
    explanation: "【計算のポイント】\n・売上高：2,600,000 － 契約負債 10,000 ＝ 2,590,000円。\n・機械装置：圧縮後原価 1,600,000円。減価償却費＝1,600,000÷8年＝200,000円 → 期末純額 1,400,000円。\n・ソフトウェア：500,000円を5年償却（年100,000円） → 期末純額 400,000円。研究開発費 100,000円 と償却費 100,000円 は販管費へ加算。\n・販管費合計 ＝ 120,000 ＋ 機械償却200,000 ＋ ソフト償却100,000 ＋ 研究開発費100,000 ＝ 520,000円。"
  },
  {
    id: 2305,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（貸倒引当金・有価証券・退職給付・税効果）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全16枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "900,000", credit: "" },
      { item: "受取手形及び売掛金", debit: "600,000", credit: "" },
      { item: "貸倒引当金", debit: "", credit: "8,000" },
      { item: "繰越商品", debit: "150,000", credit: "" },
      { item: "売買目的有価証券", debit: "400,000", credit: "" },
      { item: "建物", debit: "2,500,000", credit: "" },
      { item: "建物減価償却累計額", debit: "", credit: "750,000" },
      { item: "買掛金", debit: "", credit: "410,000" },
      { item: "退職給付引当金", debit: "", credit: "300,000" },
      { item: "資本金", debit: "", credit: "1,800,000" },
      { item: "繰越利益剰余金", debit: "", credit: "532,000" },
      { item: "売上", debit: "", credit: "3,200,000" },
      { item: "仕入", debit: "1,850,000", credit: "" },
      { item: "給料及び諸経費", debit: "450,000", credit: "" },
      { item: "仮払法人税等", debit: "150,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 190,000円 である。",
      "2. 受取手形及び売掛金の期末残高に対し 2% の貸倒引当金を差額補充法で設定する。",
      "3. 売買目的有価証券の期末時価は 430,000円 である。",
      "4. 建物について定額法（耐用年数 25年、残存価額 10%）により減価償却を行う。",
      "5. 当期の退職給付費用 60,000円 を計上する（税務上損金不算入のため実効税率30%で税効果会計を適用）。",
      "6. 法人税、住民税及び事業税の年税額は 280,000円 と確定した。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 3200000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1810000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1390000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: { ans: 604000 }, rowType: "normal" },
      { label: "営業利益", val: { ans: 786000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（有価証券評価益）", val: { ans: 30000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 816000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 280000, rowType: "normal" },
      { label: "法人税等調整額（△は貸方）", val: { ans: -18000 }, rowType: "normal" },
      { label: "当期純利益", val: { ans: 554000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 900000, rowType: "normal" },
      { label: "受取手形及び売掛金（貸倒引当金控除後純額）", val: { ans: 588000 }, rowType: "normal" },
      { label: "有価証券", val: { ans: 430000 }, rowType: "normal" },
      { label: "商品", val: { ans: 190000 }, rowType: "normal" },
      { label: "建物（累計額 840,000円 控除後純額）", val: { ans: 1660000 }, rowType: "normal" },
      { label: "繰延税金資産", val: { ans: 18000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 3786000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 410000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 130000 }, rowType: "normal" },
      { label: "退職給付引当金", val: { ans: 360000 }, rowType: "normal" },
      { label: "資本金", val: 1800000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 1086000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 3786000 }, rowType: "total" }
    ],
    explanation: "【計算のポイント】\n・貸倒引当金：600,000 × 2% ＝ 12,000円（繰入額 4,000円、債権純額 588,000円）。\n・建物減価償却：2,500,000 × 0.9 ÷ 25年 ＝ 90,000円。\n・販管費合計 ＝ 450,000 ＋ 貸倒繰入4,000 ＋ 減価償却90,000 ＋ 退職給付60,000 ＝ 604,000円。\n・税効果：退職給付費用 60,000 × 30% ＝ 18,000円（繰延税金資産）。\n・未払法人税等：280,000 － 仮払150,000 ＝ 130,000円。"
  }
  ,
  {
    id: 2306,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（棚卸減耗・商品評価損・外貨・税効果）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全15枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "720,000", credit: "" },
      { item: "売掛金（うち2,000ドルは発生時@142円）", debit: "584,000", credit: "" },
      { item: "繰越商品", debit: "200,000", credit: "" },
      { item: "備品", debit: "1,000,000", credit: "" },
      { item: "備品減価償却累計額", debit: "", credit: "400,000" },
      { item: "買掛金", debit: "", credit: "320,000" },
      { item: "資本金", debit: "", credit: "1,200,000" },
      { item: "繰越利益剰余金", debit: "", credit: "364,000" },
      { item: "売上", debit: "", credit: "2,400,000" },
      { item: "仕入", debit: "1,350,000", credit: "" },
      { item: "給料及び諸経費", debit: "430,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品の帳簿棚卸高は 240,000円（400個・@600円）、実地棚卸数量は 380個、正味売却価額は @550円 であった（棚卸減耗損・商品評価損は売上原価に算入する）。",
      "2. 外貨建売掛金 2,000ドル（帳簿価額 284,000円）を決算日レート 1ドル＝146円 で換算替えする。",
      "3. 備品について200%定率法（耐用年数 5年、償却率 0.400）により減価償却を行う。",
      "4. 商品評価損は税務上損金不算入となるため、実効税率 30% で税効果会計を適用する。",
      "5. 法人税、住民税及び事業税 160,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2400000, rowType: "normal" },
      { label: "Ⅱ 売上原価（減耗損・評価損含む）", val: { ans: 1341000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1059000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: { ans: 670000 }, rowType: "normal" },
      { label: "営業利益", val: { ans: 389000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（為替差益）", val: { ans: 8000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 397000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 160000, rowType: "normal" },
      { label: "法人税等調整額（△は貸方）", val: { ans: -5700 }, rowType: "normal" },
      { label: "当期純利益", val: { ans: 242700 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 720000, rowType: "normal" },
      { label: "売掛金", val: { ans: 592000 }, rowType: "normal" },
      { label: "商品", val: { ans: 209000 }, rowType: "normal" },
      { label: "備品（累計額 640,000円 控除後純額）", val: { ans: 360000 }, rowType: "normal" },
      { label: "繰延税金資産", val: { ans: 5700 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1886700 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 320000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 160000 }, rowType: "normal" },
      { label: "資本金", val: 1200000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 606700 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2286700 }, rowType: "total" }
    ],
    explanation: "・棚卸減耗損＝20個×@600＝12,000円、商品評価損＝380個×(@600－@550)＝19,000円。売上原価＝200,000＋1,350,000－240,000＋12,000＋19,000＝1,341,000円。\n・減価償却費＝(1,000,000－400,000)×0.4＝240,000円。販管費＝430,000＋240,000＝670,000円。\n・税効果＝商品評価損 19,000×30%＝5,700円（繰延税金資産）。"
  },
  {
    id: 2307,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（リース取引・保証債務・引当金）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全14枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "850,000", credit: "" },
      { item: "受取手形及び売掛金", debit: "500,000", credit: "" },
      { item: "繰越商品", debit: "140,000", credit: "" },
      { item: "リース資産（所有権移転外・当期首契約・利子抜き法）", debit: "900,000", credit: "" },
      { item: "買掛金", debit: "", credit: "280,000" },
      { item: "リース債務（当期首計上額）", debit: "", credit: "900,000" },
      { item: "保証債務", debit: "", credit: "6,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "314,000" },
      { item: "売上", debit: "", credit: "2,500,000" },
      { item: "仕入", debit: "1,400,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "890,000", credit: "" },
      { item: "支払リース料（第1回年額支払分）", debit: "320,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 160,000円 である。",
      "2. リース取引（期間3年、年1回後払い、実効利子率 4.0%）について、当期末に支払った 320,000円（仮に支払リース料で処理済）を利息法により正しく振り替えるとともに、リース資産を定額法（残存価額ゼロ）で減価償却する。",
      "3. 割引手形のうち 400,000円 が決済期日を迎え無事決済されたため、対応する保証債務 4,000円 を取り崩す。",
      "4. 法人税、住民税及び事業税 120,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2500000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1380000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1120000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（リース償却費含む）", val: { ans: 1190000 }, rowType: "normal" },
      { label: "営業損失（△を付与）", val: { ans: -70000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（保証債務取崩益）", val: { ans: 4000 }, rowType: "normal" },
      { label: "Ⅴ 営業外費用（リース支払利息）", val: { ans: 36000 }, rowType: "normal" },
      { label: "税引前当期純損失（△を付与）", val: { ans: -102000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 120000, rowType: "normal" },
      { label: "当期純損失（△を付与）", val: { ans: -222000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 850000, rowType: "normal" },
      { label: "受取手形及び売掛金", val: 500000, rowType: "normal" },
      { label: "商品", val: { ans: 160000 }, rowType: "normal" },
      { label: "リース資産（減価償却累計額控除後純額）", val: { ans: 600000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2110000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 280000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 120000 }, rowType: "normal" },
      { label: "保証債務", val: { ans: 2000 }, rowType: "normal" },
      { label: "リース債務（期末残高）", val: { ans: 616000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 92000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2110000 }, rowType: "total" }
    ],
    explanation: "・リース支払利息＝900,000×4%＝36,000円、元本返済＝320,000－36,000＝284,000円 → 期末リース債務＝900,000－284,000＝616,000円。\n・リース資産償却＝900,000÷3年＝300,000円（期末純額 600,000円）。\n・保証債務取崩：保証債務 4,000 / 保証債務取崩益 4,000。"
  },
  {
    id: 2308,
    type: "financial_statements",
    category: "本支店合併財務諸表（未達取引・内部利益率・減価償却）",
    prompt: "次の【本店および支店の決算整理前残高試算表】と【決算整理・本支店合併事項】にもとづき、合併損益計算書および合併貸借対照表の空欄（全14枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金（本店500,000／支店200,000）", debit: "700,000", credit: "" },
      { item: "売掛金（本店400,000／支店200,000）", debit: "600,000", credit: "" },
      { item: "繰越商品（本店120,000／支店55,000※内部利益5,000含む）", debit: "175,000", credit: "" },
      { item: "支店（本店帳簿）", debit: "300,000", credit: "" },
      { item: "備品（本店600,000／支店300,000）", debit: "900,000", credit: "" },
      { item: "備品減価償却累計額", debit: "", credit: "270,000" },
      { item: "買掛金（本店250,000／支店150,000）", debit: "", credit: "400,000" },
      { item: "本店（支店帳簿）", debit: "", credit: "260,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "345,000" },
      { item: "売上（本店1,800,000／支店900,000）", debit: "", credit: "2,700,000" },
      { item: "支店へ売上（本店）／本店より仕入（支店）", debit: "400,000", credit: "400,000" },
      { item: "仕入（本店1,100,000／支店300,000）", debit: "1,400,000", credit: "" },
      { item: "販売費及び一般管理費（本店300,000／支店200,000）", debit: "500,000", credit: "" }
    ],
    adjustments: [
      "1. 未達取引：本店が支店に送付した現金 40,000円 が支店に未達であった。",
      "2. 本店は支店へ商品を発送する際、原価に 10% の利益を付加している。",
      "3. 期末商品棚卸高：本店 140,000円、支店 66,000円（全額本店より仕入れた商品）。",
      "4. 備品について定額法（耐用年数 10年、残存価額 10%）により減価償却を行う。",
      "5. 法人税、住民税及び事業税 240,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2700000, rowType: "normal" },
      { label: "Ⅱ 売上原価（内部利益調整後）", val: { ans: 1370000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1330000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（減価償却費含む）", val: { ans: 581000 }, rowType: "normal" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 749000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 240000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 509000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金（未達現金加算後）", val: { ans: 740000 }, rowType: "normal" },
      { label: "売掛金", val: 600000, rowType: "normal" },
      { label: "商品（内部利益控除後）", val: { ans: 200000 }, rowType: "normal" },
      { label: "備品（累計額 351,000円 控除後純額）", val: { ans: 549000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2089000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 400000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 240000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 854000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2494000 }, rowType: "total" }
    ],
    explanation: "・未達現金 40,000円 を加算し、合併現金及び預金は 740,000円。\n・期末内部利益＝66,000 － (66,000÷1.1) ＝ 6,000円。期末商品＝140,000＋66,000－6,000＝200,000円。\n・期首商品（内部利益控除後）＝175,000－5,000＝170,000円 → 売上原価＝170,000＋1,400,000－200,000＝1,370,000円。\n・減価償却費＝900,000×0.9÷10年＝81,000円。"
  },
  {
    id: 2309,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（有価証券・不渡手形・賞与引当金）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全14枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "680,000", credit: "" },
      { item: "受取手形及び売掛金", debit: "550,000", credit: "" },
      { item: "不渡手形", debit: "50,000", credit: "" },
      { item: "貸倒引当金", debit: "", credit: "10,000" },
      { item: "繰越商品", debit: "180,000", credit: "" },
      { item: "その他有価証券（取得原価 400,000円）", debit: "400,000", credit: "" },
      { item: "買掛金", debit: "", credit: "310,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "290,000" },
      { item: "売上", debit: "", credit: "2,300,000" },
      { item: "仕入", debit: "1,500,000", credit: "" },
      { item: "給料及び諸経費", debit: "550,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 210,000円 である。",
      "2. 不渡手形 50,000円 について 40%（20,000円）の貸倒引当金を設定し、通常の受取手形及び売掛金 550,000円 に対して 2% の貸倒引当金を差額補充法で設定する。",
      "3. その他有価証券の期末時価は 460,000円 である（全部純資産直入法・実効税率 30%）。",
      "4. 翌期支給賞与の当期負担分 120,000円 について賞与引当金を設定する。",
      "5. 法人税、住民税及び事業税 60,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2300000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1470000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 830000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（貸倒・賞与引当繰入含む）", val: { ans: 691000 }, rowType: "normal" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 139000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 60000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 79000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 680000, rowType: "normal" },
      { label: "受取手形及び売掛金（純額）", val: { ans: 539000 }, rowType: "normal" },
      { label: "不渡手形（破産更生債権等・純額）", val: { ans: 30000 }, rowType: "normal" },
      { label: "商品", val: { ans: 210000 }, rowType: "normal" },
      { label: "投資有価証券", val: { ans: 460000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1919000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 310000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 60000 }, rowType: "normal" },
      { label: "賞与引当金", val: { ans: 120000 }, rowType: "normal" },
      { label: "繰延税金負債", val: { ans: 18000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 369000 }, rowType: "normal" },
      { label: "その他有価証券評価差額金", val: { ans: 42000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1919000 }, rowType: "total" }
    ],
    explanation: "・貸倒引当金必要額＝不渡手形(50,000×40%＝20,000)＋通常債権(550,000×2%＝11,000)＝31,000円。繰入額＝31,000－10,000＝21,000円。\n・販管費＝550,000＋貸倒繰入21,000＋賞与繰入120,000＝691,000円。\n・その他有価証券差益 60,000円 → 70%（42,000円）が評価差額金、30%（18,000円）が繰延税金負債。"
  },
  {
    id: 2310,
    type: "financial_statements",
    category: "製造業の損益計算書・貸借対照表（原価差異賦課・退職給付・税効果）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全14枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "700,000", credit: "" },
      { item: "売掛金", debit: "480,000", credit: "" },
      { item: "製品（期首）", debit: "150,000", credit: "" },
      { item: "仕掛品（期末）", debit: "95,000", credit: "" },
      { item: "材料（期末）", debit: "65,000", credit: "" },
      { item: "機械装置", debit: "2,400,000", credit: "" },
      { item: "機械装置減価償却累計額", debit: "", credit: "960,000" },
      { item: "買掛金", debit: "", credit: "330,000" },
      { item: "退職給付引当金", debit: "", credit: "250,000" },
      { item: "資本金", debit: "", credit: "1,200,000" },
      { item: "繰越利益剰余金", debit: "", credit: "420,000" },
      { item: "売上", debit: "", credit: "3,000,000" },
      { item: "当期製品製造原価（標準原価）", debit: "1,800,000", credit: "" },
      { item: "原価差異（不利差異：借方残高）", debit: "30,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "440,000", credit: "" }
    ],
    adjustments: [
      "1. 期末製品棚卸高（標準原価）は 170,000円 である。",
      "2. 原価差異 30,000円 はすべて売上原価に賦課する。",
      "3. 退職給付費用 50,000円 を販売費及び一般管理費に追加計上する（税務上損金不算入のため実効税率 30% で税効果会計を適用）。",
      "4. 法人税、住民税及び事業税 200,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 3000000, rowType: "normal" },
      { label: "Ⅱ 売上原価（原価差異賦課後）", val: { ans: 1810000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1190000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: { ans: 490000 }, rowType: "normal" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 700000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 200000, rowType: "normal" },
      { label: "法人税等調整額（△は貸方）", val: { ans: -15000 }, rowType: "normal" },
      { label: "当期純利益", val: { ans: 515000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 700000, rowType: "normal" },
      { label: "売掛金", val: 480000, rowType: "normal" },
      { label: "棚卸資産（製品・仕掛品・材料合計）", val: { ans: 330000 }, rowType: "normal" },
      { label: "機械装置（純額）", val: { ans: 1440000 }, rowType: "normal" },
      { label: "繰延税金資産", val: { ans: 15000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2965000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 330000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 200000 }, rowType: "normal" },
      { label: "退職給付引当金", val: { ans: 300000 }, rowType: "normal" },
      { label: "資本金", val: 1200000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 935000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2965000 }, rowType: "total" }
    ],
    explanation: "・売上原価 ＝ 期首製品150,000 ＋ 製造原価1,800,000 － 期末製品170,000 ＋ 原価差異30,000 ＝ 1,810,000円。\n・販管費 ＝ 440,000 ＋ 退職給付50,000 ＝ 490,000円。\n・税効果 ＝ 50,000 × 30% ＝ 15,000円。\n・棚卸資産 ＝ 製品170,000 ＋ 仕掛品95,000 ＋ 材料65,000 ＝ 330,000円。"
  },
  {
    id: 2311,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（自己株式・配当・資本的支出・消費税）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全14枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "800,000", credit: "" },
      { item: "売掛金", debit: "450,000", credit: "" },
      { item: "繰越商品", debit: "130,000", credit: "" },
      { item: "建物", debit: "2,000,000", credit: "" },
      { item: "建物減価償却累計額", debit: "", credit: "500,000" },
      { item: "仮払消費税", debit: "120,000", credit: "" },
      { item: "買掛金", debit: "", credit: "290,000" },
      { item: "仮受消費税", debit: "", credit: "210,000" },
      { item: "資本金", debit: "", credit: "1,200,000" },
      { item: "その他資本剰余金", debit: "", credit: "150,000" },
      { item: "繰越利益剰余金", debit: "", credit: "450,000" },
      { item: "自己株式", debit: "100,000", credit: "" },
      { item: "売上", debit: "", credit: "2,200,000" },
      { item: "仕入", debit: "1,150,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "250,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 150,000円 である。",
      "2. 建物について定額法（耐用年数 20年、残存価額ゼロ）により減価償却を行う。",
      "3. 消費税（税抜方式）の仮受消費税と仮払消費税を相殺し、未払消費税を計上する。",
      "4. 法人税、住民税及び事業税 220,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2200000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1130000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1070000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（減価償却費含む）", val: { ans: 350000 }, rowType: "normal" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 720000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 220000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 500000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 800000, rowType: "normal" },
      { label: "売掛金", val: 450000, rowType: "normal" },
      { label: "商品", val: { ans: 150000 }, rowType: "normal" },
      { label: "建物（純額）", val: { ans: 1400000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2800000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 290000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 220000 }, rowType: "normal" },
      { label: "未払消費税", val: { ans: 90000 }, rowType: "normal" },
      { label: "資本金", val: 1200000, rowType: "normal" },
      { label: "その他資本剰余金", val: 150000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 950000 }, rowType: "normal" },
      { label: "自己株式（△を付与）", val: { ans: -100000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2800000 }, rowType: "total" }
    ],
    explanation: "・消費税：仮受210,000 － 仮払120,000 ＝ 未払消費税 90,000円。\n・自己株式は純資産の部の末尾に控除項目（－100,000円）として表示します。"
  },
  {
    id: 2312,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（割賦購入・電子記録債権・無形固定資産）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全14枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "620,000", credit: "" },
      { item: "電子記録債権", debit: "380,000", credit: "" },
      { item: "繰越商品", debit: "110,000", credit: "" },
      { item: "前払費用（割賦利息相当額・3年均等配分）", debit: "90,000", credit: "" },
      { item: "車両運搬具（割賦購入・現金販売価額）", debit: "1,200,000", credit: "" },
      { item: "特許権（当期首取得・償却期間 5年）", debit: "400,000", credit: "" },
      { item: "未払金（割賦未払金・3年均等払い）", debit: "", credit: "900,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "350,000" },
      { item: "売上", debit: "", credit: "2,000,000" },
      { item: "仕入", debit: "1,100,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "350,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 140,000円 である。",
      "2. 車両運搬具（当期首取得）について定額法（耐用年数 6年、残存価額ゼロ）で減価償却を行うとともに、割賦利息（前払費用 90,000円）の当期分（1年分）を支払利息に振り替える。",
      "3. 特許権について定額法（5年・直接法）により償却を行う（特許権償却は販管費とする）。",
      "4. 法人税、住民税及び事業税 110,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2000000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1070000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 930000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（減価償却・特許権償却含む）", val: { ans: 630000 }, rowType: "normal" },
      { label: "営業利益", val: { ans: 300000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外費用（支払利息）", val: { ans: 30000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 270000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 110000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 160000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 620000, rowType: "normal" },
      { label: "電子記録債権", val: 380000, rowType: "normal" },
      { label: "商品", val: { ans: 140000 }, rowType: "normal" },
      { label: "前払費用（長期前払費用含む期末残高）", val: { ans: 60000 }, rowType: "normal" },
      { label: "車両運搬具（純額）", val: { ans: 1000000 }, rowType: "normal" },
      { label: "特許権", val: { ans: 320000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2520000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "未払金", val: 900000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 110000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 510000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2520000 }, rowType: "total" }
    ],
    explanation: "・車両減価償却＝1,200,000÷6年＝200,000円、特許権償却＝400,000÷5年＝80,000円。販管費＝350,000＋200,000＋80,000＝630,000円。\n・割賦支払利息＝90,000÷3年＝30,000円（期末前払費用 60,000円）。"
  },
  {
    id: 2313,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（役務収益・役務原価・有価証券償却原価）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全13枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "750,000", credit: "" },
      { item: "売掛金", debit: "420,000", credit: "" },
      { item: "仕掛品（未完了コンサル案件原価）", debit: "180,000", credit: "" },
      { item: "満期保有目的債券（額面600,000円・4年・当期首取得）", debit: "580,000", credit: "" },
      { item: "買掛金", debit: "", credit: "210,000" },
      { item: "前受金", debit: "", credit: "150,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "270,000" },
      { item: "役務収益", debit: "", credit: "1,900,000" },
      { item: "役務原価", debit: "1,100,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "500,000", credit: "" }
    ],
    adjustments: [
      "1. 当期末に完了したコンサルティング案件（報酬 300,000円：うち前受金 150,000円充当・残額掛け）および対応する仕掛品原価 120,000円 を収益・原価に計上する。",
      "2. 満期保有目的債券について償却原価法（定額法・当期首取得より1年経過）を適用する。",
      "3. 法人税、住民税及び事業税 140,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 役務収益", val: { ans: 2200000 }, rowType: "normal" },
      { label: "Ⅱ 役務原価", val: { ans: 1220000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 980000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: 500000, rowType: "normal" },
      { label: "営業利益", val: { ans: 480000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（有価証券利息）", val: { ans: 5000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 485000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 140000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 345000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 750000, rowType: "normal" },
      { label: "売掛金", val: { ans: 570000 }, rowType: "normal" },
      { label: "仕掛品（期末残高）", val: { ans: 60000 }, rowType: "normal" },
      { label: "投資有価証券（満期保有目的債券）", val: { ans: 585000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1965000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 210000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 140000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 615000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1965000 }, rowType: "total" }
    ],
    explanation: "・役務収益＝1,900,000＋300,000＝2,200,000円、売掛金＝420,000＋150,000＝570,000円（前受金はゼロ）。\n・役務原価＝1,100,000＋120,000＝1,220,000円、期末仕掛品＝180,000－120,000＝60,000円。\n・償却原価法＝(600,000－580,000)÷4年＝5,000円（投資有価証券 585,000円）。"
  },
  {
    id: 2314,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（固定資産売却・火災未決算・保険差益）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全13枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "920,000", credit: "" },
      { item: "売掛金", debit: "480,000", credit: "" },
      { item: "繰越商品", debit: "150,000", credit: "" },
      { item: "火災未決算（焼失倉庫簿価）", debit: "600,000", credit: "" },
      { item: "備品", debit: "500,000", credit: "" },
      { item: "備品減価償却累計額", debit: "", credit: "200,000" },
      { item: "買掛金", debit: "", credit: "350,000" },
      { item: "資本金", debit: "", credit: "1,100,000" },
      { item: "繰越利益剰余金", debit: "", credit: "300,000" },
      { item: "売上", debit: "", credit: "2,400,000" },
      { item: "仕入", debit: "1,300,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "400,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 170,000円 である。",
      "2. 火災未決算 600,000円 について、保険会社より保険金 720,000円 を支払う旨の通知を受けた（未収入金処理）。",
      "3. 備品について定額法（耐用年数 5年、残存価額ゼロ）により減価償却を行う。",
      "4. 法人税、住民税及び事業税 210,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2400000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1280000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1120000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（減価償却費含む）", val: { ans: 500000 }, rowType: "normal" },
      { label: "営業利益", val: { ans: 620000 }, rowType: "subtotal" },
      { label: "Ⅳ 特別利益（保険差益）", val: { ans: 120000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 740000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 210000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 530000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 920000, rowType: "normal" },
      { label: "売掛金", val: 480000, rowType: "normal" },
      { label: "未収入金（保険金）", val: { ans: 720000 }, rowType: "normal" },
      { label: "商品", val: { ans: 170000 }, rowType: "normal" },
      { label: "備品（純額）", val: { ans: 200000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2490000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 350000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 210000 }, rowType: "normal" },
      { label: "資本金", val: 1100000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 830000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2490000 }, rowType: "total" }
    ],
    explanation: "・保険差益＝保険金 720,000 － 火災未決算 600,000 ＝ 120,000円（特別利益）。\n・備品減価償却費＝500,000÷5年＝100,000円（期末純額 200,000円）。"
  },
  {
    id: 2315,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（銀行勘定調整・外貨・貸倒・税効果）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全14枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "600,000", credit: "" },
      { item: "売掛金", debit: "500,000", credit: "" },
      { item: "繰越商品", debit: "140,000", credit: "" },
      { item: "売買目的有価証券", debit: "350,000", credit: "" },
      { item: "買掛金（うち1,000ドルは発生時@145円）", debit: "", credit: "345,000" },
      { item: "資本金", debit: "", credit: "800,000" },
      { item: "繰越利益剰余金", debit: "", credit: "245,000" },
      { item: "売上", debit: "", credit: "2,100,000" },
      { item: "仕入", debit: "1,250,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "650,000", credit: "" }
    ],
    adjustments: [
      "1. 銀行勘定調整の結果、得意先からの売掛金振込 50,000円 が未通知であったことが判明した。",
      "2. 期末商品棚卸高は 160,000円 である。",
      "3. 修正後の売掛金期末残高に対し 2% の貸倒引当金を設定する。",
      "4. 売買目的有価証券の期末時価は 330,000円 である。",
      "5. 外貨建買掛金 1,000ドル（帳簿価額 145,000円）を決算日レート 1ドル＝140円 で換算替えする。",
      "6. 法人税、住民税及び事業税 70,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2100000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1230000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 870000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（貸倒引当金繰入含む）", val: { ans: 659000 }, rowType: "normal" },
      { label: "営業利益", val: { ans: 211000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（為替差益）", val: { ans: 5000 }, rowType: "normal" },
      { label: "Ⅴ 営業外費用（有価証券評価損）", val: { ans: 20000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 196000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 70000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 126000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: { ans: 650000 }, rowType: "normal" },
      { label: "売掛金（貸倒引当金控除後純額）", val: { ans: 441000 }, rowType: "normal" },
      { label: "有価証券", val: { ans: 330000 }, rowType: "normal" },
      { label: "商品", val: { ans: 160000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1581000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: { ans: 340000 }, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 70000 }, rowType: "normal" },
      { label: "資本金", val: 800000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 371000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1581000 }, rowType: "total" }
    ],
    explanation: "・未通知振込処理：現金及び預金 650,000円、売掛金 450,000円 → 貸倒引当金 450,000×2%＝9,000円（純額 441,000円）。\n・外貨買掛金：円高により 1,000ドル×5円＝5,000円 の為替差益（買掛金 340,000円）。"
  },
  {
    id: 2316,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（返品権付き販売・クレジット売掛金・減価償却）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全13枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "780,000", credit: "" },
      { item: "クレジット売掛金", debit: "420,000", credit: "" },
      { item: "繰越商品", debit: "120,000", credit: "" },
      { item: "建物", debit: "1,800,000", credit: "" },
      { item: "建物減価償却累計額", debit: "", credit: "450,000" },
      { item: "買掛金", debit: "", credit: "270,000" },
      { item: "資本金", debit: "", credit: "1,100,000" },
      { item: "繰越利益剰余金", debit: "", credit: "300,000" },
      { item: "売上（うち返品見込額 30,000円含む）", debit: "", credit: "2,200,000" },
      { item: "仕入", debit: "1,100,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "100,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高（実地）は 140,000円 である。",
      "2. 売上に含まれる返品見込額 30,000円（原価 18,000円）について、返品権付き販売の決算整理（返金負債・返品資産の計上）を行う。",
      "3. 建物について定額法（耐用年数 20年、残存価額 10%）により減価償却を行う。",
      "4. 法人税、住民税及び事業税 260,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: { ans: 2170000 }, rowType: "normal" },
      { label: "Ⅱ 売上原価（返品資産控除後）", val: { ans: 1062000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1108000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（減価償却費含む）", val: { ans: 181000 }, rowType: "normal" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 927000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 260000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 667000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 780000, rowType: "normal" },
      { label: "クレジット売掛金", val: 420000, rowType: "normal" },
      { label: "商品", val: { ans: 140000 }, rowType: "normal" },
      { label: "返品資産", val: { ans: 18000 }, rowType: "normal" },
      { label: "建物（純額）", val: { ans: 1269000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2627000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 270000, rowType: "normal" },
      { label: "返金負債", val: { ans: 30000 }, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 260000 }, rowType: "normal" },
      { label: "資本金", val: 1100000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 967000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2627000 }, rowType: "total" }
    ],
    explanation: "・売上高＝2,200,000－返金負債30,000＝2,170,000円。\n・売上原価＝120,000＋1,100,000－140,000－返品資産18,000＝1,062,000円。\n・建物減価償却＝1,800,000×0.9÷20年＝81,000円。"
  },
  {
    id: 2317,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（工事契約・原価比例法・契約資産）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全12枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "900,000", credit: "" },
      { item: "完成工事未収入金（売掛金）", debit: "400,000", credit: "" },
      { item: "未成工事支出金（当期発生工事原価）", debit: "1,200,000", credit: "" },
      { item: "工事未払金（買掛金）", debit: "", credit: "300,000" },
      { item: "資本金", debit: "", credit: "1,200,000" },
      { item: "繰越利益剰余金", debit: "", credit: "400,000" },
      { item: "販売費及び一般管理費", debit: "200,000", credit: "" },
      { item: "仮払法人税等", debit: "80,000", credit: "" }
    ],
    adjustments: [
      "1. 当期に着工した請負工事（請負金額 4,000,000円、見積総原価 3,000,000円）について、原価比例法により完成工事高および完成工事原価を計上する（相手勘定は契約資産）。",
      "2. 法人税、住民税及び事業税の年税額は 100,000円 と確定した。"
    ],
    plRows: [
      { label: "Ⅰ 完成工事高", val: { ans: 1600000 }, rowType: "normal" },
      { label: "Ⅱ 完成工事原価", val: { ans: 1200000 }, rowType: "normal" },
      { label: "完成工事総利益", val: { ans: 400000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: 200000, rowType: "normal" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 200000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 100000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 100000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 900000, rowType: "normal" },
      { label: "完成工事未収入金", val: 400000, rowType: "normal" },
      { label: "契約資産", val: { ans: 1600000 }, rowType: "normal" },
      { label: "未成工事支出金", val: { ans: 0 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 2900000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "工事未払金", val: 300000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 20000 }, rowType: "normal" },
      { label: "資本金", val: 1200000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 500000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2020000 }, rowType: "total" }
    ],
    explanation: "・進捗度＝1,200,000÷3,000,000＝40% → 完成工事高＝4,000,000×40%＝1,600,000円（契約資産）。未成工事支出金 1,200,000円 は全額完成工事原価へ振り替えます。"
  },
  {
    id: 2318,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（有価証券評価損・固定資産売却益・賞与引当金）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全13枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "850,000", credit: "" },
      { item: "売掛金", debit: "450,000", credit: "" },
      { item: "繰越商品", debit: "160,000", credit: "" },
      { item: "売買目的有価証券", debit: "500,000", credit: "" },
      { item: "買掛金", debit: "", credit: "320,000" },
      { item: "賞与引当金", debit: "", credit: "100,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "340,000" },
      { item: "売上", debit: "", credit: "2,500,000" },
      { item: "固定資産売却益", debit: "", credit: "80,000" },
      { item: "仕入", debit: "1,450,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "430,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 190,000円 である。",
      "2. 売買目的有価証券の期末時価は 460,000円 である。",
      "3. 賞与引当金の期末必要額は 180,000円 である（差額補充法）。",
      "4. 法人税、住民税及び事業税 200,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2500000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1420000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1080000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（賞与引当金繰入含む）", val: { ans: 510000 }, rowType: "normal" },
      { label: "営業利益", val: { ans: 570000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外費用（有価証券評価損）", val: { ans: 40000 }, rowType: "normal" },
      { label: "Ⅴ 特別利益（固定資産売却益）", val: 80000, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 610000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 200000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 410000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 850000, rowType: "normal" },
      { label: "売掛金", val: 450000, rowType: "normal" },
      { label: "有価証券", val: { ans: 460000 }, rowType: "normal" },
      { label: "商品", val: { ans: 190000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1950000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 320000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 200000 }, rowType: "normal" },
      { label: "賞与引当金", val: { ans: 180000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 750000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2450000 }, rowType: "total" }
    ],
    explanation: "・賞与引当金繰入＝180,000－100,000＝80,000円（販管費 510,000円）。\n・有価証券評価損＝500,000－460,000＝40,000円（営業外費用）。"
  },
  {
    id: 2319,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（満期保有債券・その他有価証券評価損・税効果）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全13枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "700,000", credit: "" },
      { item: "売掛金", debit: "400,000", credit: "" },
      { item: "繰越商品", debit: "150,000", credit: "" },
      { item: "その他有価証券（取得原価 500,000円）", debit: "500,000", credit: "" },
      { item: "買掛金", debit: "", credit: "250,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "300,000" },
      { item: "売上", debit: "", credit: "2,000,000" },
      { item: "仕入", debit: "1,200,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "600,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 180,000円 である。",
      "2. その他有価証券の期末時価は 420,000円 である（全部純資産直入法・実効税率 30%）。",
      "3. 法人税、住民税及び事業税 70,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2000000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1170000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 830000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: 600000, rowType: "normal" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 230000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 70000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 160000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 700000, rowType: "normal" },
      { label: "売掛金", val: 400000, rowType: "normal" },
      { label: "商品", val: { ans: 180000 }, rowType: "normal" },
      { label: "投資有価証券", val: { ans: 420000 }, rowType: "normal" },
      { label: "繰延税金資産", val: { ans: 24000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1724000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 250000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 70000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 460000 }, rowType: "normal" },
      { label: "その他有価証券評価差額金（△を付与）", val: { ans: -56000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1724000 }, rowType: "total" }
    ],
    explanation: "・その他有価証券評価差損 80,000円（500,000－420,000）の30%（24,000円）が繰延税金資産、70%（－56,000円）が純資産のその他有価証券評価差額金となります。"
  },
  {
    id: 2320,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（特許権償却・製品保証引当金・圧縮記帳）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全13枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "800,000", credit: "" },
      { item: "売掛金", debit: "500,000", credit: "" },
      { item: "繰越商品", debit: "140,000", credit: "" },
      { item: "特許権（当期首取得・償却期間 10年）", debit: "500,000", credit: "" },
      { item: "買掛金", debit: "", credit: "300,000" },
      { item: "資本金", debit: "", credit: "1,100,000" },
      { item: "繰越利益剰余金", debit: "", credit: "240,000" },
      { item: "売上", debit: "", credit: "2,400,000" },
      { item: "仕入", debit: "1,400,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "700,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 160,000円 である。",
      "2. 特許権について定額法（10年・直接法）により償却を行う。",
      "3. 当期の売上高に対し 1% の製品保証引当金を設定する（販管費処理）。",
      "4. 法人税、住民税及び事業税 80,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2400000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1380000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1020000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（特許権償却・保証引当繰入含む）", val: { ans: 774000 }, rowType: "normal" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 246000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 80000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 166000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 800000, rowType: "normal" },
      { label: "売掛金", val: 500000, rowType: "normal" },
      { label: "商品", val: { ans: 160000 }, rowType: "normal" },
      { label: "特許権", val: { ans: 450000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1910000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 300000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 80000 }, rowType: "normal" },
      { label: "製品保証引当金", val: { ans: 24000 }, rowType: "normal" },
      { label: "資本金", val: 1100000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 406000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1910000 }, rowType: "total" }
    ],
    explanation: "・特許権償却＝500,000÷10年＝50,000円、製品保証引当金繰入＝2,400,000×1%＝24,000円 → 販管費＝700,000＋50,000＋24,000＝774,000円。"
  },
  {
    id: 2321,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（準備金組入れ・減価償却・貸倒引当金）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全12枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "720,000", credit: "" },
      { item: "売掛金", debit: "400,000", credit: "" },
      { item: "貸倒引当金", debit: "", credit: "12,000" },
      { item: "繰越商品", debit: "130,000", credit: "" },
      { item: "備品", debit: "600,000", credit: "" },
      { item: "備品減価償却累計額", debit: "", credit: "240,000" },
      { item: "買掛金", debit: "", credit: "248,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "250,000" },
      { item: "売上", debit: "", credit: "1,900,000" },
      { item: "仕入", debit: "1,150,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "650,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 150,000円 である。",
      "2. 売掛金の期末残高に対し 2% の貸倒引当金を差額補充法で設定する（戻入益は営業外収益とする）。",
      "3. 備品について定額法（耐用年数 5年、残存価額ゼロ）により減価償却を行う。",
      "4. 法人税、住民税及び事業税 40,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 1900000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1130000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 770000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（減価償却費含む）", val: { ans: 770000 }, rowType: "normal" },
      { label: "営業利益", val: { ans: 0 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（貸倒引当金戻入）", val: { ans: 4000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 4000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 40000, rowType: "normal" },
      { label: "当期純損失（△を付与）", val: { ans: -36000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 720000, rowType: "normal" },
      { label: "売掛金（純額）", val: { ans: 392000 }, rowType: "normal" },
      { label: "商品", val: { ans: 150000 }, rowType: "normal" },
      { label: "備品（純額）", val: { ans: 240000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1502000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 248000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 40000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 214000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1502000 }, rowType: "total" }
    ],
    explanation: "・貸倒引当金必要額＝400,000×2%＝8,000円。決算整理前残高 12,000円 との差額 4,000円 は「貸倒引当金戻入（営業外収益）」となります。"
  },
  {
    id: 2322,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（満期保有債券・外貨売掛金・為替予約）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全12枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "820,000", credit: "" },
      { item: "売掛金（うち3,000ドルは@140円で為替予約振当済）", debit: "620,000", credit: "" },
      { item: "繰越商品", debit: "150,000", credit: "" },
      { item: "買掛金", debit: "", credit: "290,000" },
      { item: "資本金", debit: "", credit: "900,000" },
      { item: "繰越利益剰余金", debit: "", credit: "250,000" },
      { item: "売上", debit: "", credit: "2,100,000" },
      { item: "仕入", debit: "1,300,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "650,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 170,000円 である。",
      "2. 外貨建売掛金 3,000ドル はすでに @140円 で為替予約が締結され振当処理済みである（決算日直物レートは @148円）。",
      "3. 法人税、住民税及び事業税 60,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2100000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1280000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 820000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費", val: 650000, rowType: "normal" },
      { label: "営業利益", val: { ans: 170000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（為替差益）", val: { ans: 0 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 170000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 60000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 110000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 820000, rowType: "normal" },
      { label: "売掛金", val: { ans: 620000 }, rowType: "normal" },
      { label: "商品", val: { ans: 170000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1610000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 290000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 60000 }, rowType: "normal" },
      { label: "資本金", val: 900000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 360000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1610000 }, rowType: "total" }
    ],
    explanation: "為替予約を締結して振当処理済みの外貨建売掛金はすでに円貨額が確定しているため、決算日の直物レートによる換算替えは行いません。"
  },
  {
    id: 2323,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（200%定率法・減価償却累計額・法人税）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全12枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "760,000", credit: "" },
      { item: "売掛金", debit: "440,000", credit: "" },
      { item: "繰越商品", debit: "160,000", credit: "" },
      { item: "機械装置", debit: "1,500,000", credit: "" },
      { item: "機械装置減価償却累計額", debit: "", credit: "600,000" },
      { item: "買掛金", debit: "", credit: "310,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "250,000" },
      { item: "売上", debit: "", credit: "2,200,000" },
      { item: "仕入", debit: "1,150,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "350,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 180,000円 である。",
      "2. 機械装置について200%定率法（耐用年数 5年、償却率 0.400）により減価償却を行う。",
      "3. 法人税、住民税及び事業税 120,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2200000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1130000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1070000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（減価償却費含む）", val: { ans: 710000 }, rowType: "normal" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 360000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 120000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 240000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 760000, rowType: "normal" },
      { label: "売掛金", val: 440000, rowType: "normal" },
      { label: "商品", val: { ans: 180000 }, rowType: "normal" },
      { label: "機械装置（累計額 960,000円 控除後純額）", val: { ans: 540000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 1920000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 310000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 120000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 490000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1920000 }, rowType: "total" }
    ],
    explanation: "・200%定率法償却費＝(1,500,000－600,000)×0.400＝360,000円（期末累計額 960,000円、期末純額 540,000円）。"
  },
  {
    id: 2324,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（電子記録債務・未払費用・有価証券利息）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全12枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "800,000", credit: "" },
      { item: "売掛金", debit: "480,000", credit: "" },
      { item: "繰越商品", debit: "150,000", credit: "" },
      { item: "満期保有目的債券（額面400,000円・年利率1.5%・利払日3月末）", debit: "400,000", credit: "" },
      { item: "電子記録債務", debit: "", credit: "330,000" },
      { item: "資本金", debit: "", credit: "1,000,000" },
      { item: "繰越利益剰余金", debit: "", credit: "250,000" },
      { item: "売上", debit: "", credit: "2,100,000" },
      { item: "仕入", debit: "1,300,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "550,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 180,000円 である。",
      "2. 満期保有目的債券の当期分クーポン利息（年利率 1.5%）が未収であるため計上する。",
      "3. 給料の未払分 30,000円 を計上する。",
      "4. 法人税、住民税及び事業税 80,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2100000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1270000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 830000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（未払給料含む）", val: { ans: 580000 }, rowType: "normal" },
      { label: "営業利益", val: { ans: 250000 }, rowType: "subtotal" },
      { label: "Ⅳ 営業外収益（有価証券利息）", val: { ans: 6000 }, rowType: "normal" },
      { label: "税引前当期純利益", val: { ans: 256000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 80000, rowType: "normal" },
      { label: "当期純利益", val: { ans: 176000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 800000, rowType: "normal" },
      { label: "売掛金", val: 480000, rowType: "normal" },
      { label: "未収収益（未収有価証券利息）", val: { ans: 6000 }, rowType: "normal" },
      { label: "商品", val: { ans: 180000 }, rowType: "normal" },
      { label: "投資有価証券", val: 400000, rowType: "normal" },
      { label: "資産合計", val: { ans: 1866000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "電子記録債務", val: 330000, rowType: "normal" },
      { label: "未払費用（未払給料）", val: { ans: 30000 }, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 80000 }, rowType: "normal" },
      { label: "資本金", val: 1000000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 426000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 1866000 }, rowType: "total" }
    ],
    explanation: "・未収利息＝400,000×1.5%＝6,000円（未収収益 / 有価証券利息）。\n・未払給料＝30,000円（給料 / 未払費用）。"
  },
  {
    id: 2325,
    type: "financial_statements",
    category: "総合損益計算書・貸借対照表（固定資産売却損・繰延税金資産・利益準備金）",
    prompt: "次の【決算整理前残高試算表】と【決算整理事項】にもとづき、損益計算書および貸借対照表の空欄（全13枠）をすべて埋めて完成させなさい。",
    trialBalance: [
      { item: "現金及び預金", debit: "950,000", credit: "" },
      { item: "売掛金", debit: "520,000", credit: "" },
      { item: "繰越商品", debit: "160,000", credit: "" },
      { item: "建物", debit: "2,200,000", credit: "" },
      { item: "建物減価償却累計額", debit: "", credit: "660,000" },
      { item: "買掛金", debit: "", credit: "340,000" },
      { item: "資本金", debit: "", credit: "1,200,000" },
      { item: "利益準備金", debit: "", credit: "180,000" },
      { item: "繰越利益剰余金", debit: "", credit: "350,000" },
      { item: "売上", debit: "", credit: "2,600,000" },
      { item: "仕入", debit: "1,400,000", credit: "" },
      { item: "販売費及び一般管理費", debit: "500,000", credit: "" }
    ],
    adjustments: [
      "1. 期末商品棚卸高は 190,000円 である。",
      "2. 建物について定額法（耐用年数 20年、残存価額 10%）により減価償却を行う。",
      "3. 貸倒引当金繰入超過額（損金不算入）が 40,000円 あるため、実効税率 30% で税効果会計を適用する（貸倒引当金自体の仕訳は済んでいるものとする）。",
      "4. 法人税、住民税及び事業税 230,000円 を計上する。"
    ],
    plRows: [
      { label: "Ⅰ 売上高", val: 2600000, rowType: "normal" },
      { label: "Ⅱ 売上原価", val: { ans: 1370000 }, rowType: "normal" },
      { label: "売上総利益", val: { ans: 1230000 }, rowType: "subtotal" },
      { label: "Ⅲ 販売費及び一般管理費（減価償却費含む）", val: { ans: 599000 }, rowType: "normal" },
      { label: "営業利益（税引前当期純利益）", val: { ans: 631000 }, rowType: "subtotal" },
      { label: "法人税、住民税及び事業税", val: 230000, rowType: "normal" },
      { label: "法人税等調整額（△は貸方）", val: { ans: -12000 }, rowType: "normal" },
      { label: "当期純利益", val: { ans: 413000 }, rowType: "total" }
    ],
    bsRows: [
      { label: "【資産の部】", val: null, rowType: "banner" },
      { label: "現金及び預金", val: 950000, rowType: "normal" },
      { label: "売掛金", val: 520000, rowType: "normal" },
      { label: "商品", val: { ans: 190000 }, rowType: "normal" },
      { label: "建物（純額）", val: { ans: 1441000 }, rowType: "normal" },
      { label: "繰延税金資産", val: { ans: 12000 }, rowType: "normal" },
      { label: "資産合計", val: { ans: 3113000 }, rowType: "total" },
      { label: "【負債・純資産の部】", val: null, rowType: "banner" },
      { label: "買掛金", val: 340000, rowType: "normal" },
      { label: "未払法人税等", val: { ans: 230000 }, rowType: "normal" },
      { label: "資本金", val: 1200000, rowType: "normal" },
      { label: "利益準備金", val: 180000, rowType: "normal" },
      { label: "繰越利益剰余金（期末）", val: { ans: 763000 }, rowType: "normal" },
      { label: "負債・純資産合計", val: { ans: 2713000 }, rowType: "total" }
    ],
    explanation: "・建物減価償却費＝2,200,000×0.9÷20年＝99,000円（期末累計額 759,000円、純額 1,441,000円）。\n・税効果＝40,000×30%＝12,000円（繰延税金資産）。"
  }
];

document.addEventListener("DOMContentLoaded", () => {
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

  function getWrongIds() { return JSON.parse(localStorage.getItem("boki2_q3_wrong_ids") || "[]"); }
  function saveWrongIds(ids) { localStorage.setItem("boki2_q3_wrong_ids", JSON.stringify(ids)); }
  function getCheckedIds() { return JSON.parse(localStorage.getItem("boki2_q3_checked_ids") || "[]"); }
  function saveCheckedIds(ids) { localStorage.setItem("boki2_q3_checked_ids", JSON.stringify(ids)); }

  const catFilter = document.getElementById("b2q3CategoryFilter");
  [...new Set(BOKI2_Q3_QUESTIONS.map(q => q.category))].forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    catFilter.appendChild(opt);
  });

  function rebuildAndShuffleList() {
    let list = [...BOKI2_Q3_QUESTIONS];
    if (mode === "review") list = list.filter(q => getWrongIds().includes(q.id));
    else if (mode === "checked") list = list.filter(q => getCheckedIds().includes(q.id));
    if (selectedCategory !== "all") list = list.filter(q => q.category === selectedCategory);
    currentList = shuffleArray(list);
    currentIndex = 0;
  }

  function updateStatusUI() {
    document.getElementById("b2q3WrongCount").textContent = getWrongIds().length;
    document.getElementById("b2q3CheckedCount").textContent = getCheckedIds().length;
    const badge = document.getElementById("b2q3ModeBadge");
    const toggleBtn = document.getElementById("b2q3ToggleCheckedBtn");
    if (mode === "review") {
      badge.textContent = "🔄 2級 第3問 復習モード";
      toggleBtn.textContent = "チェック問題だけ解く";
    } else if (mode === "checked") {
      badge.textContent = "📌 2級 第3問 チェック問題";
      toggleBtn.textContent = "全問題モードに戻る";
    } else {
      badge.textContent = "🔀 2級 第3問 ランダム出題モード";
      toggleBtn.textContent = "チェック問題だけ解く";
    }
    const qSelect = document.getElementById("b2q3QuestionSelect");
    qSelect.innerHTML = currentList.map((q, idx) =>
      `<option value="${idx}" ${idx === currentIndex ? "selected" : ""}>${idx + 1}問目 [No.${q.id}]：${q.category}</option>`
    ).join("");
  }

  function renderCell(val, hintId) {
    if (val === null || val === undefined) return `<td class="num-empty"></td>`;
    if (typeof val === "object" && val.ans !== undefined) {
      return `<td><input type="text" class="stmt-input b2q3-blank" data-ans="${val.ans}" data-hint="${hintId}" placeholder="金額"><span class="cell-hint" id="${hintId}"></span></td>`;
    }
    return `<td class="num-fixed">${Number(val).toLocaleString()}</td>`;
  }

  function renderQuestion() {
    if (currentIndex >= currentList.length) currentIndex = 0;
    updateStatusUI();
    const mainEl = document.getElementById("b2q3Main");
    const emptyEl = document.getElementById("b2q3EmptySection");

    if (currentList.length === 0) {
      mainEl.classList.add("hidden");
      emptyEl.classList.remove("hidden");
      document.getElementById("b2q3ProgressText").textContent = "問題 0 / 0";
      return;
    }

    mainEl.classList.remove("hidden");
    emptyEl.classList.add("hidden");

    const q = currentList[currentIndex];
    document.getElementById("b2q3ProgressText").textContent = `問題 ${currentIndex + 1} / ${currentList.length}`;
    document.getElementById("b2q3CategoryBadge").textContent = q.category;
    document.getElementById("b2q3IdText").textContent = `No.${q.id}`;
    document.getElementById("b2q3PromptText").textContent = q.prompt;
    document.getElementById("b2q3CheckMark").checked = getCheckedIds().includes(q.id);

    const matArea = document.getElementById("b2q3MaterialsArea");
    const wsArea = document.getElementById("b2q3WorksheetArea");

    let tbHtml = `<div class="info-panel"><h3>【決算整理前残高試算表】</h3>
      <table class="full-statement-table" style="min-width:auto;">
        <thead><tr><th>借方</th><th>勘定科目</th><th>貸方</th></tr></thead><tbody>`;
    q.trialBalance.forEach(r => {
      tbHtml += `<tr><td class="num-fixed">${r.debit || ""}</td><td class="cell-center-fixed">${r.item}</td><td class="num-fixed">${r.credit || ""}</td></tr>`;
    });
    tbHtml += `</tbody></table></div>`;

    const adjHtml = `<div class="info-panel"><h3>【決算整理事項等】</h3><ul class="adj-list">${q.adjustments.map(a => `<li>${a}</li>`).join("")}</ul></div>`;
    matArea.innerHTML = tbHtml + adjHtml;

    let fsHtml = `<div class="info-panel"><h3>【解答欄①：損益計算書】</h3>
      <table class="full-statement-table" style="min-width:auto;">
        <thead><tr><th>科目</th><th style="width:155px;">金額（円）</th></tr></thead><tbody>`;
    q.plRows.forEach((r, idx) => {
      const trCls = r.rowType === "banner" ? ' class="fs-banner"'
        : r.rowType === "subtotal" ? ' class="fs-subtotal"'
        : r.rowType === "total" ? ' class="total-row"'
        : r.rowType === "indent" ? ' class="fs-indent"' : "";
      fsHtml += `<tr${trCls}><td class="cell-left-fixed" style="font-weight:700;">${r.label}</td>${renderCell(r.val, `b2q3-pl-${idx}`)}</tr>`;
    });
    fsHtml += `</tbody></table></div>`;

    fsHtml += `<div class="info-panel"><h3>【解答欄②：貸借対照表】</h3>
      <table class="full-statement-table" style="min-width:auto;">
        <thead><tr><th>科目</th><th style="width:155px;">金額（円）</th></tr></thead><tbody>`;
    q.bsRows.forEach((r, idx) => {
      const trCls = r.rowType === "banner" ? ' class="fs-banner"'
        : r.rowType === "subtotal" ? ' class="fs-subtotal"'
        : r.rowType === "total" ? ' class="total-row"'
        : r.rowType === "indent" ? ' class="fs-indent"' : "";
      fsHtml += `<tr${trCls}><td class="cell-left-fixed" style="font-weight:700;">${r.label}</td>${renderCell(r.val, `b2q3-bs-${idx}`)}</tr>`;
    });
    fsHtml += `</tbody></table></div>`;

    wsArea.innerHTML = fsHtml;
    document.getElementById("b2q3ResultSection").classList.add("hidden");
    document.getElementById("b2q3CheckBtn").classList.remove("hidden");
    document.getElementById("b2q3NextBtn").classList.add("hidden");
  }

  document.getElementById("b2q3ShuffleBtn").onclick = () => { rebuildAndShuffleList(); renderQuestion(); };
  document.getElementById("b2q3CheckMark").onchange = (e) => {
    const q = currentList[currentIndex];
    if (!q) return;
    let checked = getCheckedIds();
    checked = e.target.checked ? [...new Set([...checked, q.id])] : checked.filter(id => id !== q.id);
    saveCheckedIds(checked);
    updateStatusUI();
  };
  document.getElementById("b2q3ToggleCheckedBtn").onclick = () => {
    mode = (mode === "checked") ? "all" : "checked";
    rebuildAndShuffleList(); renderQuestion();
  };
  document.getElementById("b2q3ShowAllBtn").onclick = () => {
    mode = "all"; selectedCategory = "all"; catFilter.value = "all";
    rebuildAndShuffleList(); renderQuestion();
  };
  catFilter.onchange = (e) => { selectedCategory = e.target.value; rebuildAndShuffleList(); renderQuestion(); };
  document.getElementById("b2q3QuestionSelect").onchange = (e) => { currentIndex = Number(e.target.value); renderQuestion(); };

  document.getElementById("b2q3CheckBtn").onclick = () => {
    const q = currentList[currentIndex];
    const inputs = document.querySelectorAll(".b2q3-blank");
    let allCorrect = true, correctCount = 0;

    inputs.forEach(inp => {
      const ans = Number(inp.dataset.ans);
      const rawVal = inp.value.trim().replace(/[,，\s]/g, "").replace(/△/g, "-");
      const isOk = rawVal !== "" && !isNaN(Number(rawVal)) && Number(rawVal) === ans;
      const hintEl = document.getElementById(inp.dataset.hint);
      inp.classList.remove("input-correct", "input-wrong");
      if (isOk) {
        inp.classList.add("input-correct");
        if (hintEl) hintEl.textContent = "";
        correctCount++;
      } else {
        inp.classList.add("input-wrong");
        allCorrect = false;
        if (hintEl) hintEl.textContent = `正解: ${ans.toLocaleString()}`;
      }
      inp.disabled = true;
    });

    let wrong = getWrongIds();
    wrong = allCorrect ? wrong.filter(id => id !== q.id) : [...new Set([...wrong, q.id])];
    saveWrongIds(wrong);
    updateStatusUI();

    const judg = document.getElementById("b2q3JudgmentText");
    judg.className = "judgment " + (allCorrect ? "correct" : "incorrect");
    judg.textContent = allCorrect ? `⭕ 完全正解です！（${correctCount} / ${inputs.length} 箇所）` : `❌ 不正解があります（${correctCount} / ${inputs.length} 箇所正解）`;

    document.getElementById("b2q3ExplanationText").textContent = q.explanation;
    document.getElementById("b2q3ResultSection").classList.remove("hidden");
    document.getElementById("b2q3CheckBtn").classList.add("hidden");
    document.getElementById("b2q3NextBtn").classList.remove("hidden");
  };

  document.getElementById("b2q3NextBtn").onclick = () => {
    currentIndex = (currentIndex + 1) % currentList.length;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  rebuildAndShuffleList();
  renderQuestion();
});