document.documentElement.classList.add("js-ready");

const { cnPacks: promptCnPacks = [], globalPacks: promptGlobalPacks = [] } = globalThis.promptPacks || {};

const roleCards = [
  { id: "role-1", name: "龙尉", image: "./新补充/角色卡1.png" },
  { id: "role-2", name: "驭星", image: "./新补充/角色卡2.png" },
  { id: "role-3", name: "枪侍", image: "./新补充/角色卡3.png" },
  { id: "role-4", name: "音爆", image: "./新补充/角色卡4.png" },
  { id: "role-5", name: "鬼刃", image: "./新补充/角色卡5.png" },
  { id: "role-6", name: "狂想家", image: "./新补充/角色卡6.png" },
];

// Manual whitelist keeps green-screen/chroma source assets out of the visual feed.
const conceptImages = [
  "./图片素材，不要讲绿底ui加入网页/开场.png",
  "./图片素材，不要讲绿底ui加入网页/立绘图.png",
  "./图片素材，不要讲绿底ui加入网页/浮空遗迹战斗.png",
  "./图片素材，不要讲绿底ui加入网页/立绘竖屏.png",
  "./图片素材，不要讲绿底ui加入网页/龙尉第一段.png",
  "./图片素材，不要讲绿底ui加入网页/龙尉准备出战.png",
  "./图片素材，不要讲绿底ui加入网页/boss.png",
  "./图片素材，不要讲绿底ui加入网页/危机来临.png",
  "./图片素材，不要讲绿底ui加入网页/陷入困境.png",
  "./图片素材，不要讲绿底ui加入网页/高潮终结技.png",
  "./图片素材，不要讲绿底ui加入网页/ending.png",
  "./图片素材，不要讲绿底ui加入网页/片尾.png",
  "./图片素材，不要讲绿底ui加入网页/持枪而立结尾分镜.png",
  "./图片素材，不要讲绿底ui加入网页/天空城结尾环境参考.png",
  "./图片素材，不要讲绿底ui加入网页/三视图.png",
  "./图片素材，不要讲绿底ui加入网页/路人.png",
  "./图片素材，不要讲绿底ui加入网页/分镜1-10/ChatGPT Image 2026年5月11日 19_53_07 (1).png",
  "./图片素材，不要讲绿底ui加入网页/分镜1-10/ChatGPT Image 2026年5月11日 19_53_08 (4).png",
  "./图片素材，不要讲绿底ui加入网页/分镜1-10/ChatGPT Image 2026年5月11日 19_53_09 (5).png",
  "./图片素材，不要讲绿底ui加入网页/分镜1-10/ChatGPT Image 2026年5月11日 19_53_10 (7).png",
  "./图片素材，不要讲绿底ui加入网页/分镜1-10/ChatGPT Image 2026年5月11日 19_53_11 (8).png",
  "./图片素材，不要讲绿底ui加入网页/分镜1-10/ChatGPT Image 2026年5月11日 19_53_12 (10).png",
  "./图片素材，不要讲绿底ui加入网页/国内/ChatGPT Image 2026年5月12日 14_38_17 (1).png",
  "./图片素材，不要讲绿底ui加入网页/国内/ChatGPT Image 2026年5月12日 17_07_13 (1).png",
  "./图片素材，不要讲绿底ui加入网页/国内/ChatGPT Image 2026年5月12日 17_07_17 (5).png",
  "./图片素材，不要讲绿底ui加入网页/国内/ChatGPT Image 2026年5月12日 17_07_21 (8).png",
];

