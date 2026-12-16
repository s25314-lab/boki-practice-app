// 第2問 フルサイズ表記入・帳簿組織 演習データ（全10題・全枠採点）
const Q2_QUESTIONS = [
  // =========================================================================
  // 第2問 No.201：商品有高帳の全体作成（先入先出法・返品・次月繰越）
  // =========================================================================
  {
    id: 201,
    category: "商品有高帳の全体作成（先入先出法）",
    prompt: "次の【5月中の商品取引】にもとづき、先入先出法による商品有高帳の空欄（全19枠）をすべて埋めて完成させなさい（売上原価も算出すること）。",
    materials: [
      "・5月 1日：前月繰越 100個 @500円",
      "・5月 8日：仕入   200個 @520円",
      "・5月14日：売上   180個（売価 @800円）",
      "・5月20日：仕入返品  20個（8日仕入分のうち品違いのため返品）",
      "・5月26日：売上    70個（売価 @800円）",
      "・5月31日：次月繰越および合計の記入"
    ],
    headers: ["日付", "摘要", "受入数量", "受入単価", "受入金額", "払出数量", "払出単価", "払出金額", "残高数量", "残高単価", "残高金額"],
    rows: [
      [
        { text: "5/1", align: "center" },
        { text: "前月繰越", align: "left" },
        { ans: 100 }, { ans: 500 }, { ans: 50000 },
        null, null, null,
        { num: 100 }, { num: 500 }, { num: 50000 }
      ],
      [
        { text: "5/8", align: "center" },
        { text: "仕入", align: "left" },
        { num: 200 }, { num: 520 }, { num: 104000 },
        null, null, null,
        { num: 100 }, { num: 500 }, { num: 50000 }
      ],
      [
        { text: "", align: "center" },
        { text: "", align: "left" },
        null, null, null,
        null, null, null,
        { ans: 200 }, { ans: 520 }, { ans: 104000 }
      ],
      [
        { text: "5/14", align: "center" },
        { text: "売上", align: "left" },
        null, null, null,
        { num: 100 }, { num: 500 }, { ans: 50000 },
        null, null, null
      ],
      [
        { text: "", align: "center" },
        { text: "", align: "left" },
        null, null, null,
        { ans: 80 }, { ans: 520 }, { ans: 41600 },
        { ans: 120 }, { num: 520 }, { ans: 62400 }
      ],
      [
        { text: "5/20", align: "center" },
        { text: "仕入戻し", align: "left" },
        null, null, null,
        { ans: 20 }, { ans: 520 }, { ans: 10400 },
        { ans: 100 }, { num: 520 }, { ans: 52000 }
      ],
      [
        { text: "5/26", align: "center" },
        { text: "売上", align: "left" },
        null, null, null,
        { num: 70 }, { num: 520 }, { ans: 36400 },
        { ans: 30 }, { num: 520 }, { ans: 15600 }
      ],
      [
        { text: "5/31", align: "center" },
        { text: "次月繰越", align: "left" },
        null, null, null,
        { num: 30 }, { num: 520 }, { ans: 15600 },
        null, null, null
      ],
      [
        { text: "", align: "center" },
        { text: "合計", align: "left" },
        { num: 300 }, null, { ans: 154000 },
        { num: 300 }, null, { ans: 154000 },
        null, null, null
      ]
    ],
    extraSlots: [
      { label: "当月純売上原価（円）", ans: 128000 }
    ],
    explanation: "【先入先出法のポイント】\n・5/14 売上180個：先に5/1分100個(@500＝50,000円)を払い出し、残り80個を5/8分(@520＝41,600円)から払い出します。残高は120個(@520)。\n・5/20 仕入戻し20個：払出欄に単価@520で20個(10,400円)を記入し、残高は100個(@520＝52,000円)になります。\n・5/26 売上70個：@520×70＝36,400円。残高30個(@520＝15,600円)。\n・純売上原価：5/14払出(50,000＋41,600)＋5/26払出(36,400)＝128,000円（または受入合計154,000－仕入戻し10,400－次月繰越15,600＝128,000円）。"
  },

  // =========================================================================
  // 第2問 No.202：商品有高帳の全体作成（移動平均法・次月繰越・売上総利益）
  // =========================================================================
  {
    id: 202,
    category: "商品有高帳の全体作成（移動平均法）",
    prompt: "次の【6月中の商品取引】にもとづき、移動平均法による商品有高帳の空欄（全18枠）をすべて埋めて完成させなさい。",
    materials: [
      "・6月 1日：前月繰越  80個 @600円",
      "・6月10日：仕入   120個 @650円",
      "・6月15日：売上   150個（売価 @900円）",
      "・6月22日：仕入   100個 @660円",
      "・6月28日：売上    90個（売価 @920円）",
      "・6月30日：次月繰越および合計の記入"
    ],
    headers: ["日付", "摘要", "受入数量", "受入単価", "受入金額", "払出数量", "払出単価", "払出金額", "残高数量", "残高単価", "残高金額"],
    rows: [
      [
        { text: "6/1", align: "center" },
        { text: "前月繰越", align: "left" },
        { num: 80 }, { num: 600 }, { num: 48000 },
        null, null, null,
        { num: 80 }, { num: 600 }, { num: 48000 }
      ],
      [
        { text: "6/10", align: "center" },
        { text: "仕入", align: "left" },
        { num: 120 }, { num: 650 }, { ans: 78000 },
        null, null, null,
        { ans: 200 }, { ans: 630 }, { ans: 126000 }
      ],
      [
        { text: "6/15", align: "center" },
        { text: "売上", align: "left" },
        null, null, null,
        { num: 150 }, { ans: 630 }, { ans: 94500 },
        { ans: 50 }, { ans: 630 }, { ans: 31500 }
      ],
      [
        { text: "6/22", align: "center" },
        { text: "仕入", align: "left" },
        { num: 100 }, { num: 660 }, { num: 66000 },
        null, null, null,
        { ans: 150 }, { ans: 650 }, { ans: 97500 }
      ],
      [
        { text: "6/28", align: "center" },
        { text: "売上", align: "left" },
        null, null, null,
        { num: 90 }, { ans: 650 }, { ans: 58500 },
        { ans: 60 }, { num: 650 }, { ans: 39000 }
      ],
      [
        { text: "6/30", align: "center" },
        { text: "次月繰越", align: "left" },
        null, null, null,
        { num: 60 }, { num: 650 }, { ans: 39000 },
        null, null, null
      ],
      [
        { text: "", align: "center" },
        { text: "合計", align: "left" },
        { num: 300 }, null, { ans: 192000 },
        { num: 300 }, null, { ans: 192000 },
        null, null, null
      ]
    ],
    extraSlots: [
      { label: "当月売上総利益（円）", ans: 64800 }
    ],
    explanation: "【移動平均法の計算】\n・6/10 仕入後平均単価：(48,000＋78,000)÷(80＋120)＝126,000÷200＝@630円。\n・6/15 売上：150個×@630＝94,500円。残高50個(@630＝31,500円)。\n・6/22 仕入後平均単価：(31,500＋66,000)÷(50＋100)＝97,500÷150＝@650円。\n・6/28 売上：90個×@650＝58,500円。残高60個(@650＝39,000円)。\n・売上高＝150×900＋90×920＝135,000＋82,800＝217,800円。\n・売上原価＝94,500＋58,500＝153,000円 → 売上総利益＝217,800－153,000＝64,800円。"
  },

  // =========================================================================
  // 第2問 No.203：売掛金元帳（得意先元帳）の全体記入と締切り
  // =========================================================================
  {
    id: 203,
    category: "補助元帳（売掛金元帳）の全体記入と締切り",
    prompt: "次の【新宿商店との7月中の取引】にもとづき、売掛金元帳（新宿商店口座）の空欄（全16枠）をすべて埋めて締め切りなさい。",
    materials: [
      "・7月 1日：前月繰越残高 120,000円（借方残高）",
      "・7月 6日：新宿商店に商品 250,000円 を売り渡し、代金は掛けとした。",
      "・7月12日：上記売上のうち品違いのため 15,000円 が返品された。",
      "・7月18日：売掛金のうち 100,000円 を同店振出しの小切手で回収した。",
      "・7月25日：売掛金のうち 150,000円 について、同店振出しの約束手形を受け取った。",
      "・7月31日：月末につき帳簿を締め切る。"
    ],
    headers: ["日付", "摘要", "借方（円）", "貸方（円）", "借/貸", "残高（円）"],
    rows: [
      [
        { text: "7/1", align: "center" },
        { text: "前月繰越", align: "left" },
        { num: 120000 },
        null,
        { text: "借", align: "center" },
        { num: 120000 }
      ],
      [
        { text: "7/6", align: "center" },
        { text: "売上", align: "left" },
        { ans: 250000 },
        null,
        { text: "借", align: "center" },
        { ans: 370000 }
      ],
      [
        { text: "7/12", align: "center" },
        { text: "売上戻り", align: "left" },
        null,
        { ans: 15000 },
        { text: "借", align: "center" },
        { ans: 355000 }
      ],
      [
        { text: "7/18", align: "center" },
        { text: "現金", align: "left" },
        null,
        { ans: 100000 },
        { text: "借", align: "center" },
        { ans: 255000 }
      ],
      [
        { text: "7/25", align: "center" },
        { text: "受取手形", align: "left" },
        null,
        { ans: 150000 },
        { text: "借", align: "center" },
        { ans: 105000 }
      ],
      [
        { text: "7/31", align: "center" },
        { text: "次月繰越", align: "left" },
        null,
        { ans: 105000 },
        null,
        null
      ],
      [
        { text: "", align: "center" },
        { text: "合計", align: "left" },
        { ans: 370000 },
        { ans: 370000 },
        null,
        null
      ],
      [
        { text: "8/1", align: "center" },
        { text: "前月繰越", align: "left" },
        { ans: 105000 },
        null,
        { text: "借", align: "center" },
        { ans: 105000 }
      ]
    ],
    extraSlots: [],
    explanation: "【売掛金元帳の記入ルール】\n・売掛金の増加は「借方」、減少（返品・現金回収・手形回収）は「貸方」に記入し、その都度残高を更新します。\n・他人振出小切手の受取りは「現金」勘定で処理するため、摘要は「現金」となります。\n・月末は貸方に「次月繰越 105,000円」を記入して借方・貸方の合計（370,000円）を一致させ、翌月1日に借方へ「前月繰越 105,000円」を記入します。"
  },

  // =========================================================================
  // 第2問 No.204：買掛金元帳（仕入先元帳）の全体記入と締切り
  // =========================================================================
  {
    id: 204,
    category: "補助元帳（買掛金元帳）の全体記入と締切り",
    prompt: "次の【渋谷商事との8月中の取引】にもとづき、買掛金元帳（渋谷商事口座）の空欄（全16枠）をすべて埋めて締め切りなさい。",
    materials: [
      "・8月 1日：前月繰越残高 180,000円（貸方残高）",
      "・8月 5日：渋谷商事から商品 320,000円 を仕入れ、代金は掛けとした。",
      "・8月10日：上記仕入のうち破損品 20,000円 を返品した。",
      "・8月19日：買掛金のうち 200,000円 を小切手を振り出して支払った。",
      "・8月27日：買掛金のうち 130,000円 について、約束手形を振り出して渡した。",
      "・8月31日：月末につき帳簿を締め切る。"
    ],
    headers: ["日付", "摘要", "借方（円）", "貸方（円）", "借/貸", "残高（円）"],
    rows: [
      [
        { text: "8/1", align: "center" },
        { text: "前月繰越", align: "left" },
        null,
        { num: 180000 },
        { text: "貸", align: "center" },
        { num: 180000 }
      ],
      [
        { text: "8/5", align: "center" },
        { text: "仕入", align: "left" },
        null,
        { ans: 320000 },
        { text: "貸", align: "center" },
        { ans: 500000 }
      ],
      [
        { text: "8/10", align: "center" },
        { text: "仕入戻し", align: "left" },
        { ans: 20000 },
        null,
        { text: "貸", align: "center" },
        { ans: 480000 }
      ],
      [
        { text: "8/19", align: "center" },
        { text: "当座預金", align: "left" },
        { ans: 200000 },
        null,
        { text: "貸", align: "center" },
        { ans: 280000 }
      ],
      [
        { text: "8/27", align: "center" },
        { text: "支払手形", align: "left" },
        { ans: 130000 },
        null,
        { text: "貸", align: "center" },
        { ans: 150000 }
      ],
      [
        { text: "8/31", align: "center" },
        { text: "次月繰越", align: "left" },
        { ans: 150000 },
        null,
        null,
        null
      ],
      [
        { text: "", align: "center" },
        { text: "合計", align: "left" },
        { ans: 500000 },
        { ans: 500000 },
        null,
        null
      ],
      [
        { text: "9/1", align: "center" },
        { text: "前月繰越", align: "left" },
        null,
        { ans: 150000 },
        { text: "貸", align: "center" },
        { ans: 150000 }
      ]
    ],
    extraSlots: [],
    explanation: "【買掛金元帳の記入ルール】\n・買掛金は負債なので増加は「貸方」、減少（返品・小切手支払・手形振出）は「借方」に記入します。\n・自己振出小切手での支払いは「当座預金」の減少となるため、摘要は「当座預金」です。\n・月末は借方に「次月繰越 150,000円」を記入して借方・貸方合計（500,000円）を一致させます。"
  },

  // =========================================================================
  // 第2問 No.205：総勘定元帳「損益」「繰越利益剰余金」の決算振替と締切り
  // =========================================================================
  {
    id: 205,
    category: "総勘定元帳の決算締切り（損益・繰越利益剰余金）",
    prompt: "次の【決算整理後残高】にもとづき、総勘定元帳の「損益」勘定および「繰越利益剰余金」勘定の空欄（全15枠）をすべて埋めて締め切りなさい（決算日：3月31日）。",
    materials: [
      "・売上：1,200,000円  ・受取利息：15,000円",
      "・仕入（売上原価）：680,000円  ・給料：240,000円  ・減価償却費：60,000円",
      "・繰越利益剰余金（前期繰越）：310,000円（貸方残高）",
      "※ 損益勘定の借方・貸方、および繰越利益剰余金勘定の空欄をすべて埋めること。"
    ],
    headers: ["勘定科目", "日付", "借方摘要", "借方金額", "日付", "貸方摘要", "貸方金額"],
    rows: [
      [
        { text: "損益", align: "center" },
        { text: "3/31", align: "center" },
        { text: "仕入", align: "left" },
        { ans: 680000 },
        { text: "3/31", align: "center" },
        { text: "売上", align: "left" },
        { ans: 1200000 }
      ],
      [
        { text: "損益", align: "center" },
        { text: "3/31", align: "center" },
        { text: "給料", align: "left" },
        { ans: 240000 },
        { text: "3/31", align: "center" },
        { text: "受取利息", align: "left" },
        { ans: 15000 }
      ],
      [
        { text: "損益", align: "center" },
        { text: "3/31", align: "center" },
        { text: "減価償却費", align: "left" },
        { ans: 60000 },
        null, null, null
      ],
      [
        { text: "損益", align: "center" },
        { text: "3/31", align: "center" },
        { text: "繰越利益剰余金", align: "left" },
        { ans: 235000 },
        null, null, null
      ],
      [
        { text: "損益（合計）", align: "center" },
        null,
        { text: "合計", align: "left" },
        { ans: 1215000 },
        null,
        { text: "合計", align: "left" },
        { ans: 1215000 }
      ],
      [
        { text: "繰越利益剰余金", align: "center" },
        { text: "3/31", align: "center" },
        { text: "次期繰越", align: "left" },
        { ans: 545000 },
        { text: "4/1", align: "center" },
        { text: "前期繰越", align: "left" },
        { num: 310000 }
      ],
      [
        { text: "繰越利益剰余金", align: "center" },
        null, null, null,
        { text: "3/31", align: "center" },
        { text: "損益", align: "left" },
        { ans: 235000 }
      ],
      [
        { text: "繰越利益剰余金（合計）", align: "center" },
        null,
        { text: "合計", align: "left" },
        { ans: 545000 },
        null,
        { text: "合計", align: "left" },
        { ans: 545000 }
      ],
      [
        { text: "繰越利益剰余金（翌期首）", align: "center" },
        null, null, null,
        { text: "4/1", align: "center" },
        { text: "前期繰越", align: "left" },
        { ans: 545000 }
      ]
    ],
    extraSlots: [],
    explanation: "【決算振替のポイント】\n・収益（売上1,200,000＋受取利息15,000＝1,215,000円）は損益勘定の「貸方」へ、費用（仕入680,000＋給料240,000＋減価償却費60,000＝980,000円）は損益勘定の「借方」へ振り替えます。\n・差額の当期純利益 235,000円（1,215,000－980,000）を損益勘定の借方から繰越利益剰余金勘定の貸方へ振り替えます。\n・繰越利益剰余金は前期繰越310,000＋当期純利益235,000＝545,000円が次期繰越となります。"
  },

  // =========================================================================
  // 第2問 No.206：総勘定元帳「当座預金」の全体記入と締切り
  // =========================================================================
  {
    id: 206,
    category: "総勘定元帳（当座預金勘定）の全体記入",
    prompt: "次の【9月中の当座預金取引】にもとづき、総勘定元帳「当座預金」勘定の空欄（全16枠）をすべて埋めて締め切りなさい。",
    materials: [
      "・9月 1日：前月繰越残高 450,000円（借方残高）",
      "・9月 4日：現金 200,000円 を当座預金口座に預け入れた。",
      "・9月11日：買掛金 180,000円 の支払いのため小切手を振り出した。",
      "・9月17日：売掛金 260,000円 が当座預金口座に振り込まれた。",
      "・9月24日：給料 310,000円 を当座預金口座から振り込んで支払った。",
      "・9月29日：水道光熱費 25,000円 が当座預金口座から自動引き落としされた。",
      "・9月30日：月末につき帳簿を締め切る。"
    ],
    headers: ["日付", "借方摘要", "借方金額", "日付", "貸方摘要", "貸方金額"],
    rows: [
      [
        { text: "9/1", align: "center" },
        { text: "前期繰越（前月繰越）", align: "left" },
        { num: 450000 },
        { text: "9/11", align: "center" },
        { text: "買掛金", align: "left" },
        { ans: 180000 }
      ],
      [
        { text: "9/4", align: "center" },
        { text: "現金", align: "left" },
        { ans: 200000 },
        { text: "9/24", align: "center" },
        { text: "給料", align: "left" },
        { ans: 310000 }
      ],
      [
        { text: "9/17", align: "center" },
        { text: "売掛金", align: "left" },
        { ans: 260000 },
        { text: "9/29", align: "center" },
        { text: "水道光熱費", align: "left" },
        { ans: 25000 }
      ],
      [
        null, null, null,
        { text: "9/30", align: "center" },
        { text: "次月繰越", align: "left" },
        { ans: 395000 }
      ],
      [
        null,
        { text: "合計", align: "left" },
        { ans: 910000 },
        null,
        { text: "合計", align: "left" },
        { ans: 910000 }
      ],
      [
        { text: "10/1", align: "center" },
        { text: "前月繰越", align: "left" },
        { ans: 395000 },
        null, null, null
      ]
    ],
    extraSlots: [
      { label: "9月中の当座預金増加合計額（円）", ans: 460000 },
      { label: "9月中の当座預金減少合計額（円）", ans: 515000 }
    ],
    explanation: "【当座預金勘定の集計】\n・借方（増加）：前月繰越450,000＋現金預入200,000＋売掛金振込260,000＝910,000円（当月増加額は460,000円）。\n・貸方（減少）：買掛金180,000＋給料310,000＋水道光熱費25,000＝515,000円。\n・次月繰越：910,000－515,000＝395,000円。"
  },

  // =========================================================================
  // 第2問 No.207：伝票会計・仕訳日計表の全体作成（3伝票制・一部現金取引）
  // =========================================================================
  {
    id: 207,
    category: "伝票会計・仕訳日計表の全体作成（3伝票制）",
    prompt: "当社は3伝票制（入金伝票・出金伝票・振替伝票）を採用している。次の【10月15日の取引】にもとづき、仕訳日計表の空欄（全16枠）をすべて埋めて完成させなさい（一部現金取引は取引分解法による）。",
    materials: [
      "・取引1：商品 300,000円 を仕入れ、うち 100,000円 は現金で支払い、残額は掛けとした。",
      "・取引2：商品 450,000円 を売り渡し、うち 150,000円 は現金で受け取り、残額は掛けとした。",
      "・取引3：売掛金 120,000円 を現金で回収した。",
      "・取引4：買掛金 80,000円 を小切手を振り出して支払った。",
      "・取引5：通信費 12,000円 を現金で支払った。"
    ],
    headers: ["借方合計（円）", "勘定科目", "貸方合計（円）"],
    rows: [
      [
        { ans: 270000 },
        { text: "現金", align: "center" },
        { ans: 112000 }
      ],
      [
        null,
        { text: "当座預金", align: "center" },
        { ans: 80000 }
      ],
      [
        { ans: 300000 },
        { text: "売掛金", align: "center" },
        { ans: 120000 }
      ],
      [
        { ans: 80000 },
        { text: "買掛金", align: "center" },
        { ans: 200000 }
      ],
      [
        null,
        { text: "売上", align: "center" },
        { ans: 450000 }
      ],
      [
        { ans: 300000 },
        { text: "仕入", align: "center" },
        null
      ],
      [
        { ans: 12000 },
        { text: "通信費", align: "center" },
        null
      ],
      [
        { ans: 962000 },
        { text: "合計", align: "center" },
        { ans: 962000 }
      ]
    ],
    extraSlots: [
      { label: "入金伝票の起票合計額（円）", ans: 270000 },
      { label: "出金伝票の起票合計額（円）", ans: 112000 },
      { label: "振替伝票の起票合計額（円）", ans: 580000 }
    ],
    explanation: "【仕訳日計表の集計（取引分解法）】\n・取引1：(出金伝票) 仕入100,000/現金100,000、(振替伝票) 仕入200,000/買掛金200,000\n・取引2：(入金伝票) 現金150,000/売上150,000、(振替伝票) 売掛金300,000/売上300,000\n・取引3：(入金伝票) 現金120,000/売掛金120,000\n・取引4：(振替伝票) 買掛金80,000/当座預金80,000（※小切手振出は当座預金なので振替伝票！）\n・取引5：(出金伝票) 通信費12,000/現金12,000\n・伝票別合計：入金＝270,000円、出金＝112,000円、振替＝200,000＋300,000＋80,000＝580,000円。総合計＝962,000円。"
  },

  // =========================================================================
  // 第2問 No.208：固定資産管理台帳（減価償却・売却損益）の全体作成
  // =========================================================================
  {
    id: 208,
    category: "固定資産台帳（減価償却・期中売却）の全体作成",
    prompt: "次の【保有固定資産データ】にもとづき、×3年度（×3年4月1日〜×4年3月31日）の固定資産管理台帳の空欄（全16枠）をすべて埋めて完成させなさい（すべて定額法・月割計算）。",
    materials: [
      "・建物A：×1年4月1日取得、取得原価 5,000,000円、耐用年数 25年、残存価額 10%。×3年度末まで保有。",
      "・備品B：×1年10月1日取得、取得原価 600,000円、耐用年数 5年、残存価額ゼロ。×3年度末まで保有。",
      "・車両C：×2年4月1日取得、取得原価 1,200,000円、耐用年数 6年、残存価額 10%。×3年9月30日に 850,000円 で売却した。"
    ],
    headers: ["資産名", "取得原価", "期首減価償却累計額", "当期減価償却費", "売却等による減少累計額", "期末減価償却累計額", "期末帳簿価額"],
    rows: [
      [
        { text: "建物A", align: "left" },
        { num: 5000000 },
        { ans: 360000 },
        { ans: 180000 },
        { num: 0 },
        { ans: 540000 },
        { ans: 4460000 }
      ],
      [
        { text: "備品B", align: "left" },
        { num: 600000 },
        { ans: 180000 },
        { ans: 120000 },
        { num: 0 },
        { ans: 300000 },
        { ans: 300000 }
      ],
      [
        { text: "車両C（期中売却）", align: "left" },
        { num: 1200000 },
        { ans: 180000 },
        { ans: 90000 },
        { ans: 270000 },
        { ans: 0 },
        { ans: 0 }
      ]
    ],
    extraSlots: [
      { label: "当期減価償却費の合計額（円）", ans: 390000 },
      { label: "車両Cの売却損（マイナス記号なしで金額入力）", ans: 80000 }
    ],
    explanation: "【固定資産台帳の計算プロセス】\n・建物A：年額 5,000,000×0.9÷25年＝180,000円。期首累計額(×1・×2年度の2年分)＝360,000円、期末累計額＝540,000円、期末簿価＝4,460,000円。\n・備品B：年額 600,000÷5年＝120,000円。期首累計額(×1年度6か月分60,000＋×2年度1年分120,000)＝180,000円、期末累計額＝300,000円、期末簿価＝300,000円。\n・車両C：年額 1,200,000×0.9÷6年＝180,000円。期首累計額(×2年度1年分)＝180,000円。×3年4月〜9月の6か月分＝90,000円。売却時累計額＝180,000＋90,000＝270,000円。売却時簿価＝1,200,000－270,000＝930,000円。売却価額850,000円との差額 80,000円が固定資産売却損。"
  },

  // =========================================================================
  // 第2問 No.209：合計残高試算表の全体作成（全18枠）
  // =========================================================================
  {
    id: 209,
    category: "合計残高試算表の全体作成",
    prompt: "次の【総勘定元帳の各勘定の借方合計・貸方合計】にもとづき、合計残高試算表の空欄（全18枠）をすべて埋めて完成させなさい。",
    materials: [
      "・現金：借方合計 850,000円 ／ 貸方合計 520,000円",
      "・当座預金：借方合計 1,200,000円 ／ 貸方合計 780,000円",
      "・売掛金：借方合計 940,000円 ／ 貸方合計 610,000円",
      "・備品：借方合計 400,000円 ／ 貸方合計 0円",
      "・買掛金：借方合計 430,000円 ／ 貸方合計 690,000円",
      "・借入金：借方合計 100,000円 ／ 貸方合計 500,000円",
      "・資本金：借方合計 0円 ／ 貸方合計 800,000円",
      "・売上：借方合計 0円 ／ 貸方合計 1,150,000円",
      "・仕入：借方合計 720,000円 ／ 貸方合計 20,000円",
      "・給料：借方合計 430,000円 ／ 貸方合計 0円"
    ],
    headers: ["借方残高（円）", "借方合計（円）", "勘定科目", "貸方合計（円）", "貸方残高（円）"],
    rows: [
      [
        { ans: 330000 }, { num: 850000 },
        { text: "現金", align: "center" },
        { num: 520000 }, null
      ],
      [
        { ans: 420000 }, { num: 1200000 },
        { text: "当座預金", align: "center" },
        { num: 780000 }, null
      ],
      [
        { ans: 330000 }, { num: 940000 },
        { text: "売掛金", align: "center" },
        { num: 610000 }, null
      ],
      [
        { ans: 400000 }, { num: 400000 },
        { text: "備品", align: "center" },
        null, null
      ],
      [
        null, { num: 430000 },
        { text: "買掛金", align: "center" },
        { num: 690000 }, { ans: 260000 }
      ],
      [
        null, { num: 100000 },
        { text: "借入金", align: "center" },
        { num: 500000 }, { ans: 400000 }
      ],
      [
        null, null,
        { text: "資本金", align: "center" },
        { num: 800000 }, { ans: 800000 }
      ],
      [
        null, null,
        { text: "売上", align: "center" },
        { num: 1150000 }, { ans: 1150000 }
      ],
      [
        { ans: 700000 }, { num: 720000 },
        { text: "仕入", align: "center" },
        { num: 20000 }, null
      ],
      [
        { ans: 430000 }, { num: 430000 },
        { text: "給料", align: "center" },
        null, null
      ],
      [
        { ans: 2610000 }, { ans: 5070000 },
        { text: "合計", align: "center" },
        { ans: 5070000 }, { ans: 2610000 }
      ]
    ],
    extraSlots: [],
    explanation: "【合計残高試算表の検算】\n・各勘定の「借方合計」と「貸方合計」の差額を、大きい方の「残高」欄に記入します。\n・借方合計の総合計＝5,070,000円、貸方合計の総合計＝5,070,000円。\n・借方残高の総合計＝330,000＋420,000＋330,000＋400,000＋700,000＋430,000＝2,610,000円。\n・貸方残高の総合計＝260,000＋400,000＋800,000＋1,150,000＝2,610,000円。"
  },

  // =========================================================================
  // 第2問 No.210：補助簿の選択マトリクス表（取引ごとの該当帳簿判定・全20枠）
  // =========================================================================
  {
    id: 210,
    category: "補助簿の選択判定表（全枠記入）",
    prompt: "次の①〜⑤の取引について、記帳すべき補助簿に「1」（記入する）または「0」（記入しない）を半角数字で入力し、判定表（全20枠）を完成させなさい。",
    materials: [
      "・① 商品 100,000円 を仕入れ、代金は掛けとした。",
      "・② 商品 180,000円 を売り渡し、代金のうち 80,000円 は現金で受け取り、残額は掛けとした。",
      "・③ 売掛金 50,000円 を同店振出しの小切手で回収し、直ちに当座預金に預け入れた。",
      "・④ 買掛金 70,000円 の支払いのため、約束手形を振り出して渡した。",
      "・⑤ 事務用消耗品 5,000円 を現金で購入した。"
    ],
    headers: ["取引", "現金出納帳", "当座預金出納帳", "仕入帳・買掛金元帳", "売上帳・売掛金元帳"],
    rows: [
      [
        { text: "① 掛け仕入", align: "left" },
        { ans: 0 }, { ans: 0 }, { ans: 1 }, { ans: 0 }
      ],
      [
        { text: "② 一部現金売上", align: "left" },
        { ans: 1 }, { ans: 0 }, { ans: 0 }, { ans: 1 }
      ],
      [
        { text: "③ 小切手回収→即当座預入", align: "left" },
        { ans: 0 }, { ans: 1 }, { ans: 0 }, { ans: 1 }
      ],
      [
        { text: "④ 買掛金を手形振出で決済", align: "left" },
        { ans: 0 }, { ans: 0 }, { ans: 1 }, { ans: 0 }
      ],
      [
        { text: "⑤ 消耗品の現金購入", align: "left" },
        { ans: 1 }, { ans: 0 }, { ans: 0 }, { ans: 0 }
      ]
    ],
    extraSlots: [],
    explanation: "【補助簿判定の重要ポイント】\n・① 仕入帳と買掛金元帳に記帳します（1）。\n・② 現金受取分があるため「現金出納帳（1）」、売上・掛け分があるため「売上帳・売掛金元帳（1）」に記帳します。\n・③ 他人振出小切手を受け取って「直ちに当座預金に預け入れた」場合は、現金勘定を通さず直接「当座預金」の増加とするため、現金出納帳は「0」、当座預金出納帳と売掛金元帳が「1」になります。\n・④ 買掛金の減少なので「買掛金元帳（1）」に記帳します（ほかに支払手形記入帳にも記帳）。\n・⑤ 現金の支出なので「現金出納帳（1）」のみに記帳します。"
  }
];

