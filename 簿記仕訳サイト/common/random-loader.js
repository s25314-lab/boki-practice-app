/* =========================================================================
   common/random-loader.js
   1. フォルダの manifest.js に登録されたファイルからランダムに1つだけ同期読み込み
   2. 読み込まれた問題リストの順番もランダムにシャッフルして出題
   ========================================================================= */
(function () {
  const manifest = window.QUESTION_MANIFEST;
  if (!manifest || !Array.isArray(manifest.files) || manifest.files.length === 0) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode");
  const isFullLoadMode = (mode === "review" || mode === "checked");

  // 読み込むファイルリストを決定
  let selectedFiles = [];
  if (isFullLoadMode) {
    // 復習・チェック済みモード時は該当IDを漏れなく探すため全ファイル読み込み
    selectedFiles = manifest.files.slice();
  } else {
    // 通常演習時はフォルダ内からランダムに1ファイルだけ選択して軽量化
    const randomIdx = Math.floor(Math.random() * manifest.files.length);
    selectedFiles = [manifest.files[randomIdx]];
  }

  // 本体JS（script.jsやq2.jsなど）より先に確実に読み込み完了させるため同期出力
  selectedFiles.forEach(function (fileName) {
    if (!fileName) return;
    document.write('<script src="' + manifest.folder + '/' + fileName + '"><\/script>');
  });

  // 配列の中身をランダムに並び替える関数（フィッシャー–イェーツ法）
  function shuffleArray(arr) {
    if (!Array.isArray(arr) || arr.length <= 1) return;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
  }

  // 問題配列が読み込まれた直後（DOMContentLoaded発火前）に問題順もシャッフル
  window.addEventListener("DOMContentLoaded", function () {
    const targetGlobals = [
      "ALL_QUESTIONS",
      "Q2_QUESTIONS",
      "Q3_QUESTIONS",
      "BOKI2_Q1_QUESTIONS",
      "BOKI2_Q2_QUESTIONS",
      "BOKI2_Q3_QUESTIONS",
      "BOKI2_Q4_QUESTIONS",
      "BOKI2_Q5_QUESTIONS"
    ];

    targetGlobals.forEach(function (varName) {
      if (Array.isArray(window[varName])) {
        shuffleArray(window[varName]);
      }
    });
  }, true); // キャプチャフェーズ(true)で各画面の初期化処理より先にシャッフルを実行
})();