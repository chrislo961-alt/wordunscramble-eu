(() => {
  const puzzles = [
    ["abdemno", "b"], ["abcdetu", "a"], ["ablmnor", "b"], ["abinort", "b"],
    ["abcdenu", "a"], ["abginsu", "a"], ["abeisuv", "a"], ["aceorsy", "o"],
    ["acdeint", "c"], ["acmnopy", "a"], ["acdinor", "c"], ["acnostu", "c"],
    ["acginsu", "a"], ["acdehiv", "a"], ["aciostu", "a"], ["aceiqru", "r"],
    ["acdeitv", "a"], ["acdinot", "c"], ["acdejnt", "a"], ["adejstu", "a"],
    ["adgimnt", "d"], ["adinopt", "d"], ["acdensv", "c"], ["acdginv", "a"],
    ["adegntv", "d"], ["adersvy", "v"], ["adginsv", "d"], ["adiorsv", "a"],
    ["acdeotv", "a"], ["acehist", "i"]
  ];
  const $ = id => document.getElementById(id);
  const dayNumber = Math.floor(Date.now() / 86400000);
  const dayKey = new Date().toISOString().slice(0, 10);
  const [letters, center] = puzzles[dayNumber % puzzles.length];
  let valid = [], found = [], score = 0, shuffled = [...letters];

  function storageGet(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }
  function storageSet(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }
  function setMessage(text, kind = "") {
    $("game-message").textContent = text;
    $("game-message").className = `game-message ${kind}`.trim();
  }
  function points(word) {
    const pangram = [...letters].every(letter => word.includes(letter));
    return (word.length === 4 ? 1 : word.length) + (pangram ? 7 : 0);
  }
  function renderWheel() {
    const outer = shuffled.filter(letter => letter !== center);
    const order = [outer[0], outer[1], outer[2], center, outer[3], outer[4], outer[5]];
    $("letter-wheel").innerHTML = order.map((letter, index) =>
      `<button type="button" class="letter-tile${index === 3 ? " center" : ""}" data-letter="${letter}" aria-label="Add letter ${letter.toUpperCase()}">${letter}</button>`
    ).join("");
    $("letter-wheel").querySelectorAll("button").forEach(button => button.addEventListener("click", () => {
      $("game-word").value += button.dataset.letter;
      $("game-word").focus();
    }));
  }
  function update() {
    score = found.reduce((total, word) => total + points(word), 0);
    $("game-found").textContent = found.length;
    $("game-score").textContent = score;
    $("game-progress").style.width = `${Math.min(100, found.length * 10)}%`;
    $("game-total-note").textContent = `${found.length} of ${valid.length} possible words`;
    $("game-words").innerHTML = found.length
      ? [...found].sort((a, b) => b.length - a.length || a.localeCompare(b)).map(word => `<li>${word}<span>+${points(word)}</span></li>`).join("")
      : '<li class="empty-word">No words yet — your first one is waiting.</li>';
    storageSet(`letter-loop:${dayKey}`, found);
    if (found.length >= 10) completeDay();
  }
  function completeDay() {
    const history = storageGet("letter-loop:history", {});
    if (!history[dayKey]) {
      history[dayKey] = true;
      storageSet("letter-loop:history", history);
    }
    const dates = Object.keys(history).sort().reverse();
    let streak = 0, cursor = new Date(`${dayKey}T00:00:00Z`);
    while (history[cursor.toISOString().slice(0, 10)]) {
      streak++;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
    $("game-streak").textContent = streak;
    setMessage("Daily challenge complete! Keep finding words to raise your score.", "success");
  }
  function submit() {
    const input = $("game-word");
    const word = input.value.trim().toLowerCase().replace(/[^a-z]/g, "");
    input.value = "";
    if (word.length < 4) return setMessage("Words need at least four letters.", "error");
    if (!word.includes(center)) return setMessage(`Every word must include ${center.toUpperCase()}.`, "error");
    if ([...word].some(letter => !letters.includes(letter))) return setMessage("That word uses a letter outside today's wheel.", "error");
    if (!valid.includes(word)) return setMessage("That word is not in this game's common-word list.", "error");
    if (found.includes(word)) return setMessage("You already found that word.", "error");
    found.push(word);
    setMessage([...letters].every(letter => word.includes(letter)) ? `Seven-letter loop! ${word.toUpperCase()} earns a bonus.` : `${word.toUpperCase()} added.`, "success");
    update();
  }
  function hint() {
    const answer = valid.filter(word => !found.includes(word)).sort((a, b) => b.length - a.length || a.localeCompare(b))[0];
    if (!answer) return setMessage("You found every accepted word. Excellent work!", "success");
    setMessage(`Hint: try a ${answer.length}-letter word beginning with ${answer[0].toUpperCase()}.`);
  }
  async function share() {
    const text = `Daily Letter Loop ${dayKey}\n${found.length >= 10 ? "✅" : "🔤"} ${found.length}/10 words · ${score} points\nhttps://wordunscramble.eu/daily-word-game/`;
    try {
      if (navigator.share) await navigator.share({ title: "Daily Letter Loop", text });
      else { await navigator.clipboard.writeText(text); setMessage("Result copied to your clipboard.", "success"); }
    } catch (error) { if (error?.name !== "AbortError") setMessage("Sharing is unavailable in this browser.", "error"); }
  }
  async function init() {
    try {
      const response = await fetch("/data/common.txt");
      if (!response.ok) throw new Error("Word list unavailable");
      const allowed = new Set(letters);
      valid = (await response.text()).trim().split(/\s+/).filter(word =>
        word.length >= 4 && word.length <= 9 && word.includes(center) && [...word].every(letter => allowed.has(letter))
      );
      found = storageGet(`letter-loop:${dayKey}`, []).filter(word => valid.includes(word));
      $("game-loading").hidden = true;
      $("game-board").hidden = false;
      renderWheel();
      update();
      const history = storageGet("letter-loop:history", {});
      if (!history[dayKey]) {
        const yesterday = new Date(`${dayKey}T00:00:00Z`); yesterday.setUTCDate(yesterday.getUTCDate() - 1);
        let streak = 0, cursor = yesterday;
        while (history[cursor.toISOString().slice(0, 10)]) { streak++; cursor.setUTCDate(cursor.getUTCDate() - 1); }
        $("game-streak").textContent = streak;
      }
      $("game-submit").addEventListener("click", submit);
      $("game-word").addEventListener("keydown", event => { if (event.key === "Enter") submit(); });
      $("game-shuffle").addEventListener("click", () => {
        const outer = shuffled.filter(letter => letter !== center).sort(() => Math.random() - .5);
        shuffled = [center, ...outer]; renderWheel(); $("game-word").focus();
      });
      $("game-hint").addEventListener("click", hint);
      $("game-share").addEventListener("click", share);
    } catch {
      $("game-loading").textContent = "The puzzle could not load. Please refresh and try again.";
      $("game-loading").classList.add("error");
    }
  }
  init();
})();
