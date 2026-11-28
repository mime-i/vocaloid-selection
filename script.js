
/* =================================
   あなたのボカロ各年1選
   メインプログラム
================================= */

// 年の一覧
const years = Array.from(
    { length: 20 },
    (_, i) => 2007 + i
  );
  
  // 各年の代表曲（動画IDを上から順に登録。上から1位、2位…となります）
  // 1年につき最大10曲まで登録できます。
  const rankingIds = {
    2007: [
      "sm1097445",
      "sm1715919",
      "sm1639267",
      "sm1274898",
      "sm1249071",
      "sm1588476",
      "sm1136355",
      "sm1050729",
      "sm1340413",
      "sm1204327"
    ],

    2008: [
      "sm2937784",
      "sm3504435",
      "sm3645817",
      "sm3133304",
      "sm2397344",
      "sm2406770",
      "sm5524166",
      "sm2085047",
      "sm4410647",
      "sm2053548"
    ],

    2009: [
      "sm6666016",
      "sm8082467",
      "sm8089993",
      "nm6049209",
      "sm7550182",
      "sm6119955",
      "sm7138245",
      "sm7528841",
      "sm6928368",
      "sm8269164"
    ],

    2010: [
      "sm10759623",
      "sm11809611",
      "sm9714351",
      "sm11398357",
      "sm12825985",
      "sm10393864",
      "sm10444862",
      "sm11956364",
      "sm12050471",
      "sm10122021"
    ],

    2011: [
      "sm15630734",
      "sm14583646",
      "sm15751190",
      "sm13386216",
      "sm14330479",
      "sm15022913",
      "sm15172108",
      "sm15308214",
      "sm16474954",
      "sm16110005"
    ],

    2012: [
      "sm17520775",
      "sm19133907",
      "sm18623327",
      "sm18406343",
      "sm17720979",
      "sm19466301",
      "sm18198019",
      "sm19532707",
      "sm18100389",
      "sm16702635"
    ],

    2013: [
      "sm22138447",
      "sm20244918",
      "sm20470051",
      "sm20116702",
      "sm21737751",
      "sm21764582",
      "sm20132624",
      "sm20296308",
      "sm21443197",
      "sm21720819"
    ],

    2014: [
      "sm24276234",
      "sm22960446",
      "sm24643818",
      "sm24892241",
      "sm24536934",
      "sm23648996",
      "sm23762151",
      "sm23750267",
      "sm23144598",
      "sm23189603"
    ],

    2015: [
      "sm26238908",
      "sm26661454",
      "sm27804706",
      "sm26885931",
      "sm26364502",
      "sm26161338",
      "sm25698086",
      "sm26848673",
      "sm26610255",
      "sm27057005"
    ],

    2016: [
      "sm27965309",
      "sm30177801",
      "sm29822304",
      "sm28576299",
      "sm30067009",
      "sm30156654",
      "sm29081909",
      "sm30105817",
      "sm28276238",
      "sm28974414"
    ],

    2017: [
      "sm31791630",
      "sm31606995",
      "sm31685272",
      "sm31533883",
      "sm30469574",
      "sm32076378",
      "sm30788596",
      "sm30978393",
      "sm30789907",
      "sm31485619"
    ],

    2018: [
      "sm33624822",
      "sm32798041",
      "sm33510542",
      "sm32727744",
      "sm33480697",
      "sm33546451",
      "sm33360604",
      "sm34359096",
      "sm33897535",
      "sm34145146"
    ],

    2019: [
      "sm36053074",
      "sm34470195",
      "sm34425299",
      "sm34871494",
      "sm35507640",
      "sm35866152",
      "sm35992766",
      "sm35933131",
      "sm35051597",
      "sm36109943"
    ],

    2020: [
      "sm37287661",
      "sm37198038",
      "sm37441963",
      "sm37507315",
      "sm37944844",
      "sm36668789",
      "sm36332327",
      "sm36731216",
      "sm37601066",
      "sm36314325"
    ],

    2021: [
      "sm39257413",
      "sm38833751",
      "sm39334235",
      "sm39608927",
      "sm39217773",
      "sm38387707",
      "sm38268550",
      "sm39300654",
      "sm38300091",
      "sm38824626"
    ],

    2022: [
      "sm41295783",
      "sm40676162",
      "sm40408445",
      "sm40089113",
      "sm39875801",
      "sm40554570",
      "sm41193299",
      "sm40881707",
      "sm40132412",
      "sm41383081"
    ],

    2023: [
      "sm43083649",
      "sm42585649",
      "sm42224358",
      "sm41606052",
      "sm42682989",
      "sm43166484",
      "sm41926207",
      "sm42983761",
      "sm42047041",
      "sm42292205"
    ],

    2024: [
      "sm43708803",
      "sm44301514",
      "sm44317852",
      "sm43436193",
      "sm43773753",
      "sm44172719",
      "sm44397533",
      "sm44469704",
      "sm44233925",
      "sm43461213"
    ],

    2025: [
      "sm44664536",
      "sm44661043",
      "sm45241713",
      "sm44759275",
      "sm45739389",
      "sm45176104",
      "sm45313702",
      "sm45162338",
      "sm45040752",
      "sm44681832"
    ],

    2026: [
      "sm45961898",
      "sm45973015",
      "sm45973617",
      "sm46354721",
      "sm45942069",
      "sm45883571",
      "sm46705438",
      "sm45906405",
      "sm46036084",
      "sm46121265"
    ]

  };
  
  
  /* =================================
     データの保存と読み込み
  ================================= */
  
  function loadData(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.error("保存データを読み込めません", error);
      return fallback;
    }
  }
  
  // 各年の1選
  let selectedSongs = loadData(
    "vocaloid-picks",
    {}
  );
  
  // 各年の候補
  let candidates = loadData(
    "vocaloid-candidates",
    {}
  );
  
  function saveData() {
    localStorage.setItem(
      "vocaloid-picks",
      JSON.stringify(selectedSongs)
    );
  
    localStorage.setItem(
      "vocaloid-candidates",
      JSON.stringify(candidates)
    );
  }
  
  
  /* =================================
     HTML要素の取得
  ================================= */
  
  const grid = document.getElementById("selection-grid");
  
  const overlay = document.getElementById("modal-overlay");
  
  const modalTitle = document.getElementById("modal-title");
  
  const currentPick = document.getElementById("current-pick");
  
  const candidateList = document.getElementById("candidate-list");
  
  const rankingList = document.getElementById("ranking-list");
  
  const progressText = document.getElementById("progress-text");
  
  const progressBar = document.getElementById("progress-bar");
  
  let currentYear = null;
  
  
  /* =================================
     グリッドの作成
  ================================= */
  
  function renderGrid() {
  
    grid.innerHTML = "";
  
    years.forEach(year => {
  
      const song = selectedSongs[year];
  
      const card = document.createElement("article");
  
      card.className = "year-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", year + "年の選定画面を開く");
  
      // サムネイル
      let thumbnailHTML;
  
      if (song && song.thumbnail) {
  
        thumbnailHTML = `
          <img
            src="${escapeHTML(song.thumbnail)}"
            alt="${escapeHTML(song.title)}のサムネイル"
            loading="lazy"
          >
        `;
  
      } else {
  
        thumbnailHTML = `
          <div class="thumbnail-placeholder">
            <span>♪</span>
            <small>${song ? "画像未登録" : "SELECT YOUR SONG"}</small>
          </div>
        `;
  
      }
  
      card.innerHTML = `
        <div class="year-thumbnail">
          ${thumbnailHTML}
        </div>
  
        <div class="year-number">${year}年</div>
  
        ${
          song
            ? `
              <div class="song-title">
                ${escapeHTML(song.title)}
              </div>
              <div class="song-artist">
                ${escapeHTML(song.artist)}
              </div>
            `
            : `
              <div class="unselected">
                未選定
              </div>
              <div class="song-artist">
                クリックして選曲
              </div>
            `
        }
      `;
  
      card.addEventListener("click", () => {
        openModal(year);
      });
  
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openModal(year);
        }
      });
  
      grid.appendChild(card);
  
    });
  
    updateProgress();
  
  }
  
  
  /* =================================
     選定進捗の更新
  ================================= */
  
  function updateProgress() {
  
    const count = years.filter(
      year => selectedSongs[year]
    ).length;
  
    progressText.textContent =
      `${count} / 20 年`;
  
    progressBar.style.width =
      `${count / 20 * 100}%`;

   /* =================================
   すべての1選・候補リストをクリア
================================= */

document.getElementById("clear-all-button")
  .addEventListener("click", () => {

    // 登録済みの1選の数
    const pickCount = years.filter(
      year => selectedSongs[year]
    ).length;

    // 全年度の候補曲数
    const candidateCount = Object.values(candidates)
      .reduce((total, songs) => {
        return total + (
          Array.isArray(songs) ? songs.length : 0
        );
      }, 0);

    // 削除対象がない場合
    if (pickCount === 0 && candidateCount === 0) {
      showToast("削除するデータがありません");
      return;
    }

    // 実行前の確認
    const confirmed = window.confirm(
      `登録済みの1選 ${pickCount}件と候補曲 ${candidateCount}件をすべて削除します。\n\nこの操作は元に戻せません。\n\nよろしいですか？`
    );

    if (!confirmed) {
      return;
    }

    // 1選と候補リストを空にする
    selectedSongs = {};
    candidates = {};

    // 保存して画面を更新
    saveData();
    renderGrid();

    showToast("1選と候補リストをすべてクリアしました");

  });
  
  }  
  
  /* =================================
     モーダルを開く
  ================================= */
  
  function openModal(year) {
  
    currentYear = year;
  
    modalTitle.textContent =
      `${year}年の楽曲`;

    document.getElementById("ranking-heading").textContent =
      `${year}年に投稿された代表曲`;
  
    renderModal();
  
    overlay.classList.add("active");
  
    document.body.style.overflow = "hidden";
  
    document.getElementById("close-modal").focus();
  
  }
  
  
  /* =================================
     モーダルを閉じる
  ================================= */
  
  function closeModal() {
  
    overlay.classList.remove("active");
  
    document.body.style.overflow = "";
  
    currentYear = null;
  
  }
  
  document.getElementById("close-modal")
    .addEventListener("click", closeModal);
  
  // 背景部分をクリックした場合も閉じる
  overlay.addEventListener("click", event => {
  
    if (event.target === overlay) {
      closeModal();
    }
  
  });
  
  // ESCキーでも閉じる
  document.addEventListener("keydown", event => {
  
    if (
      event.key === "Escape" &&
      overlay.classList.contains("active")
    ) {
      closeModal();
    }
  
  });
  
  
  /* =================================
     モーダルの内容を表示
  ================================= */
  
  function renderModal() {
  
    const year = currentYear;
  
    // 現在の1選
    const picked = selectedSongs[year];
  
    if (picked) {
  
      currentPick.innerHTML = `
        <div class="song-row">
          <div class="song-info">
            <strong>${escapeHTML(picked.title)}</strong>
            <small>${escapeHTML(picked.artist)}</small>
          </div>
          <div class="song-actions">
            <button class="action-button remove-button"
                    id="cancel-pick">
              1選を解除
            </button>
          </div>
        </div>
      `;
  
      document.getElementById("cancel-pick")
        .addEventListener("click", () => {
  
          delete selectedSongs[year];
  
          saveData();
          renderGrid();
          renderModal();
  
        });
  
    } else {
  
      currentPick.innerHTML = `
        <p class="empty-message">
          まだ1選が決まっていません。
        </p>
      `;
  
    }
  
  
    // 候補一覧
    const yearCandidates = candidates[year] || [];
  
    candidateList.innerHTML = "";
  
    if (yearCandidates.length === 0) {
  
      candidateList.innerHTML = `
        <p class="empty-message">
          候補はまだ登録されていません。
        </p>
      `;
  
    } else {
  
      yearCandidates.forEach(song => {
  
        candidateList.appendChild(
          createSongRow(song, true)
        );
  
      });
  
    }
  
  
    // APIから代表曲の情報を取得して表示
    renderRanking(year);

  }

  /* =================================
     年別代表曲の取得・表示
  ================================= */

  async function renderRanking(year) {

    // 動画IDの登録順がランキング順位になります。
    const ids = (rankingIds[year] || []).slice(0, 10);

    rankingList.innerHTML = "";

    if (ids.length === 0) {
      rankingList.innerHTML = `
        <p class="empty-message">
          この年の代表曲はまだ登録されていません。
        </p>
      `;
      return;
    }

    rankingList.innerHTML = `
      <p class="empty-message">代表曲の情報を取得しています...</p>
    `;

    try {

      const apiUrl = new URL(
        "https://vocaloid-api-proxy.10godlove.workers.dev/videos"
      );

      apiUrl.searchParams.set("ids", ids.join(","));

      const response = await fetch(apiUrl.toString());
      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(
          data.error || "代表曲の情報を取得できませんでした"
        );
      }

      // 別の年のポップアップに切り替わっていたら表示しない
      if (currentYear !== year) return;

      // APIの返却順ではなく、登録した動画IDの順番を優先する
      const videoMap = new Map(
        (data.videos || []).map(video => [video.id, video])
      );

      rankingList.innerHTML = "";

      let displayedCount = 0;

      ids.forEach((id, index) => {

        const video = videoMap.get(id);

        if (!video) return;

        const actualYear = video.postedAt
          ? Number(video.postedAt.slice(0, 4))
          : year;

        const song = {
          id: video.id,
          year: actualYear || year,
          title: video.title,
          artist: video.userId
            ? `投稿者ID: ${video.userId}`
            : "投稿者情報なし",
          userId: video.userId,
          thumbnail: video.thumbnail,
          watchUrl: video.watchUrl,
          views: video.views,
          postedAt: video.postedAt,
          tags: video.tags
        };

        const row = createSongRow(song, false);

        rankingList.appendChild(row);
        displayedCount++;

      });

      if (displayedCount === 0) {
        rankingList.innerHTML = `
          <p class="empty-message">
            登録された動画の情報を取得できませんでした。
          </p>
        `;
      }

      if (data.missingIds && data.missingIds.length > 0) {
        const missingMessage = document.createElement("p");
        missingMessage.className = "empty-message";
        missingMessage.textContent =
          `情報を取得できなかった動画ID：${data.missingIds.join(", ")}`;
        rankingList.appendChild(missingMessage);
      }

    } catch (error) {

      console.error("代表曲の取得に失敗しました", error);

      rankingList.innerHTML = "";

      const errorMessage = document.createElement("p");
      errorMessage.className = "empty-message";
      errorMessage.textContent =
        `代表曲の情報を取得できませんでした：${error.message}`;

      rankingList.appendChild(errorMessage);

    }

  }

  
  
  /* =================================
     楽曲の表示パーツ
  ================================= */
  
  function createSongRow(song, isCandidate) {

    const row = document.createElement("div");
    row.className = "song-row";

    const watchUrl = song.watchUrl ||
      `https://www.nicovideo.jp/watch/${song.id}`;

    // サムネイル（クリックするとニコニコ動画を開く）
    if (song.thumbnail) {

      const thumbnailLink = document.createElement("a");
      thumbnailLink.className = "song-row-thumbnail-link";
      thumbnailLink.href = watchUrl;
      thumbnailLink.target = "_blank";
      thumbnailLink.rel = "noopener noreferrer";

      const thumbnail = document.createElement("img");
      thumbnail.className = "song-row-thumbnail";
      thumbnail.src = song.thumbnail;
      thumbnail.alt = `${song.title}のサムネイル`;
      thumbnail.loading = "lazy";

      thumbnail.addEventListener("error", () => {
        thumbnailLink.remove();
      });

      thumbnailLink.appendChild(thumbnail);
      row.appendChild(thumbnailLink);

    }

    const info = document.createElement("div");
    info.className = "song-info";

    const title = document.createElement("strong");
    const titleLink = document.createElement("a");
    titleLink.href = watchUrl;
    titleLink.target = "_blank";
    titleLink.rel = "noopener noreferrer";
    titleLink.textContent = song.title;
    title.appendChild(titleLink);

    const artist = document.createElement("small");

    if (song.userId) {

      const artistLink = document.createElement("a");
      artistLink.href =
        `https://www.nicovideo.jp/user/${song.userId}`;
      artistLink.target = "_blank";
      artistLink.rel = "noopener noreferrer";
      artistLink.textContent = song.artist || `投稿者ID: ${song.userId}`;
      artist.appendChild(artistLink);

    } else {

      artist.textContent = song.artist || "投稿者情報なし";

    }

    info.append(title, artist);

    // 投稿日・再生数
    const metaParts = [];

    if (song.postedAt) {
      const postedDate = new Date(song.postedAt);
      if (!Number.isNaN(postedDate.getTime())) {
        metaParts.push(
          `${postedDate.getFullYear()}年${postedDate.getMonth() + 1}月${postedDate.getDate()}日投稿`
        );
      }
    }

    if (song.views !== null && song.views !== undefined) {
      metaParts.push(`${Number(song.views).toLocaleString()}再生`);
    }

    if (metaParts.length > 0) {
      const meta = document.createElement("small");
      meta.className = "song-row-meta";
      meta.textContent = metaParts.join(" / ");
      info.appendChild(meta);
    }

    const actions = document.createElement("div");
    actions.className = "song-actions";

    // 1選にするボタン
    const pickButton = document.createElement("button");
    pickButton.className = "action-button";
    pickButton.textContent = "1選にする";

    pickButton.addEventListener("click", () => {
      selectSong(song);
    });

    actions.appendChild(pickButton);

    // 候補への追加・削除
    const candidateButton = document.createElement("button");
    candidateButton.className =
      "action-button secondary-button";

    candidateButton.textContent =
      isCandidate ? "候補から削除" : "＋ 候補";

    candidateButton.addEventListener("click", () => {

      if (isCandidate) {

        removeCandidate(song);

        showToast(
          `「${song.title}」を${song.year}年の候補から削除しました`
        );

      } else {

        addCandidate(song);

      }

    });

    actions.appendChild(candidateButton);

    row.append(info, actions);

    return row;

  }  /* =================================
     1選の決定
  ================================= */
  
  function selectSong(song) {
  
    if (!currentYear) return;
  
    selectedSongs[currentYear] = song;
  
    // 1選に決めた曲は候補から外す
    if (candidates[currentYear]) {
  
      candidates[currentYear] =
        candidates[currentYear].filter(
          item => item.id !== song.id
        );
  
    }
  
    saveData();
  
    renderGrid();
  
    closeModal();
  
  }
  
  
  /* =================================
     候補の追加
  ================================= */
  
  function addCandidate(song) {

    const year = currentYear;
  
    if (!year) return;
  
    if (!candidates[year]) {
      candidates[year] = [];
    }
  
    const exists = candidates[year].some(
      item => item.id === song.id
    );
  
    if (exists) {
  
      showToast("この曲はすでに候補に登録されています");
  
      return;
  
    }
  
    candidates[year].push(song);
  
    saveData();
  
    renderModal();
  
    showToast(`「${song.title}」を${year}年の候補に追加しました！`);
  
  }
  
  
  /* =================================
     候補の削除
  ================================= */
  
  function removeCandidate(song) {
  
    const year = currentYear;
  
    if (!year) return;
  
    candidates[year] =
      (candidates[year] || []).filter(
        item => item.id !== song.id
      );
  
    saveData();
  
    renderModal();
  
  }
  
  
  /* =================================
     曲名検索
  ================================= */
  
  