const videoCases = [
  {
    accent: "violet",
    title: "01 / PV Concept Film",
    badge: "主线气质驱动",
    description: "用世界观、角色气质和龙魂能量建立龙尉的第一记忆点。",
    tags: ["Mood", "Identity", "Dragon Soul", "Cinematic Memory"],
    src: "./public/videos/晶核-PV概念-540p.mp4",
    poster: "./图片素材，不要讲绿底ui加入网页/立绘图.png",
    ratio: "landscape",
    formula: [
      { cn: "世界观引入", en: "Mood", tip: "建立龙尉的世界观气氛" },
      { cn: "角色建立", en: "Identity", tip: "明确角色身份与气质" },
      { cn: "龙魂力量", en: "Power", tip: "放大龙魂与力量想象" },
      { cn: "冲突压迫", en: "Conflict", tip: "用压迫感制造张力" },
      { cn: "记忆收束", en: "Memory", tip: "留下角色记忆点" },
    ],
  },
  {
    accent: "blue",
    title: "02 / CN Feed Ad",
    badge: "转化爽点优先",
    description: "用“玩家困境－龙尉救场－伪实机爽感”完成国内短视频钩子。",
    tags: ["Hook", "Pressure", "Rescue", "Payoff", "CTA"],
    src: "./三个成片/晶核-国内.mp4",
    poster: "./public/posters/晶核-国内.mp4.png",
    ratio: "portrait",
    formula: [
      { cn: "冲突钩子", en: "Hook", tip: "前 3 秒先抓住人" },
      { cn: "玩家困境", en: "Pressure", tip: "先让玩家感到压力" },
      { cn: "龙尉救场", en: "Entry", tip: "龙尉登场改变局势" },
      { cn: "爽感证明", en: "Payoff", tip: "释放伪实机爽感" },
      { cn: "行动召唤", en: "CTA", tip: "形成点击 / 尝试动机" },
    ],
  },
  {
    accent: "gold",
    title: "03 / Global Feed Ad",
    badge: "全球市场适配",
    description: "弱化剧情解释，强化 gameplay、UI 可信度和下载动机。",
    tags: ["Boss Fight", "Gameplay Proof", "Skill Combo", "UI Trust", "Download"],
    src: "./三个成片/晶核-海外.mp4",
    poster: "./public/posters/晶核-海外.mp4.png",
    ratio: "portrait",
    formula: [
      { cn: "Boss 战压迫", en: "Boss Fight", tip: "直接建立战斗压迫" },
      { cn: "玩法可信", en: "Gameplay Proof", tip: "强调真实可玩感" },
      { cn: "连招展示", en: "Combo", tip: "展示动作连招爽感" },
      { cn: "界面可信", en: "UI Trust", tip: "用 UI 提高可信度" },
      { cn: "下载动机", en: "Download", tip: "完成转化收束" },
    ],
  },
];

const feed = document.querySelector("#concept-feed");
const caseStack = document.querySelector("#cases");
const promptLab = document.querySelector("#prompt-lab");
const roleDeck = document.querySelector("#role-card-deck");
const roleCurrent = document.querySelector("#role-current");

const promptConfig = {
  cn: {
    packs: promptCnPacks,
    logic: ["冲突钩子", "玩家困境", "龙尉救场", "爽感证明", "行动召唤"],
    lockFields: [
      ["场景变量", "锁定场景"],
      ["Boss外形变量", "锁定 Boss"],
      ["闯入方式变量", "锁定闯入方式"],
      ["角色声线变量", "锁定口播风格"],
    ],
    previewLabels: [
      ["Scene", "场景变量"],
      ["Boss", "Boss外形变量"],
      ["Logic", "logic"],
      ["Pack", "id"],
    ],
    buildPrompt: buildCnPrompt,
  },
  global: {
    packs: promptGlobalPacks,
    logic: ["Boss Fight", "Gameplay Proof", "Combo", "UI Trust", "Download"],
    lockFields: [
      ["场景变量", "锁定场景"],
      ["Boss外形变量", "锁定 Boss"],
      ["技能特效变量", "锁定技能特效"],
      ["英文旁白声线变量", "锁定英文口播风格"],
    ],
    previewLabels: [
      ["Scene", "场景变量"],
      ["Boss", "Boss外形变量"],
      ["Logic", "logic"],
      ["Pack", "id"],
    ],
    buildPrompt: buildGlobalPrompt,
  },
};

const promptState = {
  mode: "cn",
  selectedRole: roleCards[0],
  lastGenerateCount: 0,
  recent: { cn: [], global: [] },
  locked: { cn: new Set(), global: new Set() },
  lockValues: { cn: {}, global: {} },
  results: [],
};

