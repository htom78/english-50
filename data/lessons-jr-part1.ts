// ============================================================
// lessons-jr-part1.ts
// English 50 · Track JR (9 yo) · Lesson 1-7 (Stage 1: Hello & Me)
// ============================================================

import type { Lesson } from './types';

export const lessonsJrPart1: Lesson[] = [
  // ========================================================
  // Lesson 1 — Hello, I'm Mia
  // ========================================================
  {
    id: 1,
    track: 'jr',
    cefr: 'pre-A1',
    title: {
      en: "Hello, I'm Mia",
      cn: '你好,我是 Mia',
      slug: 'hello-im-mia',
    },
    goals: [
      '能用 "I am / My name is" 介绍自己',
      '能简单介绍三个家人',
      '掌握 12 个最常见名词与代词的发音',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: "Hello, I'm Mia", cn: '你好,我是 Mia' },
        sentences: [
          { en: "Hello! I am Mia.", cn: '你好!我是 Mia。' },
          { en: "I am nine.", cn: '我九岁。' },
          { en: "My name is Mia Wang.", cn: '我叫 Mia Wang。', phonicsHint: 'name = n + a-e + me' },
          { en: "This is my mom.", cn: '这是我妈妈。' },
          { en: "This is my dad.", cn: '这是我爸爸。' },
          { en: "This is my sister Lily.", cn: '这是我姐姐 Lily。' },
          { en: "I love my family.", cn: '我爱我的家人。' },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'My First Day at School', cn: '我在学校的第一天' },
        sentences: [
          { en: "I go to a new school.", cn: '我去一所新学校。' },
          { en: "My teacher is Mr. Smith.", cn: '我的老师是 Smith 老师。' },
          { en: "He is kind.", cn: '他很和气。' },
          { en: "I meet a new friend.", cn: '我认识了一个新朋友。' },
          { en: "Her name is Tom's sister.", cn: '她是 Tom 的妹妹。' },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: "On the first day of school, Mr. Smith meets a new student.",
        cn: '开学第一天,Smith 老师认识一位新同学。',
      },
      lines: [
        { speaker: 'Mr. Smith', en: "Hello! What is your name?", cn: '你好!你叫什么名字?' },
        { speaker: 'Mia', en: "Hello! My name is Mia.", cn: '你好!我叫 Mia。' },
        { speaker: 'Mr. Smith', en: "Nice to meet you, Mia. How old are you?", cn: '很高兴认识你 Mia。你几岁?' },
        { speaker: 'Mia', en: "I am nine.", cn: '我九岁。' },
        { speaker: 'Mr. Smith', en: "Welcome to our class!", cn: '欢迎加入我们班!' },
      ],
    },
    questions: [
      {
        q: { en: "What is the girl's name?", cn: '小女孩叫什么名字?' },
        a: { en: "Her name is Mia.", cn: '她叫 Mia。' },
      },
      {
        q: { en: "Who is Mr. Smith?", cn: 'Smith 是谁?' },
        a: { en: "He is Mia's teacher.", cn: '他是 Mia 的老师。' },
        hint: '看配篇第二句。',
      },
      {
        q: { en: "How old is Mia?", cn: 'Mia 几岁?' },
        a: { en: "She is nine.", cn: '她九岁。' },
      },
    ],
    vocabulary: [
      {
        text: 'hello',
        phonics: [
          { letters: 'h', sound: '/h/' },
          { letters: 'e', sound: '/e/' },
          { letters: 'll', sound: '/l/' },
          { letters: 'o', sound: '/oʊ/' },
        ],
        ipa: '/həˈloʊ/',
        syllables: ['hel', 'lo'],
        pos: 'interjection',
        meaning: '你好',
        cefr: 'pre-A1',
        example: 'Hello! I am Mia.',
      },
      {
        text: 'I',
        phonics: [{ letters: 'I', sound: '/aɪ/' }],
        ipa: '/aɪ/',
        pos: 'pronoun',
        meaning: '我',
        cefr: 'pre-A1',
      },
      {
        text: 'am',
        phonics: [
          { letters: 'a', sound: '/æ/' },
          { letters: 'm', sound: '/m/' },
        ],
        ipa: '/æm/',
        pos: 'verb',
        meaning: '是(用于 I)',
        cefr: 'pre-A1',
      },
      {
        text: 'my',
        phonics: [
          { letters: 'm', sound: '/m/' },
          { letters: 'y', sound: '/aɪ/' },
        ],
        ipa: '/maɪ/',
        pos: 'determiner',
        meaning: '我的',
        cefr: 'pre-A1',
      },
      {
        text: 'name',
        phonics: [
          { letters: 'n', sound: '/n/' },
          { letters: 'a', sound: '/eɪ/' },
          { letters: 'me', sound: '/m/' },
        ],
        ipa: '/neɪm/',
        pos: 'noun',
        meaning: '名字',
        cefr: 'pre-A1',
        example: 'My name is Mia.',
      },
      {
        text: 'is',
        phonics: [
          { letters: 'i', sound: '/ɪ/' },
          { letters: 's', sound: '/z/' },
        ],
        ipa: '/ɪz/',
        pos: 'verb',
        meaning: '是(用于 he/she/it)',
        cefr: 'pre-A1',
      },
      {
        text: 'this',
        phonics: [
          { letters: 'th', sound: '/ð/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 's', sound: '/s/' },
        ],
        ipa: '/ðɪs/',
        pos: 'pronoun',
        meaning: '这',
        cefr: 'pre-A1',
        example: 'This is my mom.',
      },
      {
        text: 'mom',
        phonics: [
          { letters: 'm', sound: '/m/' },
          { letters: 'o', sound: '/ɒ/' },
          { letters: 'm', sound: '/m/' },
        ],
        ipa: '/mɒm/',
        pos: 'noun',
        meaning: '妈妈',
        cefr: 'pre-A1',
      },
      {
        text: 'dad',
        phonics: [
          { letters: 'd', sound: '/d/' },
          { letters: 'a', sound: '/æ/' },
          { letters: 'd', sound: '/d/' },
        ],
        ipa: '/dæd/',
        pos: 'noun',
        meaning: '爸爸',
        cefr: 'pre-A1',
      },
      {
        text: 'sister',
        phonics: [
          { letters: 's', sound: '/s/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 's', sound: '/s/' },
          { letters: 't', sound: '/t/' },
          { letters: 'er', sound: '/ə/' },
        ],
        ipa: '/ˈsɪstə/',
        syllables: ['sis', 'ter'],
        pos: 'noun',
        meaning: '姐姐;妹妹',
        cefr: 'pre-A1',
      },
      {
        text: 'family',
        phonics: [
          { letters: 'f', sound: '/f/' },
          { letters: 'a', sound: '/æ/' },
          { letters: 'm', sound: '/m/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'l', sound: '/l/' },
          { letters: 'y', sound: '/i/' },
        ],
        ipa: '/ˈfæməli/',
        syllables: ['fam', 'i', 'ly'],
        pos: 'noun',
        meaning: '家庭;家人',
        cefr: 'pre-A1',
        example: 'I love my family.',
      },
      {
        text: 'love',
        phonics: [
          { letters: 'l', sound: '/l/' },
          { letters: 'o', sound: '/ʌ/' },
          { letters: 've', sound: '/v/' },
        ],
        ipa: '/lʌv/',
        pos: 'verb',
        meaning: '爱;喜爱',
        cefr: 'pre-A1',
      },
      {
        text: 'teacher',
        phonics: [
          { letters: 't', sound: '/t/' },
          { letters: 'ea', sound: '/iː/' },
          { letters: 'ch', sound: '/tʃ/' },
          { letters: 'er', sound: '/ə/' },
        ],
        ipa: '/ˈtiːtʃə/',
        syllables: ['teach', 'er'],
        pos: 'noun',
        meaning: '老师',
        cefr: 'pre-A1',
      },
      {
        text: 'friend',
        phonics: [
          { letters: 'fr', sound: '/fr/' },
          { letters: 'ie', sound: '/e/' },
          { letters: 'n', sound: '/n/' },
          { letters: 'd', sound: '/d/' },
        ],
        ipa: '/frend/',
        pos: 'noun',
        meaning: '朋友',
        cefr: 'pre-A1',
      },
      {
        text: 'school',
        phonics: [
          { letters: 'sch', sound: '/sk/' },
          { letters: 'oo', sound: '/uː/' },
          { letters: 'l', sound: '/l/' },
        ],
        ipa: '/skuːl/',
        pos: 'noun',
        meaning: '学校',
        cefr: 'pre-A1',
      },
    ],
    grammar: [
      {
        pattern: 'I am + (name / age / adjective).',
        name: 'be 动词第一人称介绍句',
        explain:
          '主语是 I 时,be 动词只能用 am。后面可以接名字、年龄或形容词。注意:I am 常缩写为 I\'m,例如 I\'m Mia。和第三人称的 He is / She is 区别开,主语换了 be 动词也要换。',
        examples: [
          { en: 'I am Mia.', cn: '我是 Mia。' },
          { en: "I am nine.", cn: '我九岁。' },
          { en: "I'm happy.", cn: '我很开心。' },
        ],
      },
      {
        pattern: 'My name is + Name.',
        name: '介绍名字的固定句型',
        explain:
          '小朋友自我介绍最常用的两种说法:I am Mia 或 My name is Mia。两句意思一样,但 My name is 更正式一点点。回答 What is your name? 时优先用 My name is。',
        examples: [
          { en: 'My name is Mia.', cn: '我叫 Mia。' },
          { en: 'My name is Tom.', cn: '我叫 Tom。' },
        ],
      },
      {
        pattern: 'This is + my + family member.',
        name: '介绍他人的句型',
        explain:
          'This is 用于把眼前的人介绍给别人,后面常接 my mom / my dad / my sister 这样的所有格短语。回答时对方可说 Nice to meet you。注意 This is 不用于自我介绍,自我介绍用 I am。',
        examples: [
          { en: 'This is my mom.', cn: '这是我妈妈。' },
          { en: 'This is my friend Tom.', cn: '这是我朋友 Tom。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 2 — My Family
  // ========================================================
  {
    id: 2,
    track: 'jr',
    cefr: 'pre-A1',
    title: {
      en: 'My Family',
      cn: '我的家人',
      slug: 'my-family',
    },
    goals: [
      '能用 This is / He is / She is 介绍家人',
      '掌握家庭成员词汇与基本形容词',
      '能听懂简单的家庭照片描述',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Our Family Photo', cn: '我们的家庭照' },
        sentences: [
          { en: "I have a family photo.", cn: '我有一张家庭照。' },
          { en: "This is my dad. He is tall.", cn: '这是我爸爸。他很高。' },
          { en: "This is my mom. She is kind.", cn: '这是我妈妈。她很和气。' },
          { en: "This is my big sister Lily.", cn: '这是我姐姐 Lily。' },
          { en: "She is twelve.", cn: '她十二岁。' },
          { en: "We are happy together.", cn: '我们在一起很开心。' },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'Breakfast at Home', cn: '家里的早餐' },
        sentences: [
          { en: "It is Sunday morning.", cn: '是星期天早上。' },
          { en: "Mom makes eggs.", cn: '妈妈做鸡蛋。' },
          { en: "Dad makes tea.", cn: '爸爸泡茶。' },
          { en: "Lily helps me.", cn: 'Lily 帮我。' },
          { en: "We eat together.", cn: '我们一起吃。' },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Mia shows her family photo to her friend Tom.',
        cn: 'Mia 把家庭照给好朋友 Tom 看。',
      },
      lines: [
        { speaker: 'Tom', en: "Wow, is that your family?", cn: '哇,这是你家人吗?' },
        { speaker: 'Mia', en: "Yes! This is my dad.", cn: '是的!这是我爸爸。' },
        { speaker: 'Tom', en: "He is tall. Who is she?", cn: '他好高。她是谁?' },
        { speaker: 'Mia', en: "She is my big sister Lily.", cn: '她是我姐姐 Lily。' },
        { speaker: 'Tom', en: "Your family is nice.", cn: '你家人真好。' },
      ],
    },
    questions: [
      {
        q: { en: 'How many people are in the photo?', cn: '照片里有几个人?' },
        a: { en: 'Four people.', cn: '四个人。' },
      },
      {
        q: { en: 'Who makes the tea?', cn: '谁泡茶?' },
        a: { en: 'Dad makes the tea.', cn: '爸爸泡茶。' },
      },
      {
        q: { en: 'Is Lily older than Mia?', cn: 'Lily 比 Mia 大吗?' },
        a: { en: 'Yes, she is.', cn: '是的。' },
        hint: '主篇说 Lily 是 big sister。',
      },
    ],
    vocabulary: [
      {
        text: 'he',
        phonics: [
          { letters: 'h', sound: '/h/' },
          { letters: 'e', sound: '/iː/' },
        ],
        ipa: '/hiː/',
        pos: 'pronoun',
        meaning: '他',
        cefr: 'pre-A1',
      },
      {
        text: 'she',
        phonics: [
          { letters: 'sh', sound: '/ʃ/' },
          { letters: 'e', sound: '/iː/' },
        ],
        ipa: '/ʃiː/',
        pos: 'pronoun',
        meaning: '她',
        cefr: 'pre-A1',
      },
      {
        text: 'we',
        phonics: [
          { letters: 'w', sound: '/w/' },
          { letters: 'e', sound: '/iː/' },
        ],
        ipa: '/wiː/',
        pos: 'pronoun',
        meaning: '我们',
        cefr: 'pre-A1',
      },
      {
        text: 'tall',
        phonics: [
          { letters: 't', sound: '/t/' },
          { letters: 'a', sound: '/ɔː/' },
          { letters: 'll', sound: '/l/' },
        ],
        ipa: '/tɔːl/',
        pos: 'adjective',
        meaning: '高的',
        cefr: 'pre-A1',
      },
      {
        text: 'kind',
        phonics: [
          { letters: 'k', sound: '/k/' },
          { letters: 'i', sound: '/aɪ/' },
          { letters: 'n', sound: '/n/' },
          { letters: 'd', sound: '/d/' },
        ],
        ipa: '/kaɪnd/',
        pos: 'adjective',
        meaning: '和气的;善良的',
        cefr: 'pre-A1',
      },
      {
        text: 'big',
        phonics: [
          { letters: 'b', sound: '/b/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'g', sound: '/g/' },
        ],
        ipa: '/bɪg/',
        pos: 'adjective',
        meaning: '大的',
        cefr: 'pre-A1',
      },
      {
        text: 'happy',
        phonics: [
          { letters: 'h', sound: '/h/' },
          { letters: 'a', sound: '/æ/' },
          { letters: 'pp', sound: '/p/' },
          { letters: 'y', sound: '/i/' },
        ],
        ipa: '/ˈhæpi/',
        syllables: ['hap', 'py'],
        pos: 'adjective',
        meaning: '开心的',
        cefr: 'pre-A1',
      },
      {
        text: 'photo',
        phonics: [
          { letters: 'ph', sound: '/f/' },
          { letters: 'o', sound: '/oʊ/' },
          { letters: 't', sound: '/t/' },
          { letters: 'o', sound: '/oʊ/' },
        ],
        ipa: '/ˈfoʊtoʊ/',
        syllables: ['pho', 'to'],
        pos: 'noun',
        meaning: '照片',
        cefr: 'pre-A1',
      },
      {
        text: 'morning',
        phonics: [
          { letters: 'm', sound: '/m/' },
          { letters: 'or', sound: '/ɔː/' },
          { letters: 'n', sound: '/n/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'ng', sound: '/ŋ/' },
        ],
        ipa: '/ˈmɔːnɪŋ/',
        syllables: ['mor', 'ning'],
        pos: 'noun',
        meaning: '早上',
        cefr: 'pre-A1',
      },
      {
        text: 'egg',
        phonics: [
          { letters: 'e', sound: '/e/' },
          { letters: 'gg', sound: '/g/' },
        ],
        ipa: '/eg/',
        pos: 'noun',
        meaning: '鸡蛋',
        cefr: 'pre-A1',
      },
      {
        text: 'tea',
        phonics: [
          { letters: 't', sound: '/t/' },
          { letters: 'ea', sound: '/iː/' },
        ],
        ipa: '/tiː/',
        pos: 'noun',
        meaning: '茶',
        cefr: 'pre-A1',
      },
      {
        text: 'help',
        phonics: [
          { letters: 'h', sound: '/h/' },
          { letters: 'e', sound: '/e/' },
          { letters: 'l', sound: '/l/' },
          { letters: 'p', sound: '/p/' },
        ],
        ipa: '/help/',
        pos: 'verb',
        meaning: '帮助',
        cefr: 'pre-A1',
      },
      {
        text: 'together',
        phonics: [
          { letters: 't', sound: '/t/' },
          { letters: 'o', sound: '/ə/' },
          { letters: 'g', sound: '/g/' },
          { letters: 'e', sound: '/e/' },
          { letters: 'th', sound: '/ð/' },
          { letters: 'er', sound: '/ə/' },
        ],
        ipa: '/təˈgeðə/',
        syllables: ['to', 'geth', 'er'],
        pos: 'adverb',
        meaning: '一起',
        cefr: 'pre-A1',
      },
      {
        text: 'nice',
        phonics: [
          { letters: 'n', sound: '/n/' },
          { letters: 'i', sound: '/aɪ/' },
          { letters: 'ce', sound: '/s/' },
        ],
        ipa: '/naɪs/',
        pos: 'adjective',
        meaning: '好的;友善的',
        cefr: 'pre-A1',
      },
    ],
    grammar: [
      {
        pattern: 'He is + adj. / She is + adj.',
        name: 'be 动词第三人称单数描述',
        explain:
          '介绍家人或朋友时,男性用 he,女性用 she,be 动词都用 is。可以缩写为 He\'s / She\'s。和 I am 区别:主语换了,be 动词跟着换 (am → is)。',
        examples: [
          { en: 'He is tall.', cn: '他很高。' },
          { en: 'She is kind.', cn: '她很和气。' },
          { en: "She's nine.", cn: '她九岁。' },
        ],
      },
      {
        pattern: 'This is + (my) + noun.',
        name: '指认句',
        explain:
          'This is 把眼前的人或东西指给别人看。后面接名词短语,常带 my 或 a。如果指远处的人或物,用 That is。',
        examples: [
          { en: 'This is my dad.', cn: '这是我爸爸。' },
          { en: 'That is my school.', cn: '那是我学校。' },
        ],
      },
      {
        pattern: 'We are + adj./noun.',
        name: 'be 动词第一人称复数',
        explain:
          '主语是 we / you / they 时,be 动词都用 are。we are 常缩写成 we\'re。注意 he is / she is 是单数,we are 是复数。',
        examples: [
          { en: 'We are happy.', cn: '我们很开心。' },
          { en: 'We are friends.', cn: '我们是朋友。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 3 — Numbers and Age
  // ========================================================
  {
    id: 3,
    track: 'jr',
    cefr: 'pre-A1',
    title: {
      en: 'Numbers and Age',
      cn: '数字和年龄',
      slug: 'numbers-and-age',
    },
    goals: [
      '能数 1 到 10',
      '能用 How old are you 问别人年龄,并用 I am ... 回答',
      '能听懂简单的年龄对话',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'My Sister and Me', cn: '我和姐姐' },
        sentences: [
          { en: "I am nine years old.", cn: '我九岁。' },
          { en: "My sister Lily is twelve.", cn: '我姐姐 Lily 十二岁。' },
          { en: "She is three years older.", cn: '她大我三岁。' },
          { en: "I can count from one to ten.", cn: '我会从一数到十。' },
          { en: "One, two, three, four, five.", cn: '一、二、三、四、五。' },
          { en: "Six, seven, eight, nine, ten!", cn: '六、七、八、九、十!' },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'My Classmates', cn: '我的同学们' },
        sentences: [
          { en: "Tom is eight.", cn: 'Tom 八岁。' },
          { en: "Lucy is nine, like me.", cn: 'Lucy 九岁,和我一样。' },
          { en: "Ben is ten.", cn: 'Ben 十岁。' },
          { en: "We are all in class four.", cn: '我们都在四班。' },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Mia and a new friend ask each other about age.',
        cn: 'Mia 和新朋友互相问年龄。',
      },
      lines: [
        { speaker: 'Mia', en: "Hi! How old are you?", cn: '嗨!你几岁?' },
        { speaker: 'Tom', en: "I am eight. How old are you?", cn: '我八岁。你呢?' },
        { speaker: 'Mia', en: "I am nine.", cn: '我九岁。' },
        { speaker: 'Tom', en: "Wow, you are one year older!", cn: '哇,你大我一岁!' },
        { speaker: 'Mia', en: "Yes! Let's be friends.", cn: '对!我们做朋友吧。' },
      ],
    },
    questions: [
      {
        q: { en: 'How old is Mia?', cn: 'Mia 几岁?' },
        a: { en: 'She is nine.', cn: '她九岁。' },
      },
      {
        q: { en: 'How old is Lily?', cn: 'Lily 几岁?' },
        a: { en: 'She is twelve.', cn: '她十二岁。' },
      },
      {
        q: { en: 'Who is older, Tom or Mia?', cn: 'Tom 和 Mia 谁更大?' },
        a: { en: 'Mia is older.', cn: 'Mia 更大。' },
        hint: '看对话最后一轮。',
      },
    ],
    vocabulary: [
      {
        text: 'one',
        phonics: [
          { letters: 'o', sound: '/w/' },
          { letters: 'n', sound: '/ʌ/' },
          { letters: 'e', sound: '/n/' },
        ],
        ipa: '/wʌn/',
        pos: 'determiner',
        meaning: '一',
        cefr: 'pre-A1',
      },
      {
        text: 'two',
        phonics: [
          { letters: 't', sound: '/t/' },
          { letters: 'w', sound: '' },
          { letters: 'o', sound: '/uː/' },
        ],
        ipa: '/tuː/',
        pos: 'determiner',
        meaning: '二',
        cefr: 'pre-A1',
      },
      {
        text: 'three',
        phonics: [
          { letters: 'th', sound: '/θ/' },
          { letters: 'r', sound: '/r/' },
          { letters: 'ee', sound: '/iː/' },
        ],
        ipa: '/θriː/',
        pos: 'determiner',
        meaning: '三',
        cefr: 'pre-A1',
      },
      {
        text: 'four',
        phonics: [
          { letters: 'f', sound: '/f/' },
          { letters: 'our', sound: '/ɔː/' },
        ],
        ipa: '/fɔː/',
        pos: 'determiner',
        meaning: '四',
        cefr: 'pre-A1',
      },
      {
        text: 'five',
        phonics: [
          { letters: 'f', sound: '/f/' },
          { letters: 'i', sound: '/aɪ/' },
          { letters: 've', sound: '/v/' },
        ],
        ipa: '/faɪv/',
        pos: 'determiner',
        meaning: '五',
        cefr: 'pre-A1',
      },
      {
        text: 'six',
        phonics: [
          { letters: 's', sound: '/s/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'x', sound: '/ks/' },
        ],
        ipa: '/sɪks/',
        pos: 'determiner',
        meaning: '六',
        cefr: 'pre-A1',
      },
      {
        text: 'seven',
        phonics: [
          { letters: 's', sound: '/s/' },
          { letters: 'e', sound: '/e/' },
          { letters: 'v', sound: '/v/' },
          { letters: 'e', sound: '/ə/' },
          { letters: 'n', sound: '/n/' },
        ],
        ipa: '/ˈsevən/',
        syllables: ['sev', 'en'],
        pos: 'determiner',
        meaning: '七',
        cefr: 'pre-A1',
      },
      {
        text: 'eight',
        phonics: [
          { letters: 'eigh', sound: '/eɪ/' },
          { letters: 't', sound: '/t/' },
        ],
        ipa: '/eɪt/',
        pos: 'determiner',
        meaning: '八',
        cefr: 'pre-A1',
      },
      {
        text: 'nine',
        phonics: [
          { letters: 'n', sound: '/n/' },
          { letters: 'i', sound: '/aɪ/' },
          { letters: 'ne', sound: '/n/' },
        ],
        ipa: '/naɪn/',
        pos: 'determiner',
        meaning: '九',
        cefr: 'pre-A1',
      },
      {
        text: 'ten',
        phonics: [
          { letters: 't', sound: '/t/' },
          { letters: 'e', sound: '/e/' },
          { letters: 'n', sound: '/n/' },
        ],
        ipa: '/ten/',
        pos: 'determiner',
        meaning: '十',
        cefr: 'pre-A1',
      },
      {
        text: 'old',
        phonics: [
          { letters: 'o', sound: '/oʊ/' },
          { letters: 'l', sound: '/l/' },
          { letters: 'd', sound: '/d/' },
        ],
        ipa: '/oʊld/',
        pos: 'adjective',
        meaning: '岁数大的;旧的',
        cefr: 'pre-A1',
      },
      {
        text: 'year',
        phonics: [
          { letters: 'y', sound: '/j/' },
          { letters: 'ear', sound: '/ɪə/' },
        ],
        ipa: '/jɪə/',
        pos: 'noun',
        meaning: '年;岁',
        cefr: 'pre-A1',
      },
      {
        text: 'count',
        phonics: [
          { letters: 'c', sound: '/k/' },
          { letters: 'ou', sound: '/aʊ/' },
          { letters: 'n', sound: '/n/' },
          { letters: 't', sound: '/t/' },
        ],
        ipa: '/kaʊnt/',
        pos: 'verb',
        meaning: '数(数)',
        cefr: 'pre-A1',
      },
      {
        text: 'class',
        phonics: [
          { letters: 'cl', sound: '/kl/' },
          { letters: 'a', sound: '/ɑː/' },
          { letters: 'ss', sound: '/s/' },
        ],
        ipa: '/klɑːs/',
        pos: 'noun',
        meaning: '班;课',
        cefr: 'pre-A1',
      },
    ],
    grammar: [
      {
        pattern: 'How old + be + S? — S + be + number.',
        name: '问年龄的句型',
        explain:
          '英语问年龄一定要用 How old,不能直接用 What age。回答时只说数字,后面可以加 years old (口语常省略)。注意 be 动词要和主语匹配:你 → are,他/她 → is,我 → am。',
        examples: [
          { en: 'How old are you? — I am nine.', cn: '你几岁?——我九岁。' },
          { en: 'How old is she? — She is twelve.', cn: '她几岁?——她十二岁。' },
        ],
      },
      {
        pattern: 'one, two, three ... ten',
        name: '基数词 1-10',
        explain:
          '英语 1-10 的基数词要全部记牢,这是接下来很多课的基础。注意 8 是 eight,拼写特殊;7 是 seven 两个音节。读时每个数字短而清楚。',
        examples: [
          { en: 'I have two cats.', cn: '我有两只猫。' },
          { en: 'There are five eggs.', cn: '有五个鸡蛋。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 4 — Colors All Around
  // ========================================================
  {
    id: 4,
    track: 'jr',
    cefr: 'pre-A1',
    title: {
      en: 'Colors All Around',
      cn: '到处都是颜色',
      slug: 'colors-all-around',
    },
    goals: [
      '能用 What color 提问,用 It is + 颜色 回答',
      '掌握六种基本颜色词',
      '能说出自己最喜欢的颜色',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'My Room', cn: '我的房间' },
        sentences: [
          { en: "My room is full of colors.", cn: '我的房间充满了颜色。' },
          { en: "My bed is blue.", cn: '我的床是蓝色的。' },
          { en: "My door is white.", cn: '我的门是白色的。' },
          { en: "My desk is yellow.", cn: '我的桌子是黄色的。' },
          { en: "My pen is red.", cn: '我的笔是红色的。' },
          { en: "I love my colorful room!", cn: '我爱我多彩的房间!' },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'Colors in the Park', cn: '公园里的颜色' },
        sentences: [
          { en: "The grass is green.", cn: '草是绿色的。' },
          { en: "The sky is blue.", cn: '天空是蓝色的。' },
          { en: "A bird is black.", cn: '一只鸟是黑色的。' },
          { en: "A flower is pink.", cn: '一朵花是粉色的。' },
          { en: "I see many colors.", cn: '我看到很多颜色。' },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Lily and Mia choose a favorite color.',
        cn: 'Lily 和 Mia 各选最爱的颜色。',
      },
      lines: [
        { speaker: 'Lily', en: "What color do you like?", cn: '你喜欢什么颜色?' },
        { speaker: 'Mia', en: "I like yellow. What about you?", cn: '我喜欢黄色。你呢?' },
        { speaker: 'Lily', en: "I like pink and white.", cn: '我喜欢粉色和白色。' },
        { speaker: 'Mia', en: "Pink is sweet!", cn: '粉色很甜!' },
        { speaker: 'Lily', en: "Yellow is sunny!", cn: '黄色很明亮!' },
      ],
    },
    questions: [
      {
        q: { en: "What color is Mia's bed?", cn: 'Mia 的床是什么颜色?' },
        a: { en: 'It is blue.', cn: '是蓝色的。' },
      },
      {
        q: { en: 'What color does Lily like?', cn: 'Lily 喜欢什么颜色?' },
        a: { en: 'She likes pink and white.', cn: '她喜欢粉色和白色。' },
      },
      {
        q: { en: 'What color is the grass?', cn: '草是什么颜色?' },
        a: { en: 'It is green.', cn: '是绿色的。' },
      },
    ],
    vocabulary: [
      {
        text: 'color',
        phonics: [
          { letters: 'c', sound: '/k/' },
          { letters: 'o', sound: '/ʌ/' },
          { letters: 'l', sound: '/l/' },
          { letters: 'or', sound: '/ə/' },
        ],
        ipa: '/ˈkʌlə/',
        syllables: ['col', 'or'],
        pos: 'noun',
        meaning: '颜色',
        cefr: 'pre-A1',
      },
      {
        text: 'red',
        phonics: [
          { letters: 'r', sound: '/r/' },
          { letters: 'e', sound: '/e/' },
          { letters: 'd', sound: '/d/' },
        ],
        ipa: '/red/',
        pos: 'adjective',
        meaning: '红色的',
        cefr: 'pre-A1',
      },
      {
        text: 'blue',
        phonics: [
          { letters: 'bl', sound: '/bl/' },
          { letters: 'ue', sound: '/uː/' },
        ],
        ipa: '/bluː/',
        pos: 'adjective',
        meaning: '蓝色的',
        cefr: 'pre-A1',
      },
      {
        text: 'yellow',
        phonics: [
          { letters: 'y', sound: '/j/' },
          { letters: 'e', sound: '/e/' },
          { letters: 'll', sound: '/l/' },
          { letters: 'ow', sound: '/oʊ/' },
        ],
        ipa: '/ˈjeloʊ/',
        syllables: ['yel', 'low'],
        pos: 'adjective',
        meaning: '黄色的',
        cefr: 'pre-A1',
      },
      {
        text: 'green',
        phonics: [
          { letters: 'gr', sound: '/gr/' },
          { letters: 'ee', sound: '/iː/' },
          { letters: 'n', sound: '/n/' },
        ],
        ipa: '/griːn/',
        pos: 'adjective',
        meaning: '绿色的',
        cefr: 'pre-A1',
      },
      {
        text: 'black',
        phonics: [
          { letters: 'bl', sound: '/bl/' },
          { letters: 'a', sound: '/æ/' },
          { letters: 'ck', sound: '/k/' },
        ],
        ipa: '/blæk/',
        pos: 'adjective',
        meaning: '黑色的',
        cefr: 'pre-A1',
      },
      {
        text: 'white',
        phonics: [
          { letters: 'wh', sound: '/w/' },
          { letters: 'i', sound: '/aɪ/' },
          { letters: 'te', sound: '/t/' },
        ],
        ipa: '/waɪt/',
        pos: 'adjective',
        meaning: '白色的',
        cefr: 'pre-A1',
      },
      {
        text: 'pink',
        phonics: [
          { letters: 'p', sound: '/p/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'n', sound: '/n/' },
          { letters: 'k', sound: '/k/' },
        ],
        ipa: '/pɪŋk/',
        pos: 'adjective',
        meaning: '粉色的',
        cefr: 'pre-A1',
      },
      {
        text: 'room',
        phonics: [
          { letters: 'r', sound: '/r/' },
          { letters: 'oo', sound: '/uː/' },
          { letters: 'm', sound: '/m/' },
        ],
        ipa: '/ruːm/',
        pos: 'noun',
        meaning: '房间',
        cefr: 'pre-A1',
      },
      {
        text: 'bed',
        phonics: [
          { letters: 'b', sound: '/b/' },
          { letters: 'e', sound: '/e/' },
          { letters: 'd', sound: '/d/' },
        ],
        ipa: '/bed/',
        pos: 'noun',
        meaning: '床',
        cefr: 'pre-A1',
      },
      {
        text: 'desk',
        phonics: [
          { letters: 'd', sound: '/d/' },
          { letters: 'e', sound: '/e/' },
          { letters: 's', sound: '/s/' },
          { letters: 'k', sound: '/k/' },
        ],
        ipa: '/desk/',
        pos: 'noun',
        meaning: '书桌',
        cefr: 'pre-A1',
      },
      {
        text: 'pen',
        phonics: [
          { letters: 'p', sound: '/p/' },
          { letters: 'e', sound: '/e/' },
          { letters: 'n', sound: '/n/' },
        ],
        ipa: '/pen/',
        pos: 'noun',
        meaning: '钢笔;笔',
        cefr: 'pre-A1',
      },
      {
        text: 'sky',
        phonics: [
          { letters: 'sk', sound: '/sk/' },
          { letters: 'y', sound: '/aɪ/' },
        ],
        ipa: '/skaɪ/',
        pos: 'noun',
        meaning: '天空',
        cefr: 'pre-A1',
      },
      {
        text: 'flower',
        phonics: [
          { letters: 'fl', sound: '/fl/' },
          { letters: 'ow', sound: '/aʊ/' },
          { letters: 'er', sound: '/ə/' },
        ],
        ipa: '/ˈflaʊə/',
        syllables: ['flow', 'er'],
        pos: 'noun',
        meaning: '花',
        cefr: 'pre-A1',
      },
      {
        text: 'like',
        phonics: [
          { letters: 'l', sound: '/l/' },
          { letters: 'i', sound: '/aɪ/' },
          { letters: 'ke', sound: '/k/' },
        ],
        ipa: '/laɪk/',
        pos: 'verb',
        meaning: '喜欢',
        cefr: 'pre-A1',
      },
    ],
    grammar: [
      {
        pattern: 'What color is + S? — It is + color.',
        name: '问颜色的句型',
        explain:
          '问某个东西是什么颜色,用 What color is ...?。回答时主语用 it (因为指物),搭配 is + 颜色词。复数物体用 What color are they? — They are red.',
        examples: [
          { en: 'What color is your bed? — It is blue.', cn: '你的床什么颜色?——蓝色的。' },
          { en: 'What color is the sky? — It is blue.', cn: '天空什么颜色?——蓝色的。' },
        ],
      },
      {
        pattern: 'I like + noun.',
        name: '表达喜好',
        explain:
          'I like 后面接喜欢的事物,可数名词复数 (I like cats) 或抽象名词 (I like yellow)。否定句:I don\'t like ...。注意:like 后面不要加 to 当名词用。',
        examples: [
          { en: 'I like yellow.', cn: '我喜欢黄色。' },
          { en: "I don't like black.", cn: '我不喜欢黑色。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 5 — My Pet Cat
  // ========================================================
  {
    id: 5,
    track: 'jr',
    cefr: 'pre-A1',
    title: {
      en: 'My Pet Cat',
      cn: '我的宠物猫',
      slug: 'my-pet-cat',
    },
    goals: [
      '能用 I have / It is / It can 介绍自己的宠物',
      '掌握常见动物词与简单动作动词',
      '能问对方有没有宠物',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Lulu, My Cat', cn: '我的猫 Lulu' },
        sentences: [
          { en: "I have a pet cat.", cn: '我有一只宠物猫。' },
          { en: "Her name is Lulu.", cn: '她叫 Lulu。', phonicsHint: 'Lulu = Lu + lu' },
          { en: "She is small and white.", cn: '她又小又白。' },
          { en: "She can run fast.", cn: '她能跑得快。' },
          { en: "She can jump high.", cn: '她能跳得高。' },
          { en: "I love Lulu very much.", cn: '我非常爱 Lulu。' },
        ],
      },
      {
        kind: 'companion',
        title: { en: "Tom's Dog", cn: 'Tom 的狗' },
        sentences: [
          { en: "Tom has a big dog.", cn: 'Tom 有一只大狗。' },
          { en: "Its name is Max.", cn: '它叫 Max。' },
          { en: "Max is brown.", cn: 'Max 是棕色的。' },
          { en: "Max can swim.", cn: 'Max 会游泳。' },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Mia and Tom talk about their pets.',
        cn: 'Mia 和 Tom 聊各自的宠物。',
      },
      lines: [
        { speaker: 'Mia', en: "Do you have a pet?", cn: '你有宠物吗?' },
        { speaker: 'Tom', en: "Yes, I have a dog. His name is Max.", cn: '有,我有一只狗,叫 Max。' },
        { speaker: 'Mia', en: "Cool! I have a cat. Her name is Lulu.", cn: '酷!我有一只猫,叫 Lulu。' },
        { speaker: 'Tom', en: "What can Lulu do?", cn: 'Lulu 会什么?' },
        { speaker: 'Mia', en: "She can jump very high!", cn: '她能跳得很高!' },
      ],
    },
    questions: [
      {
        q: { en: 'What is the cat\'s name?', cn: '小猫叫什么?' },
        a: { en: 'Her name is Lulu.', cn: '她叫 Lulu。' },
      },
      {
        q: { en: 'What can Max do?', cn: 'Max 会什么?' },
        a: { en: 'It can swim.', cn: '它会游泳。' },
      },
      {
        q: { en: 'Does Tom have a cat?', cn: 'Tom 有猫吗?' },
        a: { en: 'No, he has a dog.', cn: '没有,他有一只狗。' },
        hint: '看对话第二行。',
      },
    ],
    vocabulary: [
      {
        text: 'have',
        phonics: [
          { letters: 'h', sound: '/h/' },
          { letters: 'a', sound: '/æ/' },
          { letters: 've', sound: '/v/' },
        ],
        ipa: '/hæv/',
        pos: 'verb',
        meaning: '有',
        cefr: 'pre-A1',
      },
      {
        text: 'pet',
        phonics: [
          { letters: 'p', sound: '/p/' },
          { letters: 'e', sound: '/e/' },
          { letters: 't', sound: '/t/' },
        ],
        ipa: '/pet/',
        pos: 'noun',
        meaning: '宠物',
        cefr: 'pre-A1',
      },
      {
        text: 'cat',
        phonics: [
          { letters: 'c', sound: '/k/' },
          { letters: 'a', sound: '/æ/' },
          { letters: 't', sound: '/t/' },
        ],
        ipa: '/kæt/',
        pos: 'noun',
        meaning: '猫',
        cefr: 'pre-A1',
      },
      {
        text: 'dog',
        phonics: [
          { letters: 'd', sound: '/d/' },
          { letters: 'o', sound: '/ɒ/' },
          { letters: 'g', sound: '/g/' },
        ],
        ipa: '/dɒg/',
        pos: 'noun',
        meaning: '狗',
        cefr: 'pre-A1',
      },
      {
        text: 'small',
        phonics: [
          { letters: 'sm', sound: '/sm/' },
          { letters: 'a', sound: '/ɔː/' },
          { letters: 'll', sound: '/l/' },
        ],
        ipa: '/smɔːl/',
        pos: 'adjective',
        meaning: '小的',
        cefr: 'pre-A1',
      },
      {
        text: 'brown',
        phonics: [
          { letters: 'br', sound: '/br/' },
          { letters: 'ow', sound: '/aʊ/' },
          { letters: 'n', sound: '/n/' },
        ],
        ipa: '/braʊn/',
        pos: 'adjective',
        meaning: '棕色的',
        cefr: 'pre-A1',
      },
      {
        text: 'can',
        phonics: [
          { letters: 'c', sound: '/k/' },
          { letters: 'a', sound: '/æ/' },
          { letters: 'n', sound: '/n/' },
        ],
        ipa: '/kæn/',
        pos: 'verb',
        meaning: '能;会',
        cefr: 'pre-A1',
      },
      {
        text: 'run',
        phonics: [
          { letters: 'r', sound: '/r/' },
          { letters: 'u', sound: '/ʌ/' },
          { letters: 'n', sound: '/n/' },
        ],
        ipa: '/rʌn/',
        pos: 'verb',
        meaning: '跑',
        cefr: 'pre-A1',
      },
      {
        text: 'jump',
        phonics: [
          { letters: 'j', sound: '/dʒ/' },
          { letters: 'u', sound: '/ʌ/' },
          { letters: 'm', sound: '/m/' },
          { letters: 'p', sound: '/p/' },
        ],
        ipa: '/dʒʌmp/',
        pos: 'verb',
        meaning: '跳',
        cefr: 'pre-A1',
      },
      {
        text: 'swim',
        phonics: [
          { letters: 'sw', sound: '/sw/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'm', sound: '/m/' },
        ],
        ipa: '/swɪm/',
        pos: 'verb',
        meaning: '游泳',
        cefr: 'pre-A1',
      },
      {
        text: 'fast',
        phonics: [
          { letters: 'f', sound: '/f/' },
          { letters: 'a', sound: '/ɑː/' },
          { letters: 's', sound: '/s/' },
          { letters: 't', sound: '/t/' },
        ],
        ipa: '/fɑːst/',
        pos: 'adverb',
        meaning: '快',
        cefr: 'pre-A1',
      },
      {
        text: 'high',
        phonics: [
          { letters: 'h', sound: '/h/' },
          { letters: 'igh', sound: '/aɪ/' },
        ],
        ipa: '/haɪ/',
        pos: 'adverb',
        meaning: '高',
        cefr: 'pre-A1',
      },
      {
        text: 'animal',
        phonics: [
          { letters: 'a', sound: '/æ/' },
          { letters: 'n', sound: '/n/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'm', sound: '/m/' },
          { letters: 'a', sound: '/ə/' },
          { letters: 'l', sound: '/l/' },
        ],
        ipa: '/ˈænɪməl/',
        syllables: ['an', 'i', 'mal'],
        pos: 'noun',
        meaning: '动物',
        cefr: 'A1',
      },
    ],
    grammar: [
      {
        pattern: 'I have + (a/an) + noun.',
        name: '表达拥有',
        explain:
          'I / We / You / They 后面 have 不变。He / She / It 要变成 has。可数单数前要加 a/an,元音音开头用 an (an apple),辅音音开头用 a (a cat)。',
        examples: [
          { en: 'I have a cat.', cn: '我有一只猫。' },
          { en: 'Tom has a dog.', cn: 'Tom 有一只狗。' },
        ],
      },
      {
        pattern: 'It / He / She + can + verb.',
        name: '情态动词 can 表能力',
        explain:
          'can 后面直接跟动词原形,不能加 to,也不随主语变形。否定是 cannot / can\'t。问句把 can 提到主语前:Can you swim?',
        examples: [
          { en: 'Lulu can jump high.', cn: 'Lulu 能跳得高。' },
          { en: "I can't swim.", cn: '我不会游泳。' },
        ],
      },
      {
        pattern: 'Do you have + noun? — Yes, I do. / No, I don\'t.',
        name: 'have 的一般疑问句',
        explain:
          '问别人是否拥有,用 Do you have ...?。回答用助动词 do 的肯定或否定。注意:这里不直接用 have you (那是英式,我们先用美式)。',
        examples: [
          { en: 'Do you have a pet? — Yes, I do.', cn: '你有宠物吗?——有。' },
          { en: 'Do you have a brother? — No, I don\'t.', cn: '你有哥哥吗?——没有。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 6 — Food on the Table
  // ========================================================
  {
    id: 6,
    track: 'jr',
    cefr: 'A1',
    title: {
      en: 'Food on the Table',
      cn: '桌上的食物',
      slug: 'food-on-the-table',
    },
    goals: [
      '能用 I like / I don\'t like 表达喜好',
      '掌握常见食物词汇',
      '能在餐桌上简单交流',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Breakfast at Home', cn: '家里的早餐' },
        sentences: [
          { en: "I have breakfast at seven.", cn: '我七点吃早餐。' },
          { en: "I like bread and milk.", cn: '我喜欢面包和牛奶。' },
          { en: "I like eggs too.", cn: '我也喜欢鸡蛋。' },
          { en: "I don't like coffee.", cn: '我不喜欢咖啡。' },
          { en: "Mom drinks coffee every day.", cn: '妈妈每天喝咖啡。' },
          { en: "We eat together at the table.", cn: '我们一起在桌前吃饭。' },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'Lunch and Dinner', cn: '午餐和晚餐' },
        sentences: [
          { en: "I have rice for lunch.", cn: '我午餐吃米饭。' },
          { en: "I like chicken and fish.", cn: '我喜欢鸡肉和鱼。' },
          { en: "For dinner we eat noodles.", cn: '晚餐我们吃面条。' },
          { en: "I drink water, not juice.", cn: '我喝水,不喝果汁。' },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'At dinner, Mom asks Mia what she likes.',
        cn: '吃晚饭时,妈妈问 Mia 喜欢吃什么。',
      },
      lines: [
        { speaker: 'Mom', en: "Do you like chicken, Mia?", cn: 'Mia,你喜欢鸡肉吗?' },
        { speaker: 'Mia', en: "Yes, I love it!", cn: '喜欢,我超爱!' },
        { speaker: 'Mom', en: "Do you like fish?", cn: '你喜欢鱼吗?' },
        { speaker: 'Mia', en: "No, I don't like fish.", cn: '不,我不喜欢鱼。' },
        { speaker: 'Mom', en: "OK, I have rice and chicken for you.", cn: '好,我给你准备米饭和鸡肉。' },
      ],
    },
    questions: [
      {
        q: { en: 'What does Mia like for breakfast?', cn: 'Mia 早餐喜欢什么?' },
        a: { en: 'She likes bread, milk and eggs.', cn: '她喜欢面包、牛奶和鸡蛋。' },
      },
      {
        q: { en: 'Does Mia like fish?', cn: 'Mia 喜欢鱼吗?' },
        a: { en: 'No, she doesn\'t.', cn: '不,她不喜欢。' },
      },
      {
        q: { en: 'What does Mom drink every day?', cn: '妈妈每天喝什么?' },
        a: { en: 'She drinks coffee.', cn: '她喝咖啡。' },
      },
    ],
    vocabulary: [
      {
        text: 'food',
        phonics: [
          { letters: 'f', sound: '/f/' },
          { letters: 'oo', sound: '/uː/' },
          { letters: 'd', sound: '/d/' },
        ],
        ipa: '/fuːd/',
        pos: 'noun',
        meaning: '食物',
        cefr: 'A1',
      },
      {
        text: 'eat',
        phonics: [
          { letters: 'ea', sound: '/iː/' },
          { letters: 't', sound: '/t/' },
        ],
        ipa: '/iːt/',
        pos: 'verb',
        meaning: '吃',
        cefr: 'A1',
      },
      {
        text: 'drink',
        phonics: [
          { letters: 'dr', sound: '/dr/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'n', sound: '/n/' },
          { letters: 'k', sound: '/k/' },
        ],
        ipa: '/drɪŋk/',
        pos: 'verb',
        meaning: '喝',
        cefr: 'A1',
      },
      {
        text: 'breakfast',
        phonics: [
          { letters: 'br', sound: '/br/' },
          { letters: 'ea', sound: '/e/' },
          { letters: 'k', sound: '/k/' },
          { letters: 'f', sound: '/f/' },
          { letters: 'a', sound: '/ə/' },
          { letters: 's', sound: '/s/' },
          { letters: 't', sound: '/t/' },
        ],
        ipa: '/ˈbrekfəst/',
        syllables: ['break', 'fast'],
        pos: 'noun',
        meaning: '早餐',
        cefr: 'A1',
      },
      {
        text: 'lunch',
        phonics: [
          { letters: 'l', sound: '/l/' },
          { letters: 'u', sound: '/ʌ/' },
          { letters: 'n', sound: '/n/' },
          { letters: 'ch', sound: '/tʃ/' },
        ],
        ipa: '/lʌntʃ/',
        pos: 'noun',
        meaning: '午餐',
        cefr: 'A1',
      },
      {
        text: 'dinner',
        phonics: [
          { letters: 'd', sound: '/d/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'nn', sound: '/n/' },
          { letters: 'er', sound: '/ə/' },
        ],
        ipa: '/ˈdɪnə/',
        syllables: ['din', 'ner'],
        pos: 'noun',
        meaning: '晚餐',
        cefr: 'A1',
      },
      {
        text: 'bread',
        phonics: [
          { letters: 'br', sound: '/br/' },
          { letters: 'ea', sound: '/e/' },
          { letters: 'd', sound: '/d/' },
        ],
        ipa: '/bred/',
        pos: 'noun',
        meaning: '面包',
        cefr: 'A1',
      },
      {
        text: 'milk',
        phonics: [
          { letters: 'm', sound: '/m/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'l', sound: '/l/' },
          { letters: 'k', sound: '/k/' },
        ],
        ipa: '/mɪlk/',
        pos: 'noun',
        meaning: '牛奶',
        cefr: 'A1',
      },
      {
        text: 'rice',
        phonics: [
          { letters: 'r', sound: '/r/' },
          { letters: 'i', sound: '/aɪ/' },
          { letters: 'ce', sound: '/s/' },
        ],
        ipa: '/raɪs/',
        pos: 'noun',
        meaning: '米饭',
        cefr: 'A1',
      },
      {
        text: 'chicken',
        phonics: [
          { letters: 'ch', sound: '/tʃ/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'ck', sound: '/k/' },
          { letters: 'e', sound: '/ə/' },
          { letters: 'n', sound: '/n/' },
        ],
        ipa: '/ˈtʃɪkən/',
        syllables: ['chick', 'en'],
        pos: 'noun',
        meaning: '鸡肉;鸡',
        cefr: 'A1',
      },
      {
        text: 'fish',
        phonics: [
          { letters: 'f', sound: '/f/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'sh', sound: '/ʃ/' },
        ],
        ipa: '/fɪʃ/',
        pos: 'noun',
        meaning: '鱼',
        cefr: 'A1',
      },
      {
        text: 'noodles',
        phonics: [
          { letters: 'n', sound: '/n/' },
          { letters: 'oo', sound: '/uː/' },
          { letters: 'd', sound: '/d/' },
          { letters: 'le', sound: '/əl/' },
          { letters: 's', sound: '/z/' },
        ],
        ipa: '/ˈnuːdəlz/',
        syllables: ['noo', 'dles'],
        pos: 'noun',
        meaning: '面条',
        cefr: 'A1',
      },
      {
        text: 'water',
        phonics: [
          { letters: 'w', sound: '/w/' },
          { letters: 'a', sound: '/ɔː/' },
          { letters: 't', sound: '/t/' },
          { letters: 'er', sound: '/ə/' },
        ],
        ipa: '/ˈwɔːtə/',
        syllables: ['wa', 'ter'],
        pos: 'noun',
        meaning: '水',
        cefr: 'A1',
      },
      {
        text: 'juice',
        phonics: [
          { letters: 'j', sound: '/dʒ/' },
          { letters: 'ui', sound: '/uː/' },
          { letters: 'ce', sound: '/s/' },
        ],
        ipa: '/dʒuːs/',
        pos: 'noun',
        meaning: '果汁',
        cefr: 'A1',
      },
      {
        text: 'coffee',
        phonics: [
          { letters: 'c', sound: '/k/' },
          { letters: 'o', sound: '/ɒ/' },
          { letters: 'ff', sound: '/f/' },
          { letters: 'ee', sound: '/i/' },
        ],
        ipa: '/ˈkɒfi/',
        syllables: ['cof', 'fee'],
        pos: 'noun',
        meaning: '咖啡',
        cefr: 'A1',
      },
      {
        text: 'table',
        phonics: [
          { letters: 't', sound: '/t/' },
          { letters: 'a', sound: '/eɪ/' },
          { letters: 'ble', sound: '/bəl/' },
        ],
        ipa: '/ˈteɪbəl/',
        syllables: ['ta', 'ble'],
        pos: 'noun',
        meaning: '桌子',
        cefr: 'A1',
      },
    ],
    grammar: [
      {
        pattern: "I like + noun. / I don't like + noun.",
        name: '表达喜欢与不喜欢',
        explain:
          'like 是实义动词,主语是 I/we/you/they 时直接用 like;主语是 he/she/it 时要变成 likes。否定要借助助动词:I don\'t like... / He doesn\'t like...。',
        examples: [
          { en: 'I like bread.', cn: '我喜欢面包。' },
          { en: "I don't like coffee.", cn: '我不喜欢咖啡。' },
          { en: 'She likes fish.', cn: '她喜欢鱼。' },
        ],
      },
      {
        pattern: 'Do/Does + S + like + noun? — Yes, S + do/does. / No, S + don\'t/doesn\'t.',
        name: '一般疑问句问喜好',
        explain:
          '问别人喜不喜欢某物,用助动词 do (you/we/they) 或 does (he/she/it) 提到主语前。回答时跟随主语用同一个助动词。',
        examples: [
          { en: 'Do you like fish? — Yes, I do.', cn: '你喜欢鱼吗?——是的。' },
          { en: 'Does he like rice? — No, he doesn\'t.', cn: '他喜欢米饭吗?——不喜欢。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 7 — Body and Face
  // ========================================================
  {
    id: 7,
    track: 'jr',
    cefr: 'A1',
    title: {
      en: 'Body and Face',
      cn: '身体和脸',
      slug: 'body-and-face',
    },
    goals: [
      '能说出主要身体部位',
      '能用 My + 身体部位 介绍自己',
      '能听懂 "Touch your..." 的指令',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'My Body', cn: '我的身体' },
        sentences: [
          { en: "I have one head.", cn: '我有一个头。' },
          { en: "I have two eyes and one nose.", cn: '我有两只眼睛和一个鼻子。' },
          { en: "I have one mouth and two ears.", cn: '我有一张嘴和两只耳朵。' },
          { en: "I have two hands and ten fingers.", cn: '我有两只手和十根手指。' },
          { en: "I have two feet too.", cn: '我也有两只脚。' },
          { en: "My body is small but strong.", cn: '我的身体小,但很有力气。' },
        ],
      },
      {
        kind: 'companion',
        title: { en: "Lily's Self-Portrait", cn: 'Lily 的自画像' },
        sentences: [
          { en: "Lily draws a self-portrait.", cn: 'Lily 画自画像。' },
          { en: "Her hair is long and black.", cn: '她头发又长又黑。' },
          { en: "Her eyes are big.", cn: '她眼睛很大。' },
          { en: "Her smile is sweet.", cn: '她笑起来很甜。' },
          { en: "I love her picture.", cn: '我喜欢她的画。' },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'At music class, Mrs. Lee teaches the song "Head, Shoulders".',
        cn: '音乐课上,Lee 老师教大家唱「头、肩膀」歌。',
      },
      lines: [
        { speaker: 'Mrs. Lee', en: "Touch your head!", cn: '摸摸你的头!' },
        { speaker: 'Mia', en: "Head!", cn: '头!' },
        { speaker: 'Mrs. Lee', en: "Touch your shoulders, knees and toes!", cn: '摸摸你的肩、膝盖和脚趾!' },
        { speaker: 'Mia', en: "Shoulders, knees and toes!", cn: '肩膀、膝盖和脚趾!' },
        { speaker: 'Mrs. Lee', en: "Eyes, ears, mouth and nose!", cn: '眼睛、耳朵、嘴和鼻子!' },
        { speaker: 'Mia', en: "What a fun song!", cn: '这首歌真好玩!' },
      ],
    },
    questions: [
      {
        q: { en: 'How many fingers does Mia have?', cn: 'Mia 有几根手指?' },
        a: { en: 'She has ten fingers.', cn: '她有十根手指。' },
      },
      {
        q: { en: "What color is Lily's hair?", cn: 'Lily 头发什么颜色?' },
        a: { en: 'It is black.', cn: '是黑色的。' },
      },
      {
        q: { en: 'What does the song talk about?', cn: '这首歌讲什么?' },
        a: { en: 'It talks about body parts.', cn: '讲身体部位。' },
        hint: '看对话里 Mrs. Lee 说的话。',
      },
    ],
    vocabulary: [
      {
        text: 'body',
        phonics: [
          { letters: 'b', sound: '/b/' },
          { letters: 'o', sound: '/ɒ/' },
          { letters: 'd', sound: '/d/' },
          { letters: 'y', sound: '/i/' },
        ],
        ipa: '/ˈbɒdi/',
        syllables: ['bod', 'y'],
        pos: 'noun',
        meaning: '身体',
        cefr: 'A1',
      },
      {
        text: 'head',
        phonics: [
          { letters: 'h', sound: '/h/' },
          { letters: 'ea', sound: '/e/' },
          { letters: 'd', sound: '/d/' },
        ],
        ipa: '/hed/',
        pos: 'noun',
        meaning: '头',
        cefr: 'A1',
      },
      {
        text: 'eye',
        phonics: [
          { letters: 'e', sound: '/aɪ/' },
          { letters: 'y', sound: '' },
          { letters: 'e', sound: '' },
        ],
        ipa: '/aɪ/',
        pos: 'noun',
        meaning: '眼睛',
        cefr: 'A1',
      },
      {
        text: 'nose',
        phonics: [
          { letters: 'n', sound: '/n/' },
          { letters: 'o', sound: '/oʊ/' },
          { letters: 'se', sound: '/z/' },
        ],
        ipa: '/noʊz/',
        pos: 'noun',
        meaning: '鼻子',
        cefr: 'A1',
      },
      {
        text: 'mouth',
        phonics: [
          { letters: 'm', sound: '/m/' },
          { letters: 'ou', sound: '/aʊ/' },
          { letters: 'th', sound: '/θ/' },
        ],
        ipa: '/maʊθ/',
        pos: 'noun',
        meaning: '嘴',
        cefr: 'A1',
      },
      {
        text: 'ear',
        phonics: [{ letters: 'ear', sound: '/ɪə/' }],
        ipa: '/ɪə/',
        pos: 'noun',
        meaning: '耳朵',
        cefr: 'A1',
      },
      {
        text: 'hand',
        phonics: [
          { letters: 'h', sound: '/h/' },
          { letters: 'a', sound: '/æ/' },
          { letters: 'n', sound: '/n/' },
          { letters: 'd', sound: '/d/' },
        ],
        ipa: '/hænd/',
        pos: 'noun',
        meaning: '手',
        cefr: 'A1',
      },
      {
        text: 'finger',
        phonics: [
          { letters: 'f', sound: '/f/' },
          { letters: 'i', sound: '/ɪ/' },
          { letters: 'n', sound: '/ŋ/' },
          { letters: 'g', sound: '/g/' },
          { letters: 'er', sound: '/ə/' },
        ],
        ipa: '/ˈfɪŋgə/',
        syllables: ['fin', 'ger'],
        pos: 'noun',
        meaning: '手指',
        cefr: 'A1',
      },
      {
        text: 'foot',
        phonics: [
          { letters: 'f', sound: '/f/' },
          { letters: 'oo', sound: '/ʊ/' },
          { letters: 't', sound: '/t/' },
        ],
        ipa: '/fʊt/',
        pos: 'noun',
        meaning: '脚 (复数 feet)',
        cefr: 'A1',
      },
      {
        text: 'hair',
        phonics: [
          { letters: 'h', sound: '/h/' },
          { letters: 'air', sound: '/eə/' },
        ],
        ipa: '/heə/',
        pos: 'noun',
        meaning: '头发',
        cefr: 'A1',
      },
      {
        text: 'face',
        phonics: [
          { letters: 'f', sound: '/f/' },
          { letters: 'a', sound: '/eɪ/' },
          { letters: 'ce', sound: '/s/' },
        ],
        ipa: '/feɪs/',
        pos: 'noun',
        meaning: '脸',
        cefr: 'A1',
      },
      {
        text: 'shoulder',
        phonics: [
          { letters: 'sh', sound: '/ʃ/' },
          { letters: 'oul', sound: '/oʊ/' },
          { letters: 'd', sound: '/d/' },
          { letters: 'er', sound: '/ə/' },
        ],
        ipa: '/ˈʃoʊldə/',
        syllables: ['shoul', 'der'],
        pos: 'noun',
        meaning: '肩膀',
        cefr: 'A1',
      },
      {
        text: 'knee',
        phonics: [
          { letters: 'kn', sound: '/n/' },
          { letters: 'ee', sound: '/iː/' },
        ],
        ipa: '/niː/',
        pos: 'noun',
        meaning: '膝盖',
        cefr: 'A1',
      },
      {
        text: 'toe',
        phonics: [
          { letters: 't', sound: '/t/' },
          { letters: 'oe', sound: '/oʊ/' },
        ],
        ipa: '/toʊ/',
        pos: 'noun',
        meaning: '脚趾',
        cefr: 'A1',
      },
      {
        text: 'touch',
        phonics: [
          { letters: 't', sound: '/t/' },
          { letters: 'ou', sound: '/ʌ/' },
          { letters: 'ch', sound: '/tʃ/' },
        ],
        ipa: '/tʌtʃ/',
        pos: 'verb',
        meaning: '触摸',
        cefr: 'A1',
      },
      {
        text: 'strong',
        phonics: [
          { letters: 'str', sound: '/str/' },
          { letters: 'o', sound: '/ɒ/' },
          { letters: 'ng', sound: '/ŋ/' },
        ],
        ipa: '/strɒŋ/',
        pos: 'adjective',
        meaning: '强壮的',
        cefr: 'A1',
      },
    ],
    grammar: [
      {
        pattern: 'My + body part + is/are + adj.',
        name: '描述身体部位',
        explain:
          '单数身体部位 (head, nose) 用 is;成对出现的复数 (eyes, ears, hands, feet) 用 are。注意 foot 的复数是 feet,不是 foots。',
        examples: [
          { en: 'My nose is small.', cn: '我的鼻子小。' },
          { en: 'My hands are clean.', cn: '我的手很干净。' },
        ],
      },
      {
        pattern: 'Touch your + body part!',
        name: '祈使句(指令)',
        explain:
          '祈使句以动词原形开头,主语 you 省略。常用在体育课、游戏、儿歌里。否定形式是 Don\'t + 动词。礼貌一点可在前后加 please。',
        examples: [
          { en: 'Touch your head!', cn: '摸摸你的头!' },
          { en: "Don't touch the cat.", cn: '别摸那只猫。' },
        ],
      },
      {
        pattern: 'I have + 数字 + noun (复数).',
        name: '表达数量',
        explain:
          '可数名词复数前直接用数字。两只眼睛 → two eyes;十根手指 → ten fingers。foot/feet, mouth/mouths 等不规则要单独记。',
        examples: [
          { en: 'I have two eyes.', cn: '我有两只眼睛。' },
          { en: 'I have ten fingers.', cn: '我有十根手指。' },
        ],
      },
    ],
  },
];