async function searchSongs() {

    const query = document
      .getElementById("search-input")
      .value
      .trim();
  
    const results = document.getElementById("search-results");
  
    results.innerHTML = "";
  
    if (!query) {
      results.textContent = "曲名を入力してください。";
      return;
    }
  
    results.textContent = "検索しています...";
  
    try {
  
      // Cloudflare Workers経由で検索
      const apiUrl = new URL(
        "https://vocaloid-api-proxy.10godlove.workers.dev/search"
      );
  
      apiUrl.searchParams.set("q", query);
      apiUrl.searchParams.set("limit", "20");
  
      const response = await fetch(apiUrl.toString());
      const data = await response.json();
  
      if (!response.ok || !data.ok) {
        throw new Error(
          data.error || "検索に失敗しました"
        );
      }
  
      results.innerHTML = "";
  
      // 検索件数を表示
      const countMessage = document.createElement("p");
  
      countMessage.textContent =
        `検索結果：${data.count}件（全${Number(data.totalCount).toLocaleString()}件）`;
  
      results.appendChild(countMessage);
  
      if (!data.videos || data.videos.length === 0) {
        results.textContent = "該当する動画が見つかりませんでした。";
        return;
      }
  
      // 検索結果を1件ずつ表示
      data.videos.forEach(video => {
  
        const year = video.postedAt
          ? Number(video.postedAt.slice(0, 4))
          : null;
  
        const withinRange = years.includes(year);
  
        // 既存の楽曲データと同じ形式にする
        const song = {
          id: video.id,
          year: year,
          title: video.title,
          artist: video.userId
            ? `投稿者ID: ${video.userId}`
            : "投稿者情報なし",
          userId: video.userId,
          thumbnail: video.thumbnail,
          watchUrl: video.watchUrl,
          views: video.views,
          postedAt: video.postedAt,
          tags: video.tags
        };
  
        const result = document.createElement("div");
        result.className = "search-result";
  
        // 画像と曲情報のまとまり
        const main = document.createElement("div");
        main.className = "search-result-main";
  
        // サムネイル
        if (song.thumbnail) {
  
          const imageLink = document.createElement("a");
  
          imageLink.href = song.watchUrl;
          imageLink.target = "_blank";
          imageLink.rel = "noopener noreferrer";
          imageLink.className = "search-result-thumbnail-link";
  
          const image = document.createElement("img");
  
          image.src = song.thumbnail;
          image.alt = `${song.title}のサムネイル`;
          image.loading = "lazy";
          image.className = "search-result-thumbnail";
  
          image.addEventListener("error", () => {
            imageLink.remove();
          });
  
          imageLink.appendChild(image);
          main.appendChild(imageLink);
        }
  
        // 曲情報
        const info = document.createElement("div");
        info.className = "search-result-info";

        
      // 投稿年を大きく表示
      const yearLabel = document.createElement("div");

      yearLabel.className = "search-result-year";

      yearLabel.textContent =
        year ? `${year}年` : "投稿年不明";

      // 今から何年前かを表示
      const ageLabel = document.createElement("div");

      ageLabel.className = "search-result-age";

      if (year) {

        const yearsAgo = new Date().getFullYear() - year;

        if (yearsAgo > 0) {
          ageLabel.textContent =
            `今から${yearsAgo}年前です！`;

        } else if (yearsAgo === 0) {
          ageLabel.textContent = "今年の投稿です！";

        } else {
          ageLabel.textContent =
            `${Math.abs(yearsAgo)}年後の投稿です！`;
        }

      } else {

        ageLabel.textContent = "投稿年を確認できません";

      }

      // 曲名（クリックで動画ページへ）
      const title = document.createElement("h3");

      const titleLink = document.createElement("a");

      titleLink.href = song.watchUrl;
      titleLink.target = "_blank";
      titleLink.rel = "noopener noreferrer";
      titleLink.className = "search-result-title-link";
      titleLink.textContent = song.title;

      title.appendChild(titleLink);

      // 再生数
      const details = document.createElement("p");

      details.className = "search-result-meta";

      details.textContent =
        `再生数：${Number(song.views || 0).toLocaleString()}`;

      // 投稿者ページへのリンク
      const artist = document.createElement("p");

      artist.className = "search-result-meta";

      if (song.userId) {

        const artistLink = document.createElement("a");

        artistLink.href =
          `https://www.nicovideo.jp/user/${song.userId}`;

        artistLink.target = "_blank";
        artistLink.rel = "noopener noreferrer";
        artistLink.textContent = song.artist;

        artist.appendChild(artistLink);

      } else {

        artist.textContent = song.artist;

      }

      info.append(
        yearLabel,
        ageLabel,
        title,
        details,
        artist
      );

        main.appendChild(info);
  
        // ボタン
        const buttons = document.createElement("div");
  
        buttons.className = "song-actions";
  
        // 1選ボタン
        const pickButton = document.createElement("button");
  
        pickButton.className = "action-button";
  
        if (withinRange) {
  
          pickButton.textContent =
            `この曲を${year}年の1選にする`;
  
          pickButton.addEventListener("click", () => {
            selectSongForYear(song);
          });
  
        } else {
  
          pickButton.textContent = "対象年度外";
          pickButton.disabled = true;
  
        }
  
        // 候補ボタン
        const candidateButton = document.createElement("button");
  
        candidateButton.className =
          "action-button secondary-button";
  
        const alreadyAdded = withinRange &&
          (candidates[year] || []).some(
            item => item.id === song.id
          );
  
        if (!withinRange) {
  
          candidateButton.textContent = "対象年度外";
          candidateButton.disabled = true;
  
        } else if (alreadyAdded) {
  
          candidateButton.textContent = "候補に追加済み";
          candidateButton.disabled = true;
  
        } else {
  
          candidateButton.textContent = "候補にする";
  
          candidateButton.addEventListener("click", () => {
  
            if (!candidates[year]) {
              candidates[year] = [];
            }
  
            const exists = candidates[year].some(
              item => item.id === song.id
            );
  
            if (exists) {
              alert("この曲はすでに候補に登録されています");
              return;
            }
  
            candidates[year].push(song);
  
            saveData();
  
            candidateButton.textContent = "候補に追加済み";
            candidateButton.disabled = true;
  
            alert(
              `「${song.title}」を${year}年の候補に追加しました！`
            );
  
          });
  
        }
  
        buttons.append(pickButton, candidateButton);
  
        result.append(main, buttons);
  
        results.appendChild(result);
  
      });
  
    } catch (error) {
  
      console.error(error);
  
      results.innerHTML = "";
  
      const errorMessage = document.createElement("p");
  
      errorMessage.textContent =
        `検索に失敗しました：${error.message}`;
  
      results.appendChild(errorMessage);
  
    }
  
  }
  
  
  function selectSongForYear(song) {
  
    selectedSongs[song.year] = song;
  
    if (candidates[song.year]) {
  
      candidates[song.year] =
        candidates[song.year].filter(
          item => item.id !== song.id
        );
  
    }
  
    saveData();
  
    renderGrid();
  
    alert(`${song.year}年の1選を決定しました！`);
  
  }
  
  document.getElementById("search-button")
    .addEventListener("click", searchSongs);
  
  document.getElementById("search-input")
    .addEventListener("keydown", event => {
  
      if (event.key === "Enter") {
        searchSongs();
      }
  
    });
  
  
  /* =================================
   PNG画像プレビュー・保存
================================= */