function createConceptCard(src, index) {
  const card = document.createElement("figure");
  card.className = `concept-card shape-${(index % 5) + 1}`;

  const image = document.createElement("img");
  image.src = src;
  image.alt = "龙尉创意视觉素材";
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener(
    "error",
    () => {
      card.classList.add("is-missing");
      image.remove();
    },
    { once: true }
  );

  card.append(image);
  return card;
}

function renderConceptFeed() {
  if (!feed) return;

  const columns = [[], []];
  conceptImages.forEach((src, index) => {
    columns[index % 2].push(src);
  });

  columns.forEach((items, columnIndex) => {
    const column = document.createElement("div");
    column.className = `feed-column column-${columnIndex + 1}`;

    const track = document.createElement("div");
    track.className = "feed-track";

    [...items, ...items].forEach((src, index) => {
      track.append(createConceptCard(src, index + columnIndex));
    });

    column.append(track);
    feed.append(column);
  });
}

function renderRoleDeck() {
  if (!roleDeck) return;

  roleDeck.innerHTML = roleCards
    .map(
      (role, index) => `
        <button class="role-card ${role.id === promptState.selectedRole.id ? "is-active" : ""}" type="button" data-role-id="${role.id}" style="--role-index: ${index};" aria-pressed="${role.id === promptState.selectedRole.id}">
          <span class="role-card-inner">
            <img src="${role.image}" alt="${role.name}" loading="lazy" decoding="async" />
            <strong>${role.name}</strong>
          </span>
        </button>
      `
    )
    .join("");
}

function renderRoleCurrent() {
  if (roleCurrent) roleCurrent.textContent = `当前角色：${promptState.selectedRole.name}`;
}

function tagList(tags) {
  return tags.map((tag) => `<span>${tag}</span>`).join("");
}

function formulaNodes(nodes) {
  return [...nodes, ...nodes]
    .map(
      (node, index) => `
        <button class="formula-segment" type="button" data-tip="${node.tip}" aria-label="${node.cn} / ${node.en}: ${node.tip}" ${index >= nodes.length ? 'aria-hidden="true" tabindex="-1"' : ""}>
          <span class="segment-index">${String((index % nodes.length) + 1).padStart(2, "0")}</span>
          <span class="segment-copy">
            <strong>${node.cn}</strong>
            <em>${node.en}</em>
          </span>
          <small>${node.tip}</small>
        </button>
      `
    )
    .join("");
}

function videoFrame(item) {
  if (item.ratio !== "portrait") {
    return `
      <div class="video-shell landscape">
        <video class="video-main" controls playsinline preload="metadata" poster="${item.poster}">
          <source src="${item.src}" type="video/mp4" />
        </video>
      </div>
    `;
  }

  return `
    <div class="video-shell portrait">
      <video class="video-blur" autoplay muted loop playsinline preload="metadata" poster="${item.poster}" aria-hidden="true">
        <source src="${item.src}" type="video/mp4" />
      </video>
      <video class="video-main" controls playsinline preload="metadata" poster="${item.poster}">
        <source src="${item.src}" type="video/mp4" />
      </video>
    </div>
  `;
}

