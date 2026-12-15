/* =========================================================================
   スマホ専用（画面幅 768px以下）日商簿記3級メニュー（boki3.html）ジャンプ補正
   ※2級（boki2.html）およびパソコン版（769px以上）には一切干渉しません。
   ========================================================================= */
(function () {
  function isMobileView() {
    return window.innerWidth <= 768;
  }

  // 指定したキーワードを含む見出し・枠（大問ボックス）を探して座標へ移動する
  function scrollToSectionByKeywords(keywords) {
    if (!isMobileView()) return;

    // ページ内の見出しやセクションタイトルを上から順に検索（上部バッジ自体は除外）
    const headings = document.querySelectorAll("h2, h3, .section-title, .part-title, .card-title");
    let targetBox = null;

    for (let i = 0; i < headings.length; i++) {
      const el = headings[i];
      // ページ最上部のヘッダー・統計バー内は除外
      if (el.closest("header, .app-header, .stats-bar, .hero-stats")) continue;

      const text = (el.textContent || "").replace(/\s+/g, "");
      const matched = keywords.some(function (kw) {
        return text.includes(kw);
      });

      if (matched) {
        // 見出しを囲む大問の枠（section / divカード）を取得
        targetBox = el.closest("section, .menu-section, .part-section, .card, .category-box") || el;
        break;
      }
    }

    if (!targetBox) return;

    const rect = targetBox.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const mobileTopMargin = 14; // スマホ画面上端からの余白(px)

    window.scrollTo({
      top: Math.max(0, rect.top + scrollTop - mobileTopMargin),
      behavior: "smooth"
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    // 2級ページ（boki2）では一切動作させない
    const path = window.location.pathname;
    if (path.includes("boki2")) return;

    // 3級メニュー画面（boki3.html）の上部「収録数・問題数」バッジへのクリック設定
    if (path.includes("boki3") || document.title.includes("3級")) {
      const topBadges = document.querySelectorAll(
        "header a, header button, header .stat-item, header .stat-box, .stats-bar span, .stats-bar a, .stats-bar div, .hero-stats > div, .hero-stats > a"
      );

      topBadges.forEach(function (badge) {
        const label = (badge.textContent || "").replace(/\s+/g, "");

        // 第1問（仕訳収録数）のバッジ
        if (label.includes("第1問") || label.includes("第１問") || label.includes("仕訳収録")) {
          badge.style.cursor = "pointer";
          badge.addEventListener("click", function (e) {
            if (!isMobileView()) return;
            e.preventDefault();
            e.stopPropagation();
            scrollToSectionByKeywords(["難易度別", "第1問", "第１問"]);
          });
        }
        // 第2問（実践問題の問題数）のバッジ
        else if (label.includes("第2問") || label.includes("第２問") || label.includes("実践問題")) {
          badge.style.cursor = "pointer";
          badge.addEventListener("click", function (e) {
            if (!isMobileView()) return;
            e.preventDefault();
            e.stopPropagation();
            scrollToSectionByKeywords(["商品有高帳", "勘定記入", "第2問", "第２問"]);
          });
        }
        // 第3問（決算書作成・精算表の問題数）のバッジ
        else if (label.includes("第3問") || label.includes("第３問") || label.includes("決算")) {
          badge.style.cursor = "pointer";
          badge.addEventListener("click", function (e) {
            if (!isMobileView()) return;
            e.preventDefault();
            e.stopPropagation();
            scrollToSectionByKeywords(["8桁精算表", "決算書作成", "第3問", "第３問"]);
          });
        }
      });
    }
  });
})();