/* =========================================================================
   スマホ専用（画面幅 768px以下）大問ボックス座標基準ジャンプスクリプト
   ※パソコン（769px以上）では一切動作しないため、PC版の設定とは絶対に混ざりません。
   ========================================================================= */
(function () {
  // 1. スマホ判定（一般的なスマホ画面幅 375px〜430px を含む 768px以下）
  function isMobileView() {
    return window.innerWidth <= 768;
  }

  // 2. 大問のボックスを探して、その実際の座標を目印に移動する関数
  function jumpToTargetSectionBox(clickedElement) {
    // パソコン幅の場合は何もしない（PC版の挙動を100%保護）
    if (!isMobileView()) return;

    let targetBox = null;

    // クリックされたボタンやリンクに飛び先（#id や data-target）が指定されている場合はそれを優先
    if (clickedElement) {
      const href = clickedElement.getAttribute("href");
      const dataTarget = clickedElement.getAttribute("data-target");
      const selector = (href && href.startsWith("#") && href.length > 1) ? href : dataTarget;

      if (selector) {
        const linkedEl = document.querySelector(selector);
        if (linkedEl) {
          // 飛び先要素自身、またはそれを含む大問ボックスを取得
          targetBox = linkedEl.closest(".question-box, .part-section, .menu-card, section") || linkedEl;
        }
      }
    }

    // 特定のID指定がない場合（問題番号プルダウン変更やシャッフル時など）は、現在表示中の大問ボックスを目印にする
    if (!targetBox) {
      const candidates = document.querySelectorAll(
        ".question-box, #q1Main, #q2Main, #q3Main, #b2q1Main, #b2q2Main, #b2q3Main, #b2q4Main, #b2q5Main"
      );
      for (let i = 0; i < candidates.length; i++) {
        // hiddenクラスが付いておらず、画面上に表示されている大問ボックスを採用
        if (!candidates[i].classList.contains("hidden") && candidates[i].offsetHeight > 0) {
          targetBox = candidates[i];
          break;
        }
      }
    }

    if (!targetBox) return;

    // 画面の描画・高さ計算が完了した直後に大問ボックスの座標を取得して移動
    requestAnimationFrame(function () {
      setTimeout(function () {
        // 大問ボックスのページ最上部からの絶対Y座標を計算
        const boxRect = targetBox.getBoundingClientRect();
        const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
        const boxAbsoluteTop = boxRect.top + currentScrollY;

        // スマホ画面の上端に大問ボックスがピタッと収まる余白（12px）を引いた座標へ移動
        const mobileTopOffset = 12;
        const destinationY = Math.max(0, boxAbsoluteTop - mobileTopOffset);

        window.scrollTo({
          top: destinationY,
          behavior: "smooth"
        });
      }, 80);
    });
  }

  // 3. スマホ操作時のイベント監視
  document.addEventListener("DOMContentLoaded", function () {
    // 問題番号プルダウン（select）を変更したとき
    document.addEventListener("change", function (e) {
      if (!isMobileView()) return;
      if (e.target && e.target.tagName === "SELECT") {
        jumpToTargetSectionBox(e.target);
      }
    });

    // 問題数ボタン・目次リンク・シャッフルボタンなどをタップしたとき
    document.addEventListener("click", function (e) {
      if (!isMobileView()) return;
      const trigger = e.target.closest("button, a");
      if (!trigger) return;

      const id = trigger.id || "";
      const href = trigger.getAttribute("href") || "";
      const hasDataTarget = trigger.hasAttribute("data-target");

      if (
        href.startsWith("#") ||
        hasDataTarget ||
        id.includes("Shuffle") ||
        id.includes("ToggleChecked") ||
        id.includes("Next")
      ) {
        jumpToTargetSectionBox(trigger);
      }
    });

    // 別ページから「boki3.html#part2」のようにハッシュ付きURLで飛んできた場合の初期座標補正
    if (isMobileView() && window.location.hash) {
      const initialTarget = document.querySelector(window.location.hash);
      if (initialTarget) {
        jumpToTargetSectionBox(null);
      }
    }
  });
})();