function renderVideoCases() {
  if (!caseStack) return;

  caseStack.innerHTML = videoCases
    .map(
      (item) => `
        <article class="video-case ${item.accent} reveal">
          <div class="case-header">
            <div>
              <p class="case-badge">${item.badge}</p>
              <h2>${item.title}</h2>
              <p>${item.description}</p>
            </div>
            <div class="tag-row" aria-label="创意标签">${tagList(item.tags)}</div>
          </div>

          ${videoFrame(item)}

          <div class="formula-wrap">
            <p>Strategy Strip / 创意公式</p>
            <div class="formula-strip">
              <div class="formula-track">${formulaNodes(item.formula)}</div>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function setupFormulaInteraction() {
  document.addEventListener("click", (event) => {
    const node = event.target.closest(".formula-segment");
    document.querySelectorAll(".formula-segment.is-active").forEach((activeNode) => {
      if (activeNode !== node) activeNode.classList.remove("is-active");
    });
    if (node) node.classList.toggle("is-active");
  });
}

function setupHeroScroll() {
  const root = document.documentElement;
  let ticking = false;

  const update = () => {
    const range = window.innerHeight * 0.36;
    const progress = Math.min(Math.max(window.scrollY / range, 0), 1);
    root.style.setProperty("--hero-blur", `${progress * 6}px`);
    root.style.setProperty("--hero-scale", `${1 + progress * 0.035}`);
    root.style.setProperty("--hero-opacity", `${1 - progress * 0.18}`);
    root.style.setProperty("--hero-brightness", `${1 - progress * 0.22}`);
    root.style.setProperty("--hero-dim", `${progress}`);
    updateCaseScrollDepth();
    ticking = false;
  };

  const requestUpdate = () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  };

  update();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
}

function updateCaseScrollDepth() {
  const viewport = window.innerHeight || 1;
  document.querySelectorAll(".video-case").forEach((card) => {
    const rect = card.getBoundingClientRect();
    const center = rect.top + rect.height * 0.42;
    const distance = Math.abs(center - viewport * 0.5) / viewport;
    const depth = Math.min(Math.max((distance - 0.16) / 0.46, 0), 1);
    card.style.setProperty("--case-depth", depth.toFixed(3));
  });

  if (promptLab) {
    const rect = promptLab.getBoundingClientRect();
    const enterStart = viewport * 0.98;
    const enterEnd = viewport * 0.34;
    const progress = Math.min(Math.max((enterStart - rect.top) / (enterStart - enterEnd), 0), 1);
    const depth = (1 - progress) * 0.82;
    promptLab.style.setProperty("--prompt-depth", Math.min(depth, 1).toFixed(3));
  }
}

function setupReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function setupRouteSelector() {
  document.addEventListener("click", (event) => {
    const route = event.target.closest(".route");
    if (!route) return;

    document.querySelectorAll(".route.is-active").forEach((activeRoute) => {
      if (activeRoute !== route) activeRoute.classList.remove("is-active");
    });
    route.classList.toggle("is-active");
  });
}

function getModeConfig() {
  return promptConfig[promptState.mode];
}

function rememberPack(mode, id) {
  const history = promptState.recent[mode];
  history.unshift(id);
  promptState.recent[mode] = [...new Set(history)].slice(0, 20);
}

function applyLockedValues(pack, mode) {
  const next = { ...pack };
  promptState.locked[mode].forEach((field) => {
    if (promptState.lockValues[mode][field]) {
      next[field] = promptState.lockValues[mode][field];
    }
  });
  return next;
}

function choosePack(mode, excludedIds = new Set()) {
  const config = promptConfig[mode];
  const recent = new Set(promptState.recent[mode]);
  let candidates = config.packs.filter((pack) => !excludedIds.has(pack.id) && !recent.has(pack.id));

  if (!candidates.length) {
    candidates = config.packs.filter((pack) => !excludedIds.has(pack.id));
  }

  const rawPack = candidates[Math.floor(Math.random() * candidates.length)] || config.packs[0];
  const pack = applyLockedValues(rawPack, mode);

  promptState.locked[mode].forEach((field) => {
    promptState.lockValues[mode][field] = pack[field];
  });

  return pack;
}

function generatePrompts(count = 1) {
  const mode = promptState.mode;
  const config = getModeConfig();
  const batchIds = new Set();
  const results = [];
  const role = promptState.selectedRole;
  promptState.lastGenerateCount = count;

  for (let index = 0; index < count; index += 1) {
    const pack = choosePack(mode, batchIds);
    batchIds.add(pack.id);
    rememberPack(mode, pack.id);
    results.push({
      uid: `${mode}-${pack.id}-${Date.now()}-${index}`,
      index: index + 1,
      mode,
      role,
      pack,
      prompt: config.buildPrompt(pack, role),
      executed: false,
    });
  }

  promptState.results = results;
  renderPromptLab();
}

function roleReference(role = promptState.selectedRole) {
  return `根据角色「${role.name}」三视图参考`;
}

function buildCnPrompt(pack, role = promptState.selectedRole) {
  return `${roleReference(role)}，生成信息流剧情广告。整体为二次元魔导朋克动作游戏短片，stylized 3D + anime cel-shaded hybrid。画面风格是轻松搞笑的英雄救场剧情广告：前半段先营造Boss压迫感和路人玩家即将被击败的紧张感，中段角色突然闯入打断危机，形成反差喜剧效果，后半段快速进入爽快战斗展示。

场景固定为${pack["场景变量"]}。场景中需要有${pack["场景细节变量"]}。
Boss为${pack["Boss外形变量"]}。
路人玩家为${pack["路人外形变量"]}。路人玩家负责制造危机感和喜剧反差，不要抢主角色戏份。

角色声线锚点：${pack["角色声线变量"]}。
路人玩家声线：${pack["路人声线变量"]}。
画面可以出现少量伤害数值和Combo数字，例如${pack["伤害数字变量"]}。

0秒到2秒：
镜头1，紧张开场。低等级路人玩家站在${pack["场景变量"]}的平台边缘，姿态狼狈，武器快要握不稳。Boss从前方压迫逼近，巨大爪影或能量核心朝路人玩家落下，地面被黑紫能量震裂。镜头略微后退和倾斜，制造马上被秒杀的危机感。路人玩家口播：${pack["路人口播变量1"]}

2秒到4秒：
镜头2，Boss压迫升级。Boss举起巨爪或释放核心能量，黑紫雾气向镜头涌来，路人玩家后退到平台边缘，几乎无路可退。镜头带轻微手持晃动和压迫感，紧张BGM推到最高点。路人玩家抬手防御，气氛像马上要被击败。路人玩家口播：${pack["路人口播变量2"]}

4秒到5秒：
镜头3，角色闯入救场。主角色突然以${pack["闯入方式变量"]}的方式进入画面，直接挡在Boss和路人玩家中间。角色衣摆、头发和武器带出风压，BGM在闯入瞬间“啪”地戛然而止，紧张气氛被彻底打断。角色口播：${pack["角色口播变量1"]}

5秒到7秒：
镜头4，轻松挡招。Boss攻击已经落下，但主角色只是轻松横起武器挡住攻击。命中瞬间hit stop停顿0.2秒，青蓝色技能光效和黑紫Boss能量撞击，爆出火花和晶体碎片。主角色侧头看向路人玩家，语气平静又带一点轻松感。角色口播：${pack["角色口播变量2"]}

7秒到9秒：
镜头5，英雄感展示。低角度英雄镜头，主角色侧身挡在路人玩家面前，武器斜指地面，衣摆和头发被高空风吹起。Boss在前方咆哮，黑雾翻涌。主角色用${pack["动作变量"]}启动武器能量，武器一节一节亮起${pack["技能特效变量"]}。角色口播：${pack["角色口播变量3"]}

9秒到11秒：
镜头6，切入抬高第三人称实机视角。镜头从主角色武器光效切入到后上方35-45度玩家操作视角，距离角色6-10米。主角色贴地冲刺到Boss正下方，一记上挑技能从下往上击中Boss核心，Boss被挑到半空，跳出${pack["伤害数字变量1"]}。镜头稳定跟随，带轻微摇杆操作感和hit stop。

11秒到13秒：
镜头7，空中追击连招。主角色快速侧移，释放横扫或突刺技能，青蓝技能轨迹形成半月形弧线，把Boss重新打回平台中央上方。Boss受击后仰，外壳裂纹扩大，喷出黑紫雾气和晶体碎片。Combo数字从${pack["Combo变量1"]}快速跳到${pack["Combo变量2"]}。路人玩家在远处安全位置看着战斗，表情从惊恐变成震惊。

13秒到15秒：
镜头8，结尾互动与留白。主角色落地后用一记强力直线突刺贯穿Boss核心，Boss被打到半空或核心爆裂，平台产生青蓝冲击波。战斗余波让镜头像被震歪，主角色从远处走近，伸手自然扶正镜头，不要贴太近。镜头扶正后，主角色站在画面前方偏中位置，身后是${pack["场景变量"]}的浮空建筑和云海，角色看向镜头，语气轻松自信。角色口播：${pack["角色口播变量4"]}最后一帧保留干净空间，方便后期添加Logo、下载按钮和花字。

负面约束：画面无字幕、无logo。`;
}

function buildGlobalPrompt(pack, role = promptState.selectedRole) {
  return `${roleReference(role)}，生成一条海外信息流广告。整体为二次元魔导朋克动作游戏实机演示感短片，stylized 3D + anime cel-shaded hybrid。画面模拟真实动作RPG玩家操作视角，不是CG预告片。核心卖点是角色的高速连招、空中追击、破核终结和爽快操作感。

场景固定为${pack["场景变量"]}。场景中包含${pack["场景细节变量"]}。
Boss为${pack["Boss外形变量"]}，核心明显，外壳有裂纹，受到攻击时会明显后仰、浮空、破盾、喷出紫黑雾气和晶体碎片。

整体必须保持抬高第三人称玩家操作视角，镜头位于角色后上方35-45度，距离角色6-10米，始终能看清主角色、Boss、平台范围和技能轨迹。镜头有轻微摇杆操作感、轻微镜头惯性、speed ramp、hit stop、impact cut、shockwave transition。

英文画外音声线：${pack["英文旁白声线变量"]}。
画面可以出现真实游戏里的伤害数值和Combo数字：${pack["伤害数字变量"]}，数字从Boss受击点跳出，颜色可为白色、青蓝色或金色。

0秒到2秒：
镜头1，空中挑战开场。Boss正在半空下坠，紫黑晶体核心朝下，地面出现暗紫落点能量圈。主角色从画面下方贴地冲刺，镜头保持抬高玩家操作视角。主角色一记上挑技能从下往上命中Boss核心，hit stop停顿0.2秒，Boss被重新挑回半空，受击点跳出${pack["伤害数字变量1"]}。英文画外音：${pack["英文口播变量1"]}

2秒到4秒：
镜头2，第一段追击。主角色向前直线突刺，青蓝枪气贯穿Boss胸口晶核。镜头像玩家操作一样平滑跟随，Boss在空中震颤后仰，外壳裂纹扩大，Combo数字从${pack["Combo变量1"]}快速跳到${pack["Combo变量2"]}。英文画外音：${pack["英文口播变量2"]}

4秒到6秒：
镜头3，横扫控空。主角色侧移绕到Boss斜侧方，释放横扫技能，技能轨迹在空中形成半月形${pack["技能特效变量"]}。Boss被横扫击退到平台中央上方，受击点连续跳出${pack["伤害数字变量2"]}。黑紫雾气被切开，特效爽快但不能遮住角色动作。英文画外音：${pack["英文口播变量3"]}

6秒到8.5秒：
镜头4，Boss反击与闪避。Boss释放一圈紫黑能量波反击。主角色后撤擦边闪避，马上短距离突刺反打，重新命中Boss下方晶核，使Boss继续悬浮。镜头轻微震动，平台纹路被短暂点亮，Combo数字从${pack["Combo变量2"]}跳到${pack["Combo变量3"]}。英文画外音：${pack["英文口播变量4"]}

8.5秒到11秒：
镜头5，三段空中突刺。主角色跃起进行三段突刺，每一击都有清晰的${pack["技能轨迹变量"]}。Boss每次受击都短暂停顿、后仰、喷出黑紫雾气和晶体碎片。最后一击打出${pack["大伤害变量"]}，Boss核心出现大片裂纹，Combo接近${pack["Combo变量4"]}。英文画外音：${pack["英文口播变量5"]}

11秒到13秒：
镜头6，破核终结。Boss试图落地并释放紫黑雾气压场。主角色快速侧移，反手将武器插入地面或蓄力释放终结技，地面魔导纹路被点亮，形成短暂圆阵。${pack["终结技特效变量"]}从圆阵升起，短暂锁住Boss。英文画外音：${pack["英文口播变量6"]}

13秒到15秒：
镜头7，最后一击与广告留尾。主角色一枪直线贯穿Boss核心，Boss晶核外壳像玻璃一样爆裂，跳出${pack["最大伤害变量"]}，Combo定格在${pack["Combo变量5"]}。Boss崩散成紫黑晶体碎片，主角色落地收枪，镜头保持抬高实机视角，不要切成电影特写。最后一帧停在主角色站在平台中央、Boss碎晶散落、远处云海和浮空建筑清晰可见的构图。英文画外音：${pack["英文口播变量7"]}

负面约束：画面无字幕、无logo、无BGM；特效不要遮住动作；角色和Boss不要离开画面；可出现伤害数字和Combo数字。`;
}

function renderPromptPreview(result) {
  const config = getModeConfig();
  const pack = result?.pack;
  const role = promptState.selectedRole;
  const roleNode = `<span><em>Role</em>${role.name}</span>`;

  if (!pack) {
    return `${roleNode}<span><em>Mode</em>${promptState.mode === "cn" ? "国内剧情版" : "海外"}</span>`;
  }

  return [
    roleNode,
    ...config.previewLabels.map(([label, field]) => {
      const value = field === "logic" ? config.logic.join(" → ") : pack[field];
      return `<span><em>${label}</em>${value}</span>`;
    }),
  ].join("");
}

function renderPromptLocks() {
  const config = getModeConfig();
  return config.lockFields
    .map(
      ([field, label]) => `
        <label>
          <input type="checkbox" data-lock-field="${field}" ${promptState.locked[promptState.mode].has(field) ? "checked" : ""} />
          ${label}
        </label>
      `
    )
    .join("");
}

function renderPromptResults() {
  if (!promptState.results.length) {
    return `<div class="prompt-empty">Press Generate to build a Longwei feed-ad prompt.</div>`;
  }

  if (promptState.results.length > 1) {
    return `
      <div class="prompt-result-grid">
        ${promptState.results.map(renderPromptSummaryCard).join("")}
      </div>
    `;
  }

  return promptState.results
    .map(
      (result) => `
        <article class="prompt-result ${result.executed ? "is-executed" : ""}" data-result-uid="${result.uid}">
          <div class="prompt-result-top">
            <span>${String(result.index).padStart(2, "0")} / ${result.pack.id} / 角色：${result.role.name}</span>
            <div class="prompt-card-actions">
              <button type="button" data-copy-uid="${result.uid}">Copy Prompt</button>
              <button type="button" data-execute-uid="${result.uid}">${result.executed ? "取消执行" : "标记执行"}</button>
              <button class="is-danger" type="button" data-delete-uid="${result.uid}">删除</button>
            </div>
          </div>
          <pre>${escapeHtml(result.prompt)}</pre>
        </article>
      `
    )
    .join("");
}

function renderPromptSummaryCard(result) {
  const config = promptConfig[result.mode];
  const modeLabel = result.mode === "cn" ? "国内剧情版" : "海外";
  return `
    <article class="prompt-summary-card ${result.executed ? "is-executed" : ""}" data-result-uid="${result.uid}">
      <div class="summary-card-top">
        <span>${String(result.index).padStart(2, "0")} / ${result.pack.id}</span>
        ${result.executed ? "<strong>EXECUTED</strong>" : ""}
      </div>
      <h3>${result.role.name}</h3>
      <p>${modeLabel}</p>
      <dl>
        <div>
          <dt>Scene</dt>
          <dd>${escapeHtml(result.pack["场景变量"])}</dd>
        </div>
        <div>
          <dt>Boss</dt>
          <dd>${escapeHtml(result.pack["Boss外形变量"])}</dd>
        </div>
        <div>
          <dt>Logic</dt>
          <dd>${escapeHtml(config.logic.join(" → "))}</dd>
        </div>
      </dl>
      <div class="prompt-card-actions">
        <button type="button" data-copy-uid="${result.uid}">Copy Prompt</button>
        <button type="button" data-execute-uid="${result.uid}">${result.executed ? "取消执行" : "标记执行"}</button>
        <button class="is-danger" type="button" data-delete-uid="${result.uid}">删除</button>
      </div>
    </article>
  `;
}

function renderPromptLab() {
  if (!promptLab) return;

  const config = getModeConfig();
  const active = promptState.results[0];
  renderRoleDeck();
  renderRoleCurrent();

  document.querySelectorAll(".prompt-tabs button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mode === promptState.mode);
  });

  const locks = document.querySelector("#prompt-locks");
  const preview = document.querySelector("#prompt-preview");
  const results = document.querySelector("#prompt-results");

  if (locks) locks.innerHTML = renderPromptLocks();
  if (preview) preview.innerHTML = renderPromptPreview(active);
  if (results) results.innerHTML = renderPromptResults();
}

function escapeHtml(text) {
  return String(text ?? "").replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return map[char];
  });
}

function findPromptResult(uid) {
  return promptState.results.find((result) => result.uid === uid);
}

function removePromptResult(uid) {
  promptState.results = promptState.results
    .filter((result) => result.uid !== uid)
    .map((result, index) => ({ ...result, index: index + 1 }));
  renderPromptLab();
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    if (button) {
      const original = button.textContent;
      button.textContent = "Copied";
      setTimeout(() => {
        button.textContent = original;
      }, 1100);
    }
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.append(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
}

function setupPromptLab() {
  if (!promptLab) return;

  promptLab.addEventListener("click", (event) => {
    const roleButton = event.target.closest("[data-role-id]");
    const modeButton = event.target.closest("[data-mode]");
    const generateButton = event.target.closest("[data-generate]");
    const copyButton = event.target.closest("[data-copy-uid]");
    const executeButton = event.target.closest("[data-execute-uid]");
    const deleteButton = event.target.closest("[data-delete-uid]");
    const copyAllButton = event.target.closest("[data-copy-all]");
    const regenerateButton = event.target.closest("[data-regenerate]");

    if (roleButton) {
      const nextRole = roleCards.find((role) => role.id === roleButton.dataset.roleId);
      if (nextRole) {
        promptState.selectedRole = nextRole;
        renderPromptLab();
      }
      return;
    }

    if (modeButton) {
      promptState.mode = modeButton.dataset.mode;
      promptState.results = [];
      promptState.lastGenerateCount = 0;
      renderPromptLab();
      return;
    }

    if (generateButton) {
      generatePrompts(Number(generateButton.dataset.generate));
      return;
    }

    if (copyButton) {
      const result = findPromptResult(copyButton.dataset.copyUid);
      if (result) copyText(result.prompt, copyButton);
      return;
    }

    if (executeButton) {
      const result = findPromptResult(executeButton.dataset.executeUid);
      if (result) {
        result.executed = !result.executed;
        renderPromptLab();
      }
      return;
    }

    if (deleteButton) {
      const uid = deleteButton.dataset.deleteUid;
      const card = deleteButton.closest("[data-result-uid]");
      if (card) {
        card.classList.add("is-removing");
        setTimeout(() => removePromptResult(uid), 280);
      } else {
        removePromptResult(uid);
      }
      return;
    }

    if (copyAllButton && promptState.results.length) {
      copyText(
        promptState.results
          .map((result) => `# ${result.index} / ${result.pack.id} / 角色：${result.role.name}\n${result.prompt}`)
          .join("\n\n---\n\n"),
        copyAllButton
      );
      return;
    }

    if (regenerateButton) {
      generatePrompts(promptState.lastGenerateCount || promptState.results.length || 1);
    }
  });

  promptLab.addEventListener("change", (event) => {
    const input = event.target.closest("[data-lock-field]");
    if (!input) return;

    const field = input.dataset.lockField;
    const mode = promptState.mode;
    const activePack = promptState.results[0]?.pack;

    if (input.checked) {
      promptState.locked[mode].add(field);
      if (activePack?.[field]) promptState.lockValues[mode][field] = activePack[field];
    } else {
      promptState.locked[mode].delete(field);
      delete promptState.lockValues[mode][field];
    }

    renderPromptLab();
  });

  renderPromptLab();
}

renderConceptFeed();
renderVideoCases();
setupFormulaInteraction();
setupHeroScroll();
setupRouteSelector();
setupPromptLab();
setupReveal();