let previewCanvas = null;
let previewBlob = null;

const previewOverlay = document.getElementById(
  "preview-overlay"
);

const previewImage = document.getElementById(
  "preview-image"
);


// PNG出力用にPC版レイアウトを作る
function createDesktopExportGrid(target) {

  const wrapper = document.createElement("div");

  wrapper.className = "export-mode";

  wrapper.style.position = "absolute";
  wrapper.style.left = "0";
  wrapper.style.top =
    `${document.documentElement.scrollHeight + 50}px`;
  wrapper.style.width = "1052px";
  wrapper.style.background = "#f7f8fa";

  // 現在のグリッドをコピー
  const clone = target.cloneNode(true);

  // PC版と同じ5列にする
  clone.style.width = "1052px";
  clone.style.display = "grid";
  clone.style.gridTemplateColumns =
    "repeat(5, minmax(0, 1fr))";
  clone.style.gap = "20px";
  clone.style.margin = "0";

  // 各カードのデザインをPC版に戻す
  clone.querySelectorAll(".year-card").forEach(card => {
    card.style.padding = "12px";
    card.style.transform = "none";
  });

  // スマホでは非表示になっている投稿者名を表示
  clone.querySelectorAll(".song-artist").forEach(item => {
    item.style.display = "block";
  });

  clone.querySelectorAll(".year-number").forEach(item => {
    item.style.fontSize = "16px";
  });

  clone.querySelectorAll(".song-title").forEach(item => {
    item.style.fontSize = "13px";
  });

  // 画像を読み込む
  
clone.querySelectorAll("img").forEach(img => {

  const originalSrc = img.getAttribute("src");

  img.loading = "eager";
  img.crossOrigin = "anonymous";

  if (originalSrc) {

    const proxyUrl = new URL(
      "https://vocaloid-api-proxy.10godlove.workers.dev/thumbnail"
    );

    proxyUrl.searchParams.set("url", originalSrc);

    img.src = proxyUrl.toString();

  }

});

  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  return {
    element: clone,
    remove: () => wrapper.remove()
  };

}

