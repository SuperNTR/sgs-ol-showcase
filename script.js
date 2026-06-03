const generals = [
  {
    id: "zhenji",
    name: "甄姬",
    faction: "魏",
    hp: 3,
    title: "薄幸的美人",
    image: "assets/zhenji.png",
    skills: [
      ["倾国", "你可以将黑色手牌当闪使用或打出。"],
      ["洛神", "准备阶段，你可以进行判定，若结果为黑色则获得此牌并可继续判定。"]
    ]
  },
  {
    id: "sunshangxiang",
    name: "孙尚香",
    faction: "吴",
    hp: 3,
    title: "弓腰姬",
    image: "assets/sunshangxiang.png",
    skills: [
      ["结姻", "出牌阶段限一次，你可以弃置两张手牌并选择一名已受伤男性角色，双方各回复一点体力。"],
      ["枭姬", "当你失去装备区里的一张牌后，可以摸两张牌。"]
    ]
  },
  {
    id: "daqiao",
    name: "大乔",
    faction: "吴",
    hp: 3,
    title: "矜持之花",
    image: "assets/daqiao.png",
    skills: [
      ["国色", "你可以将方块牌当乐不思蜀使用。"],
      ["流离", "当你成为杀的目标时，可以弃置一张牌并将目标转移给攻击范围内另一名角色。"]
    ]
  },
  {
    id: "xiaoqiao",
    name: "小乔",
    faction: "吴",
    hp: 3,
    title: "矫情之花",
    image: "assets/xiaoqiao.png",
    skills: [
      ["天香", "当你受到伤害时，可以弃置一张红桃手牌并转移伤害。"],
      ["红颜", "锁定技，你的黑桃牌视为红桃牌。"]
    ]
  },
  {
    id: "diaochan",
    name: "貂蝉",
    faction: "群",
    hp: 3,
    title: "绝世的舞姬",
    image: "assets/diaochan.png",
    skills: [
      ["离间", "出牌阶段限一次，你可以弃置一张牌并选择两名男性角色，令其中一名对另一名使用决斗。"],
      ["闭月", "结束阶段，你可以摸一张牌。"]
    ]
  },
  {
    id: "huangyueying",
    name: "黄月英",
    faction: "蜀",
    hp: 3,
    title: "归隐的杰女",
    skills: [
      ["集智", "当你使用普通锦囊牌时，可以摸一张牌。"],
      ["奇才", "锁定技，你使用锦囊牌无距离限制。"]
    ]
  },
  {
    id: "zhurong",
    name: "祝融",
    faction: "蜀",
    hp: 4,
    title: "野性的女王",
    skills: [
      ["巨象", "锁定技，南蛮入侵对你无效；其他角色使用的南蛮入侵结算完后，你获得之。"],
      ["烈刃", "当你使用杀造成伤害后，可以与其拼点，若你赢则获得其一张牌。"]
    ]
  },
  {
    id: "spdiaochan",
    name: "SP貂蝉",
    faction: "群",
    hp: 3,
    title: "暗夜的离间者",
    skills: [
      ["离魂", "出牌阶段限一次，你可以翻面并弃置一张牌，获得一名男性角色所有手牌。"],
      ["闭月", "结束阶段，你可以摸一张牌。"]
    ]
  },
  {
    id: "shen-diaochan",
    name: "神貂蝉",
    faction: "神",
    hp: 3,
    title: "红颜乱世",
    skills: [
      ["魅魂", "回合外，当你受到伤害后，可以令伤害来源交给你一张牌。"],
      ["惑心", "出牌阶段限一次，你可以令一名角色选择交出手牌或失去体力。"]
    ]
  }
];

const cards = [
  { name: "杀", type: "基础牌", suit: "♠", effect: "出牌阶段对攻击范围内的一名角色使用，造成一点伤害。" },
  { name: "闪", type: "基础牌", suit: "♥", effect: "当你成为杀的目标时，可以打出闪来抵消。" },
  { name: "桃", type: "基础牌", suit: "♥", effect: "回复一点体力，或在濒死结算中救援角色。" },
  { name: "酒", type: "基础牌", suit: "♦", effect: "本回合下一张杀伤害加一，也可在濒死时自救。" },
  { name: "决斗", type: "锦囊牌", suit: "♣", effect: "令一名角色与你轮流打出杀，未打出者受到伤害。" },
  { name: "无中生有", type: "锦囊牌", suit: "♥", effect: "出牌阶段使用，摸两张牌。" },
  { name: "顺手牵羊", type: "锦囊牌", suit: "♦", effect: "获得距离一以内的一名角色区域里的一张牌。" },
  { name: "南蛮入侵", type: "锦囊牌", suit: "♠", effect: "除你以外的所有角色依次需要打出杀，否则受到伤害。" },
  { name: "青龙偃月刀", type: "装备牌", suit: "♠", effect: "武器。使用杀被闪抵消后，可以继续对同一目标使用杀。" },
  { name: "诸葛连弩", type: "装备牌", suit: "♣", effect: "武器。出牌阶段使用杀的次数不受限制。" },
  { name: "八卦阵", type: "装备牌", suit: "♠", effect: "防具。需要打出闪时，可以进行判定，红色视为打出闪。" },
  { name: "赤兔", type: "装备牌", suit: "♥", effect: "进攻马。你计算与其他角色的距离减一。" }
];

