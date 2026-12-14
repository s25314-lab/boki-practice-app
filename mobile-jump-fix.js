/* =========================================================================
   スマホ専用（画面幅 768px以下）問題番号ジャンプ補正スクリプト
   ※パソコン（769px以上）では一切動作しないため、PC版の挙動は100%維持されます。
   ========================================================================= */
(function () {
  function isMobileDevice() {
    return window.innerWidth <= 768;
  }

  function scrollToQuestionBoxOnMobile() {
    // パソコン幅の場合は何もしない（PCとスマホの設定を完全分離）
    if (!isMobileDevice()) return;

    // 移動先となる問題文のボックスを取得
    const target =
      document.querySelector(".question-box") ||
      document.querySelector("main") ||
      document.querySelector(".container");

    if (!target) return;

    // 画面描画が完了した直後に、一般的なスマホ画面（375px〜430px）で見やすい位置へ移動
    requestAnimationFrame(function () {
      setTimeout(function () {
        const rect = target.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const mobileTopMargin = 12; // スマホ画面上端からの余白(px)

        window.scrollTo({
          top: Math.max(0, rect.top + scrollTop - mobileTopMargin),
          behavior: "smooth"
        });
      }, 60);
    });
  }

  // ページ読み込み後、問題番号プルダウン（select）や問題ジャンプボタンの操作を監視
  document.addEventListener("DOMContentLoaded", function () {
    // 1. 問題番号プルダウン（例: q2QuestionSelect, b2q3QuestionSelect など）の変更時
    document.addEventListener("change", function (e) {
      if (!isMobileDevice()) return;
      if (e.target && e.target.tagName === "SELECT") {
        scrollToQuestionBoxOnMobile();
      }
    });

    // 2. 問題番号ボタンや目次リンク（#q- や data-q-index など）のクリック時
    document.addEventListener("click", function (e) {
      if (!isMobileDevice()) return;
      const btn = e.target.closest("button, a");
      if (!btn) return;

      const id = btn.id || "";
      const href = btn.getAttribute("href") || "";

      // シャッフルボタン・チェック問題切り替え・ページ内問題リンクに反応
      if (
        id.includes("Shuffle") ||
        id.includes("ToggleChecked") ||
        href.startsWith("#q")
      ) {
        scrollToQuestionBoxOnMobile();
      }
    });
  });
})();