// PNG画像の生成
document.getElementById("download-button")
  .addEventListener("click", async () => {

    if (typeof html2canvas !== "function") {

      showToast("画像出力ライブラリを読み込めませんでした");

      return;

    }

    const target = document.getElementById(
      "selection-grid"
    );

    const button = document.getElementById(
      "download-button"
    );

    button.disabled = true;
    button.textContent = "画像を生成しています...";

    try {

      
const desktopGrid = createDesktopExportGrid(target);

try {

  // サムネイル画像の読み込みを待つ
  const images = Array.from(
    desktopGrid.element.querySelectorAll("img")
  );

  
await Promise.all(
  images.map(img => {

    if (typeof img.decode === "function") {
      return img.decode().catch(() => {});
    }

    if (img.complete) {
      return Promise.resolve();
    }

    return new Promise(resolve => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    });

  })
);

  // PC版のレイアウトで画像を生成
  previewCanvas = await html2canvas(
    desktopGrid.element,
    {
      backgroundColor: "#f7f8fa",
      scale: 2,
      useCORS: true,
      windowWidth: 1100,
      windowHeight: Math.max(
        1200,
        desktopGrid.element.scrollHeight + 100
      )
    }
  );

} finally {

  // 一時的に作った画面を削除
  desktopGrid.remove();

}

      // プレビュー画像を表示
      previewImage.src = previewCanvas.toDataURL("image/png");

      // プレビューを表示
      previewOverlay.classList.add("active");

      document.body.style.overflow = "hidden";

    } catch (error) {

      console.error(error);

      showToast("画像の生成に失敗しました");

    } finally {

      button.disabled = false;
      button.textContent = "PNG画像を保存";

    }

  });


