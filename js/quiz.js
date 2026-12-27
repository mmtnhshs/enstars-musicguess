/* あんスタ楽曲当てクイズ：サイトがランダムに選んだ1曲を、プレイヤーが4択の質問を選びながら当てる。
   曲データ（js/data.js）と質問・判定（js/app.js の前半）は楽曲当てゲームと共通。 */
(async function(){
  // js/app.js の質問・判定部分（描画より前）だけを読み込む
  async function loadCore(){
    if (typeof QUESTIONS !== "undefined") return;           // 1ファイル版では埋め込み済み
    const src = await (await fetch("js/app.js", {cache:"no-cache"})).text();
    const core = src.split("/* ---------- rendering")[0].split("\n").filter(l => !l.includes("document.")).join("\n");
    const sc = document.createElement("script"); sc.textContent = core; document.head.append(sc);
  }
  await loadCore();

  const stage = document.getElementById("stage");
  const histEl = document.getElementById("history"), histPanel = document.getElementById("historyPanel");
  const candPanel = document.getElementById("candPanel");
  const QUIZ_URL = "https://mmtnhshs.github.io/enstars-musicguess/quiz.html";
  const TAG = "ENST楽曲当てクイズ";
  const LEVELS = [
    {k:"mv",   name:"MVありのみ",       desc:"アプリでMVが見られる曲だけ", f:s => s.mv},
    {k:"unit", name:"ユニット曲のみ",     desc:"ユニット名義の曲だけ（ソロ・シャッフル・全体曲などは除く）", f:s => s.y === "unit"},
    {k:"all",  name:"ソロ曲を含む全曲",   desc:"収録曲すべて", f:() => true},
  ];
  const FAM = id => { const f = id.split(":")[0]; return f === "first" || f === "row" ? "letter" : f; };

  const st = {};
  function el(tag, attrs={}, ...kids){
    const e = document.createElement(tag);
    for (const [k,v] of Object.entries(attrs)){
      if (k === "class") e.className = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
    }
    for (const k of kids) if (k !== "" && k != null) e.append(k);
    return e;
  }
  const level5 = f => f >= 0.99 ? 0 : f >= 0.74 ? 1 : f > 0.26 ? 2 : f > 0.01 ? 3 : 4;
  const LABELS = ["はい", "たぶんはい", "どちらとも", "たぶんいいえ", "いいえ"];
  const CLS = ["a-yes", "a-yes", "", "a-no", "a-no"];

  // 今の候補を「はい側」「いいえ側」に分けられる質問だけを選択肢にする
  function splitOf(qi){
    let y = 0, n = 0;
    for (const i of st.cands){ const v = M[qi][i]; if (v >= 0.75) y++; else if (v <= 0.25) n++; }
    return {y, n};
  }
  function pickChoices(){
    const asked = new Set(st.asked.map(a => a.qi));
    const usedLetter = st.asked.some(a => FAM(QUESTIONS[a.qi].id) === "letter");
    const pool = [];
    for (let qi = 0; qi < QUESTIONS.length; qi++){
      const q = QUESTIONS[qi];
      if (q.confirm || asked.has(qi)) continue;
      const fam = FAM(q.id);
      // 頭文字の質問は一気に絞れてしまうので、候補が20曲以下になってから。使うのも1回まで（候補5曲以下なら例外）
      if (fam === "letter" && (st.cands.length > 20 || (usedLetter && st.cands.length > 5))) continue;
      const {y, n} = splitOf(qi);
      if (!y || !n) continue;                                   // 候補が動かない質問は出さない
      const bal = Math.min(y, n) / st.cands.length;             // 半々に近いほど効く質問
      pool.push({qi, fam, w: 0.15 + bal});
    }
    // 4つ選ぶ。同じ系統（キャラ・ユニット・事務所・頭文字など）は1ターンに1つまで。重みつきランダム
    const out = [], fams = new Set();
    const rest = pool.slice();
    while (out.length < 4 && rest.length){
      const cand = rest.filter(c => !fams.has(c.fam));
      const from = cand.length ? cand : rest;
      let r = Math.random() * from.reduce((s, c) => s + c.w, 0), pick = from[0];
      for (const c of from){ r -= c.w; if (r <= 0){ pick = c; break; } }
      out.push(pick.qi); fams.add(pick.fam); rest.splice(rest.indexOf(pick), 1);
    }
    return out;
  }

  function renderHistory(){
    histEl.replaceChildren(...st.asked.map(a => el("li", {}, el("span", {}, a.text + "　"), el("b", {}, a.label))));
    histPanel.hidden = st.asked.length === 0;
  }
  function renderCands(){
    candPanel.hidden = false;
    const input = el("input", {type:"search", id:"candSearch", placeholder:"候補を曲名・ユニット名・読みで絞り込む", "aria-label":"候補を検索", autocomplete:"off"});
    const list = el("div", {class:"results", id:"candList"});
    const norm = t => (t || "").normalize("NFKC").toLowerCase().replace(/[\s・、。'’"“”]/g, "");
    const show = () => {
      const q = norm(input.value);
      const items = st.cands.map(i => SONGS[i]).filter(s => !q || norm(s.t).includes(q) || norm(s.a).includes(q) || norm(s.r).includes(q))
        .sort((a, b) => (a.r || a.t).localeCompare(b.r || b.t, "ja"));
      list.replaceChildren(...items.slice(0, 60).map(s => el("button", {type:"button", onclick:() => guess(SONGS.indexOf(s))}, s.t + "（" + s.a + "）")));
      if (items.length > 60) list.append(el("p", {class:"catalog-count"}, "ほか " + (items.length - 60) + " 曲。検索で絞り込んでください。"));
    };
    input.addEventListener("input", show);
    candPanel.replaceChildren(el("h2", {}, "候補から答える（残り " + st.cands.length + " 曲）"),
      el("p", {class:"lead"}, "分かったら曲を押して答えてください。はずれると、その曲は候補から外れます。"), input, list);
    show();
  }

  function renderIntro(){
    candPanel.hidden = true; histPanel.hidden = true;
    stage.replaceChildren(
      el("p", {class:"question"}, "サイトが選んだあんスタの曲を、質問して当ててください。"),
      el("p", {class:"lead"}, "毎回4つの質問から1つを選ぶと、その曲について「はい」「いいえ」などで答えます。できるだけ少ない質問で当ててみてください。"),
      el("div", {class:"levels"}, ...LEVELS.map(L => {
        const n = SONGS.filter(L.f).length;
        return el("button", {type:"button", class:"level", id:"lv-" + L.k, onclick:() => start(L)},
          el("strong", {}, L.name), el("span", {}, L.desc + "（" + n + "曲）"));
      }))
    );
  }

  function start(L){
    st.level = L;
    st.cands = SONGS.map((s, i) => i).filter(i => L.f(SONGS[i]));
    st.target = st.cands[Math.floor(Math.random() * st.cands.length)];
    st.asked = []; st.miss = 0; st.last = null;
    turn();
  }

  function turn(){
    renderHistory();
    const choices = pickChoices();
    const kids = [
      el("div", {class:"qmeta"}, el("span", {class:"qno"}, el("b", {}, String(st.asked.length + 1)), "問目"),
        el("span", {}, st.level.name + " ／ 候補 " + st.cands.length + " 曲" + (st.miss ? " ／ はずれ " + st.miss + " 回" : ""))),
    ];
    if (st.last) kids.push(el("p", {class:"lastans"}, st.last.text + " → ", el("b", {}, st.last.label),
      st.last.out ? "（候補が " + st.last.out + " 曲減りました）" : "（候補は減りませんでした）"));
    if (st.cands.length === 1){
      kids.push(el("p", {class:"question"}, "候補が1曲に絞れました。下の候補から答えてください。"));
    } else if (!choices.length){
      kids.push(el("p", {class:"question"}, "これ以上候補を絞れる質問がありません。下の候補から答えてください。"));
    } else {
      kids.push(el("p", {class:"question"}, "どれを聞きますか？"),
        el("div", {class:"qchoices"}, ...choices.map(qi => el("button", {type:"button", onclick:() => ask(qi)}, QUESTIONS[qi].text))));
    }
    kids.push(el("div", {class:"row sub-actions"},
      el("button", {class:"ghost", id:"giveupBtn", onclick:giveUp}, "降参して答えを見る"),
      el("button", {class:"ghost", id:"restartBtn", onclick:renderIntro}, "難易度を選び直す")));
    stage.replaceChildren(...kids);
    renderCands();
  }

  function ask(qi){
    const f = M[qi][st.target], a = level5(f);
    const before = st.cands.length;
    // 答えと食い違う曲を候補から外す（データの値と答えの差が0.5を超える曲）
    st.cands = st.cands.filter(i => Math.abs(M[qi][i] - f) <= 0.5);
    const rec = {qi, text: QUESTIONS[qi].text, label: LABELS[a], out: before - st.cands.length};
    st.asked.push(rec); st.last = rec;
    turn();
  }

  function guess(i){
    if (i === st.target) return finish(true);
    st.miss++;
    st.cands = st.cands.filter(x => x !== i);
    st.last = {text: "「" + SONGS[i].t + "」？", label: "はずれ", out: 1};
    turn();
  }
  function giveUp(){ finish(false); }

  function mvBox(s){
    if (s.yt){
      return el("div", {class:"mvbox"},
        el("div", {class:"mvframe"}, el("iframe", {src:"https://www.youtube-nocookie.com/embed/" + s.yt, title:s.t + " MV", loading:"lazy",
          allow:"accelerometer; encrypted-media; gyroscope; picture-in-picture", allowfullscreen:""})),
        el("p", {class:"mvlink"}, el("a", {href:"https://www.youtube.com/watch?v=" + s.yt, target:"_blank", rel:"noopener"}, "YouTubeで開く")));
    }
    return "";
  }
  function shareRow(text){
    const url = QUIZ_URL;
    const x = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url) + "&hashtags=" + encodeURIComponent(TAG);
    const line = "https://social-plugins.line.me/lineit/share?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(text);
    const copy = el("button", {class:"share", type:"button"}, "リンクをコピー");
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(text + " " + url); copy.textContent = "コピーしました"; } catch(e){ copy.textContent = "コピーできませんでした"; }
      setTimeout(() => copy.textContent = "リンクをコピー", 2000);
    };
    return el("div", {class:"share-row"}, el("a", {class:"share", href:x, target:"_blank", rel:"noopener"}, "Xでシェア"),
      el("a", {class:"share", href:line, target:"_blank", rel:"noopener"}, "LINEで送る"), copy);
  }
  function finish(ok){
    const s = SONGS[st.target];
    renderHistory(); candPanel.hidden = true;
    const type = {unit:"ユニット曲", solo:"ソロ曲", shuffle:"シャッフル・企画曲", es:"全体曲", vs:"VS曲", collab:"合同曲"}[s.y];
    const n = st.asked.length;
    stage.replaceChildren(
      el("div", {class:"qmeta"}, el("span", {class:"qno"}, ok ? "正解！" : "答え"),
        el("span", {}, st.level.name + (ok ? " ／ 質問 " + n + " 問" + (st.miss ? "・はずれ " + st.miss + " 回" : "") : ""))),
      el("p", {class:"guess-title"}, s.t),
      el("p", {class:"guess-artist"}, "歌：" + s.a),
      el("p", {class:"facts"}, [type, s.mv ? "MVあり" : "MVなし", s.sl ? "スタライ披露あり" : "スタライ披露なし"].join("　/　")),
      mvBox(s),
      s.fw ? el("p", {class:"mvlink"}, el("a", {href:s.fw, target:"_blank", rel:"noopener"}, /sonymusic/.test(s.fw) ? "ソニーミュージックのアーティストページ" : "配信サービスで聴く")) : "",
      el("div", {class:"row"},
        el("button", {class:"primary", id:"againBtn", onclick:() => start(st.level)}, "同じ難易度でもう一度"),
        el("button", {id:"levelBtn", onclick:renderIntro}, "難易度を選び直す")),
      shareRow(ok ? "あんスタ楽曲当てクイズ【" + st.level.name + "】で「" + s.t + "」を" + n + "問の質問で当てました！" + (st.miss ? "（はずれ" + st.miss + "回）" : "")
                  : "あんスタ楽曲当てクイズ【" + st.level.name + "】に挑戦しました！")
    );
  }

  renderIntro();
})();
