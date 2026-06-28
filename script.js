const majorCards = [
  ["0", "愚者", "The Fool", "旅人站在悬崖边，背包很轻，天空很大。他还不知道路上会遇见什么，但那一步已经在脚尖发亮。", "新的开始、信任、冒险、轻装上路", "鲁莽、逃避现实、准备不足", "悬崖前的一步：先出发，再学习。"],
  ["I", "魔术师", "The Magician", "桌上摆着四种工具，他抬起一只手连接天空，另一只手指向大地。灵感终于找到落地的方法。", "行动力、资源整合、表达、显化", "花招、分心、资源未被使用", "工具已经在桌上，关键是动手。"],
  ["II", "女祭司", "The High Priestess", "她坐在帘幕之前，像守着一本还没翻开的书。答案不吵闹，只在安静时浮上来。", "直觉、潜意识、等待、秘密", "忽视直觉、信息不明、封闭", "帘幕后有答案，先静下来。"],
  ["III", "皇后", "The Empress", "花园丰盛，她让种子发芽，也让人感到被照顾。创造不是逼迫，而是给生命条件。", "滋养、创造、丰盛、身体感受", "过度照顾、停滞、消耗", "让东西长出来，而不是拽出来。"],
  ["IV", "皇帝", "The Emperor", "他坐在石座上，边界清楚，规则明确。混乱需要一个能承担结构的人。", "秩序、责任、边界、领导", "僵硬、控制、权威压力", "先立边界，力量才站得住。"],
  ["V", "教皇", "The Hierophant", "他把古老经验交给后来的人。不是所有传统都要照搬，但每条路都有前人的脚印。", "学习、传统、导师、共同信念", "教条、盲从、与制度冲突", "向体系学习，再决定如何超越。"],
  ["VI", "恋人", "The Lovers", "两个人站在选择面前，爱与价值观同时被照亮。真正的结合需要诚实地选择。", "关系、选择、价值一致、吸引", "摇摆、诱惑、关系失衡", "不是只问爱不爱，也问值不值。"],
  ["VII", "战车", "The Chariot", "驾车者握住缰绳，让相反的力量朝同一方向奔跑。胜利来自清晰目标。", "意志、推进、胜利、自控", "失控、方向混乱、硬冲", "两匹马不同心，人要更清醒。"],
  ["VIII", "力量", "Strength", "她没有压倒狮子，只是温柔地靠近它。真正的力量能安抚本能，而不是羞辱本能。", "勇气、耐心、柔韧、自我驯服", "压抑、胆怯、情绪失衡", "温柔不是弱，是更高级的控制。"],
  ["IX", "隐士", "The Hermit", "他提灯走在雪地里，不是逃离人群，而是去找自己的北极星。", "独处、内省、智慧、寻找方向", "孤立、退缩、拒绝帮助", "灯不照全世界，只照下一步。"],
  ["X", "命运之轮", "Wheel of Fortune", "轮子转动，没人永远站在顶端，也没人永远困在低处。变化本身就是规则。", "转机、周期、命运、时机", "抗拒变化、重复旧循环、失控感", "风向变了，先调整帆。"],
  ["XI", "正义", "Justice", "天平和剑同时出现：事实需要衡量，决定需要承担。", "公平、判断、因果、契约", "偏见、不公、逃避责任", "每个选择都会留下回声。"],
  ["XII", "倒吊人", "The Hanged Man", "他倒挂着，世界反而安静下来。暂停不是失败，是换一个角度看见出口。", "暂停、牺牲、换视角、臣服", "拖延、无意义牺牲、卡住", "先别挣扎，换个方向看。"],
  ["XIII", "死神", "Death", "旧的形态倒下，地平线仍有太阳。结束不是惩罚，是给新生命让路。", "结束、转化、告别、重生", "抗拒结束、拖泥带水、停滞", "该落幕的落幕，新的才进场。"],
  ["XIV", "节制", "Temperance", "水在两个杯子之间流动，冷热、快慢、理智与情感正在调和。", "平衡、疗愈、整合、适度", "失衡、过度、节奏混乱", "不是二选一，是调比例。"],
  ["XV", "恶魔", "The Devil", "锁链看似沉重，其实松得可以取下。最难的束缚常常来自欲望和恐惧。", "欲望、依附、诱惑、阴影", "看见束缚、松绑、打破沉迷", "先承认被什么牵着走。"],
  ["XVI", "高塔", "The Tower", "闪电击中高塔，虚假的安全感被拆掉。真相很响，但也让空气重新流动。", "突变、崩塌、真相、解放", "害怕改变、余震、勉强维持", "不稳的结构，迟早要重建。"],
  ["XVII", "星星", "The Star", "她把水倒向土地和池中，像把希望分给现实与心灵。疗愈从重新相信开始。", "希望、疗愈、灵感、信任未来", "失望、信心不足、理想脱地", "夜里还有星，慢慢恢复。"],
  ["XVIII", "月亮", "The Moon", "月光让路变得朦胧，狗与狼同时叫起。你需要穿过不安，而不是马上下结论。", "迷雾、梦境、焦虑、潜意识", "幻觉散去、直面恐惧、混乱", "看不清时，先别把影子当真相。"],
  ["XIX", "太阳", "The Sun", "孩子骑在白马上，阳光毫不吝啬。事情变得明朗，生命力重新回来。", "快乐、清晰、成功、活力", "过度自信、短暂低落、需要坦诚", "阳光一照，答案简单了。"],
  ["XX", "审判", "Judgement", "号角响起，人们从旧身份中醒来。过去不是牢房，而是召唤你升级的材料。", "觉醒、复盘、召唤、重生", "自责、逃避召唤、旧事未清", "听见召唤，就别装睡。"],
  ["XXI", "世界", "The World", "舞者站在花环中，旅程完成，也准备进入新的循环。完整感来自把经验整合起来。", "完成、整合、达成、毕业", "未完成、收尾困难、缺最后一步", "一圈走完，带着礼物回来。"]
];

