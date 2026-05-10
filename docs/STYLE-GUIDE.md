# 内容风格指南 · english-50

两个 track 共一个 schema、一份产品。每课的字段都是 TypeScript `Lesson`(`data/types.ts`)。

---

## 一、字数与密度

### Track JR(妹妹 9 岁)

| 段 | 句数 | 字数 | 备注 |
|---|---|---|---|
| 主篇 | 5-8 句 | 50-120 词 | 短句为主,主谓宾清晰 |
| 配篇 | 4-6 句 | 40-90 词 | 主篇主题的 simpler variant 或后续 |
| 对话 | 4-6 轮 | 每轮 1 句 | 家庭/同学/老师场景 |
| 词汇 | 12-20 条 | 全部新词 | 重在频次复现,严格按 YLE Starters→Movers 词频 |
| 语法 | 2-4 点 | — | 一课一个核心,旧课点滴复习 |
| 理解题 | 2-3 题 | — | 是否问 / What 问 / Where 问 |

### Track SR(姐姐 高一)

| 段 | 句数 | 字数 | 备注 |
|---|---|---|---|
| 主篇 | 8-12 句 | 250-450 词 | 完整段落,有 topic sentence + supporting + closing |
| 配篇 | 6-10 句 | 150-300 词 | 主篇视角的反例/延伸/对比 |
| 对话 | 5-7 轮 | 每轮 1-3 句 | 校园/课堂/兴趣讨论 |
| 词汇 | 25-35 条 | 含同根词族 | 中考核心 + Oxford 3000 + 抽样 AWL |
| 语法 | 5-7 点 | — | 时态/从句/介词/被动等系统呈现 |
| 理解题 | 4-5 题 | — | 含推理 + 主旨 + 词汇辨义 |

---

## 二、文风

### Track JR

- **简单现在时**为主导,过去时第 18 课起,将来时第 25 课起
- 主语多用 `I, my mom, my dad, my sister, my friend`
- 话题:**家庭、动物、食物、颜色、数字、季节、上学日、玩具、生日**
- 视角:第一人称为主,偶尔讲家人故事
- 无幽默讽刺、无双关,直接温暖

### Track SR

- 高一阅读体感,可有从句、被动、虚拟、原因结果连词
- 主篇主题逐步从「校园生活」过渡到「科技 / 社会议题 / 文学片段」
- 视角:第一人称作文式 → 第三人称议论式 → 文学性叙事
- 风格:Cambridge Pre-First / IELTS 5.5 阅读源材料语感
- 词族复现重要:第 8 课讲 `inspire`,第 22 课讲 `inspiration`,第 35 课讲 `inspired by`

---

## 三、Phonics 规则(JR-track 必填,SR-track 略)

### 拆分原则

每个 vocab 词的 `phonics: Phoneme[]` 数组,每个 Phoneme 是一组「字母群 → 国际音标音」:

```ts
{ text: 'cat', phonics: [
  { letters: 'c', sound: '/k/' },
  { letters: 'a', sound: '/æ/' },
  { letters: 't', sound: '/t/' },
]}
```

### 二合字母(digraphs)整体一组

```ts
{ text: 'ship', phonics: [
  { letters: 'sh', sound: '/ʃ/' },
  { letters: 'i',  sound: '/ɪ/' },
  { letters: 'p',  sound: '/p/' },
]}

{ text: 'tree', phonics: [
  { letters: 'tr', sound: '/tr/' },
  { letters: 'ee', sound: '/iː/' },
]}

{ text: 'thank', phonics: [
  { letters: 'th', sound: '/θ/' },
  { letters: 'a',  sound: '/æ/' },
  { letters: 'n',  sound: '/n/' },
  { letters: 'k',  sound: '/k/' },
]}
```

### 默音 / 特殊规则

- **默音字母**保留为 phonics 项但 `sound` 为 `''`(空字符串):`know` → `kn(空) + ow(/oʊ/)`
- **r-controlled vowels**:`ar/er/ir/or/ur` 整体一组
- **magic e**:`name` → `n + a (/eɪ/) + me (空 e 不发音)` 或简化为 `n + a-e + m`,本项目采用前者
- **ed 结尾**:按实际音标分组(`walked` → `walk + ed (/t/)`)