function initQ2Page() {
  // 追加問題ファイル（q2_add1.js）があれば自動合算
  if (typeof Q2_ADD1_QUESTIONS !== "undefined" && Array.isArray(Q2_ADD1_QUESTIONS)) {
    Q2_ADD1_QUESTIONS.forEach(item => {
      if (!Q2_QUESTIONS.some(q => q.id === item.id)) {
        Q2_QUESTIONS.push(item);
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
    return JSON.parse(localStorage.getItem("boki3_q2_wrong_ids") || "[]");
  }
  function saveWrongIds(ids) {
    localStorage.setItem("boki3_q2_wrong_ids", JSON.stringify(ids));
  }
  function getCheckedIds() {
    return JSON.parse(localStorage.getItem("boki3_q2_checked_ids") || "[]");
  }
  function saveCheckedIds(ids) {
    localStorage.setItem("boki3_q2_checked_ids", JSON.stringify(ids));
  }

  const catFilter = document.getElementById("q2CategoryFilter");
  const categories = [...new Set(Q2_QUESTIONS.map(q => q.category))];
  categories.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    catFilter.appendChild(opt);
  });

  function rebuildAndShuffleList() {
    let list = [...Q2_QUESTIONS];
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
    document.getElementById("q2WrongCount").textContent = wrong.length;
    document.getElementById("q2CheckedCount").textContent = checked.length;

    const badge = document.getElementById("q2ModeBadge");
    const toggleCheckedBtn = document.getElementById("q2ToggleCheckedBtn");
    if (mode === "review") {
      badge.textContent = "🔄 第2問 復習モード（ランダム）";
      badge.style.background = "#fee2e2";
      badge.style.color = "#b91c1c";
      toggleCheckedBtn.textContent = "チェック問題だけ解く";
    } else if (mode === "checked") {
      badge.textContent = "📌 第2問 チェック問題（ランダム）";
      badge.style.background = "#fef3c7";
      badge.style.color = "#92400e";
      toggleCheckedBtn.textContent = "全問題モードに戻る";
    } else {
      badge.textContent = "🔀 第2問 ランダム出題モード";
      badge.style.background = "#ccfbf1";
      badge.style.color = "#0f766e";
      toggleCheckedBtn.textContent = "チェック問題だけ解く";
    }

    const qSelect = document.getElementById("q2QuestionSelect");
    qSelect.innerHTML = currentList.map((q, idx) =>
      `<option value="${idx}" ${idx === currentIndex ? "selected" : ""}>${idx + 1}問目 [No.${q.id}]：${q.category}</option>`
    ).join("");
  }

  function renderQuestion() {
    if (currentIndex >= currentList.length) currentIndex = 0;
    updateStatusUI();

    const mainEl = document.getElementById("q2Main");
    const emptyEl = document.getElementById("q2EmptySection");

    if (currentList.length === 0) {
      mainEl.classList.add("hidden");
      emptyEl.classList.remove("hidden");
      document.getElementById("q2ProgressText").textContent = "問題 0 / 0";
      if (mode === "checked") {
        document.getElementById("q2EmptyTitle").textContent = "📌 チェックした問題がありません";
        document.getElementById("q2EmptyDesc").textContent = "問題上部の「この問題にチェックを入れる」にチェックするとここに表示されます。";
      } else if (mode === "review") {
        document.getElementById("q2EmptyTitle").textContent = "🎉 第2問の復習リストは空です！";
        document.getElementById("q2EmptyDesc").textContent = "間違えた第2問はすべて克服しました。";
      } else {
        document.getElementById("q2EmptyTitle").textContent = "該当する問題がありません";
        document.getElementById("q2EmptyDesc").textContent = "別の出題形式を選択してください。";
      }
      return;
    }

    mainEl.classList.remove("hidden");
    emptyEl.classList.add("hidden");

    const q = currentList[currentIndex];
    document.getElementById("q2ProgressText").textContent = `問題 ${currentIndex + 1} / ${currentList.length}`;
    document.getElementById("q2CategoryBadge").textContent = q.category;
    document.getElementById("q2IdText").textContent = `No.${q.id}`;
    document.getElementById("q2PromptText").textContent = q.prompt;
    document.getElementById("q2CheckMark").checked = getCheckedIds().includes(q.id);

    const matArea = document.getElementById("q2MaterialsArea");
    if (q.materials && q.materials.length > 0) {
      matArea.innerHTML = `
        <div class="info-panel">
          <h3>【取引・資料】</h3>
          <ul class="adj-list">${q.materials.map(m => `<li>${m}</li>`).join("")}</ul>
        </div>`;
    } else {
      matArea.innerHTML = "";
    }

    let html = `<div class="table-scroll-wrap"><table class="full-statement-table">
      <thead><tr>${q.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>`;

    q.rows.forEach((row, rIdx) => {
      const isTotalRow = row[1] && row[1].text === "合計";
      html += `<tr${isTotalRow ? ' class="q2-total-row"' : ""}>`;
      row.forEach((cell, cIdx) => {
        const hintId = `q2-hint-${rIdx}-${cIdx}`;
        if (cell === null || cell === undefined) {
          html += `<td>
            <input type="text" class="stmt-input q2-blank" data-ans="" data-hint="${hintId}" placeholder="">
            <span class="cell-hint" id="${hintId}"></span>
          </td>`;
        } else if (cell.text !== undefined) {
          const cls = cell.align === "center" ? "cell-center-fixed" : "cell-left-fixed";
          html += `<td class="${cls}">${cell.text}</td>`;
        } else if (cell.num !== undefined) {
          html += `<td class="num-fixed">${Number(cell.num).toLocaleString()}</td>`;
        } else if (cell.ans !== undefined) {
          html += `<td>
            <input type="text" class="stmt-input q2-blank" data-ans="${cell.ans}" data-hint="${hintId}" placeholder="">
            <span class="cell-hint" id="${hintId}"></span>
          </td>`;
        }
      });
      html += `</tr>`;
    });
    html += `</tbody></table></div>`;

    if (q.extraSlots && q.extraSlots.length > 0) {
      html += `<div class="info-panel" style="margin-top:16px;"><h3>【追加集計・回答欄】</h3><div class="q2-extra-grid">`;
      q.extraSlots.forEach((slot, idx) => {
        const hintId = `q2-extra-hint-${idx}`;
        html += `<div class="q2-extra-item">
          <span style="font-weight:700; font-size:0.9rem;">${slot.label}</span>
          <div>
            <input type="text" class="stmt-input q2-blank" data-ans="${slot.ans}" data-hint="${hintId}" placeholder="">
            <span class="cell-hint" id="${hintId}"></span>
          </div>
        </div>`;
      });
      html += `</div></div>`;
    }

    document.getElementById("q2TableArea").innerHTML = html;
    document.getElementById("q2ResultSection").classList.add("hidden");
    document.getElementById("q2CheckBtn").classList.remove("hidden");
    document.getElementById("q2NextBtn").classList.add("hidden");
  }

  document.getElementById("q2ShuffleBtn").addEventListener("click", () => {
    rebuildAndShuffleList();
    renderQuestion();
  });

  document.getElementById("q2CheckMark").addEventListener("change", (e) => {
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

  document.getElementById("q2ToggleCheckedBtn").addEventListener("click", () => {
    mode = (mode === "checked") ? "all" : "checked";
    rebuildAndShuffleList();
    renderQuestion();
  });

  document.getElementById("q2ShowAllBtn").addEventListener("click", () => {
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

  document.getElementById("q2QuestionSelect").addEventListener("change", (e) => {
    currentIndex = Number(e.target.value);
    renderQuestion();
  });

  document.getElementById("q2CheckBtn").addEventListener("click", () => {
    const q = currentList[currentIndex];
    const inputs = document.querySelectorAll(".q2-blank");
    let allCorrect = true;
    let targetTotal = 0;
    let targetCorrect = 0;

    inputs.forEach(inp => {
      const ansStr = String(inp.dataset.ans).trim();
      const rawVal = inp.value.trim().replace(/[,，\s]/g, "").replace(/△/g, "-");
      const hintEl = document.getElementById(inp.dataset.hint);
      inp.classList.remove("input-correct", "input-wrong");

      if (ansStr === "") {
        if (rawVal === "" || rawVal === "0") {
          if (hintEl) hintEl.textContent = "";
        } else {
          inp.classList.add("input-wrong");
          allCorrect = false;
          if (hintEl) hintEl.textContent = "空欄(不要)";
        }
      } else {
        targetTotal++;
        const isOk = rawVal !== "" && (rawVal === ansStr || (!isNaN(Number(rawVal)) && !isNaN(Number(ansStr)) && Number(rawVal) === Number(ansStr)));
        if (isOk) {
          inp.classList.add("input-correct");
          if (hintEl) hintEl.textContent = "";
          targetCorrect++;
        } else {
          inp.classList.add("input-wrong");
          allCorrect = false;
          const disp = !isNaN(Number(ansStr)) ? Number(ansStr).toLocaleString() : ansStr;
          if (hintEl) hintEl.textContent = `正解: ${disp}`;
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

    const judg = document.getElementById("q2JudgmentText");
    if (allCorrect) {
      judg.className = "judgment correct";
      judg.textContent = `⭕ 全枠正解です！（必要箇所 ${targetCorrect} / ${targetTotal} 箇所すべて正解）`;
    } else {
      judg.className = "judgment incorrect";
      judg.textContent = `❌ 不正解があります（必要箇所 ${targetCorrect} / ${targetTotal} 箇所正解）赤枠の正解を確認しましょう`;
    }

    document.getElementById("q2ExplanationText").textContent = q.explanation;
    document.getElementById("q2ResultSection").classList.remove("hidden");
    document.getElementById("q2CheckBtn").classList.add("hidden");
    document.getElementById("q2NextBtn").classList.remove("hidden");
  });

  document.getElementById("q2NextBtn").addEventListener("click", () => {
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