const suits = {
  "权杖": { en: "Wands", element: "火", theme: "行动、热情、创造力", color: "火光", scene: "一根点燃的手杖" },
  "圣杯": { en: "Cups", element: "水", theme: "情感、关系、直觉", color: "潮水", scene: "一只盛水的杯" },
  "宝剑": { en: "Swords", element: "风", theme: "想法、沟通、冲突", color: "风声", scene: "一把映着冷光的剑" },
  "星币": { en: "Pentacles", element: "土", theme: "金钱、身体、现实成果", color: "土地", scene: "一枚沉甸甸的星币" }
};

const ranks = [
  ["Ace", "一", "种子", "新的机会开始萌芽", "机会被忽略，能量还没落地"],
  ["Two", "二", "选择", "权衡、协作、双向关系", "摇摆、失衡、难以决定"],
  ["Three", "三", "扩展", "初步成果、合作、看见轮廓", "配合不顺、成果延迟"],
  ["Four", "四", "稳定", "休整、基础、安全感", "僵住、封闭、不愿流动"],
  ["Five", "五", "冲突", "挑战、摩擦、资源紧张", "走出冲突、承认损失"],
  ["Six", "六", "流动", "帮助、过渡、关系中的交换", "卡在过去、接受困难"],
  ["Seven", "七", "考验", "选择、坚持、防守或辨别", "分散、逃避、判断失准"],
  ["Eight", "八", "推进", "练习、速度、持续投入", "焦躁、重复低效、停滞"],
  ["Nine", "九", "临界", "接近完成、韧性、个人成果", "疲惫、防御过强、差一点"],
  ["Ten", "十", "结果", "阶段完成、累积后的结果", "负担过重、难以收尾"],
  ["Page", "侍从", "学习者", "好奇、消息、初学者心态", "不成熟、空想、经验不足"],
  ["Knight", "骑士", "执行者", "推进、追求、带着目标行动", "冲动、极端、节奏失控"],
  ["Queen", "皇后", "滋养者", "成熟感受、内在掌握、照顾能量", "情绪化、过度付出、界限不稳"],
  ["King", "国王", "掌舵者", "成熟掌控、领导、稳定输出", "强势、固执、控制欲"]
];