// プレビューからPNGを保存
document.getElementById("save-preview-button")
  .addEventListener("click", () => {

    if (!previewCanvas) {
      showToast("画像がまだ生成されていません");
      return;
    }

    try {
      // CanvasからPNG画像を取得
      const dataUrl = previewCanvas.toDataURL("image/png");

      // Data URLをBlobに変換
      const base64 = dataUrl.split(",")[1];
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);

      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }

      const blob = new Blob([bytes], {
        type: "image/png"
      });

      // ダウンロード用URLを作成
      const downloadUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "vocaloid-selection.png";

      document.body.appendChild(link);
      link.click();
      link.remove();

      // URLを少し後に解放
      setTimeout(() => {
        URL.revokeObjectURL(downloadUrl);
      }, 60000);

      showToast("ダウンロードを開始しました。保存先を確認してください。");

    } catch (error) {
      console.error(error);
      showToast("PNG画像を保存できませんでした");
    }

  });

// プレビューを閉じる
function closePreview() {

  previewOverlay.classList.remove("active");

  document.body.style.overflow = "";

}


// 戻って編集する
document.getElementById("back-preview-button")
  .addEventListener("click", closePreview);


// ×ボタンで閉じる
document.getElementById("close-preview")
  .addEventListener("click", closePreview);


