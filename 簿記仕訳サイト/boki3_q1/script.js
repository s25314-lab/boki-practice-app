document.addEventListener("DOMContentLoaded", () => {
  if (typeof ALL_QUESTIONS === "undefined" || ALL_QUESTIONS.length === 0) {
    document.getElementById("questionText").textContent = "問題データ（questions.js）が読み込まれていません。";
    return;
  }

  const SET_SIZE = 10; // 1回の出題数
  const params = new URLSearchParams(window.location.search);
  const levelParam = params.get("level");
  const modeParam = params.get("mode");

  let wrongIds = JSON.parse(localStorage.getItem("boki3_wrong_ids") || "[]");
  let checkedIds = JSON.parse(localStorage.getItem("boki3_checked_ids") || "[]");

  let questionPool = [];
  let currentIndex = 0;
  let sessionCorrectCount = 0;

  const modeBadge = document.getElementById("modeBadge");

  // 対象母集団を取得してランダムに10問抽出する関数
  function buildRandomSet() {
    wrongIds = JSON.parse(localStorage.getItem("boki3_wrong_ids") || "[]");
    checkedIds = JSON.parse(localStorage.getItem("boki3_checked_ids") || "[]");

    let baseList = [];
    if (modeParam === "review") {
      baseList = ALL_QUESTIONS.filter(q => wrongIds.includes(q.id));
      modeBadge.textContent = "🔄 第1問 復習モード（最大10問）";
      modeBadge.style.background = "#fee2e2";
      modeBadge.style.color = "#b91c1c";
    } else if (modeParam === "checked") {
      baseList = ALL_QUESTIONS.filter(q => checkedIds.includes(q.id));
      modeBadge.textContent = "☑ チェック選択問題（最大10問）";
      modeBadge.style.background = "#d1fae5";
      modeBadge.style.color = "#065f46";
    } else if (levelParam === "1" || levelParam === "2" || levelParam === "3") {
      const lv = Number(levelParam);
      baseList = ALL_QUESTIONS.filter(q => q.level === lv);
      const labels = {
        1: "★ 初級・基礎（10問セット）",
        2: "★★ 中級・標準（10問セット）",
        3: "★★★ 上級・決算整理（10問セット）"
      };
      modeBadge.textContent = labels[lv];
    } else {
      baseList = [...ALL_QUESTIONS];
      modeBadge.textContent = "全レベル混合ランダム（10問セット）";
    }

    // フィッシャー–イェーツのシャッフル
    const shuffled = [...baseList];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // 最大10問を切り出し
    questionPool = shuffled.slice(0, SET_SIZE);
    currentIndex = 0;
    sessionCorrectCount = 0;
  }

  function updateCounters() {
    document.getElementById("wrongCount").textContent = wrongIds.length;
    document.getElementById("checkedCountText").textContent = checkedIds.length;
    document.getElementById("sessionScoreText").textContent = sessionCorrectCount;
  }

  function renderPickerList() {
    const listEl = document.getElementById("pickerList");
    const targetList = (levelParam === "1" || levelParam === "2" || levelParam === "3")
      ? ALL_QUESTIONS.filter(q => q.level === Number(levelParam))
      : ALL_QUESTIONS;

    listEl.innerHTML = targetList.map(q => {
      const isChecked = checkedIds.includes(q.id) ? "checked" : "";
      const stars = "★".repeat(q.level);
      return `
        <label class="picker-item">
          <input type="checkbox" data-qid="${q.id}" ${isChecked}>
          <span><strong>[No.${q.id} / ${stars}]</strong> ${q.question}</span>
        </label>
      `;
    }).join("");

    listEl.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener("change", (e) => {
        const qid = Number(e.target.dataset.qid);
        if (e.target.checked) {
          if (!checkedIds.includes(qid)) checkedIds.push(qid);
        } else {
          checkedIds = checkedIds.filter(id => id !== qid);
        }
        localStorage.setItem("boki3_checked_ids", JSON.stringify(checkedIds));
        updateCounters();
        if (questionPool[currentIndex] && questionPool[currentIndex].id === qid) {
          document.getElementById("currentCheckMark").checked = e.target.checked;
        }
      });
    });
  }

  document.getElementById("togglePickerBtn").addEventListener("click", () => {
    const panel = document.getElementById("pickerPanel");
    panel.classList.toggle("hidden");
    if (!panel.classList.contains("hidden")) renderPickerList();
  });
  document.getElementById("closePickerBtn").addEventListener("click", () => {
    document.getElementById("pickerPanel").classList.add("hidden");
  });
  document.getElementById("clearAllChecksBtn").addEventListener("click", () => {
    checkedIds = [];
    localStorage.setItem("boki3_checked_ids", JSON.stringify(checkedIds));
    updateCounters();
    renderPickerList();
    document.getElementById("currentCheckMark").checked = false;
  });
  document.getElementById("startCheckedOnlyBtn").addEventListener("click", () => {
    if (checkedIds.length === 0) {
      alert("チェックを入れた問題がまだ0問です。問題にチェックを入れてから押してください。");
      return;
    }
    location.href = "q1.html?mode=checked";
  });

  document.getElementById("currentCheckMark").addEventListener("change", (e) => {
    const q = questionPool[currentIndex];
    if (!q) return;
    if (e.target.checked) {
      if (!checkedIds.includes(q.id)) checkedIds.push(q.id);
    } else {
      checkedIds = checkedIds.filter(id => id !== q.id);
    }
    localStorage.setItem("boki3_checked_ids", JSON.stringify(checkedIds));
    updateCounters();
  });

  function buildFourJournalRows(containerId, choices) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";
    const optionsHtml = `<option value="">-- 勘定科目を選択 --</option>` +
      choices.map(c => `<option value="${c}">${c}</option>`).join("");

    for (let i = 0; i < 4; i++) {
      const row = document.createElement("div");
      row.className = "journal-row";

      const select = document.createElement("select");
      select.innerHTML = optionsHtml;

      const input = document.createElement("input");
      input.type = "text";
      input.inputMode = "numeric";
      input.placeholder = "金額（円）";

      row.appendChild(select);
      row.appendChild(input);
      container.appendChild(row);
    }
  }

  function renderQuestion() {
    updateCounters();
    document.getElementById("summarySection").classList.add("hidden");

    if (questionPool.length === 0) {
      document.getElementById("quizMain").classList.add("hidden");
      document.getElementById("emptySection").classList.remove("hidden");
      if (modeParam === "review") {
        document.getElementById("emptyTitle").textContent = "🎉 第1問の復習リストは空です！";
        document.getElementById("emptyDesc").textContent = "間違えた仕訳問題はすべて克服しました。";
      } else if (modeParam === "checked") {
        document.getElementById("emptyTitle").textContent = "☑ チェックした問題がありません";
        document.getElementById("emptyDesc").textContent = "上の「チェック選択一覧を開く」から解きたい問題にチェックを入れてください。";
      }
      return;
    }

    document.getElementById("quizMain").classList.remove("hidden");
    document.getElementById("emptySection").classList.add("hidden");

    const q = questionPool[currentIndex];
    const levelNames = { 1: "★ 初級", 2: "★★ 中級", 3: "★★★ 上級" };

    document.getElementById("progressText").textContent = `問題 ${currentIndex + 1} / ${questionPool.length}`;
    document.getElementById("levelBadge").textContent = levelNames[q.level] || "仕訳";
    document.getElementById("questionIdText").textContent = `No.${q.id}`;
    document.getElementById("questionText").textContent = q.question;
    document.getElementById("currentCheckMark").checked = checkedIds.includes(q.id);

    buildFourJournalRows("debitRows", q.choices);
    buildFourJournalRows("creditRows", q.choices);

    const nextBtn = document.getElementById("nextBtn");
    nextBtn.textContent = (currentIndex === questionPool.length - 1) ? "今回の結果を見る →" : "次の問題へ →";

    document.getElementById("checkBtn").classList.remove("hidden");
    nextBtn.classList.add("hidden");
    document.getElementById("resultSection").classList.add("hidden");
  }

  function showSummary() {
    document.getElementById("quizMain").classList.add("hidden");
    document.getElementById("summarySection").classList.remove("hidden");

    const total = questionPool.length;
    const rate = Math.round((sessionCorrectCount / total) * 100);
    document.getElementById("finalScoreText").textContent = `${sessionCorrectCount} / ${total} 問正解`;
    document.getElementById("finalRateText").textContent = `正答率 ${rate}%`;

    let msg = "よく頑張りました！間違えた問題は復習リストから解きなおせます。";
    if (rate === 100) msg = "🎉 全問正解です！この調子で次のセットも制覇しましょう！";
    else if (rate >= 80) msg = "👏 合格ライン突破の素晴らしい成績です！";
    document.getElementById("summaryMessage").textContent = msg;

    const retryBtn = document.getElementById("retryWrongBtn");
    retryBtn.disabled = wrongIds.length === 0;
    retryBtn.textContent = `復習リストを解きなおす (${wrongIds.length}問)`;
  }

  function readRows(containerId) {
    const rows = document.querySelectorAll(`#${containerId} .journal-row`);
    const result = [];
    rows.forEach(r => {
      const account = r.querySelector("select").value;
      const rawAmt = r.querySelector("input").value.replace(/[,，\s]/g, "");
      const amount = Number(rawAmt);
      if (account && rawAmt !== "" && !isNaN(amount) && amount > 0) {
        result.push({ account, amount });
      }
    });
    return result;
  }

  function isSideEqual(userArr, ansArr) {
    if (userArr.length !== ansArr.length) return false;
    const sortFn = (a, b) => (a.account + a.amount).localeCompare(b.account + b.amount);
    const u = [...userArr].sort(sortFn);
    const a = [...ansArr].sort(sortFn);
    return u.every((item, i) => item.account === a[i].account && item.amount === a[i].amount);
  }

  document.getElementById("checkBtn").addEventListener("click", () => {
    const q = questionPool[currentIndex];
    const userDebit = readRows("debitRows");
    const userCredit = readRows("creditRows");

    document.querySelectorAll(".journal-row select, .journal-row input").forEach(el => {
      el.disabled = true;
    });

    const isCorrect = isSideEqual(userDebit, q.debit) && isSideEqual(userCredit, q.credit);

    wrongIds = JSON.parse(localStorage.getItem("boki3_wrong_ids") || "[]");
    if (isCorrect) {
      sessionCorrectCount++;
      wrongIds = wrongIds.filter(id => id !== q.id);
    } else {
      if (!wrongIds.includes(q.id)) wrongIds.push(q.id);
    }
    localStorage.setItem("boki3_wrong_ids", JSON.stringify(wrongIds));
    updateCounters();

    const judg = document.getElementById("judgmentText");
    judg.textContent = isCorrect ? "⭕ 正解です！" : "❌ 不正解です。模範解答を確認しましょう";
    judg.className = "judgment " + (isCorrect ? "correct" : "incorrect");

    const formatLines = (arr) => arr.map(x => `<div class="correct-line"><span>${x.account}</span><span>${x.amount.toLocaleString()} 円</span></div>`).join("");
    document.getElementById("correctAnswerBox").innerHTML = `
      <div class="correct-col"><h5>借方（左側）</h5>${formatLines(q.debit)}</div>
      <div class="correct-col"><h5>貸方（右側）</h5>${formatLines(q.credit)}</div>
    `;
    document.getElementById("explanationText").textContent = q.explanation;

    document.getElementById("resultSection").classList.remove("hidden");
    document.getElementById("checkBtn").classList.add("hidden");
    document.getElementById("nextBtn").classList.remove("hidden");
  });

  document.getElementById("nextBtn").addEventListener("click", () => {
    if (currentIndex + 1 >= questionPool.length) {
      showSummary();
    } else {
      currentIndex++;
      renderQuestion();
    }
  });

  document.getElementById("nextSetBtn").addEventListener("click", () => {
    buildRandomSet();
    renderQuestion();
  });

  document.getElementById("retryWrongBtn").addEventListener("click", () => {
    location.href = "q1.html?mode=review";
  });

  // 初回セット構築＆表示
  buildRandomSet();
  renderQuestion();
});