### 涵盖词频

JR-track 1-20 课用最常见 80% phonics 规则即可。21 课起遇见 `oa, ow, ay, ai, igh` 等高级组合再列入 vocabulary。

---

## 四、IPA 规则(SR-track 默认填,JR 可选)

- 使用国际音标符号集,国际通用 RP 风格(British):`ə, ɪ, æ, eɪ, oʊ → əʊ, juː`
- 重音用 `ˈ` 主重 / `ˌ` 次重:`/ˌɪntəˈnæʃənl/`
- 不区分长短双元音外的微差(/r/ 不区分 RP 不发 r 的 case)
- 整句 IPA 在 `Sentence.ipa` 是「连读后的近似音」,不强求音节对齐

---

## 五、词汇表(vocabulary)

每条 `VocabItem` 字段:

```ts
{
  text: 'animal',
  phonics: [...],          // JR 必填
  ipa: '/ˈænɪməl/',
  syllables: ['an','i','mal'],
  pos: 'noun',
  meaning: '动物',
  cefr: 'A1',
  example: 'A cat is an animal.'
}
```

**重要规则**:
- JR 不重复列入已经在前课出现过的词。SR 同。
- `pos` 字段只能取 `data/types.ts` 里 `PartOfSpeech` 的 9 个枚举值
- `cefr` 字段帮助前端做难度筛选(可选,但鼓励填)
- `example` 字段可选,用于词条 popover 显示一行例句

---

## 六、语法点(grammar)

```ts
{
  pattern: 'S + am/is/are + adjective',
  name: 'be 动词描述句(基础)',
  explain: '...用法说明 + 与近义结构对比 (100-200 字中文)...',
  examples: [
    { en: 'I am happy.',         cn: '我开心。' },
    { en: 'My mom is kind.',     cn: '妈妈很善良。' },
    { en: 'Cats are cute.',      cn: '猫咪很可爱。' }
  ]
}
```

`explain` 写作要求(同 japanese-50):**讲清用法 + 变化规则 + 与近义点的区别**。100-200 字。

---

## 七、对话(dialogue)

`scene.en` 是一句简短英文场景描述,`scene.cn` 是中文。`speaker` 用名字:**Lily / Mia / Tom / Mr. Smith / Mrs. Lee / Mom / Dad / Grandma**(JR);SR 可加同学(Alex / Sophie / Jamie)、老师 (Ms. Carter)、辩论嘉宾等。

---

## 八、理解题

每题:`q + a + hint(可选)`。难度梯度:
1. 直接事实题(在主篇 / 配篇里能找到答案)
2. 简单推理(需要把两句话连起来)
3. 词汇辨义 / 语法应用(用本课新点回答)

SR 加 1-2 题主旨 / 推论 / 作者态度题。

---

## 九、学习目标(goals)

每课 2-3 条中文:
- 「能用 / 能理解 / 能区分 / 能朗读 ...」开头
- JR 句更短,聚焦词与句型
- SR 可包含「能写一段...」「能区分...细微差别」「能用...回应」

---

## 十、可视设计原则(SPA 端)

- JR-track 默认主色 `#D4A03A`(柠黄),用作 active / 高亮 / 朱印
- SR-track 默认主色 `#B8553F`(朱红,沿用 japanese-50)
- 共用米白底 `#F7F4EE` 与墨黑 `#1A1814`
- JR 字号比 SR 大一档:正文句子 28px(JR) vs 24px(SR)
- 三层显示开关默认状态:
  - JR:Phonics ON / IPA OFF / 中文 ON
  - SR:Phonics OFF / IPA ON / 中文 ON

---

## 十一、Track 命名约定

| Track | 词汇主线 | 句式主线 | 终点 |
|---|---|---|---|
| `jr` | YLE Starters → Movers | 简单时态 → 进行 → 过去 → 将来 → 简单 if | A1+ |
| `sr` | 中考核心 → CET-4 → AWL 抽样 | 完成体 → 从句 → 被动 → 虚拟 → 高级连接 | B2 入门 |

每课的 `cefr` 字段帮前端分级染色。