const minorCards = Object.entries(suits).flatMap(([suit, meta]) =>
  ranks.map(([rankEn, rankZh, step, upright, reversed]) => ({
    id: `${suit}${rankZh}`,
    glyph: meta.element,
    name: `${suit}${rankZh}`,
    en: `${rankEn} of ${meta.en}`,
    arcana: `小阿尔卡那 · ${suit}`,
    keywords: `${meta.theme}、${step}`,
    upright: `${upright}，并把${meta.theme}带入具体情境。`,
    reversed: reversed,
    memory: `${meta.scene}遇见“${step}”：先记元素，再记数字阶段。`,
    story: `在${meta.color}的路上，${meta.scene}代表${meta.theme}。当它走到“${rankZh}”这个阶段，故事的重点变成${step}：你要观察这股能量如何被使用、卡住，或等待成熟。`
  }))
);

const deck = [
  ...majorCards.map(([glyph, name, en, story, upright, reversed, memory]) => ({
    id: name,
    glyph,
    name,
    en,
    arcana: "大阿尔卡那",
    keywords: upright,
    upright,
    reversed,
    memory,
    story
  })),
  ...minorCards
];

const spreadMap = {
  single: ["核心讯息"],
  three: ["过去", "现在", "建议"],
  choice: ["选择 A", "选择 B", "提醒"]
};

const deckList = document.querySelector("#deckList");
const cardSearch = document.querySelector("#cardSearch");
const drawnCards = document.querySelector("#drawnCards");
const question = document.querySelector("#question");
const readingResult = document.querySelector("#readingResult");
const copyReading = document.querySelector("#copyReading");
const voiceButton = document.querySelector("#voiceButton");
const voiceStatus = document.querySelector("#voiceStatus");
let selectedCard = deck[0];
let currentSpread = "three";

function renderDeckList() {
  const term = cardSearch.value.trim().toLowerCase();
  const filtered = deck.filter(card =>
    `${card.name} ${card.en} ${card.keywords}`.toLowerCase().includes(term)
  );

  deckList.innerHTML = filtered.map(card => `
    <button class="card-row ${card.id === selectedCard.id ? "is-active" : ""}" type="button" data-card="${card.id}">
      ${card.name} <small>${card.en} · ${card.keywords}</small>
    </button>
  `).join("");
}

function showLearningCard(card) {
  selectedCard = card;
  document.querySelector("#learnGlyph").textContent = card.glyph;
  document.querySelector("#learnArc").textContent = card.arcana;
  document.querySelector("#learnTitle").textContent = `${card.name} ${card.en}`;
  document.querySelector("#learnStory").textContent = card.story;
  document.querySelector("#learnUpright").textContent = card.upright;
  document.querySelector("#learnReversed").textContent = card.reversed;
  document.querySelector("#learnMemory").textContent = card.memory;
  renderDeckList();
}

function renderDrawSlots() {
  drawnCards.innerHTML = spreadMap[currentSpread].map((position, index) => `
    <div class="draw-slot">
      <span>${position}</span>
      <select class="draw-card" aria-label="${position}牌">
        ${deck.map(card => `<option value="${card.id}" ${deck[index]?.id === card.id ? "selected" : ""}>${card.name} · ${card.en}</option>`).join("")}
      </select>
      <select class="draw-orientation" aria-label="${position}方向">
        <option value="upright">正位</option>
        <option value="reversed">逆位</option>
      </select>
    </div>
  `).join("");
  updateReading();
}