const state = {
  faction: "全部",
  generalQuery: "",
  cardType: "全部",
  cardQuery: "",
  favorites: JSON.parse(localStorage.getItem("sgsFavorites") || "[]")
};

const generalGrid = document.querySelector("#generalGrid");
const favoriteGrid = document.querySelector("#favoriteGrid");
const cardGrid = document.querySelector("#cardGrid");
const generalSearch = document.querySelector("#generalSearch");
const cardSearch = document.querySelector("#cardSearch");
const favoriteCount = document.querySelector("#favoriteCount");

function saveFavorites() {
  localStorage.setItem("sgsFavorites", JSON.stringify(state.favorites));
}

function isFavorite(id) {
  return state.favorites.includes(id);
}

function toggleFavorite(id) {
  state.favorites = isFavorite(id)
    ? state.favorites.filter((favoriteId) => favoriteId !== id)
    : [...state.favorites, id];
  saveFavorites();
  renderGenerals();
  renderFavorites();
  updateCounts();
}

function createSkillList(skills) {
  return skills
    .map(
      ([name, description]) => `
        <div class="skill">
          <strong>${name}</strong>
          <span>${description}</span>
        </div>
      `
    )
    .join("");
}

function renderGenerals() {
  const query = state.generalQuery.trim().toLowerCase();
  const filtered = generals.filter((general) => {
    const factionMatch = state.faction === "全部" || general.faction === state.faction;
    const searchable = `${general.name} ${general.faction} ${general.title} ${general.skills.flat().join(" ")}`.toLowerCase();
    return factionMatch && searchable.includes(query);
  });

  generalGrid.innerHTML = filtered.length
    ? filtered
        .map(
          (general) => `
            <article class="general-card">
              <div class="general-portrait ${general.image ? "" : "portrait-fallback"}">
                ${
                  general.image
                    ? `<img src="${general.image}" alt="${general.name}武将原画" loading="lazy" />`
                    : `<span>${general.name.slice(0, 1)}</span>`
                }
              </div>
              <div class="general-top">
                <div>
                  <h3 class="general-name">${general.name}</h3>
                  <div class="meta-row">
                    <span class="pill faction-${general.faction}">${general.faction}</span>
                    <span class="pill hp">${"♥".repeat(general.hp)} ${general.hp}体力</span>
                  </div>
                </div>
                <button class="favorite-button ${isFavorite(general.id) ? "active" : ""}" type="button" data-favorite="${general.id}" aria-label="收藏${general.name}">
                  ★
                </button>
              </div>
              <p class="general-desc">${general.title}</p>
              <div class="skills">${createSkillList(general.skills)}</div>
            </article>
          `
        )
        .join("")
    : `<p class="empty">没有找到符合条件的武将。</p>`;
}

function renderFavorites() {
  const favorites = generals.filter((general) => isFavorite(general.id));
  favoriteGrid.innerHTML = favorites.length
    ? favorites
        .map(
          (general) => `
            <article class="favorite-card">
              <div>
                <h3>${general.name}</h3>
                <span class="pill faction-${general.faction}">${general.faction}</span>
                <span class="pill hp">${general.hp}体力</span>
              </div>
              <button class="favorite-button active" type="button" data-favorite="${general.id}" aria-label="取消收藏${general.name}">
                ★
              </button>
            </article>
          `
        )
        .join("")
    : `<p class="empty">还没有收藏武将，点武将卡片右上角的星标即可收藏。</p>`;
}

function renderCards() {
  const query = state.cardQuery.trim().toLowerCase();
  const filtered = cards.filter((card) => {
    const typeMatch = state.cardType === "全部" || card.type === state.cardType;
    const searchable = `${card.name} ${card.type} ${card.effect}`.toLowerCase();
    return typeMatch && searchable.includes(query);
  });

  cardGrid.innerHTML = filtered.length
    ? filtered
        .map(
          (card) => `
            <article class="game-card">
              <span class="card-type type-${card.type}">${card.type}</span>
              <h3>${card.name}</h3>
              <p class="card-effect">${card.effect}</p>
              <span class="card-suit">${card.suit}</span>
            </article>
          `
        )
        .join("")
    : `<p class="empty">没有找到符合条件的卡牌。</p>`;
}

function updateCounts() {
  document.querySelector("#generalCount").textContent = generals.length;
  favoriteCount.textContent = state.favorites.length;
  document.querySelector("#cardCount").textContent = cards.length;
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    state.faction = button.dataset.faction;
    renderGenerals();
  });
});

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".tab.active").classList.remove("active");
    button.classList.add("active");
    state.cardType = button.dataset.cardType;
    renderCards();
  });
});

document.body.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favorite);
  }
});

generalSearch.addEventListener("input", (event) => {
  state.generalQuery = event.target.value;
  renderGenerals();
});

cardSearch.addEventListener("input", (event) => {
  state.cardQuery = event.target.value;
  renderCards();
});

document.querySelector("#clearFavorites").addEventListener("click", () => {
  state.favorites = [];
  saveFavorites();
  renderGenerals();
  renderFavorites();
  updateCounts();
});

renderGenerals();
renderFavorites();
renderCards();
updateCounts();