// 背景クリックで閉じる
previewOverlay.addEventListener("click", event => {

  if (event.target === previewOverlay) {
    closePreview();
  }

});
  
  
  /* =================================
     共有
  ================================= */
  
  document.getElementById("share-button")
    .addEventListener("click", async () => {
  
      const text = years.map(year => {
  
        const song = selectedSongs[year];
  
        return song
          ? `${year}年：${song.title} / ${song.artist}`
          : `${year}年：未選定`;
  
      }).join("\n");
  
      const shareText =
        "あなたのボカロ各年1選\n\n" + text;
  
      try {
  
        if (navigator.share) {
  
          await navigator.share({
            title: "あなたのボカロ各年1選",
            text: shareText
          });
  
        } else {
  
          await navigator.clipboard.writeText(shareText);
  
          alert("選定結果をコピーしました！");
  
        }
  
      } catch (error) {
  
        if (error.name !== "AbortError") {
          alert("共有できませんでした。");
        }
  
      }
  
    });
  
  
  /* =================================
     HTMLエスケープ
  ================================= */
  
  function escapeHTML(value) {
  
    return String(value).replace(
      /[&<>"']/g,
      char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[char]
    );
  
  }

  /* =================================
    通知メッセージ
    ================================= */

    let toastTimer;

    function showToast(message) {

    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toast-message");

    // HTML要素が見つからない場合
    if (!toast || !toastMessage) {
        alert(message);
        return;
    }

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);

    }
  
  /* =================================
     初期表示
  ================================= */
  
  renderGrid();