function getDraws() {
  return [...document.querySelectorAll(".draw-slot")].map((slot, index) => {
    const cardId = slot.querySelector(".draw-card").value;
    const orientation = slot.querySelector(".draw-orientation").value;
    return {
      position: spreadMap[currentSpread][index],
      card: deck.find(card => card.id === cardId),
      orientation
    };
  });
}

function makeReading() {
  const ask = question.value.trim() || "还没有写下问题";
  const draws = getDraws();
  const opening = question.value.trim()
    ? `你问的是：“${ask}”。这组牌更像是在描述一个正在形成的故事，而不是给出绝对判决。`
    : "先写下你的问题，解读会更贴近情境。下面是基于当前牌面的通用提示。";

  const cardLines = draws.map(({ position, card, orientation }) => {
    const direction = orientation === "upright" ? "正位" : "逆位";
    const meaning = orientation === "upright" ? card.upright : card.reversed;
    return `<li><strong>${position}：${card.name}（${direction}）</strong><br>${meaning}。这张牌的记忆画面是：${card.memory}</li>`;
  }).join("");

  const dominant = draws.map(draw => draw.card.arcana.includes("大阿尔卡那") ? "命运主题" : draw.card.keywords.split("、")[0]);
  const actionCard = draws.at(-1).card;
  const actionMeaning = draws.at(-1).orientation === "upright" ? actionCard.upright : actionCard.reversed;

  return `
    <div class="reading-copy">
      <p>${opening}</p>
      <h3>牌面故事</h3>
      <ul>${cardLines}</ul>
      <h3>综合解读</h3>
      <p>这次抽牌的主线集中在${[...new Set(dominant)].join("、")}。如果把它当成一段故事，开头是你当前关注的真实动机，中段是事情正在要求你调整的地方，结尾则提醒你：不要只问结果，也要看自己正在用什么方式参与这个结果。</p>
      <h3>行动建议</h3>
      <p>接下来最适合做的是：围绕“${actionCard.name}”的提示行动。它现在给出的关键词是“${actionMeaning}”。把这个建议落成一个小动作，比如一次沟通、一个边界、一次复盘，或一个可以在 24 小时内完成的决定。</p>
    </div>
  `;
}

function updateReading() {
  readingResult.innerHTML = makeReading();
}

deckList.addEventListener("click", event => {
  const button = event.target.closest("[data-card]");
  if (!button) return;
  showLearningCard(deck.find(card => card.id === button.dataset.card));
});

cardSearch.addEventListener("input", renderDeckList);
question.addEventListener("input", updateReading);
drawnCards.addEventListener("change", updateReading);

document.querySelectorAll(".spread-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".spread-tab").forEach(item => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    currentSpread = tab.dataset.spread;
    renderDrawSlots();
  });
});

copyReading.addEventListener("click", async () => {
  const text = readingResult.innerText.trim();
  await navigator.clipboard.writeText(text);
  copyReading.textContent = "已复制";
  setTimeout(() => copyReading.textContent = "复制", 1200);
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
  voiceButton.disabled = true;
  voiceStatus.textContent = "当前浏览器不支持语音识别，可以手动输入问题。";
} else {
  const recognition = new SpeechRecognition();
  recognition.lang = "zh-CN";
  recognition.interimResults = true;
  recognition.continuous = false;

  voiceButton.addEventListener("click", () => {
    recognition.start();
    voiceButton.classList.add("is-listening");
    voiceStatus.textContent = "正在听你说问题...";
  });

  recognition.addEventListener("result", event => {
    const transcript = [...event.results].map(result => result[0].transcript).join("");
    question.value = transcript;
    updateReading();
  });

  recognition.addEventListener("end", () => {
    voiceButton.classList.remove("is-listening");
    voiceStatus.textContent = "语音输入已结束，可继续修改文字。";
  });

  recognition.addEventListener("error", () => {
    voiceButton.classList.remove("is-listening");
    voiceStatus.textContent = "这次没有识别成功，可以再点一次麦克风。";
  });
}

showLearningCard(deck[0]);
renderDrawSlots();
