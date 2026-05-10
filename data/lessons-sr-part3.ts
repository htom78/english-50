// ============================================================
// lessons-sr-part3.ts
// English 50 · Track SR · Lesson 15-21 (C2 mid: Patterns and Connections)
// ============================================================
import type { Lesson } from './types';

export const lessonsSrPart3: Lesson[] = [
  // ============================================================
  // Lesson 15 · Lost in Translation
  // ============================================================
  {
    id: 15,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'Lost in Translation',
      cn: '翻译之间丢失的细节',
      slug: 'lost-in-translation',
    },
    goals: [
      '能用分词短语让句子更紧凑',
      '能讨论翻译中的细微差别 (nuance / context)',
      '能理解一段语言之间不可完全转换的现象',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Lost in Translation', cn: '翻译之间丢失的细节' },
        sentences: [
          {
            en: 'Reading a translated novel late at night, I sometimes feel that something quiet has slipped away between the lines.',
            ipa: '/ˈriːdɪŋ ə trænzˈleɪtɪd ˈnɒvəl leɪt æt naɪt, aɪ ˈsʌmtaɪmz fiːl ðæt ˈsʌmθɪŋ ˈkwaɪət hæz slɪpt əˈweɪ bɪˈtwiːn ðə laɪnz/',
            cn: '深夜读一本翻译小说时，我有时会觉得字里行间悄悄丢失了什么。',
          },
          {
            en: 'Translators, faced with words that have no exact match, must choose the closest version they can find.',
            ipa: '/trænzˈleɪtəz, feɪst wɪð wɜːdz ðæt hæv nəʊ ɪɡˈzækt mætʃ, mʌst tʃuːz ðə ˈkləʊsɪst ˈvɜːʃən ðeɪ kæn faɪnd/',
            cn: '面对无法精确对应的词，译者必须选出他们能找到的最接近的版本。',
          },
          {
            en: 'A Japanese word meaning the soft light filtering through leaves, for example, becomes simply "sunlight" in many English editions.',
            ipa: '/ə ˌdʒæpəˈniːz wɜːd ˈmiːnɪŋ ðə sɒft laɪt ˈfɪltərɪŋ θruː liːvz, fər ɪɡˈzɑːmpəl, bɪˈkʌmz ˈsɪmpli ˈsʌnlaɪt ɪn ˈmeni ˈɪŋɡlɪʃ ɪˈdɪʃənz/',
            cn: '比如，一个日语词意为"穿过树叶的柔光"，在许多英文译本里却仅仅变成"sunlight"。',
          },
          {
            en: 'The original carries an entire mood, evoking a quiet afternoon, while the translation only hands us the basic fact.',
            ipa: '/ði əˈrɪdʒɪnəl ˈkæriz ən ɪnˈtaɪə muːd, ɪˈvəʊkɪŋ ə ˈkwaɪət ˌɑːftəˈnuːn, waɪl ðə trænzˈleɪʃən ˈəʊnli hændz ʌs ðə ˈbeɪsɪk fækt/',
            cn: '原文承载着完整的氛围，唤起一个安静的下午，而译文只交给我们最基本的事实。',
          },
          {
            en: 'Context, often invisible in dictionaries, shapes how a sentence really feels.',
            ipa: '/ˈkɒntekst, ˈɒfən ɪnˈvɪzɪbəl ɪn ˈdɪkʃənriz, ʃeɪps haʊ ə ˈsentəns ˈrɪəli fiːlz/',
            cn: '语境，常常在字典里看不见，却塑造着一句话真正的感觉。',
          },
          {
            en: 'Speaking to an old friend, even a single word can carry years of history; spoken to a stranger, the same word means almost nothing.',
            ipa: '/ˈspiːkɪŋ tu ən əʊld frend, ˈiːvən ə ˈsɪŋɡəl wɜːd kæn ˈkæri jɪəz əv ˈhɪstri; ˈspəʊkən tu ə ˈstreɪndʒə, ðə seɪm wɜːd miːnz ˈɔːlməʊst ˈnʌθɪŋ/',
            cn: '对老朋友说话，一个词都能承载多年的过往；对陌生人说出，同一个词几乎什么都没说。',
          },
          {
            en: 'However, translation is not pure loss; it is also discovery, as readers gain access to worlds they could never enter alone.',
            ipa: '/haʊˈevə, trænzˈleɪʃən ɪz nɒt pjʊə lɒs; ɪt ɪz ˈɔːlsəʊ dɪsˈkʌvəri, æz ˈriːdəz ɡeɪn ˈækses tu wɜːldz ðeɪ kʊd ˈnevər ˈentər əˈləʊn/',
            cn: '不过，翻译并非纯粹的损失，它也是发现，让读者得以进入他们独自永远无法进入的世界。',
          },
          {
            en: 'A good translator, working slowly and listening to both languages, can almost rebuild the original mood.',
            ipa: '/ə ɡʊd trænzˈleɪtə, ˈwɜːkɪŋ ˈsləʊli ænd ˈlɪsnɪŋ tu bəʊθ ˈlæŋɡwɪdʒɪz, kæn ˈɔːlməʊst riːˈbɪld ði əˈrɪdʒɪnəl muːd/',
            cn: '好的译者，缓慢地工作，聆听两种语言，几乎可以重建原文的情绪。',
          },
          {
            en: 'Perhaps what we call meaning is never frozen in a single language; it lives, reshaped, wherever readers carry it next.',
            ipa: '/pəˈhæps wɒt wi kɔːl ˈmiːnɪŋ ɪz ˈnevə ˈfrəʊzən ɪn ə ˈsɪŋɡəl ˈlæŋɡwɪdʒ; ɪt lɪvz, riːˈʃeɪpt, weərˈevə ˈriːdəz ˈkæri ɪt nekst/',
            cn: '也许我们所说的"意义"从未被某一种语言冻结，它活着，被重塑，活在每一位下一个读者带它去的地方。',
          },
          {
            en: 'So when something feels lost, perhaps something else is also being found.',
            ipa: '/səʊ wen ˈsʌmθɪŋ fiːlz lɒst, pəˈhæps ˈsʌmθɪŋ els ɪz ˈɔːlsəʊ ˈbiːɪŋ faʊnd/',
            cn: '所以，当有什么似乎丢失了，也许另一些东西正在被找到。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'Words That Refuse to Travel', cn: '拒绝旅行的词' },
        sentences: [
          {
            en: 'Some words refuse to travel cleanly across borders.',
            ipa: '/sʌm wɜːdz rɪˈfjuːz tu ˈtrævəl ˈkliːnli əˈkrɒs ˈbɔːdəz/',
            cn: '有些词拒绝干净地越过国境。',
          },
          {
            en: 'Saudade, used by Portuguese speakers, names a longing for something that may never return.',
            ipa: '/saʊˈdɑːdə, juːzd baɪ ˌpɔːtʃəˈɡiːz ˈspiːkəz, neɪmz ə ˈlɒŋɪŋ fə ˈsʌmθɪŋ ðæt meɪ ˈnevə rɪˈtɜːn/',
            cn: 'Saudade 是葡萄牙语者用来命名一种"对可能永不复返之物的思念"的词。',
          },
          {
            en: 'English readers, hearing the explanation, often pause and admit they have felt this without ever having a name for it.',
            ipa: '/ˈɪŋɡlɪʃ ˈriːdəz, ˈhɪərɪŋ ði ˌekspləˈneɪʃən, ˈɒfən pɔːz ænd ədˈmɪt ðeɪ hæv felt ðɪs wɪˈðaʊt ˈevə ˈhævɪŋ ə neɪm fər ɪt/',
            cn: '英语读者听到解释后，常常会停一停，承认自己曾感受过这种情绪，却从未有过一个名字。',
          },
          {
            en: 'Naming a feeling, in fact, can change how we live with it.',
            ipa: '/ˈneɪmɪŋ ə ˈfiːlɪŋ, ɪn fækt, kæn tʃeɪndʒ haʊ wi lɪv wɪð ɪt/',
            cn: '事实上，给一种感受起名，能改变我们与它共处的方式。',
          },
          {
            en: 'Languages, after all, are not just lists of words but maps of how communities pay attention.',
            ipa: '/ˈlæŋɡwɪdʒɪz, ˈɑːftər ɔːl, ɑː nɒt dʒʌst lɪsts əv wɜːdz bʌt mæps əv haʊ kəˈmjuːnətiz peɪ əˈtenʃən/',
            cn: '毕竟语言不仅仅是词的清单，而是不同群体如何"留心"的地图。',
          },
          {
            en: 'So, learning another language, we are not only adding vocabulary; we are borrowing new ways to notice the world.',
            ipa: '/səʊ, ˈlɜːnɪŋ əˈnʌðə ˈlæŋɡwɪdʒ, wi ɑː nɒt ˈəʊnli ˈædɪŋ vəˈkæbjələri; wi ɑː ˈbɒrəʊɪŋ njuː weɪz tu ˈnəʊtɪs ðə wɜːld/',
            cn: '所以学一门新语言，我们不仅在增加词汇，更在借用新的方式去观察世界。',
          },
          {
            en: 'And the next time something feels untranslatable, that may be exactly the moment worth slowing down.',
            ipa: '/ænd ðə nekst taɪm ˈsʌmθɪŋ fiːlz ʌntrænzˈleɪtəbəl, ðæt meɪ bi ɪɡˈzæktli ðə ˈməʊmənt wɜːθ ˈsləʊɪŋ daʊn/',
            cn: '下次当某种感觉显得难以翻译，那或许正是值得放慢脚步的时刻。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Sophie and Alex compare a Chinese novel with its English version after class.',
        cn: '课后，Sophie 和 Alex 比较一本中文小说和它的英文译本。',
      },
      lines: [
        {
          speaker: 'Sophie',
          en: 'I read the same chapter in both versions, and the English felt thinner somehow.',
          ipa: '/aɪ red ðə seɪm ˈtʃæptə ɪn bəʊθ ˈvɜːʃənz, ænd ði ˈɪŋɡlɪʃ felt ˈθɪnə ˈsʌmhaʊ/',
          cn: '我两个版本读了同一章，总觉得英文版有点"薄"。',
        },
        {
          speaker: 'Alex',
          en: 'Maybe the translator chose accuracy over rhythm. That happens often.',
          ipa: '/ˈmeɪbi ðə trænzˈleɪtə tʃəʊz ˈækjərəsi ˈəʊvə ˈrɪðəm. ðæt ˈhæpənz ˈɒfən/',
          cn: '也许译者选了准确性而牺牲了节奏。这种事很常见。',
        },
        {
          speaker: 'Sophie',
          en: 'There was one word the author used three times, and each English equivalent felt like a different idea.',
          ipa: '/ðeə wəz wʌn wɜːd ði ˈɔːθə juːzd θriː taɪmz, ænd iːtʃ ˈɪŋɡlɪʃ ɪˈkwɪvələnt felt laɪk ə ˈdɪfrənt aɪˈdɪə/',
          cn: '有一个词作者用了三次，但每次的英文对应都像是不同的概念。',
        },
        {
          speaker: 'Alex',
          en: 'That is the nuance problem. Context shifts, but a single English word cannot stretch that far.',
          ipa: '/ðæt ɪz ðə ˈnjuːɑːns ˈprɒbləm. ˈkɒntekst ʃɪfts, bʌt ə ˈsɪŋɡəl ˈɪŋɡlɪʃ wɜːd ˈkænɒt stretʃ ðæt fɑː/',
          cn: '这就是 nuance 的问题。语境在变，可单一的英文词撑不到那么远。',
        },
        {
          speaker: 'Sophie',
          en: 'So a translation is also an interpretation, not a copy.',
          ipa: '/səʊ ə trænzˈleɪʃən ɪz ˈɔːlsəʊ ən ɪnˌtɜːprɪˈteɪʃən, nɒt ə ˈkɒpi/',
          cn: '所以翻译其实也是一种解读，不是复制。',
        },
        {
          speaker: 'Alex',
          en: 'Exactly. And reading two versions side by side is, honestly, the closest we can get to the original.',
          ipa: '/ɪɡˈzæktli. ænd ˈriːdɪŋ tuː ˈvɜːʃənz saɪd baɪ saɪd ɪz, ˈɒnɪstli, ðə ˈkləʊsɪst wi kæn ɡet tu ði əˈrɪdʒɪnəl/',
          cn: '没错。说真的，并排读两个版本，已经是最接近原文的方法了。',
        },
      ],
    },
    questions: [
      {
        q: {
          en: 'According to the main passage, why does something feel lost in translation?',
          ipa: '/əˈkɔːdɪŋ tu ðə meɪn ˈpæsɪdʒ, waɪ dʌz ˈsʌmθɪŋ fiːl lɒst ɪn trænzˈleɪʃən/',
          cn: '根据主篇，为什么翻译中会觉得有东西丢失？',
        },
        a: {
          en: 'Because translators must replace words rich in mood and context with the closest available match.',
          ipa: '/bɪˈkɒz trænzˈleɪtəz mʌst rɪˈpleɪs wɜːdz rɪtʃ ɪn muːd ænd ˈkɒntekst wɪð ðə ˈkləʊsɪst əˈveɪləbəl mætʃ/',
          cn: '因为译者必须用最接近的可用译法去替代蕴含氛围与语境的词。',
        },
        hint: '注意"shapes how a sentence really feels"那一句。',
      },
      {
        q: {
          en: 'What does the companion piece suggest about untranslatable words?',
          ipa: '/wɒt dʌz ðə kəmˈpænjən piːs səˈdʒest əˈbaʊt ʌntrænzˈleɪtəbəl wɜːdz/',
          cn: '配篇对"无法翻译的词"提出了什么观点？',
        },
        a: {
          en: 'They show how each language pays attention differently, so naming a new word can change how we live with a feeling.',
          ipa: '/ðeɪ ʃəʊ haʊ iːtʃ ˈlæŋɡwɪdʒ peɪz əˈtenʃən ˈdɪfrəntli, səʊ ˈneɪmɪŋ ə njuː wɜːd kæn tʃeɪndʒ haʊ wi lɪv wɪð ə ˈfiːlɪŋ/',
          cn: '它们显示每种语言关注世界的方式不同，给一种感觉命名能改变我们与之共处的方式。',
        },
      },
      {
        q: {
          en: 'In the dialogue, what does Alex mean by "the nuance problem"?',
          ipa: '/ɪn ðə ˈdaɪəlɒɡ, wɒt dʌz æleks miːn baɪ ðə ˈnjuːɑːns ˈprɒbləm/',
          cn: '对话中 Alex 所说的"nuance 问题"指什么？',
        },
        a: {
          en: 'A single English word cannot cover all the shades of meaning that one source word carries across different contexts.',
          ipa: '/ə ˈsɪŋɡəl ˈɪŋɡlɪʃ wɜːd ˈkænɒt ˈkʌvər ɔːl ðə ʃeɪdz əv ˈmiːnɪŋ ðæt wʌn sɔːs wɜːd ˈkæriz əˈkrɒs ˈdɪfrənt ˈkɒntekstsˈ/',
          cn: '单一英文词无法覆盖源语词在不同语境下的所有细微差别。',
        },
      },
      {
        q: {
          en: 'Identify the participle clause in this sentence: "Working slowly and listening to both languages, a translator can rebuild the mood."',
          ipa: '/aɪˈdentɪfaɪ ðə ˈpɑːtɪsɪpəl klɔːz ɪn ðɪs ˈsentəns/',
          cn: '指出该句中的分词短语。',
        },
        a: {
          en: '"Working slowly and listening to both languages" is a present participle clause that gives the manner of the action.',
          ipa: '/ˈwɜːkɪŋ ˈsləʊli ænd ˈlɪsnɪŋ tu bəʊθ ˈlæŋɡwɪdʒɪz ɪz ə ˈprezənt ˈpɑːtɪsɪpəl klɔːz ðæt ɡɪvz ðə ˈmænər əv ði ˈækʃən/',
          cn: '"Working slowly and listening to both languages" 是现在分词短语，说明动作的方式。',
        },
      },
    ],
    vocabulary: [
      { text: 'translate', ipa: '/trænzˈleɪt/', syllables: ['trans', 'late'], pos: 'verb', meaning: '翻译', cefr: 'B1', example: 'She translates novels from Japanese into English.' },
      { text: 'translation', ipa: '/trænzˈleɪʃən/', syllables: ['trans', 'la', 'tion'], pos: 'noun', meaning: '翻译；译本', cefr: 'B1', example: 'I prefer the new translation of this book.' },
      { text: 'translator', ipa: '/trænzˈleɪtə/', syllables: ['trans', 'la', 'tor'], pos: 'noun', meaning: '译者', cefr: 'B1', example: 'A good translator listens to two languages at once.' },
      { text: 'nuance', ipa: '/ˈnjuːɑːns/', syllables: ['nu', 'ance'], pos: 'noun', meaning: '细微差别', cefr: 'B2', example: 'The Chinese word has a nuance that English misses.' },
      { text: 'context', ipa: '/ˈkɒntekst/', syllables: ['con', 'text'], pos: 'noun', meaning: '语境；背景', cefr: 'B1', example: 'Meaning depends on context.' },
      { text: 'edition', ipa: '/ɪˈdɪʃən/', syllables: ['e', 'di', 'tion'], pos: 'noun', meaning: '版本', cefr: 'B1', example: 'I bought the latest edition.' },
      { text: 'evoke', ipa: '/ɪˈvəʊk/', syllables: ['e', 'voke'], pos: 'verb', meaning: '唤起；引起', cefr: 'B2', example: 'The song evokes a quiet afternoon.' },
      { text: 'mood', ipa: '/muːd/', syllables: ['mood'], pos: 'noun', meaning: '情绪；气氛', cefr: 'B1', example: 'The poem captures a calm mood.' },
      { text: 'invisible', ipa: '/ɪnˈvɪzɪbəl/', syllables: ['in', 'vis', 'i', 'ble'], pos: 'adjective', meaning: '看不见的', cefr: 'B1', example: 'Context is often invisible in dictionaries.' },
      { text: 'dictionary', ipa: '/ˈdɪkʃənri/', syllables: ['dic', 'tion', 'ar', 'y'], pos: 'noun', meaning: '字典', cefr: 'A2', example: 'Look it up in a good dictionary.' },
      { text: 'rebuild', ipa: '/riːˈbɪld/', syllables: ['re', 'build'], pos: 'verb', meaning: '重建', cefr: 'B1', example: 'A careful translator can rebuild the mood.' },
      { text: 'reshape', ipa: '/riːˈʃeɪp/', syllables: ['re', 'shape'], pos: 'verb', meaning: '重塑', cefr: 'B2', example: 'Each reader reshapes the meaning.' },
      { text: 'frozen', ipa: '/ˈfrəʊzən/', syllables: ['fro', 'zen'], pos: 'adjective', meaning: '凝固的', cefr: 'B1', example: 'Meaning is not frozen in one language.' },
      { text: 'discovery', ipa: '/dɪsˈkʌvəri/', syllables: ['dis', 'cov', 'er', 'y'], pos: 'noun', meaning: '发现', cefr: 'B1', example: 'Reading is also a kind of discovery.' },
      { text: 'access', ipa: '/ˈækses/', syllables: ['ac', 'cess'], pos: 'noun', meaning: '通路；进入', cefr: 'B1', example: 'Translation gives us access to other worlds.' },
      { text: 'longing', ipa: '/ˈlɒŋɪŋ/', syllables: ['long', 'ing'], pos: 'noun', meaning: '渴望；思念', cefr: 'B2', example: 'Saudade names a quiet longing.' },
      { text: 'admit', ipa: '/ədˈmɪt/', syllables: ['ad', 'mit'], pos: 'verb', meaning: '承认', cefr: 'B1', example: 'I admit I had felt it without a name.' },
      { text: 'community', ipa: '/kəˈmjuːnəti/', syllables: ['com', 'mu', 'ni', 'ty'], pos: 'noun', meaning: '社区；群体', cefr: 'A2', example: 'Each community pays attention differently.' },
      { text: 'untranslatable', ipa: '/ʌntrænzˈleɪtəbəl/', syllables: ['un', 'trans', 'la', 't', 'a', 'ble'], pos: 'adjective', meaning: '不可翻译的', cefr: 'B2', example: 'Some words feel untranslatable.' },
      { text: 'borrow', ipa: '/ˈbɒrəʊ/', syllables: ['bor', 'row'], pos: 'verb', meaning: '借用', cefr: 'A2', example: 'Learning a language, we borrow new lenses.' },
      { text: 'rhythm', ipa: '/ˈrɪðəm/', syllables: ['rhy', 'thm'], pos: 'noun', meaning: '节奏', cefr: 'B1', example: 'The translator chose meaning over rhythm.' },
      { text: 'accuracy', ipa: '/ˈækjərəsi/', syllables: ['ac', 'cu', 'ra', 'cy'], pos: 'noun', meaning: '准确性', cefr: 'B2', example: 'Sometimes accuracy fights with style.' },
      { text: 'equivalent', ipa: '/ɪˈkwɪvələnt/', syllables: ['e', 'quiv', 'a', 'lent'], pos: 'noun', meaning: '对应词', cefr: 'B2', example: 'There is no exact English equivalent.' },
      { text: 'interpretation', ipa: '/ɪnˌtɜːprɪˈteɪʃən/', syllables: ['in', 'ter', 'pre', 'ta', 'tion'], pos: 'noun', meaning: '解读', cefr: 'B2', example: 'Translation is an interpretation, not a copy.' },
      { text: 'pure', ipa: '/pjʊə/', syllables: ['pure'], pos: 'adjective', meaning: '纯粹的', cefr: 'B1', example: 'Translation is not pure loss.' },
      { text: 'shade', ipa: '/ʃeɪd/', syllables: ['shade'], pos: 'noun', meaning: '色调；细微差别', cefr: 'B1', example: 'A word has many shades of meaning.' },
      { text: 'cleanly', ipa: '/ˈkliːnli/', syllables: ['clean', 'ly'], pos: 'adverb', meaning: '干净地', cefr: 'B2', example: 'Some words refuse to travel cleanly.' },
    ],
    grammar: [
      {
        pattern: 'Verb-ing clause, main clause.',
        name: '现在分词短语作状语',
        explain: '现在分词短语 (working ..., reading ...) 放句首或句中，等于一个简化的状语从句，表示同时发生或方式。注意逻辑主语必须与主句主语一致，否则形成 dangling participle。与"because/while + 从句"相比更紧凑，常见于书面语。',
        examples: [
          { en: 'Reading the novel, I felt something slip away.', cn: '读着这本小说时，我感到有什么悄悄溜走。' },
          { en: 'Working slowly, the translator rebuilt the mood.', cn: '慢慢工作，译者重建了氛围。' },
        ],
      },
      {
        pattern: 'Noun + Verb-ed phrase + ...',
        name: '过去分词短语作后置定语',
        explain: '过去分词短语放在名词后面，相当于一个被动的定语从句 (which is / was ...)。常用于浓缩描写。注意分词的主语就是它修饰的名词，被动含义不可翻成主动。',
        examples: [
          { en: 'A word used three times can mean three things.', cn: '一个被使用三次的词可能意味着三个东西。' },
          { en: 'The version translated last year sold well.', cn: '去年翻译的版本卖得不错。' },
        ],
      },
      {
        pattern: 'Faced with N, S + V.',
        name: '过去分词短语句首：被动状语',
        explain: 'Faced with / Confronted by / Given ... 形式上是过去分词短语作状语，表示"在被给予 / 面对...的情况下"。可被改写为"When faced with ..."。',
        examples: [
          { en: 'Faced with words that have no exact match, translators must choose.', cn: '面对没有精确对应的词，译者必须选择。' },
          { en: 'Given enough time, even a difficult passage can be retranslated.', cn: '只要有足够时间，再难的段落也能重译。' },
        ],
      },
      {
        pattern: 'However, ...',
        name: 'However 的让步衔接',
        explain: 'However 放句首加逗号，连接前一句作让步转折，等于"but"的正式版本。注意 however 不是连词，前面要用句号或分号；不能像 but 一样直接连接两个独立从句而不加标点。',
        examples: [
          { en: 'Translation loses something. However, it also gives us access to new worlds.', cn: '翻译会损失些东西。然而它也让我们进入新的世界。' },
          { en: 'I tried twice. However, the result still felt thin.', cn: '我试了两次。然而结果还是显得单薄。' },
        ],
      },
      {
        pattern: 'What + clause + V ...',
        name: 'what 引导的名词性从句作主语',
        explain: 'What 引导的从句 (what we call meaning, what readers feel) 整体作主语或宾语。What 同时是从句中的成分（宾语或主语）。比 the thing which 更自然。',
        examples: [
          { en: 'What we call meaning is never fixed.', cn: '我们所说的意义从未固定。' },
          { en: 'What the translator chose surprised me.', cn: '译者所选的让我吃惊。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 16 · The Town Where I Grew Up
  // ============================================================
  {
    id: 16,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'The Town Where I Grew Up',
      cn: '我长大的小镇',
      slug: 'the-town-where-i-grew-up',
    },
    goals: [
      '能用 non-defining relative clauses 给名词补充说明',
      '能用画面性的语言描述故乡',
      '能区分限定性与非限定性定语从句',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Town Where I Grew Up', cn: '我长大的小镇' },
        sentences: [
          {
            en: 'The town where I grew up, which sits between two slow rivers, never made the news.',
            ipa: '/ðə taʊn weər aɪ ɡruː ʌp, wɪtʃ sɪts bɪˈtwiːn tuː sləʊ ˈrɪvəz, ˈnevə meɪd ðə njuːz/',
            cn: '我长大的小镇，坐落在两条缓慢的河流之间，从未上过新闻。',
          },
          {
            en: 'Its main street, which had only one traffic light, was alive at six and asleep by ten.',
            ipa: '/ɪts meɪn striːt, wɪtʃ hæd ˈəʊnli wʌn ˈtræfɪk laɪt, wəz əˈlaɪv æt sɪks ænd əˈsliːp baɪ ten/',
            cn: '它的主街只有一盏红绿灯，六点开始热闹，十点就睡了。',
          },
          {
            en: 'I remember the bakery, which opened before sunrise, and the old librarian, who never raised her voice.',
            ipa: '/aɪ rɪˈmembə ðə ˈbeɪkəri, wɪtʃ ˈəʊpənd bɪˈfɔː ˈsʌnraɪz, ænd ði əʊld laɪˈbreərɪən, huː ˈnevə reɪzd hə vɔɪs/',
            cn: '我记得那家天亮前就开门的面包店，还有那位从不提高嗓门的老图书管理员。',
          },
          {
            en: 'On Sundays, when the bells rang, my grandmother walked us to the market.',
            ipa: '/ɒn ˈsʌndeɪz, wen ðə belz ræŋ, maɪ ˈɡrænmʌðə wɔːkt ʌs tu ðə ˈmɑːkɪt/',
            cn: '每逢周日，钟声响起时，奶奶会带我们去市场。',
          },
          {
            en: 'My favourite spot, however, was the old bridge, which the local children used as a meeting place.',
            ipa: '/maɪ ˈfeɪvərɪt spɒt, haʊˈevə, wəz ði əʊld brɪdʒ, wɪtʃ ðə ˈləʊkəl ˈtʃɪldrən juːzd æz ə ˈmiːtɪŋ pleɪs/',
            cn: '不过我最爱的地方是那座老桥，当地的孩子把它当作集合点。',
          },
          {
            en: 'In summer, we sat there until the streetlights, which always came on too early, painted everything orange.',
            ipa: '/ɪn ˈsʌmə, wi sæt ðeə ənˈtɪl ðə ˈstriːtlaɪts, wɪtʃ ˈɔːlweɪz keɪm ɒn tuː ˈɜːli, ˈpeɪntɪd ˈevriθɪŋ ˈɒrɪndʒ/',
            cn: '夏天里，我们坐在那儿，直到那些总是早早亮起的路灯把一切涂成橙色。',
          },
          {
            en: 'The town, which I once thought was boring, taught me how to listen.',
            ipa: '/ðə taʊn, wɪtʃ aɪ wʌns θɔːt wəz ˈbɔːrɪŋ, tɔːt mi haʊ tu ˈlɪsən/',
            cn: '这个我一度以为无聊的小镇，教会我如何倾听。',
          },
          {
            en: 'There, where time moved slowly, I learned that quiet places carry their own kind of story.',
            ipa: '/ðeə, weə taɪm muːvd ˈsləʊli, aɪ lɜːnd ðæt ˈkwaɪət ˈpleɪsɪz ˈkæri ðeər əʊn kaɪnd əv ˈstɔːri/',
            cn: '在那里，时间走得慢，我懂得了安静的地方也有自己的一种故事。',
          },
          {
            en: 'Years later, walking through a noisy city, I sometimes hear those old church bells, faint but persistent.',
            ipa: '/jɪəz ˈleɪtə, ˈwɔːkɪŋ θruː ə ˈnɔɪzi ˈsɪti, aɪ ˈsʌmtaɪmz hɪə ðəʊz əʊld tʃɜːtʃ belz, feɪnt bʌt pəˈsɪstənt/',
            cn: '多年后走在喧闹的城市里，我有时还能听见那些老教堂的钟声，微弱却执着。',
          },
          {
            en: 'A hometown, after all, never quite leaves you; it simply learns to live more quietly inside.',
            ipa: '/ə ˈhəʊmtaʊn, ˈɑːftər ɔːl, ˈnevə kwaɪt liːvz juː; ɪt ˈsɪmpli lɜːnz tu lɪv mɔː ˈkwaɪətli ɪnˈsaɪd/',
            cn: '故乡，毕竟从不真正离开你，它只是学会更安静地住进你心里。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Map of Small Things', cn: '一张关于小事物的地图' },
        sentences: [
          {
            en: 'My cousin, who now lives abroad, once drew me a map of our hometown.',
            ipa: '/maɪ ˈkʌzən, huː naʊ lɪvz əˈbrɔːd, wʌns druː mi ə mæp əv ˈaʊə ˈhəʊmtaʊn/',
            cn: '我的表姐——她现在住在国外——曾给我画过一张故乡的地图。',
          },
          {
            en: 'It marked, instead of streets, the places that mattered: the tree where we hid, the corner where the cat slept.',
            ipa: '/ɪt mɑːkt, ɪnˈsted əv striːts, ðə ˈpleɪsɪz ðæt ˈmætəd: ðə triː weə wi hɪd, ðə ˈkɔːnə weə ðə kæt slept/',
            cn: '上面标的不是街道，而是重要的地方：我们藏起来的那棵树、猫咪睡觉的那个角落。',
          },
          {
            en: 'Maps, she said, do not only show where roads lie; they record where memories rest.',
            ipa: '/mæps, ʃi sed, duː nɒt ˈəʊnli ʃəʊ weə rəʊdz laɪ; ðeɪ rɪˈkɔːd weə ˈmemriz rest/',
            cn: '她说，地图不只显示道路在哪儿，也记录记忆栖息在何处。',
          },
          {
            en: 'A scenery, no matter how plain, becomes precious once it has held you through enough seasons.',
            ipa: '/ə ˈsiːnəri, nəʊ ˈmætə haʊ pleɪn, bɪˈkʌmz ˈpreʃəs wʌns ɪt hæz held juː θruː ɪˈnʌf ˈsiːzənz/',
            cn: '一处风景再朴素，一旦陪你度过足够多的季节，就变得珍贵。',
          },
          {
            en: 'Her drawing, frayed at the edges, still hangs above my desk.',
            ipa: '/hə ˈdrɔːɪŋ, freɪd æt ði ˈedʒɪz, stɪl hæŋz əˈbʌv maɪ desk/',
            cn: '她的画边角磨损，仍挂在我书桌上方。',
          },
          {
            en: 'And whenever I look at it, the small town, which lives nowhere on official maps, comes back in full colour.',
            ipa: '/ænd wenˈevə aɪ lʊk æt ɪt, ðə smɔːl taʊn, wɪtʃ lɪvz ˈnəʊweə ɒn əˈfɪʃəl mæps, kʌmz bæk ɪn fʊl ˈkʌlə/',
            cn: '每当我看着它，那个在官方地图上找不到的小镇，便整个色彩鲜活地回来。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Mia and Jamie talk about their hometowns during a school break.',
        cn: '课间休息时，Mia 和 Jamie 聊起各自的家乡。',
      },
      lines: [
        {
          speaker: 'Mia',
          en: 'My hometown, which is tiny, has only one bookstore. I miss it more than I expected.',
          ipa: '/maɪ ˈhəʊmtaʊn, wɪtʃ ɪz ˈtaɪni, hæz ˈəʊnli wʌn ˈbʊkstɔː. aɪ mɪs ɪt mɔː ðæn aɪ ɪkˈspektɪd/',
          cn: '我家乡很小，只有一家书店。我比想象中更想念它。',
        },
        {
          speaker: 'Jamie',
          en: 'Mine is the same. The grocer, who knew everyone by name, always slipped me an apple.',
          ipa: '/maɪn ɪz ðə seɪm. ðə ˈɡrəʊsə, huː njuː ˈevriwʌn baɪ neɪm, ˈɔːlweɪz slɪpt mi ən ˈæpəl/',
          cn: '我家也一样。那位认识每个人的杂货店老板总会偷偷塞我一个苹果。',
        },
        {
          speaker: 'Mia',
          en: 'It is strange, isn’t it? The smaller the place, the bigger the memories.',
          ipa: '/ɪt ɪz streɪndʒ, ˈɪzənt ɪt? ðə ˈsmɔːlə ðə pleɪs, ðə ˈbɪɡə ðə ˈmemriz/',
          cn: '真奇怪，对吧？地方越小，记忆越大。',
        },
        {
          speaker: 'Jamie',
          en: 'Maybe because nothing distracts you. Every shop, every face, every season leaves a mark.',
          ipa: '/ˈmeɪbi bɪˈkɒz ˈnʌθɪŋ dɪˈstrækts juː. ˈevri ʃɒp, ˈevri feɪs, ˈevri ˈsiːzən liːvz ə mɑːk/',
          cn: '也许因为没什么让你分心。每家店、每张脸、每个季节都留下印记。',
        },
        {
          speaker: 'Mia',
          en: 'My mother says I will understand my hometown only after I leave it.',
          ipa: '/maɪ ˈmʌðə sez aɪ wɪl ˌʌndəˈstænd maɪ ˈhəʊmtaʊn ˈəʊnli ˈɑːftər aɪ liːv ɪt/',
          cn: '我妈说，我只有离开家乡，才会真正读懂它。',
        },
        {
          speaker: 'Jamie',
          en: 'She might be right. Distance, oddly, makes places clearer.',
          ipa: '/ʃi maɪt bi raɪt. ˈdɪstəns, ˈɒdli, meɪks ˈpleɪsɪz ˈklɪərə/',
          cn: '她说得也许没错。奇怪的是，距离反而让地方更清晰。',
        },
      ],
    },
    questions: [
      {
        q: {
          en: 'How does the writer describe the pace of the town?',
          ipa: '/haʊ dʌz ðə ˈraɪtə dɪˈskraɪb ðə peɪs əv ðə taʊn/',
          cn: '作者如何描述小镇的节奏？',
        },
        a: {
          en: 'Slow and quiet — the town wakes up at six, sleeps by ten, and time itself moves slowly.',
          ipa: '/sləʊ ænd ˈkwaɪət — ðə taʊn weɪks ʌp æt sɪks, sliːps baɪ ten, ænd taɪm ɪtˈself muːvz ˈsləʊli/',
          cn: '缓慢而安静——小镇六点醒来，十点入睡，连时间都走得慢。',
        },
      },
      {
        q: {
          en: 'What does the closing sentence suggest about the relationship between a person and their hometown?',
          ipa: '/wɒt dʌz ðə ˈkləʊzɪŋ ˈsentəns səˈdʒest əˈbaʊt ðə rɪˈleɪʃənʃɪp bɪˈtwiːn ə ˈpɜːsən ænd ðeə ˈhəʊmtaʊn/',
          cn: '结尾句对人与故乡的关系提出了什么观点？',
        },
        a: {
          en: 'A hometown never fully leaves you; it stays inside you in a quieter form.',
          ipa: '/ə ˈhəʊmtaʊn ˈnevə ˈfʊli liːvz juː; ɪt steɪz ɪnˈsaɪd juː ɪn ə ˈkwaɪətə fɔːm/',
          cn: '故乡从不真正离开你，它以更安静的方式留在你心里。',
        },
      },
      {
        q: {
          en: 'In the companion piece, what does the cousin’s map show?',
          ipa: '/ɪn ðə kəmˈpænjən piːs, wɒt dʌz ðə ˈkʌzənz mæp ʃəʊ/',
          cn: '配篇里，表姐的地图呈现的是什么？',
        },
        a: {
          en: 'It shows places of memory rather than streets — the meaningful corners of childhood.',
          ipa: '/ɪt ʃəʊz ˈpleɪsɪz əv ˈmemri ˈrɑːðə ðæn striːts — ðə ˈmiːnɪŋfəl ˈkɔːnəz əv ˈtʃaɪldhʊd/',
          cn: '它呈现的是记忆之地，而非街道——童年里有意义的角落。',
        },
      },
      {
        q: {
          en: 'Identify the non-defining relative clause: "The bakery, which opened before sunrise, smelled of warm bread."',
          ipa: '/aɪˈdentɪfaɪ ðə nɒn dɪˈfaɪnɪŋ ˈrelətɪv klɔːz/',
          cn: '指出该句中的非限定性定语从句。',
        },
        a: {
          en: '"which opened before sunrise" is a non-defining relative clause adding extra information about the bakery.',
          ipa: '/wɪtʃ ˈəʊpənd bɪˈfɔː ˈsʌnraɪz ɪz ə nɒn dɪˈfaɪnɪŋ ˈrelətɪv klɔːz ˈædɪŋ ˈekstrə ˌɪnfəˈmeɪʃən əˈbaʊt ðə ˈbeɪkəri/',
          cn: '"which opened before sunrise" 是非限定性定语从句，对面包店加补说明。',
        },
      },
    ],
    vocabulary: [
      { text: 'hometown', ipa: '/ˈhəʊmtaʊn/', syllables: ['home', 'town'], pos: 'noun', meaning: '家乡', cefr: 'B1', example: 'My hometown is small but warm.' },
      { text: 'scenery', ipa: '/ˈsiːnəri/', syllables: ['scen', 'er', 'y'], pos: 'noun', meaning: '风景', cefr: 'B1', example: 'The scenery here changes with the seasons.' },
      { text: 'memory', ipa: '/ˈmemri/', syllables: ['mem', 'o', 'ry'], pos: 'noun', meaning: '记忆', cefr: 'A2', example: 'A clear memory of the bakery returned.' },
      { text: 'memorable', ipa: '/ˈmemərəbəl/', syllables: ['mem', 'or', 'a', 'ble'], pos: 'adjective', meaning: '难忘的', cefr: 'B1', example: 'It was a memorable summer.' },
      { text: 'remember', ipa: '/rɪˈmembə/', syllables: ['re', 'mem', 'ber'], pos: 'verb', meaning: '记得', cefr: 'A1', example: 'I remember the old librarian.' },
      { text: 'bakery', ipa: '/ˈbeɪkəri/', syllables: ['bak', 'er', 'y'], pos: 'noun', meaning: '面包店', cefr: 'A2', example: 'The bakery opened before sunrise.' },
      { text: 'librarian', ipa: '/laɪˈbreərɪən/', syllables: ['li', 'brar', 'i', 'an'], pos: 'noun', meaning: '图书管理员', cefr: 'B1', example: 'The librarian never raised her voice.' },
      { text: 'sunrise', ipa: '/ˈsʌnraɪz/', syllables: ['sun', 'rise'], pos: 'noun', meaning: '日出', cefr: 'A2', example: 'The street was empty at sunrise.' },
      { text: 'bridge', ipa: '/brɪdʒ/', syllables: ['bridge'], pos: 'noun', meaning: '桥', cefr: 'A2', example: 'We met at the old bridge.' },
      { text: 'streetlight', ipa: '/ˈstriːtlaɪt/', syllables: ['street', 'light'], pos: 'noun', meaning: '路灯', cefr: 'B1', example: 'The streetlights came on early.' },
      { text: 'paint', ipa: '/peɪnt/', syllables: ['paint'], pos: 'verb', meaning: '把…涂成', cefr: 'A2', example: 'The lights painted the bridge orange.' },
      { text: 'noisy', ipa: '/ˈnɔɪzi/', syllables: ['nois', 'y'], pos: 'adjective', meaning: '吵闹的', cefr: 'A2', example: 'The city is too noisy at night.' },
      { text: 'persistent', ipa: '/pəˈsɪstənt/', syllables: ['per', 'sist', 'ent'], pos: 'adjective', meaning: '执着的；持续的', cefr: 'B2', example: 'A faint but persistent sound.' },
      { text: 'faint', ipa: '/feɪnt/', syllables: ['faint'], pos: 'adjective', meaning: '微弱的', cefr: 'B1', example: 'I heard a faint bell.' },
      { text: 'quietly', ipa: '/ˈkwaɪətli/', syllables: ['qui', 'et', 'ly'], pos: 'adverb', meaning: '安静地', cefr: 'A2', example: 'It lives quietly inside me.' },
      { text: 'cousin', ipa: '/ˈkʌzən/', syllables: ['cou', 'sin'], pos: 'noun', meaning: '堂/表兄妹', cefr: 'A2', example: 'My cousin lives abroad.' },
      { text: 'abroad', ipa: '/əˈbrɔːd/', syllables: ['a', 'broad'], pos: 'adverb', meaning: '在国外', cefr: 'B1', example: 'She moved abroad last year.' },
      { text: 'mark', ipa: '/mɑːk/', syllables: ['mark'], pos: 'verb', meaning: '标出', cefr: 'A2', example: 'The map marks the small things.' },
      { text: 'plain', ipa: '/pleɪn/', syllables: ['plain'], pos: 'adjective', meaning: '朴素的', cefr: 'B1', example: 'A plain scenery can become precious.' },
      { text: 'precious', ipa: '/ˈpreʃəs/', syllables: ['pre', 'cious'], pos: 'adjective', meaning: '珍贵的', cefr: 'B1', example: 'Old places become precious.' },
      { text: 'edge', ipa: '/edʒ/', syllables: ['edge'], pos: 'noun', meaning: '边缘', cefr: 'B1', example: 'The drawing is frayed at the edges.' },
      { text: 'official', ipa: '/əˈfɪʃəl/', syllables: ['of', 'fi', 'cial'], pos: 'adjective', meaning: '官方的', cefr: 'B1', example: 'It is on no official map.' },
      { text: 'distance', ipa: '/ˈdɪstəns/', syllables: ['dis', 'tance'], pos: 'noun', meaning: '距离', cefr: 'A2', example: 'Distance makes the place clearer.' },
      { text: 'distract', ipa: '/dɪˈstrækt/', syllables: ['dis', 'tract'], pos: 'verb', meaning: '使分心', cefr: 'B1', example: 'Nothing here distracts you.' },
      { text: 'grocer', ipa: '/ˈɡrəʊsə/', syllables: ['gro', 'cer'], pos: 'noun', meaning: '杂货店主', cefr: 'B1', example: 'The grocer knew everyone by name.' },
      { text: 'slip', ipa: '/slɪp/', syllables: ['slip'], pos: 'verb', meaning: '悄悄塞；溜走', cefr: 'B1', example: 'He slipped me an apple.' },
      { text: 'season', ipa: '/ˈsiːzən/', syllables: ['sea', 'son'], pos: 'noun', meaning: '季节', cefr: 'A1', example: 'Every season leaves a mark.' },
    ],
    grammar: [
      {
        pattern: 'N, which/who + clause, V ...',
        name: '非限定性定语从句',
        explain: '用 which / who 引导，前后加逗号，对名词作"补充说明"，去掉不影响主句意思。和限定性从句的区别：限定性从句没有逗号、不能省略、that 可用；非限定性必须有逗号、不能用 that。',
        examples: [
          { en: 'My hometown, which is tiny, has only one bookstore.', cn: '我家乡很小，只有一家书店。' },
          { en: 'The librarian, who never raised her voice, smiled at me.', cn: '那位从不提高嗓门的图书管理员对我笑了笑。' },
        ],
      },
      {
        pattern: 'The place where + clause',
        name: 'where 引导的关系状语',
        explain: 'Where 替换 in which / at which，引导关系从句，作地点状语。注意 where 之后必须是完整句（主谓齐全），如不完整说明应改用 which。',
        examples: [
          { en: 'The town where I grew up never made the news.', cn: '我长大的小镇从未上过新闻。' },
          { en: 'I miss the corner where the cat slept.', cn: '我想念猫咪睡觉的那个角落。' },
        ],
      },
      {
        pattern: 'On Sundays, when ..., S + V.',
        name: 'when 引导的非限定性时间从句',
        explain: 'when 可用作非限定性，对时间作补充说明。要与"every Sunday when..."（限定性）区分：前者强调那个特定时刻的氛围，后者强调"哪一个"。',
        examples: [
          { en: 'On Sundays, when the bells rang, we walked to the market.', cn: '每个周日，钟声响起时，我们去市场。' },
          { en: 'In summer, when nights were long, we sat on the bridge.', cn: '夏夜漫长时，我们坐在桥上。' },
        ],
      },
      {
        pattern: 'The + comparative, the + comparative.',
        name: 'the 比较级 ..., the 比较级 ...',
        explain: '"越...越..."。两个分句通常用逗号分隔，第一个是条件，第二个是结果。注意比较级形式要正确（更小的 → smaller，更大的 → bigger）。',
        examples: [
          { en: 'The smaller the place, the bigger the memories.', cn: '地方越小，记忆越大。' },
          { en: 'The longer I stay, the more I notice.', cn: '我待得越久，注意到的越多。' },
        ],
      },
      {
        pattern: 'Ving phrase, S + V.',
        name: '现在分词作伴随状语',
        explain: '同 L15 学过的分词作状语，但这里强调"伴随"或"地点动作背景"。注意主语一致原则。',
        examples: [
          { en: 'Walking through the city, I hear those old bells.', cn: '走在城市里，我听见那些老钟声。' },
          { en: 'Looking at the map, I remember everything.', cn: '看着这张地图，我什么都记得起来。' },
        ],
      },
      {
        pattern: 'No matter how + adj, S + V.',
        name: 'no matter how 让步从句',
        explain: '"不管多么..."。可与 however + adj 互换。后面接"主谓"完整句。',
        examples: [
          { en: 'A scenery, no matter how plain, can become precious.', cn: '风景再朴素也可能珍贵。' },
          { en: 'No matter how far I go, the bells follow me.', cn: '不管走多远，那钟声都跟着我。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 17 · What Makes a Good Friend
  // ============================================================
  {
    id: 17,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'What Makes a Good Friend',
      cn: '好友定义',
      slug: 'what-makes-a-good-friend',
    },
    goals: [
      '能用 what / how 引导的名词性从句作主语或宾语',
      '能讨论友谊、信任、忠诚等抽象概念',
      '能在写作中使用名词性从句替代笨重短语',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'What Makes a Good Friend', cn: '好友定义' },
        sentences: [
          {
            en: 'What makes a good friend is not how often they call you, but how reliably they show up when you actually need them.',
            ipa: '/wɒt meɪks ə ɡʊd frend ɪz nɒt haʊ ˈɒfən ðeɪ kɔːl juː, bʌt haʊ rɪˈlaɪəbli ðeɪ ʃəʊ ʌp wen juː ˈæktʃuəli niːd ðəm/',
            cn: '决定一个人是不是好朋友的，不是他多频繁地打电话，而是你真正需要时他多可靠地出现。',
          },
          {
            en: 'How a friendship begins is rarely how it ends.',
            ipa: '/haʊ ə ˈfrendʃɪp bɪˈɡɪnz ɪz ˈreəli haʊ ɪt endz/',
            cn: '一段友谊开始的样子，往往不是它结束时的样子。',
          },
          {
            en: 'In primary school, what we valued was someone who saved us a seat at lunch.',
            ipa: '/ɪn ˈpraɪməri skuːl, wɒt wi ˈvæljuːd wəz ˈsʌmwʌn huː seɪvd ʌs ə siːt æt lʌntʃ/',
            cn: '小学时，我们看重的是那个会在午饭时给我们留座的人。',
          },
          {
            en: 'Later, what we wanted was someone who listened without rushing to give advice.',
            ipa: '/ˈleɪtə, wɒt wi ˈwɒntɪd wəz ˈsʌmwʌn huː ˈlɪsənd wɪˈðaʊt ˈrʌʃɪŋ tu ɡɪv ədˈvaɪs/',
            cn: '后来，我们想要的是那个会听你说话，不急着给建议的人。',
          },
          {
            en: 'Trust, however, is what holds a friendship together over the years.',
            ipa: '/trʌst, haʊˈevə, ɪz wɒt həʊldz ə ˈfrendʃɪp təˈɡeðə ˈəʊvə ðə jɪəz/',
            cn: '不过真正能让友谊在岁月里维系的，是信任。',
          },
          {
            en: 'How loyalty shows itself is often quiet: keeping a secret, defending you when you are not in the room, choosing your call over a busy night.',
            ipa: '/haʊ ˈlɔɪəlti ʃəʊz ɪtˈself ɪz ˈɒfən ˈkwaɪət: ˈkiːpɪŋ ə ˈsiːkrət, dɪˈfendɪŋ juː wen juː ɑː nɒt ɪn ðə ruːm, ˈtʃuːzɪŋ jɔː kɔːl ˈəʊvə ə ˈbɪzi naɪt/',
            cn: '忠诚展现自己时往往悄无声息：保守一个秘密、在你不在场时为你辩护、在忙碌的夜晚也接你的电话。',
          },
          {
            en: 'A good friend, moreover, gives you space to grow without making you feel left behind.',
            ipa: '/ə ɡʊd frend, mɔːˈəʊvə, ɡɪvz juː speɪs tu ɡrəʊ wɪˈðaʊt ˈmeɪkɪŋ juː fiːl left bɪˈhaɪnd/',
            cn: '好朋友还会给你成长的空间，又不让你觉得自己被甩在身后。',
          },
          {
            en: 'What we forget, sometimes, is that friendship is also a daily practice, not a fixed status.',
            ipa: '/wɒt wi fəˈɡet, ˈsʌmtaɪmz, ɪz ðæt ˈfrendʃɪp ɪz ˈɔːlsəʊ ə ˈdeɪli ˈpræktɪs, nɒt ə fɪkst ˈsteɪtəs/',
            cn: '我们有时会忘记，友谊也是一种日常的练习，而不是一个固定的身份。',
          },
          {
            en: 'You return messages, you remember small details, and you choose, again and again, to stay.',
            ipa: '/juː rɪˈtɜːn ˈmesɪdʒɪz, juː rɪˈmembə smɔːl ˈdiːteɪlz, ænd juː tʃuːz, əˈɡen ænd əˈɡen, tu steɪ/',
            cn: '你回复消息、记住细节，并且一次又一次地选择留下。',
          },
          {
            en: 'In the end, what makes a friendship last is not luck; it is two people, both willing to keep showing up.',
            ipa: '/ɪn ði end, wɒt meɪks ə ˈfrendʃɪp lɑːst ɪz nɒt lʌk; ɪt ɪz tuː ˈpiːpəl, bəʊθ ˈwɪlɪŋ tu kiːp ˈʃəʊɪŋ ʌp/',
            cn: '说到底，让一段友谊延续的不是运气，而是两个人都愿意持续出现。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'The Friend Who Stayed Through Silence', cn: '在沉默里留下来的朋友' },
        sentences: [
          {
            en: 'Last winter, after a difficult exam, I went silent for almost two weeks.',
            ipa: '/lɑːst ˈwɪntə, ˈɑːftər ə ˈdɪfɪkəlt ɪɡˈzæm, aɪ went ˈsaɪlənt fər ˈɔːlməʊst tuː wiːks/',
            cn: '去年冬天，一场艰难的考试后，我几乎沉默了两个星期。',
          },
          {
            en: 'Most people sent one message, then stopped.',
            ipa: '/məʊst ˈpiːpəl sent wʌn ˈmesɪdʒ, ðen stɒpt/',
            cn: '大多数人发了一条消息，就停了。',
          },
          {
            en: 'One friend, however, kept sending small things — a meme, a song, a photo of her cat — without expecting a reply.',
            ipa: '/wʌn frend, haʊˈevə, kept ˈsendɪŋ smɔːl θɪŋz — ə miːm, ə sɒŋ, ə ˈfəʊtəʊ əv hə kæt — wɪˈðaʊt ɪkˈspektɪŋ ə rɪˈplaɪ/',
            cn: '但有一个朋友一直发些小东西——一张梗图、一首歌、一张她家猫的照片——并不指望我回复。',
          },
          {
            en: 'What surprised me was that her support never felt heavy.',
            ipa: '/wɒt səˈpraɪzd mi wəz ðæt hə səˈpɔːt ˈnevə felt ˈhevi/',
            cn: '让我惊讶的是，她的支持从未让我感到沉重。',
          },
          {
            en: 'When I finally answered, she wrote back as if no time had passed.',
            ipa: '/wen aɪ ˈfaɪnəli ˈɑːnsəd, ʃi rəʊt bæk æz ɪf nəʊ taɪm hæd pɑːst/',
            cn: '我终于回复时，她回信仿佛中间没有过过去多少时间。',
          },
          {
            en: 'Some friends, I learned, prove themselves not in big gestures but in patient quietness.',
            ipa: '/sʌm frendz, aɪ lɜːnd, pruːv ðəmˈselvz nɒt ɪn bɪɡ ˈdʒestʃəz bʌt ɪn ˈpeɪʃənt ˈkwaɪətnəs/',
            cn: '我懂得了，有些朋友不是用宏大的姿态证明自己，而是用耐心的安静。',
          },
          {
            en: 'And how she handled my silence taught me how I want to be there for others.',
            ipa: '/ænd haʊ ʃi ˈhændəld maɪ ˈsaɪləns tɔːt mi haʊ aɪ wɒnt tu bi ðeə fər ˈʌðəz/',
            cn: '她如何对待我的沉默，教会了我自己想如何陪伴他人。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Sophie and Mia walk home, talking about a difficult friend.',
        cn: 'Sophie 和 Mia 一起走回家，聊起一段难处的友谊。',
      },
      lines: [
        {
          speaker: 'Sophie',
          en: 'What I cannot understand is why she only contacts me when she needs something.',
          ipa: '/wɒt aɪ ˈkænɒt ˌʌndəˈstænd ɪz waɪ ʃi ˈəʊnli ˈkɒntækts mi wen ʃi niːdz ˈsʌmθɪŋ/',
          cn: '我搞不懂的是，为什么她只在需要什么时才联系我。',
        },
        {
          speaker: 'Mia',
          en: 'How a person treats you when they need nothing is the real test.',
          ipa: '/haʊ ə ˈpɜːsən triːts juː wen ðeɪ niːd ˈnʌθɪŋ ɪz ðə rɪəl test/',
          cn: '一个人在不需要你时怎么对待你，才是真正的考验。',
        },
        {
          speaker: 'Sophie',
          en: 'So I should set some quiet boundaries instead of hoping she changes.',
          ipa: '/səʊ aɪ ʃʊd set sʌm ˈkwaɪət ˈbaʊndriz ɪnˈsted əv ˈhəʊpɪŋ ʃi ˈtʃeɪndʒɪz/',
          cn: '所以我该悄悄设定一些边界，而不是指望她会改变。',
        },
        {
          speaker: 'Mia',
          en: 'Exactly. What you allow is what continues. Friendship still needs both sides showing up.',
          ipa: '/ɪɡˈzæktli. wɒt juː əˈlaʊ ɪz wɒt kənˈtɪnjuːz. ˈfrendʃɪp stɪl niːdz bəʊθ saɪdz ˈʃəʊɪŋ ʌp/',
          cn: '没错。你允许什么，就会继续什么。友谊还是需要双方都出现。',
        },
        {
          speaker: 'Sophie',
          en: 'It feels harsh to admit, but I think the friendship has quietly ended already.',
          ipa: '/ɪt fiːlz hɑːʃ tu ədˈmɪt, bʌt aɪ θɪŋk ðə ˈfrendʃɪp hæz ˈkwaɪətli ˈendɪd ɔːlˈredi/',
          cn: '承认这点很难受，但我想这段友谊其实已经悄悄结束了。',
        },
        {
          speaker: 'Mia',
          en: 'Some endings are quiet. That does not make them less real.',
          ipa: '/sʌm ˈendɪŋz ɑː ˈkwaɪət. ðæt dʌz nɒt meɪk ðəm les ˈriəl/',
          cn: '有些结束是无声的。这并不让它们少几分真实。',
        },
      ],
    },
    questions: [
      {
        q: {
          en: 'According to the main passage, what defines a good friend over time?',
          ipa: '/əˈkɔːdɪŋ tu ðə meɪn ˈpæsɪdʒ, wɒt dɪˈfaɪnz ə ɡʊd frend ˈəʊvə taɪm/',
          cn: '主篇认为，时间长河里好朋友的核心是什么？',
        },
        a: {
          en: 'Trust, reliability, and the daily choice to keep showing up.',
          ipa: '/trʌst, rɪˌlaɪəˈbɪlɪti, ænd ðə ˈdeɪli tʃɔɪs tu kiːp ˈʃəʊɪŋ ʌp/',
          cn: '信任、可靠，以及每天选择继续出现。',
        },
      },
      {
        q: {
          en: 'How does the companion writer describe her friend’s support?',
          ipa: '/haʊ dʌz ðə kəmˈpænjən ˈraɪtə dɪˈskraɪb hə frendz səˈpɔːt/',
          cn: '配篇作者如何描述朋友的支持？',
        },
        a: {
          en: 'Quiet, patient, and never heavy — small gestures without expecting a reply.',
          ipa: '/ˈkwaɪət, ˈpeɪʃənt, ænd ˈnevə ˈhevi — smɔːl ˈdʒestʃəz wɪˈðaʊt ɪkˈspektɪŋ ə rɪˈplaɪ/',
          cn: '安静、耐心、不沉重——细小的举动，不指望回复。',
        },
      },
      {
        q: {
          en: 'What does Mia mean by "what you allow is what continues"?',
          ipa: '/wɒt dʌz ˈmiːə miːn baɪ wɒt juː əˈlaʊ ɪz wɒt kənˈtɪnjuːz/',
          cn: 'Mia 说"你允许什么，就会继续什么"是什么意思？',
        },
        a: {
          en: 'If you tolerate one-sided behaviour, the friendship stays one-sided; setting boundaries shapes the relationship.',
          ipa: '/ɪf juː ˈtɒləreɪt wʌn ˈsaɪdɪd bɪˈheɪvjə, ðə ˈfrendʃɪp steɪz wʌn ˈsaɪdɪd; ˈsetɪŋ ˈbaʊndriz ʃeɪps ðə rɪˈleɪʃənʃɪp/',
          cn: '如果你容忍单方面的行为，友谊就会一直单方面；设定边界才能塑造关系。',
        },
      },
      {
        q: {
          en: 'Identify the noun clause: "What we forget is that friendship is a daily practice."',
          ipa: '/aɪˈdentɪfaɪ ðə naʊn klɔːz/',
          cn: '指出该句中的名词性从句。',
        },
        a: {
          en: '"What we forget" acts as the subject; "that friendship is a daily practice" acts as the complement after "is".',
          ipa: '/wɒt wi fəˈɡet ækts æz ðə ˈsʌbdʒɪkt; ðæt ˈfrendʃɪp ɪz ə ˈdeɪli ˈpræktɪs ækts æz ðə ˈkɒmplɪmənt ˈɑːftə ɪz/',
          cn: '"What we forget" 作主语，"that friendship is a daily practice" 作 is 后的补语。',
        },
      },
    ],
    vocabulary: [
      { text: 'trust', ipa: '/trʌst/', syllables: ['trust'], pos: 'noun', meaning: '信任', cefr: 'B1', example: 'Trust holds a friendship together.' },
      { text: 'trustworthy', ipa: '/ˈtrʌstwɜːði/', syllables: ['trust', 'wor', 'thy'], pos: 'adjective', meaning: '值得信任的', cefr: 'B2', example: 'A trustworthy friend keeps your secrets.' },
      { text: 'loyalty', ipa: '/ˈlɔɪəlti/', syllables: ['loy', 'al', 'ty'], pos: 'noun', meaning: '忠诚', cefr: 'B2', example: 'Loyalty often shows itself quietly.' },
      { text: 'loyal', ipa: '/ˈlɔɪəl/', syllables: ['loy', 'al'], pos: 'adjective', meaning: '忠诚的', cefr: 'B1', example: 'She is loyal to her friends.' },
      { text: 'support', ipa: '/səˈpɔːt/', syllables: ['sup', 'port'], pos: 'noun', meaning: '支持', cefr: 'B1', example: 'Her support never felt heavy.' },
      { text: 'reliable', ipa: '/rɪˈlaɪəbəl/', syllables: ['re', 'li', 'a', 'ble'], pos: 'adjective', meaning: '可靠的', cefr: 'B1', example: 'A reliable friend shows up when needed.' },
      { text: 'reliably', ipa: '/rɪˈlaɪəbli/', syllables: ['re', 'li', 'a', 'bly'], pos: 'adverb', meaning: '可靠地', cefr: 'B2', example: 'They reliably show up.' },
      { text: 'reliability', ipa: '/rɪˌlaɪəˈbɪlɪti/', syllables: ['re', 'li', 'a', 'bil', 'i', 'ty'], pos: 'noun', meaning: '可靠性', cefr: 'B2', example: 'Reliability matters in friendship.' },
      { text: 'defend', ipa: '/dɪˈfend/', syllables: ['de', 'fend'], pos: 'verb', meaning: '为…辩护', cefr: 'B1', example: 'She defended me when I was absent.' },
      { text: 'gesture', ipa: '/ˈdʒestʃə/', syllables: ['ges', 'ture'], pos: 'noun', meaning: '举动；姿态', cefr: 'B2', example: 'Small gestures matter most.' },
      { text: 'patient', ipa: '/ˈpeɪʃənt/', syllables: ['pa', 'tient'], pos: 'adjective', meaning: '有耐心的', cefr: 'B1', example: 'She was patient with my silence.' },
      { text: 'patience', ipa: '/ˈpeɪʃəns/', syllables: ['pa', 'tience'], pos: 'noun', meaning: '耐心', cefr: 'B1', example: 'Friendship needs patience.' },
      { text: 'silence', ipa: '/ˈsaɪləns/', syllables: ['si', 'lence'], pos: 'noun', meaning: '沉默', cefr: 'B1', example: 'My silence lasted two weeks.' },
      { text: 'silent', ipa: '/ˈsaɪlənt/', syllables: ['si', 'lent'], pos: 'adjective', meaning: '沉默的', cefr: 'B1', example: 'I went silent for a while.' },
      { text: 'reply', ipa: '/rɪˈplaɪ/', syllables: ['re', 'ply'], pos: 'noun', meaning: '回复', cefr: 'A2', example: 'She did not expect a reply.' },
      { text: 'message', ipa: '/ˈmesɪdʒ/', syllables: ['mes', 'sage'], pos: 'noun', meaning: '消息', cefr: 'A2', example: 'I returned her messages.' },
      { text: 'practice', ipa: '/ˈpræktɪs/', syllables: ['prac', 'tice'], pos: 'noun', meaning: '实践', cefr: 'B1', example: 'Friendship is a daily practice.' },
      { text: 'status', ipa: '/ˈsteɪtəs/', syllables: ['sta', 'tus'], pos: 'noun', meaning: '身份；状态', cefr: 'B2', example: 'It is a practice, not a status.' },
      { text: 'allow', ipa: '/əˈlaʊ/', syllables: ['al', 'low'], pos: 'verb', meaning: '允许', cefr: 'A2', example: 'What you allow continues.' },
      { text: 'boundary', ipa: '/ˈbaʊndri/', syllables: ['bound', 'a', 'ry'], pos: 'noun', meaning: '边界', cefr: 'B2', example: 'Set quiet boundaries.' },
      { text: 'tolerate', ipa: '/ˈtɒləreɪt/', syllables: ['tol', 'er', 'ate'], pos: 'verb', meaning: '容忍', cefr: 'B2', example: 'I will not tolerate that anymore.' },
      { text: 'rush', ipa: '/rʌʃ/', syllables: ['rush'], pos: 'verb', meaning: '匆忙；赶', cefr: 'A2', example: 'A good listener does not rush to advise.' },
      { text: 'ending', ipa: '/ˈendɪŋ/', syllables: ['end', 'ing'], pos: 'noun', meaning: '结束', cefr: 'B1', example: 'Some endings are quiet.' },
      { text: 'harsh', ipa: '/hɑːʃ/', syllables: ['harsh'], pos: 'adjective', meaning: '严厉的；难受的', cefr: 'B2', example: 'It feels harsh to admit.' },
      { text: 'detail', ipa: '/ˈdiːteɪl/', syllables: ['de', 'tail'], pos: 'noun', meaning: '细节', cefr: 'A2', example: 'You remember small details.' },
      { text: 'continue', ipa: '/kənˈtɪnjuː/', syllables: ['con', 'tin', 'ue'], pos: 'verb', meaning: '继续', cefr: 'A2', example: 'What you allow continues.' },
      { text: 'meme', ipa: '/miːm/', syllables: ['meme'], pos: 'noun', meaning: '梗图', cefr: 'B2', example: 'She sent me a meme every morning.' },
    ],
    grammar: [
      {
        pattern: 'What + clause + is/are + ...',
        name: 'what 引导的名词性从句作主语',
        explain: 'What 引导的从句整体作主语，可替代 "the thing(s) that ..."。注意主谓一致：What 引导的主语从句，谓语动词单数（即使从句内有复数）。',
        examples: [
          { en: 'What we valued was a seat at lunch.', cn: '我们看重的是午饭时的一个座位。' },
          { en: 'What surprised me was her patience.', cn: '让我惊讶的是她的耐心。' },
        ],
      },
      {
        pattern: 'How + clause + is/are + ...',
        name: 'how 引导的名词性从句',
        explain: 'How 引导从句作主语或宾语，意为"…的方式"。常与"what"对比：what 强调"什么内容"，how 强调"以什么方式"。',
        examples: [
          { en: 'How loyalty shows itself is often quiet.', cn: '忠诚展现的方式常常是安静的。' },
          { en: 'How she handled it taught me something.', cn: '她处理这件事的方式让我学到了什么。' },
        ],
      },
      {
        pattern: 'S + V + that + clause',
        name: 'that 引导的名词性宾语从句',
        explain: 'that 引导宾语从句，that 在口语中可省略。注意 that 不可以省略的情况：作主语从句、并列两个 that 从句的第二个、that 离动词较远时。',
        examples: [
          { en: 'I think (that) the friendship has ended.', cn: '我认为这段友谊已经结束。' },
          { en: 'I learned that some friends prove themselves quietly.', cn: '我懂得了有些朋友是悄悄证明自己的。' },
        ],
      },
      {
        pattern: 'not A but B',
        name: 'not ... but ... 对比结构',
        explain: '"不是 A 而是 B"，强调对照。两侧结构应保持平行（名词对名词、动词短语对动词短语）。',
        examples: [
          { en: 'It is not how often, but how reliably.', cn: '不是多频繁，而是多可靠。' },
          { en: 'Not in big gestures, but in patient quietness.', cn: '不是宏大的姿态，而是耐心的安静。' },
        ],
      },
      {
        pattern: 'as if + past simple',
        name: 'as if 虚拟语气',
        explain: '"as if + 过去式"表示与现在事实相反的"仿佛..."。如表示与过去事实相反则用过去完成式 (as if + had done)。',
        examples: [
          { en: 'She wrote back as if no time had passed.', cn: '她回信仿佛中间没过过多少时间。' },
          { en: 'He spoke as if he knew everything.', cn: '他说话仿佛什么都知道。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 18 · A Promise You Should Keep
  // ============================================================
  {
    id: 18,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'A Promise You Should Keep',
      cn: '承诺与守信',
      slug: 'a-promise-you-should-keep',
    },
    goals: [
      '能用 must / have to / should / ought to 等情态动词表达义务',
      '能讨论承诺、责任与诚信',
      '能区分 must / have to / should 在语气上的差别',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'A Promise You Should Keep', cn: '承诺与守信' },
        sentences: [
          {
            en: 'A promise, large or small, must be made carefully, because once spoken it begins to shape what people expect of you.',
            ipa: '/ə ˈprɒmɪs, lɑːdʒ ɔː smɔːl, mʌst bi meɪd ˈkeəfəli, bɪˈkɒz wʌns ˈspəʊkən ɪt bɪˈɡɪnz tu ʃeɪp wɒt ˈpiːpəl ɪkˈspekt əv juː/',
            cn: '一个承诺，无论大小，都必须慎重作出，因为一旦说出口，它就开始塑造别人对你的期待。',
          },
          {
            en: 'You should not promise what you are not sure you can deliver.',
            ipa: '/juː ʃʊd nɒt ˈprɒmɪs wɒt juː ɑː nɒt ʃɔː juː kæn dɪˈlɪvə/',
            cn: '你不该承诺自己并不确定能兑现的事。',
          },
          {
            en: 'It is tempting, of course, to say "I will" just to make someone feel better in the moment.',
            ipa: '/ɪt ɪz ˈtemptɪŋ, əv kɔːs, tu seɪ aɪ wɪl dʒʌst tu meɪk ˈsʌmwʌn fiːl ˈbetər ɪn ðə ˈməʊmənt/',
            cn: '当然，仅仅为了让人当下感觉好一点，说一句"我会的"是很有诱惑的。',
          },
          {
            en: 'However, an unkept promise leaves a quiet mark, and over time those marks add up to a name people no longer trust.',
            ipa: '/haʊˈevə, ən ʌnˈkept ˈprɒmɪs liːvz ə ˈkwaɪət mɑːk, ænd ˈəʊvə taɪm ðəʊz mɑːks æd ʌp tu ə neɪm ˈpiːpəl nəʊ ˈlɒŋɡə trʌst/',
            cn: '然而一个没兑现的承诺会留下安静的痕迹，时间一久，这些痕迹会累积成一个不再被信任的名字。',
          },
          {
            en: 'You ought to think carefully before you commit, especially to things involving time and other people’s plans.',
            ipa: '/juː ɔːt tu θɪŋk ˈkeəfəli bɪˈfɔː juː kəˈmɪt, ɪˈspeʃəli tu θɪŋz ɪnˈvɒlvɪŋ taɪm ænd ˈʌðə ˈpiːpəlz plænz/',
            cn: '你应该在做出承诺前认真考虑，尤其是涉及时间和别人计划的事。',
          },
          {
            en: 'If something changes, you have to communicate early; people can usually accept a change, but not silence.',
            ipa: '/ɪf ˈsʌmθɪŋ ˈtʃeɪndʒɪz, juː hæv tu kəˈmjuːnɪkeɪt ˈɜːli; ˈpiːpəl kæn ˈjuːʒəli əkˈsept ə tʃeɪndʒ, bʌt nɒt ˈsaɪləns/',
            cn: '如果情况有变，你必须尽早沟通；人们通常能接受改变，但接受不了沉默。',
          },
          {
            en: 'Integrity is built quietly, in the small spaces where no one would notice if you simply failed to show up.',
            ipa: '/ɪnˈteɡrəti ɪz bɪlt ˈkwaɪətli, ɪn ðə smɔːl ˈspeɪsɪz weə nəʊ wʌn wʊd ˈnəʊtɪs ɪf juː ˈsɪmpli feɪld tu ʃəʊ ʌp/',
            cn: '诚信是在那些没人会注意到你缺席的小空间里，悄悄被建立起来的。',
          },
          {
            en: 'You need not promise grand things; what matters more is the quiet reliability of small commitments fulfilled.',
            ipa: '/juː niːd nɒt ˈprɒmɪs ɡrænd θɪŋz; wɒt ˈmætəz mɔː ɪz ðə ˈkwaɪət rɪˌlaɪəˈbɪlɪti əv smɔːl kəˈmɪtmənts fʊlˈfɪld/',
            cn: '你不必许下宏大的承诺，更重要的是小承诺被兑现时那份安静的可靠。',
          },
          {
            en: 'In the end, a promise kept is a small loyalty paid to a future version of yourself.',
            ipa: '/ɪn ði end, ə ˈprɒmɪs kept ɪz ə smɔːl ˈlɔɪəlti peɪd tu ə ˈfjuːtʃə ˈvɜːʃən əv jɔːˈself/',
            cn: '说到底，被兑现的承诺，是你向未来那个自己付出的小忠诚。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'The Promise I Almost Broke', cn: '我差点没守住的承诺' },
        sentences: [
          {
            en: 'Last spring, I promised my grandmother that I would visit her every Saturday.',
            ipa: '/lɑːst sprɪŋ, aɪ ˈprɒmɪst maɪ ˈɡrænmʌðə ðæt aɪ wʊd ˈvɪzɪt hə ˈevri ˈsætədeɪ/',
            cn: '去年春天，我答应奶奶每个周六都去看她。',
          },
          {
            en: 'For two months, I kept the promise easily.',
            ipa: '/fə tuː mʌnθs, aɪ kept ðə ˈprɒmɪs ˈiːzəli/',
            cn: '前两个月，我轻松守住了诺言。',
          },
          {
            en: 'Then exams arrived, and I started to think I had to skip just one Saturday.',
            ipa: '/ðen ɪɡˈzæmz əˈraɪvd, ænd aɪ ˈstɑːtɪd tu θɪŋk aɪ hæd tu skɪp dʒʌst wʌn ˈsætədeɪ/',
            cn: '后来考试来了，我开始觉得自己不得不只跳过一个周六。',
          },
          {
            en: 'One Saturday, however, can quietly turn into three.',
            ipa: '/wʌn ˈsætədeɪ, haʊˈevə, kæn ˈkwaɪətli tɜːn ˈɪntu θriː/',
            cn: '不过，一个周六会悄悄变成三个。',
          },
          {
            en: 'My grandmother never complained; she just said the apples on her windowsill kept waiting.',
            ipa: '/maɪ ˈɡrænmʌðə ˈnevə kəmˈpleɪnd; ʃi dʒʌst sed ði ˈæpəlz ɒn hə ˈwɪndəʊsɪl kept ˈweɪtɪŋ/',
            cn: '奶奶从不抱怨，只说她窗台上那些苹果一直在等我。',
          },
          {
            en: 'That sentence, simple as it was, made me feel ashamed of my own excuses.',
            ipa: '/ðæt ˈsentəns, ˈsɪmpəl æz ɪt wəz, meɪd mi fiːl əˈʃeɪmd əv maɪ əʊn ɪkˈskjuːsɪz/',
            cn: '那句话虽然简单，却让我为自己的借口感到惭愧。',
          },
          {
            en: 'I went the next Saturday, and the one after that, and slowly the rhythm came back.',
            ipa: '/aɪ went ðə nekst ˈsætədeɪ, ænd ðə wʌn ˈɑːftə ðæt, ænd ˈsləʊli ðə ˈrɪðəm keɪm bæk/',
            cn: '我下个周六去了，之后那个也去了，节奏慢慢回来了。',
          },
          {
            en: 'A promise, I learned, is not just made once; it has to be renewed quietly, week after week.',
            ipa: '/ə ˈprɒmɪs, aɪ lɜːnd, ɪz nɒt dʒʌst meɪd wʌns; ɪt hæz tu bi rɪˈnjuːd ˈkwaɪətli, wiːk ˈɑːftə wiːk/',
            cn: '我懂得了，承诺不是一次说出口就完事，它必须在每个星期被悄悄续约。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Tom and Sophie discuss whether to commit to a long group project.',
        cn: 'Tom 和 Sophie 讨论是否要承诺加入一个长期小组项目。',
      },
      lines: [
        {
          speaker: 'Tom',
          en: 'They want a yes today, but I think I should sleep on it first.',
          ipa: '/ðeɪ wɒnt ə jes təˈdeɪ, bʌt aɪ θɪŋk aɪ ʃʊd sliːp ɒn ɪt fɜːst/',
          cn: '他们今天就想要答复，但我觉得我应该先过一晚再说。',
        },
        {
          speaker: 'Sophie',
          en: 'You ought to. A six-month commitment is not the kind of promise you make in five minutes.',
          ipa: '/juː ɔːt tu. ə sɪks mʌnθ kəˈmɪtmənt ɪz nɒt ðə kaɪnd əv ˈprɒmɪs juː meɪk ɪn faɪv ˈmɪnɪts/',
          cn: '你应该这样。半年的投入不是五分钟就该决定的承诺。',
        },
        {
          speaker: 'Tom',
          en: 'If I say yes, I have to actually attend every meeting, not skip when life gets busy.',
          ipa: '/ɪf aɪ seɪ jes, aɪ hæv tu ˈæktʃuəli əˈtend ˈevri ˈmiːtɪŋ, nɒt skɪp wen laɪf ɡets ˈbɪzi/',
          cn: '如果我答应了，就必须真的每次会都到，不能忙了就缺席。',
        },
        {
          speaker: 'Sophie',
          en: 'Exactly. You must not over-promise. A clean "no" beats a half-kept "yes".',
          ipa: '/ɪɡˈzæktli. juː mʌst nɒt ˈəʊvə ˈprɒmɪs. ə kliːn nəʊ biːts ə hɑːf kept jes/',
          cn: '没错。不能超额承诺。一个干脆的"不"，胜过一个只兑现一半的"好"。',
        },
        {
          speaker: 'Tom',
          en: 'I will tell them tomorrow, after I check my schedule honestly.',
          ipa: '/aɪ wɪl tel ðəm təˈmɒrəʊ, ˈɑːftər aɪ tʃek maɪ ˈʃedjuːl ˈɒnɪstli/',
          cn: '我明天告诉他们，先诚实地核对一下我的日程。',
        },
      ],
    },
    questions: [
      {
        q: {
          en: 'Why does the writer say silence is worse than a change?',
          ipa: '/waɪ dʌz ðə ˈraɪtə seɪ ˈsaɪləns ɪz wɜːs ðæn ə tʃeɪndʒ/',
          cn: '作者为何说沉默比改变更糟？',
        },
        a: {
          en: 'People can usually accept that plans change, but unexplained silence damages trust.',
          ipa: '/ˈpiːpəl kæn ˈjuːʒəli əkˈsept ðæt plænz tʃeɪndʒ, bʌt ʌnɪkˈspleɪnd ˈsaɪləns ˈdæmɪdʒɪz trʌst/',
          cn: '人们通常能接受计划改变，但无解释的沉默会损害信任。',
        },
      },
      {
        q: {
          en: 'In the companion piece, what does the grandmother’s reply about apples imply?',
          ipa: '/ɪn ðə kəmˈpænjən piːs, wɒt dʌz ðə ˈɡrænmʌðəz rɪˈplaɪ əˈbaʊt ˈæpəlz ɪmˈplaɪ/',
          cn: '配篇里，奶奶关于苹果的回应暗示了什么？',
        },
        a: {
          en: 'A gentle reminder of disappointment without complaint — the writer’s absence had been noticed.',
          ipa: '/ə ˈdʒentəl rɪˈmaɪndər əv ˌdɪsəˈpɔɪntmənt wɪˈðaʊt kəmˈpleɪnt — ðə ˈraɪtəz ˈæbsəns hæd biːn ˈnəʊtɪst/',
          cn: '一种温和的、不抱怨的失望提醒——作者的缺席被注意到了。',
        },
      },
      {
        q: {
          en: 'According to Sophie, why is "a clean no" better than "a half-kept yes"?',
          ipa: '/əˈkɔːdɪŋ tu ˈsəʊfi, waɪ ɪz ə kliːn nəʊ ˈbetə ðæn ə hɑːf kept jes/',
          cn: 'Sophie 为何认为"干脆的不"胜过"一半兑现的好"？',
        },
        a: {
          en: 'Because half-kept promises destroy trust over time, while an honest no respects everyone’s plans.',
          ipa: '/bɪˈkɒz hɑːf kept ˈprɒmɪsɪz dɪˈstrɔɪ trʌst ˈəʊvə taɪm, waɪl ən ˈɒnɪst nəʊ rɪˈspekts ˈevriwʌnz plænz/',
          cn: '因为半兑现的承诺会逐渐摧毁信任，而诚实的拒绝尊重所有人的安排。',
        },
      },
      {
        q: {
          en: 'Distinguish "must not" and "need not" using examples from the passage.',
          ipa: '/dɪˈstɪŋɡwɪʃ mʌst nɒt ænd niːd nɒt ˈjuːzɪŋ ɪɡˈzɑːmpəlz frɒm ðə ˈpæsɪdʒ/',
          cn: '用文中例子区分 must not 与 need not。',
        },
        a: {
          en: '"Must not" forbids ("you must not over-promise"); "need not" removes obligation ("you need not promise grand things").',
          ipa: '/mʌst nɒt fəˈbɪdz; niːd nɒt rɪˈmuːvz ˌɒblɪˈɡeɪʃən/',
          cn: '"must not" 表禁止；"need not" 表"无须"。',
        },
      },
    ],
    vocabulary: [
      { text: 'promise', ipa: '/ˈprɒmɪs/', syllables: ['prom', 'ise'], pos: 'verb', meaning: '承诺', cefr: 'A2', example: 'I promised to visit her.' },
      { text: 'commit', ipa: '/kəˈmɪt/', syllables: ['com', 'mit'], pos: 'verb', meaning: '承诺；投入', cefr: 'B2', example: 'Think before you commit.' },
      { text: 'commitment', ipa: '/kəˈmɪtmənt/', syllables: ['com', 'mit', 'ment'], pos: 'noun', meaning: '承诺；投入', cefr: 'B2', example: 'A six-month commitment is serious.' },
      { text: 'integrity', ipa: '/ɪnˈteɡrəti/', syllables: ['in', 'teg', 'ri', 'ty'], pos: 'noun', meaning: '正直；诚信', cefr: 'B2', example: 'Integrity is built in small spaces.' },
      { text: 'deliver', ipa: '/dɪˈlɪvə/', syllables: ['de', 'liv', 'er'], pos: 'verb', meaning: '兑现；交付', cefr: 'B1', example: 'Promise only what you can deliver.' },
      { text: 'expect', ipa: '/ɪkˈspekt/', syllables: ['ex', 'pect'], pos: 'verb', meaning: '期待', cefr: 'A2', example: 'A promise shapes what people expect.' },
      { text: 'tempting', ipa: '/ˈtemptɪŋ/', syllables: ['tempt', 'ing'], pos: 'adjective', meaning: '诱人的', cefr: 'B2', example: 'It is tempting to say yes.' },
      { text: 'unkept', ipa: '/ʌnˈkept/', syllables: ['un', 'kept'], pos: 'adjective', meaning: '未兑现的', cefr: 'B2', example: 'An unkept promise leaves a mark.' },
      { text: 'damage', ipa: '/ˈdæmɪdʒ/', syllables: ['dam', 'age'], pos: 'verb', meaning: '损害', cefr: 'B1', example: 'Silence damages trust.' },
      { text: 'communicate', ipa: '/kəˈmjuːnɪkeɪt/', syllables: ['com', 'mu', 'ni', 'cate'], pos: 'verb', meaning: '沟通', cefr: 'B1', example: 'Communicate early if plans change.' },
      { text: 'fulfil', ipa: '/fʊlˈfɪl/', syllables: ['ful', 'fil'], pos: 'verb', meaning: '履行', cefr: 'B2', example: 'Small commitments must be fulfilled.' },
      { text: 'grand', ipa: '/ɡrænd/', syllables: ['grand'], pos: 'adjective', meaning: '宏大的', cefr: 'B1', example: 'You need not promise grand things.' },
      { text: 'reliability', ipa: '/rɪˌlaɪəˈbɪlɪti/', syllables: ['re', 'li', 'a', 'bil', 'i', 'ty'], pos: 'noun', meaning: '可靠性', cefr: 'B2', example: 'Quiet reliability matters most.' },
      { text: 'arrive', ipa: '/əˈraɪv/', syllables: ['ar', 'rive'], pos: 'verb', meaning: '到来', cefr: 'A1', example: 'Then exams arrived.' },
      { text: 'skip', ipa: '/skɪp/', syllables: ['skip'], pos: 'verb', meaning: '跳过；缺席', cefr: 'B1', example: 'I had to skip one Saturday.' },
      { text: 'complain', ipa: '/kəmˈpleɪn/', syllables: ['com', 'plain'], pos: 'verb', meaning: '抱怨', cefr: 'B1', example: 'She never complained.' },
      { text: 'windowsill', ipa: '/ˈwɪndəʊsɪl/', syllables: ['win', 'dow', 'sill'], pos: 'noun', meaning: '窗台', cefr: 'B2', example: 'The apples on her windowsill kept waiting.' },
      { text: 'ashamed', ipa: '/əˈʃeɪmd/', syllables: ['a', 'shamed'], pos: 'adjective', meaning: '惭愧的', cefr: 'B1', example: 'I felt ashamed of my excuses.' },
      { text: 'excuse', ipa: '/ɪkˈskjuːs/', syllables: ['ex', 'cuse'], pos: 'noun', meaning: '借口', cefr: 'B1', example: 'My own excuses sounded weak.' },
      { text: 'renew', ipa: '/rɪˈnjuː/', syllables: ['re', 'new'], pos: 'verb', meaning: '更新；续约', cefr: 'B2', example: 'A promise has to be renewed.' },
      { text: 'rhythm', ipa: '/ˈrɪðəm/', syllables: ['rhy', 'thm'], pos: 'noun', meaning: '节奏', cefr: 'B1', example: 'The rhythm came back.' },
      { text: 'beat', ipa: '/biːt/', syllables: ['beat'], pos: 'verb', meaning: '胜过', cefr: 'B1', example: 'A clean no beats a half-kept yes.' },
      { text: 'attend', ipa: '/əˈtend/', syllables: ['at', 'tend'], pos: 'verb', meaning: '出席', cefr: 'B1', example: 'You have to attend every meeting.' },
      { text: 'schedule', ipa: '/ˈʃedjuːl/', syllables: ['sched', 'ule'], pos: 'noun', meaning: '日程', cefr: 'B1', example: 'Check your schedule first.' },
      { text: 'honestly', ipa: '/ˈɒnɪstli/', syllables: ['hon', 'est', 'ly'], pos: 'adverb', meaning: '诚实地', cefr: 'B1', example: 'Answer honestly.' },
      { text: 'sleep on', ipa: '/sliːp ɒn/', pos: 'phrase', meaning: '考虑一晚再决定', cefr: 'B2', example: 'I will sleep on it.' },
      { text: 'over-promise', ipa: '/ˈəʊvə ˈprɒmɪs/', syllables: ['o', 'ver', 'prom', 'ise'], pos: 'verb', meaning: '过度承诺', cefr: 'B2', example: 'Do not over-promise.' },
    ],
    grammar: [
      {
        pattern: 'must / must not + V',
        name: 'must 表强烈义务/禁止',
        explain: 'must 表"必须"，语气来自说话人内在判断；must not 表"绝不可"。must 不能用过去式 (musted)，过去式义务用 had to。',
        examples: [
          { en: 'A promise must be made carefully.', cn: '承诺必须慎重作出。' },
          { en: 'You must not over-promise.', cn: '你不能过度承诺。' },
        ],
      },
      {
        pattern: 'have to / had to + V',
        name: 'have to 表外部义务',
        explain: 'have to 强调来自外部 (规则/形势) 的义务，可有过去式 had to。否定 don’t have to ＝"无须"，与 must not (禁止) 完全不同。',
        examples: [
          { en: 'You have to communicate early.', cn: '你必须尽早沟通。' },
          { en: 'I had to skip one Saturday.', cn: '我不得不跳过一个周六。' },
        ],
      },
      {
        pattern: 'should / ought to + V',
        name: 'should / ought to 建议',
        explain: '语气比 must 弱，表"应该、最好"。should 更常见，ought to 偏正式且常带道德义务感。否定：should not / ought not to。',
        examples: [
          { en: 'You should not promise what you cannot deliver.', cn: '不该承诺无法兑现的事。' },
          { en: 'You ought to think carefully.', cn: '你应该想清楚。' },
        ],
      },
      {
        pattern: 'need not / don’t need to + V',
        name: 'need 的两种用法',
        explain: 'need 既可作情态动词 (need not + V，仅用于否定/疑问) 也可作普通动词 (don’t need to)。两者意思相同：无须。',
        examples: [
          { en: 'You need not promise grand things.', cn: '你无须许下宏大承诺。' },
          { en: 'You don’t need to apologize for being honest.', cn: '诚实无需道歉。' },
        ],
      },
      {
        pattern: 'be built / be made + by/in/on...',
        name: '被动语态作描述',
        explain: '被动语态 (is built / was made) 用于强调动作承受者；后面加 by 表行为者，加 in/on/at + N 表方式或地点。',
        examples: [
          { en: 'Integrity is built quietly.', cn: '诚信是悄悄建立起来的。' },
          { en: 'A promise is renewed week after week.', cn: '承诺是一周又一周续约的。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 19 · Things That Could Have Been
  // ============================================================
  {
    id: 19,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'Things That Could Have Been',
      cn: '那些"本可以"',
      slug: 'things-that-could-have-been',
    },
    goals: [
      '能用 could have / might have / should have done 表达对过去的推测与遗憾',
      '能讨论"另一个版本"的人生与选择',
      '能区分情态动词完成式的不同含义',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Things That Could Have Been', cn: '那些"本可以"' },
        sentences: [
          {
            en: 'Everyone, at some point, looks back and thinks about the things that could have been.',
            ipa: '/ˈevriwʌn, æt sʌm pɔɪnt, lʊks bæk ænd θɪŋks əˈbaʊt ðə θɪŋz ðæt kʊd hæv biːn/',
            cn: '每个人都会在某一时刻回望，想着那些"本可以"。',
          },
          {
            en: 'I might have stayed in my hometown if my father had not been transferred.',
            ipa: '/aɪ maɪt hæv steɪd ɪn maɪ ˈhəʊmtaʊn ɪf maɪ ˈfɑːðə hæd nɒt biːn ˈtrænsfɜːd/',
            cn: '如果父亲没有被调动，我可能会留在家乡。',
          },
          {
            en: 'I could have studied music seriously; I had the time and a teacher willing to teach me for free.',
            ipa: '/aɪ kʊd hæv ˈstʌdɪd ˈmjuːzɪk ˈsɪərɪəsli; aɪ hæd ðə taɪm ænd ə ˈtiːtʃə ˈwɪlɪŋ tu tiːtʃ mi fə friː/',
            cn: '我本可以认真学音乐——我有时间，也有一位愿意免费教我的老师。',
          },
          {
            en: 'I should have spoken to my grandfather more, when I had the chance.',
            ipa: '/aɪ ʃʊd hæv ˈspəʊkən tu maɪ ˈɡrænfɑːðə mɔː, wen aɪ hæd ðə tʃɑːns/',
            cn: '我本该在还有机会时和外公多说几句话。',
          },
          {
            en: 'And yet, the alternative life is always cleaner in memory than it would have been in practice.',
            ipa: '/ænd jet, ði ɔːlˈtɜːnətɪv laɪf ɪz ˈɔːlweɪz ˈkliːnə ɪn ˈmemri ðæn ɪt wʊd hæv biːn ɪn ˈpræktɪs/',
            cn: '然而，那条没走的路，在记忆里永远比真实走过时更干净。',
          },
          {
            en: 'If I had stayed, I might have missed the friends I now cannot imagine my life without.',
            ipa: '/ɪf aɪ hæd steɪd, aɪ maɪt hæv mɪst ðə frendz aɪ naʊ ˈkænɒt ɪˈmædʒɪn maɪ laɪf wɪˈðaʊt/',
            cn: '如果我留在了家乡，我可能会错过那些如今无法想象生活里没有他们的朋友。',
          },
          {
            en: 'Regret, then, is not always evidence that the past was wrong; sometimes it just shows that we are paying attention.',
            ipa: '/rɪˈɡret, ðen, ɪz nɒt ˈɔːlweɪz ˈevɪdəns ðæt ðə pɑːst wəz rɒŋ; ˈsʌmtaɪmz ɪt dʒʌst ʃəʊz ðæt wi ɑː ˈpeɪɪŋ əˈtenʃən/',
            cn: '所以遗憾未必是"过去错了"的证据，它有时只是说明我们在用心。',
          },
          {
            en: 'You can hold both at once: gratitude for what happened, and a quiet wonder about what did not.',
            ipa: '/juː kæn həʊld bəʊθ æt wʌns: ˈɡrætɪtjuːd fə wɒt ˈhæpənd, ænd ə ˈkwaɪət ˈwʌndə əˈbaʊt wɒt dɪd nɒt/',
            cn: '你可以同时怀着两种心情：对发生的感激，对未发生的安静好奇。',
          },
          {
            en: 'A version of you, in another timeline, may be doing fine; the version of you here is the one that needs your attention.',
            ipa: '/ə ˈvɜːʃən əv juː, ɪn əˈnʌðə ˈtaɪmlaɪn, meɪ bi ˈduːɪŋ faɪn; ðə ˈvɜːʃən əv juː hɪə ɪz ðə wʌn ðæt niːdz jɔːr əˈtenʃən/',
            cn: '某条时间线里另一个版本的你也许过得不错，但此刻这个版本的你才是最需要你关心的。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Possibility Returned', cn: '一个被退还的可能' },
        sentences: [
          {
            en: 'Three years ago, I was offered a place at a summer programme abroad.',
            ipa: '/θriː jɪəz əˈɡəʊ, aɪ wəz ˈɒfəd ə pleɪs æt ə ˈsʌmə ˈprəʊɡræm əˈbrɔːd/',
            cn: '三年前，我拿到了一个海外暑期项目的录取。',
          },
          {
            en: 'I turned it down because the timing felt wrong.',
            ipa: '/aɪ tɜːnd ɪt daʊn bɪˈkɒz ðə ˈtaɪmɪŋ felt rɒŋ/',
            cn: '我拒绝了，因为感觉时机不对。',
          },
          {
            en: 'For a while, I told myself it had been a mistake; I might have grown faster, met more interesting people.',
            ipa: '/fər ə waɪl, aɪ təʊld maɪˈself ɪt hæd biːn ə mɪˈsteɪk; aɪ maɪt hæv ɡrəʊn ˈfɑːstə, met mɔːr ˈɪntrəstɪŋ ˈpiːpəl/',
            cn: '有一段时间，我告诉自己那是个错误：我本可以成长更快，认识更有趣的人。',
          },
          {
            en: 'Last summer, however, the same programme reopened applications.',
            ipa: '/lɑːst ˈsʌmə, haʊˈevə, ðə seɪm ˈprəʊɡræm riːˈəʊpənd ˌæplɪˈkeɪʃənz/',
            cn: '不过去年夏天，同一个项目再次开放了申请。',
          },
          {
            en: 'I applied, was accepted, and went.',
            ipa: '/aɪ əˈplaɪd, wəz əkˈseptɪd, ænd went/',
            cn: '我申请、被录取，然后去了。',
          },
          {
            en: 'It taught me that some doors are not closed forever; they simply wait for us to be ready.',
            ipa: '/ɪt tɔːt mi ðæt sʌm dɔːz ɑː nɒt kləʊzd fəˈrevə; ðeɪ ˈsɪmpli weɪt fər ʌs tu bi ˈredi/',
            cn: '它教会我，有些门并未永远关闭，它们只是在等我们准备好。',
          },
          {
            en: 'Not every "could have" is gone; some are simply not yet.',
            ipa: '/nɒt ˈevri kʊd hæv ɪz ɡɒn; sʌm ɑː ˈsɪmpli nɒt jet/',
            cn: '不是每一个"本可以"都已永远过去，有些只是"还没"。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Alex and Sophie talk after seeing an old classmate’s success online.',
        cn: 'Alex 和 Sophie 在网上看到老同学的成就后聊起来。',
      },
      lines: [
        {
          speaker: 'Alex',
          en: 'I keep thinking I should have applied with him three years ago.',
          ipa: '/aɪ kiːp ˈθɪŋkɪŋ aɪ ʃʊd hæv əˈplaɪd wɪð hɪm θriː jɪəz əˈɡəʊ/',
          cn: '我一直在想，三年前我本该和他一起申请的。',
        },
        {
          speaker: 'Sophie',
          en: 'Maybe. But you also met your team at the local lab, which would not have happened if you had left.',
          ipa: '/ˈmeɪbi. bʌt juː ˈɔːlsəʊ met jɔː tiːm æt ðə ˈləʊkəl læb, wɪtʃ wʊd nɒt hæv ˈhæpənd ɪf juː hæd left/',
          cn: '也许吧。但你也是在本地实验室认识团队的——如果你走了，那也不会发生。',
        },
        {
          speaker: 'Alex',
          en: 'True. I might have been more visible online, but possibly less rooted.',
          ipa: '/truː. aɪ maɪt hæv biːn mɔː ˈvɪzəbəl ɒnˈlaɪn, bʌt ˈpɒsəbli les ˈruːtɪd/',
          cn: '没错。我也许网络上更被看见，但可能也更没扎根。',
        },
        {
          speaker: 'Sophie',
          en: 'Two paths give two lives. Comparing them in your head is unfair to both.',
          ipa: '/tuː pɑːðz ɡɪv tuː lɪvz. kəmˈpeərɪŋ ðəm ɪn jɔː hed ɪz ʌnˈfeə tu bəʊθ/',
          cn: '两条路给两种人生。在脑子里比较，对两边都不公平。',
        },
        {
          speaker: 'Alex',
          en: 'So I should appreciate the path I am on, and stop renting space to ghosts.',
          ipa: '/səʊ aɪ ʃʊd əˈpriːʃieɪt ðə pɑːθ aɪ æm ɒn, ænd stɒp ˈrentɪŋ speɪs tu ɡəʊsts/',
          cn: '所以我应该珍惜眼下这条路，不再把空间租给那些幽灵。',
        },
      ],
    },
    questions: [
      {
        q: {
          en: 'What does the writer mean by "the alternative life is always cleaner in memory"?',
          ipa: '/wɒt dʌz ðə ˈraɪtə miːn baɪ ði ɔːlˈtɜːnətɪv laɪf ɪz ˈɔːlweɪz ˈkliːnə ɪn ˈmemri/',
          cn: '"那条没走的路在记忆里永远更干净"是什么意思？',
        },
        a: {
          en: 'Imagined alternatives skip the messy details, so they look better than they would have actually been.',
          ipa: '/ɪˈmædʒɪnd ɔːlˈtɜːnətɪvz skɪp ðə ˈmesi ˈdiːteɪlz, səʊ ðeɪ lʊk ˈbetə ðæn ðeɪ wʊd hæv ˈæktʃuəli biːn/',
          cn: '想象中的另一种生活会跳过混乱的细节，因而看起来比真实情况更好。',
        },
      },
      {
        q: {
          en: 'What lesson does the companion writer learn from re-applying?',
          ipa: '/wɒt ˈlesən dʌz ðə kəmˈpænjən ˈraɪtə lɜːn frɒm riːəˈplaɪɪŋ/',
          cn: '配篇作者从重新申请中学到了什么？',
        },
        a: {
          en: 'Some opportunities are not gone forever — they wait until we are ready.',
          ipa: '/sʌm ˌɒpəˈtjuːnətiz ɑː nɒt ɡɒn fəˈrevə — ðeɪ weɪt ənˈtɪl wi ɑː ˈredi/',
          cn: '有些机会并未永远消失，它们只是在等我们准备好。',
        },
      },
      {
        q: {
          en: 'What does Sophie mean by "renting space to ghosts"?',
          ipa: '/wɒt dʌz ˈsəʊfi miːn baɪ ˈrentɪŋ speɪs tu ɡəʊsts/',
          cn: 'Sophie 所说"把空间租给幽灵"是什么意思？',
        },
        a: {
          en: 'Letting imagined "could-have-beens" take up the mental space that the present life needs.',
          ipa: '/ˈletɪŋ ɪˈmædʒɪnd kʊd hæv biːnz teɪk ʌp ðə ˈmentəl speɪs ðæt ðə ˈprezənt laɪf niːdz/',
          cn: '让那些"本可以"的想象占据了原本属于当下生活的心智空间。',
        },
      },
      {
        q: {
          en: 'Distinguish "could have done" and "should have done" using the passage.',
          ipa: '/dɪˈstɪŋɡwɪʃ kʊd hæv dʌn ænd ʃʊd hæv dʌn/',
          cn: '用文中例子区分 could have done 与 should have done。',
        },
        a: {
          en: '"Could have studied music" = it was possible. "Should have spoken more" = it was the right thing but I did not.',
          ipa: '/kʊd hæv ˈstʌdɪd ˈmjuːzɪk ɪɡˈzɑːmpəl ɪz pəˈsɪbɪlɪti; ʃʊd hæv ˈspəʊkən mɔː ɪɡˈzɑːmpəl ɪz rɪˈɡret/',
          cn: '"could have studied" 表"本来可能"；"should have spoken" 表"本该但没做"，含遗憾。',
        },
      },
    ],
    vocabulary: [
      { text: 'regret', ipa: '/rɪˈɡret/', syllables: ['re', 'gret'], pos: 'noun', meaning: '遗憾', cefr: 'B1', example: 'Regret is not always a sign of error.' },
      { text: 'alternative', ipa: '/ɔːlˈtɜːnətɪv/', syllables: ['al', 'ter', 'na', 'tive'], pos: 'noun', meaning: '替代选项', cefr: 'B2', example: 'The alternative life is cleaner in memory.' },
      { text: 'possibility', ipa: '/ˌpɒsəˈbɪlɪti/', syllables: ['pos', 'si', 'bil', 'i', 'ty'], pos: 'noun', meaning: '可能性', cefr: 'B1', example: 'A possibility returned.' },
      { text: 'possible', ipa: '/ˈpɒsəbəl/', syllables: ['pos', 'si', 'ble'], pos: 'adjective', meaning: '可能的', cefr: 'A2', example: 'It is still possible.' },
      { text: 'possibly', ipa: '/ˈpɒsəbli/', syllables: ['pos', 'si', 'bly'], pos: 'adverb', meaning: '可能地', cefr: 'B1', example: 'Possibly less rooted.' },
      { text: 'transfer', ipa: '/ˈtrænsfɜː/', syllables: ['trans', 'fer'], pos: 'verb', meaning: '调动；转移', cefr: 'B2', example: 'My father was transferred.' },
      { text: 'seriously', ipa: '/ˈsɪərɪəsli/', syllables: ['se', 'ri', 'ous', 'ly'], pos: 'adverb', meaning: '认真地', cefr: 'B1', example: 'I could have studied music seriously.' },
      { text: 'imagine', ipa: '/ɪˈmædʒɪn/', syllables: ['i', 'ma', 'gine'], pos: 'verb', meaning: '想象', cefr: 'A2', example: 'I cannot imagine life without them.' },
      { text: 'evidence', ipa: '/ˈevɪdəns/', syllables: ['ev', 'i', 'dence'], pos: 'noun', meaning: '证据', cefr: 'B2', example: 'Regret is not always evidence.' },
      { text: 'gratitude', ipa: '/ˈɡrætɪtjuːd/', syllables: ['grat', 'i', 'tude'], pos: 'noun', meaning: '感激', cefr: 'B2', example: 'Gratitude for what happened.' },
      { text: 'wonder', ipa: '/ˈwʌndə/', syllables: ['won', 'der'], pos: 'noun', meaning: '好奇；惊叹', cefr: 'B1', example: 'A quiet wonder about what did not.' },
      { text: 'timeline', ipa: '/ˈtaɪmlaɪn/', syllables: ['time', 'line'], pos: 'noun', meaning: '时间线', cefr: 'B2', example: 'Another timeline of you.' },
      { text: 'apply', ipa: '/əˈplaɪ/', syllables: ['ap', 'ply'], pos: 'verb', meaning: '申请', cefr: 'B1', example: 'I applied last summer.' },
      { text: 'application', ipa: '/ˌæplɪˈkeɪʃən/', syllables: ['ap', 'pli', 'ca', 'tion'], pos: 'noun', meaning: '申请', cefr: 'B1', example: 'They reopened applications.' },
      { text: 'accept', ipa: '/əkˈsept/', syllables: ['ac', 'cept'], pos: 'verb', meaning: '接受；录取', cefr: 'A2', example: 'I was accepted.' },
      { text: 'turn down', ipa: '/tɜːn daʊn/', pos: 'phrase', meaning: '拒绝', cefr: 'B1', example: 'I turned the offer down.' },
      { text: 'reopen', ipa: '/riːˈəʊpən/', syllables: ['re', 'o', 'pen'], pos: 'verb', meaning: '重新开放', cefr: 'B1', example: 'They reopened the application.' },
      { text: 'visible', ipa: '/ˈvɪzəbəl/', syllables: ['vis', 'i', 'ble'], pos: 'adjective', meaning: '可见的', cefr: 'B1', example: 'More visible online.' },
      { text: 'rooted', ipa: '/ˈruːtɪd/', syllables: ['root', 'ed'], pos: 'adjective', meaning: '扎根的', cefr: 'B2', example: 'Less visible but more rooted.' },
      { text: 'compare', ipa: '/kəmˈpeə/', syllables: ['com', 'pare'], pos: 'verb', meaning: '比较', cefr: 'A2', example: 'Comparing two paths is unfair.' },
      { text: 'unfair', ipa: '/ʌnˈfeə/', syllables: ['un', 'fair'], pos: 'adjective', meaning: '不公平的', cefr: 'A2', example: 'It is unfair to both.' },
      { text: 'appreciate', ipa: '/əˈpriːʃieɪt/', syllables: ['ap', 'pre', 'ci', 'ate'], pos: 'verb', meaning: '珍惜；感激', cefr: 'B1', example: 'I should appreciate the path I am on.' },
      { text: 'ghost', ipa: '/ɡəʊst/', syllables: ['ghost'], pos: 'noun', meaning: '幽灵；过去的影子', cefr: 'B1', example: 'Stop renting space to ghosts.' },
      { text: 'rent', ipa: '/rent/', syllables: ['rent'], pos: 'verb', meaning: '出租；占据', cefr: 'B1', example: 'Renting space to old regrets.' },
      { text: 'opportunity', ipa: '/ˌɒpəˈtjuːnəti/', syllables: ['op', 'por', 'tu', 'ni', 'ty'], pos: 'noun', meaning: '机会', cefr: 'B1', example: 'Some opportunities wait.' },
      { text: 'free', ipa: '/friː/', syllables: ['free'], pos: 'adjective', meaning: '免费的', cefr: 'A1', example: 'A teacher willing to teach me for free.' },
      { text: 'cleaner', ipa: '/ˈkliːnə/', syllables: ['clean', 'er'], pos: 'adjective', meaning: '更干净的', cefr: 'A2', example: 'Cleaner in memory.' },
    ],
    grammar: [
      {
        pattern: 'could have + V-ed',
        name: 'could have done — 过去的可能性 / 未实现的能力',
        explain: '"could have done" 表过去本来有能力或可能去做，但没做。注意区别 can have done 在英语用得少，主流是 could have done。',
        examples: [
          { en: 'I could have studied music seriously.', cn: '我本可以认真学音乐。' },
          { en: 'You could have called me.', cn: '你本可以打给我。' },
        ],
      },
      {
        pattern: 'might have + V-ed',
        name: 'might have done — 过去的可能性（不确定）',
        explain: '"might have done" 表对过去的低确定性推测："也许做了"或"也许会做"。语气比 could have 更不确定。',
        examples: [
          { en: 'I might have stayed in my hometown.', cn: '我也许会留在家乡。' },
          { en: 'I might have missed those friends.', cn: '我也许会错过那些朋友。' },
        ],
      },
      {
        pattern: 'should have + V-ed',
        name: 'should have done — 过去的遗憾',
        explain: '"should have done" 表"本应该做却没做"，含遗憾。否定 shouldn’t have done = "本不该做却做了"。',
        examples: [
          { en: 'I should have spoken to my grandfather more.', cn: '我本该多和外公说几句话。' },
          { en: 'You shouldn’t have promised so quickly.', cn: '你本不该这么快答应。' },
        ],
      },
      {
        pattern: 'If + had done, would/might/could have done',
        name: '虚拟过去：第三类条件句',
        explain: '与过去事实相反的虚拟。If 从句 had + V-ed；主句 would/might/could have + V-ed。情态动词的不同改变推断强度：would (确定结果)，might (可能)，could (可能且强调能力)。',
        examples: [
          { en: 'If I had stayed, I might have missed those friends.', cn: '如果我留下来，可能会错过那些朋友。' },
          { en: 'If I had not applied, I would not have met them.', cn: '如果没申请，就不会遇见他们。' },
        ],
      },
      {
        pattern: 'not always + adj/clause',
        name: 'not always 部分否定',
        explain: '"not always" 表部分否定："并非总是"。注意它否定的是 always，并非整句。',
        examples: [
          { en: 'Regret is not always evidence of error.', cn: '遗憾未必是错误的证据。' },
          { en: 'Doors are not always closed forever.', cn: '门未必永远关上。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 20 · Behind Every Photo
  // ============================================================
  {
    id: 20,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'Behind Every Photo',
      cn: '每张照片的故事',
      slug: 'behind-every-photo',
    },
    goals: [
      '能用完成时态被动语态 (has been done / had been done)',
      '能讨论照片、记忆与时间的关系',
      '能识别影像背后未被讲述的部分',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Behind Every Photo', cn: '每张照片的故事' },
        sentences: [
          {
            en: 'Every photograph has been chosen, even when no one says it has.',
            ipa: '/ˈevri ˈfəʊtəɡrɑːf hæz biːn ˈtʃəʊzən, ˈiːvən wen nəʊ wʌn sez ɪt hæz/',
            cn: '每一张照片都是被挑选过的，即使没有人这么说。',
          },
          {
            en: 'A photographer raises a camera; in that single second, dozens of moments around the frame are simply left out.',
            ipa: '/ə fəˈtɒɡrəfə ˈreɪzɪz ə ˈkæmərə; ɪn ðæt ˈsɪŋɡəl ˈsekənd, ˈdʌzənz əv ˈməʊmənts əˈraʊnd ðə freɪm ɑː ˈsɪmpli left aʊt/',
            cn: '摄影师举起相机的那一秒，画面外的几十个瞬间就被悄悄留在了外头。',
          },
          {
            en: 'A wedding photo, for instance, may have been taken minutes after an argument; nothing of that argument is shown.',
            ipa: '/ə ˈwedɪŋ ˈfəʊtəʊ, fər ɪnstəns, meɪ hæv biːn ˈteɪkən ˈmɪnɪts ˈɑːftər ən ˈɑːɡjuːmənt; ˈnʌθɪŋ əv ðæt ˈɑːɡjuːmənt ɪz ʃəʊn/',
            cn: '比如，一张婚礼照可能就拍在一场争吵几分钟后，而那场争吵不会出现在画面里。',
          },
          {
            en: 'A photo of a smiling student may have been requested by parents who wanted to send it to relatives.',
            ipa: '/ə ˈfəʊtəʊ əv ə ˈsmaɪlɪŋ ˈstjuːdənt meɪ hæv biːn rɪˈkwestɪd baɪ ˈpeərənts huː ˈwɒntɪd tu send ɪt tu ˈrelətɪvz/',
            cn: '一张孩子笑容灿烂的照片，可能是家长要求拍来发给亲戚的。',
          },
          {
            en: 'By the time we see an image online, it has often been cropped, edited, and re-shared three or four times.',
            ipa: '/baɪ ðə taɪm wi siː ən ˈɪmɪdʒ ɒnˈlaɪn, ɪt hæz ˈɒfən biːn krɒpt, ˈedɪtɪd, ænd riːˈʃeəd θriː ɔː fɔː taɪmz/',
            cn: '我们在网上看到一张图时，它往往已经被裁剪、修饰、再次分享了三四次。',
          },
          {
            en: 'However, this does not mean photography lies.',
            ipa: '/haʊˈevə, ðɪs dʌz nɒt miːn fəˈtɒɡrəfi laɪz/',
            cn: '不过，这并不意味着摄影在撒谎。',
          },
          {
            en: 'A good photo, even when staged, can capture a truth that words struggle to depict.',
            ipa: '/ə ɡʊd ˈfəʊtəʊ, ˈiːvən wen steɪdʒd, kæn ˈkæptʃə ə truːθ ðæt wɜːdz ˈstrʌɡəl tu dɪˈpɪkt/',
            cn: '一张好照片，即使是摆拍，也能捕捉到语言难以呈现的某种真实。',
          },
          {
            en: 'A child looking out a window, an old shop in fading light, a stranger laughing — these can survive an entire era.',
            ipa: '/ə tʃaɪld ˈlʊkɪŋ aʊt ə ˈwɪndəʊ, ən əʊld ʃɒp ɪn ˈfeɪdɪŋ laɪt, ə ˈstreɪndʒə ˈlɑːfɪŋ — ðiːz kæn səˈvaɪv ən ɪnˈtaɪər ˈɪərə/',
            cn: '一个望向窗外的孩子，一家在暮色里逐渐隐去的小店，一位陌生人开怀大笑——这些可以穿越一个完整的时代。',
          },
          {
            en: 'When you next look at an old photograph, ask yourself: who was it taken for, and what has been left outside the frame?',
            ipa: '/wen juː nekst lʊk æt ən əʊld ˈfəʊtəɡrɑːf, ɑːsk jɔːˈself: huː wəz ɪt ˈteɪkən fə, ænd wɒt hæz biːn left ˈaʊtsaɪd ðə freɪm/',
            cn: '下一次看老照片时，问问自己：它是为谁拍的？画框外又留下了什么？',
          },
          {
            en: 'Behind every image, after all, an entire scene has been quietly written out.',
            ipa: '/bɪˈhaɪnd ˈevri ˈɪmɪdʒ, ˈɑːftər ɔːl, ən ɪnˈtaɪə siːn hæz biːn ˈkwaɪətli ˈrɪtən aʊt/',
            cn: '毕竟，每张图像背后，都有一整个场景被悄悄写出了画面之外。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Photo from 1987', cn: '一张 1987 年的照片' },
        sentences: [
          {
            en: 'In a drawer at home, my mother keeps a small photo from 1987.',
            ipa: '/ɪn ə drɔːr æt həʊm, maɪ ˈmʌðə kiːps ə smɔːl ˈfəʊtəʊ frɒm ˈnaɪntiːn ˈeɪti ˈsevən/',
            cn: '家里的抽屉里，妈妈留着一张 1987 年的小照片。',
          },
          {
            en: 'Three friends are standing in front of a brick building that has since been torn down.',
            ipa: '/θriː frendz ɑː ˈstændɪŋ ɪn frʌnt əv ə brɪk ˈbɪldɪŋ ðæt hæz sɪns biːn tɔːn daʊn/',
            cn: '三位朋友站在一栋砖楼前，那栋楼后来已被拆除。',
          },
          {
            en: 'The photo had been taken on a borrowed film camera; my mother had been saving for one of her own.',
            ipa: '/ðə ˈfəʊtəʊ hæd biːn ˈteɪkən ɒn ə ˈbɒrəʊd fɪlm ˈkæmərə; maɪ ˈmʌðə hæd biːn ˈseɪvɪŋ fə wʌn əv hə əʊn/',
            cn: '那张照片是用借来的胶片相机拍的，我妈那时正攒钱买自己的一台。',
          },
          {
            en: 'Two of those friends she still calls; one she has not spoken to in twenty years.',
            ipa: '/tuː əv ðəʊz frendz ʃi stɪl kɔːlz; wʌn ʃi hæz nɒt ˈspəʊkən tu ɪn ˈtwenti jɪəz/',
            cn: '其中两位她至今还保持联系；另一位她已二十年没有说过话。',
          },
          {
            en: 'When I asked, she only said: "Some friendships have been ended by silence, not by anger."',
            ipa: '/wen aɪ ˈɑːskt, ʃi ˈəʊnli sed: sʌm ˈfrendʃɪps hæv biːn ˈendɪd baɪ ˈsaɪləns, nɒt baɪ ˈæŋɡə/',
            cn: '我问起时，她只说：“有些友谊是被沉默结束的，不是被愤怒结束的。”',
          },
          {
            en: 'The photo, faded at one corner, depicts an era that has been folded carefully into a drawer.',
            ipa: '/ðə ˈfəʊtəʊ, ˈfeɪdɪd æt wʌn ˈkɔːnə, dɪˈpɪkts ən ˈɪərə ðæt hæz biːn ˈfəʊldɪd ˈkeəfəli ˈɪntu ə drɔː/',
            cn: '那张照片有一角已经褪色，描绘的是一个被仔细折进抽屉的时代。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Sophie shows Mia an old photo album at her grandmother’s house.',
        cn: 'Sophie 在奶奶家给 Mia 看一本老相册。',
      },
      lines: [
        {
          speaker: 'Sophie',
          en: 'Look, this picture has been kept here for almost forty years.',
          ipa: '/lʊk, ðɪs ˈpɪktʃə hæz biːn kept hɪə fər ˈɔːlməʊst ˈfɔːti jɪəz/',
          cn: '你看，这张照片已经在这里放了快四十年。',
        },
        {
          speaker: 'Mia',
          en: 'Who is the person on the left? She looks happy.',
          ipa: '/huː ɪz ðə ˈpɜːsən ɒn ðə left? ʃi lʊks ˈhæpi/',
          cn: '左边那个人是谁？她看起来好开心。',
        },
        {
          speaker: 'Sophie',
          en: 'My grandmother. She had been working twelve-hour shifts that whole year — but you cannot tell from the photo.',
          ipa: '/maɪ ˈɡrænmʌðə. ʃi hæd biːn ˈwɜːkɪŋ twelv aʊə ʃɪfts ðæt həʊl jɪə — bʌt juː ˈkænɒt tel frɒm ðə ˈfəʊtəʊ/',
          cn: '是我奶奶。那一年她每天上十二小时班——但你从照片里看不出来。',
        },
        {
          speaker: 'Mia',
          en: 'That is the strange thing about photos. They show ten percent and quietly hide the rest.',
          ipa: '/ðæt ɪz ðə streɪndʒ θɪŋ əˈbaʊt ˈfəʊtəʊz. ðeɪ ʃəʊ ten pəˈsent ænd ˈkwaɪətli haɪd ðə rest/',
          cn: '照片就是这样奇怪。它们展示百分之十，悄悄藏起其他百分之九十。',
        },
        {
          speaker: 'Sophie',
          en: 'Maybe that is also why we keep them. They give us a softer version we can carry.',
          ipa: '/ˈmeɪbi ðæt ɪz ˈɔːlsəʊ waɪ wi kiːp ðəm. ðeɪ ɡɪv ʌs ə ˈsɒftə ˈvɜːʃən wi kæn ˈkæri/',
          cn: '也许这正是我们留下它们的原因——它们给了我们一个更柔和的、可以带走的版本。',
        },
      ],
    },
    questions: [
      {
        q: {
          en: 'Why does the writer say every photograph has been "chosen"?',
          ipa: '/waɪ dʌz ðə ˈraɪtə seɪ ˈevri ˈfəʊtəɡrɑːf hæz biːn ˈtʃəʊzən/',
          cn: '为何作者说每张照片都"被选过"？',
        },
        a: {
          en: 'Because pressing the shutter selects one moment and leaves out everything else around it.',
          ipa: '/bɪˈkɒz ˈpresɪŋ ðə ˈʃʌtə sɪˈlekts wʌn ˈməʊmənt ænd liːvz aʊt ˈevriθɪŋ els əˈraʊnd ɪt/',
          cn: '因为按下快门就是选择了一个瞬间，把其他所有的留在画面之外。',
        },
      },
      {
        q: {
          en: 'What does the photo from 1987 represent in the companion piece?',
          ipa: '/wɒt dʌz ðə ˈfəʊtəʊ frɒm ˈnaɪntiːn ˈeɪti ˈsevən ˌreprɪˈzent/',
          cn: '配篇里 1987 年的照片代表着什么？',
        },
        a: {
          en: 'A whole era and a friendship that has quietly faded — preserved, but no longer alive.',
          ipa: '/ə həʊl ˈɪərə ænd ə ˈfrendʃɪp ðæt hæz ˈkwaɪətli ˈfeɪdɪd — prɪˈzɜːvd, bʌt nəʊ ˈlɒŋɡər əˈlaɪv/',
          cn: '一个完整的时代和一段悄悄消逝的友谊——被保存，却不再鲜活。',
        },
      },
      {
        q: {
          en: 'In the dialogue, what does Mia mean by "ten percent"?',
          ipa: '/ɪn ðə ˈdaɪəlɒɡ, wɒt dʌz ˈmiːə miːn baɪ ten pəˈsent/',
          cn: '对话中 Mia 所说的"百分之十"是什么意思？',
        },
        a: {
          en: 'A photo only shows a small part of someone’s real life and quietly hides the rest.',
          ipa: '/ə ˈfəʊtəʊ ˈəʊnli ʃəʊz ə smɔːl pɑːt əv ˈsʌmwʌnz ˈriəl laɪf ænd ˈkwaɪətli haɪdz ðə rest/',
          cn: '一张照片只展示某人生活的一小部分，悄悄隐去其余。',
        },
      },
      {
        q: {
          en: 'Identify the perfect passive: "The building has since been torn down."',
          ipa: '/aɪˈdentɪfaɪ ðə ˈpɜːfɪkt ˈpæsɪv/',
          cn: '指出该句中的完成时被动结构。',
        },
        a: {
          en: '"has ... been torn down" — present perfect passive, indicating an action completed at an unspecified earlier time with present relevance.',
          ipa: '/hæz biːn tɔːn daʊn — ˈprezənt ˈpɜːfɪkt ˈpæsɪv/',
          cn: '"has ... been torn down" 是现在完成时的被动语态，表示在过去某不具体时间完成、对现在仍有影响的动作。',
        },
      },
    ],
    vocabulary: [
      { text: 'photograph', ipa: '/ˈfəʊtəɡrɑːf/', syllables: ['pho', 'to', 'graph'], pos: 'noun', meaning: '照片', cefr: 'A2', example: 'An old photograph from 1987.' },
      { text: 'photographer', ipa: '/fəˈtɒɡrəfə/', syllables: ['pho', 'tog', 'ra', 'pher'], pos: 'noun', meaning: '摄影师', cefr: 'A2', example: 'The photographer raised the camera.' },
      { text: 'photography', ipa: '/fəˈtɒɡrəfi/', syllables: ['pho', 'tog', 'ra', 'phy'], pos: 'noun', meaning: '摄影', cefr: 'B1', example: 'Photography does not always lie.' },
      { text: 'capture', ipa: '/ˈkæptʃə/', syllables: ['cap', 'ture'], pos: 'verb', meaning: '捕捉', cefr: 'B1', example: 'A good photo can capture a truth.' },
      { text: 'depict', ipa: '/dɪˈpɪkt/', syllables: ['de', 'pict'], pos: 'verb', meaning: '描绘', cefr: 'B2', example: 'Words struggle to depict that scene.' },
      { text: 'era', ipa: '/ˈɪərə/', syllables: ['e', 'ra'], pos: 'noun', meaning: '时代', cefr: 'B2', example: 'A photo can survive an era.' },
      { text: 'frame', ipa: '/freɪm/', syllables: ['frame'], pos: 'noun', meaning: '画面；画框', cefr: 'B1', example: 'Things outside the frame.' },
      { text: 'crop', ipa: '/krɒp/', syllables: ['crop'], pos: 'verb', meaning: '裁剪', cefr: 'B2', example: 'It has been cropped twice.' },
      { text: 'edit', ipa: '/ˈedɪt/', syllables: ['ed', 'it'], pos: 'verb', meaning: '编辑', cefr: 'B1', example: 'The image was edited.' },
      { text: 'stage', ipa: '/steɪdʒ/', syllables: ['stage'], pos: 'verb', meaning: '安排；摆拍', cefr: 'B2', example: 'Even a staged photo can be true.' },
      { text: 'fade', ipa: '/feɪd/', syllables: ['fade'], pos: 'verb', meaning: '褪色；消逝', cefr: 'B1', example: 'The corner has faded.' },
      { text: 'survive', ipa: '/səˈvaɪv/', syllables: ['sur', 'vive'], pos: 'verb', meaning: '存留下来', cefr: 'B1', example: 'These images survive an era.' },
      { text: 'request', ipa: '/rɪˈkwest/', syllables: ['re', 'quest'], pos: 'verb', meaning: '要求', cefr: 'B1', example: 'The photo had been requested.' },
      { text: 'relative', ipa: '/ˈrelətɪv/', syllables: ['rel', 'a', 'tive'], pos: 'noun', meaning: '亲戚', cefr: 'A2', example: 'Sent it to relatives.' },
      { text: 'argument', ipa: '/ˈɑːɡjuːmənt/', syllables: ['ar', 'gu', 'ment'], pos: 'noun', meaning: '争吵', cefr: 'A2', example: 'Minutes after an argument.' },
      { text: 'borrow', ipa: '/ˈbɒrəʊ/', syllables: ['bor', 'row'], pos: 'verb', meaning: '借用', cefr: 'A2', example: 'Taken on a borrowed camera.' },
      { text: 'tear down', ipa: '/teə daʊn/', pos: 'phrase', meaning: '拆除', cefr: 'B2', example: 'The building has been torn down.' },
      { text: 'fold', ipa: '/fəʊld/', syllables: ['fold'], pos: 'verb', meaning: '折叠', cefr: 'A2', example: 'An era folded into a drawer.' },
      { text: 'drawer', ipa: '/drɔː/', syllables: ['draw', 'er'], pos: 'noun', meaning: '抽屉', cefr: 'A2', example: 'In a drawer at home.' },
      { text: 'shift', ipa: '/ʃɪft/', syllables: ['shift'], pos: 'noun', meaning: '班次', cefr: 'B1', example: 'Twelve-hour shifts.' },
      { text: 'hide', ipa: '/haɪd/', syllables: ['hide'], pos: 'verb', meaning: '隐藏', cefr: 'A2', example: 'They hide the rest.' },
      { text: 'percent', ipa: '/pəˈsent/', syllables: ['per', 'cent'], pos: 'noun', meaning: '百分比', cefr: 'A2', example: 'Show ten percent.' },
      { text: 'softer', ipa: '/ˈsɒftə/', syllables: ['soft', 'er'], pos: 'adjective', meaning: '更柔和的', cefr: 'A2', example: 'A softer version of the past.' },
      { text: 'preserve', ipa: '/prɪˈzɜːv/', syllables: ['pre', 'serve'], pos: 'verb', meaning: '保存', cefr: 'B2', example: 'Preserved but no longer alive.' },
      { text: 'image', ipa: '/ˈɪmɪdʒ/', syllables: ['im', 'age'], pos: 'noun', meaning: '图像', cefr: 'A2', example: 'Behind every image, a scene.' },
      { text: 'scene', ipa: '/siːn/', syllables: ['scene'], pos: 'noun', meaning: '场景', cefr: 'A2', example: 'A whole scene was left out.' },
      { text: 'brick', ipa: '/brɪk/', syllables: ['brick'], pos: 'noun', meaning: '砖', cefr: 'A2', example: 'A brick building.' },
    ],
    grammar: [
      {
        pattern: 'has/have been + V-ed',
        name: '现在完成时的被动语态',
        explain: '动作发生在过去某不具体时间，对现在产生影响。被动 = has/have been + 过去分词。注意与主动 has done 的差别：被动强调动作承受者。',
        examples: [
          { en: 'It has been cropped and edited.', cn: '它被裁剪并修饰过了。' },
          { en: 'The building has since been torn down.', cn: '那栋楼后来被拆除了。' },
        ],
      },
      {
        pattern: 'had been + V-ed',
        name: '过去完成时的被动语态',
        explain: '过去某时间之前已经被动完成的动作。形式 = had been + 过去分词。常与"by then / before / when..."呼应。',
        examples: [
          { en: 'The photo had been taken on a borrowed camera.', cn: '那张照片是用借来的相机拍的。' },
          { en: 'By the time we arrived, the room had been cleaned.', cn: '我们到时房间已被打扫过。' },
        ],
      },
      {
        pattern: 'had been + V-ing',
        name: '过去完成进行时',
        explain: '强调过去某时间之前一直在持续做的动作。注意与 had + V-ed 的区别：进行时强调持续过程。',
        examples: [
          { en: 'My mother had been saving for a camera.', cn: '我妈那时一直在攒钱买相机。' },
          { en: 'She had been working twelve-hour shifts.', cn: '她那时一直在上十二小时的班。' },
        ],
      },
      {
        pattern: 'may/might have been + V-ed',
        name: '完成时被动 + 情态推测',
        explain: '"may/might have been + done" 表"可能曾被…"，对过去事件做推测。常用 even when / for instance 引出例子。',
        examples: [
          { en: 'It may have been taken after an argument.', cn: '那可能是争吵后拍的。' },
          { en: 'The photo might have been edited.', cn: '这张照片可能被修过。' },
        ],
      },
      {
        pattern: 'By the time + clause, ... had/has + V-ed.',
        name: 'by the time 时间状语从句',
        explain: '"by the time" 引导时间状语从句：当主句指现在时，从句过去时 + 主句完成时；主句指过去时，从句过去 + 主句过去完成。',
        examples: [
          { en: 'By the time we see it online, it has been re-shared.', cn: '我们在网上看到它时，它已被多次转发。' },
          { en: 'By the time she returned, the building had been torn down.', cn: '她回来时，那栋楼已被拆掉了。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 21 · The Stories Numbers Tell
  // ============================================================
  {
    id: 21,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'The Stories Numbers Tell',
      cn: '数字背后的故事',
      slug: 'the-stories-numbers-tell',
    },
    goals: [
      '能用 more/less ... than 与统计语言描述差异',
      '能解读数据背后的人和情境',
      '能区分 number / amount / figure / statistic 等近义词',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Stories Numbers Tell', cn: '数字背后的故事' },
        sentences: [
          {
            en: 'Numbers seem cold, but they tell stories quietly, more carefully than most words can.',
            ipa: '/ˈnʌmbəz siːm kəʊld, bʌt ðeɪ tel ˈstɔːriz ˈkwaɪətli, mɔː ˈkeəfəli ðæn məʊst wɜːdz kæn/',
            cn: '数字看起来冷冰冰的，但它们悄悄讲故事，比大多数语言都更小心。',
          },
          {
            en: 'A study from one university shows that students today read about 30 percent fewer books per year than students did twenty years ago.',
            ipa: '/ə ˈstʌdi frɒm wʌn ˌjuːnɪˈvɜːsɪti ʃəʊz ðæt ˈstjuːdənts təˈdeɪ riːd əˈbaʊt ˈθɜːti pəˈsent ˈfjuːə bʊks pə jɪə ðæn ˈstjuːdənts dɪd ˈtwenti jɪəz əˈɡəʊ/',
            cn: '某大学的一项研究显示，今天的学生每年读的书比 20 年前的学生少了大约 30%。',
          },
          {
            en: 'Yet they spend, on average, three times as much time on screens.',
            ipa: '/jet ðeɪ spend, ɒn ˈævərɪdʒ, θriː taɪmz æz mʌtʃ taɪm ɒn skriːnz/',
            cn: '与此同时，他们平均花在屏幕上的时间是过去的三倍。',
          },
          {
            en: 'These two numbers, taken together, indicate a shift not in attention itself but in where attention now lives.',
            ipa: '/ðiːz tuː ˈnʌmbəz, ˈteɪkən təˈɡeðə, ˈɪndɪkeɪt ə ʃɪft nɒt ɪn əˈtenʃən ɪtˈself bʌt ɪn weər əˈtenʃən naʊ lɪvz/',
            cn: '这两个数字放在一起，表明的不是"注意力变少了"，而是"注意力的住处变了"。',
          },
          {
            en: 'Statistics, however, are easier to misuse than to read carefully.',
            ipa: '/stəˈtɪstɪks, haʊˈevə, ɑː ˈiːzɪə tu ˌmɪsˈjuːz ðæn tu riːd ˈkeəfəli/',
            cn: '不过，统计数据比起被认真读懂，更容易被滥用。',
          },
          {
            en: 'A graph that drops sharply may simply mean its scale starts at 95 percent rather than 0.',
            ipa: '/ə ɡrɑːf ðæt drɒps ˈʃɑːpli meɪ ˈsɪmpli miːn ɪts skeɪl stɑːts æt ˈnaɪnti faɪv pəˈsent ˈrɑːðə ðæn ˈzɪərəʊ/',
            cn: '一条骤跌的曲线可能只是说明它的纵轴是从 95% 起步，而不是从 0 开始。',
          },
          {
            en: 'A higher number is not always a better one; behind every figure, there is a method, a sample, and a person who chose how to count.',
            ipa: '/ə ˈhaɪə ˈnʌmbə ɪz nɒt ˈɔːlweɪz ə ˈbetə wʌn; bɪˈhaɪnd ˈevri ˈfɪɡə, ðeə ɪz ə ˈmeθəd, ə ˈsɑːmpəl, ænd ə ˈpɜːsən huː tʃəʊz haʊ tu kaʊnt/',
            cn: '更高的数字未必意味着更好；每一个数字背后，都有一种方法、一个样本，和一个决定"怎么数"的人。',
          },
          {
            en: 'For instance, "the average household income rose by 8 percent" hides the fact that the top 10 percent rose by 30 percent and most others did not move at all.',
            ipa: '/fər ɪnstəns, ði ˈævərɪdʒ ˈhaʊshəʊld ˈɪnkʌm rəʊz baɪ eɪt pəˈsent haɪdz ðə fækt ðæt ðə tɒp ten pəˈsent rəʊz baɪ ˈθɜːti pəˈsent ænd məʊst ˈʌðəz dɪd nɒt muːv æt ɔːl/',
            cn: '比如，"家庭平均收入上涨了 8%" 可能隐藏了一个事实：最高收入的那 10% 涨了 30%，而其他大部分人几乎没变。',
          },
          {
            en: 'Reading numbers carefully, we begin to see that data is not the opposite of stories; it is the skeleton beneath them.',
            ipa: '/ˈriːdɪŋ ˈnʌmbəz ˈkeəfəli, wi bɪˈɡɪn tu siː ðæt ˈdeɪtə ɪz nɒt ði ˈɒpəzɪt əv ˈstɔːriz; ɪt ɪz ðə ˈskelɪtən bɪˈniːθ ðəm/',
            cn: '认真读数据，我们会开始发现：数据并不是故事的反面，它是故事下的骨架。',
          },
          {
            en: 'And the trend lines we follow today are made of small, ordinary days that someone, somewhere, decided to record.',
            ipa: '/ænd ðə trend laɪnz wi ˈfɒləʊ təˈdeɪ ɑː meɪd əv smɔːl, ˈɔːdɪnəri deɪz ðæt ˈsʌmwʌn, ˈsʌmweə, dɪˈsaɪdɪd tu rɪˈkɔːd/',
            cn: '我们今天追踪的趋势线，是由许多个普通的日子组成的，是某个人在某个地方决定把它们记下来。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'One Family Behind a Statistic', cn: '一份统计背后的一个家' },
        sentences: [
          {
            en: 'A news report announced that 12 percent of city families had moved at least once in the past year.',
            ipa: '/ə njuːz rɪˈpɔːt əˈnaʊnst ðæt twelv pəˈsent əv ˈsɪti ˈfæmɪliz hæd muːvd æt liːst wʌns ɪn ðə pɑːst jɪə/',
            cn: '一篇新闻报道称，过去一年里，12% 的城市家庭至少搬过一次家。',
          },
          {
            en: 'I read the figure and almost moved on; then I realised one of those families was mine.',
            ipa: '/aɪ red ðə ˈfɪɡər ænd ˈɔːlməʊst muːvd ɒn; ðen aɪ ˈrɪəlaɪzd wʌn əv ðəʊz ˈfæmɪliz wəz maɪn/',
            cn: '我读了这个数字，几乎要划走了；然后我意识到那些家庭中有一户就是我家。',
          },
          {
            en: 'Behind 12 percent, there were boxes wrapped in old newspapers, a kitten that hid for days, my brother sleeping on the floor.',
            ipa: '/bɪˈhaɪnd twelv pəˈsent, ðeə wə ˈbɒksɪz ræpt ɪn əʊld ˈnjuːzpeɪpəz, ə ˈkɪtən ðæt hɪd fə deɪz, maɪ ˈbrʌðə ˈsliːpɪŋ ɒn ðə flɔː/',
            cn: '12% 背后，是一箱箱用旧报纸包着的杂物、一只藏了好几天的小猫、我弟弟在地板上睡的那几晚。',
          },
          {
            en: 'A statistic, no matter how clean, has bodies behind it.',
            ipa: '/ə stəˈtɪstɪk, nəʊ ˈmætə haʊ kliːn, hæz ˈbɒdiz bɪˈhaɪnd ɪt/',
            cn: '一份统计，再干净，背后都有"人"。',
          },
          {
            en: 'When data feels distant, the trick is to look up one row at a time and remember it stands for someone.',
            ipa: '/wen ˈdeɪtə fiːlz ˈdɪstənt, ðə trɪk ɪz tu lʊk ʌp wʌn rəʊ æt ə taɪm ænd rɪˈmembər ɪt stændz fə ˈsʌmwʌn/',
            cn: '当数据显得遥远时，诀窍是一行一行地抬头看，记住每一行都代表着一个人。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Sophie and Alex review a chart for a school presentation.',
        cn: 'Sophie 和 Alex 为学校的展示一起审一张图表。',
      },
      lines: [
        {
          speaker: 'Sophie',
          en: 'This bar looks much taller than the other, but the y-axis starts at 90.',
          ipa: '/ðɪs bɑː lʊks mʌtʃ ˈtɔːlə ðæn ði ˈʌðə, bʌt ðə waɪ ˈæksɪs stɑːts æt ˈnaɪnti/',
          cn: '这根柱子看起来比另一根高得多，但纵轴是从 90 开始的。',
        },
        {
          speaker: 'Alex',
          en: 'Right. The real difference is much smaller than it appears.',
          ipa: '/raɪt. ðə rɪəl ˈdɪfrəns ɪz mʌtʃ ˈsmɔːlə ðæn ɪt əˈpɪəz/',
          cn: '没错。实际差距比看起来的要小得多。',
        },
        {
          speaker: 'Sophie',
          en: 'We should redraw it from 0; otherwise the audience will overestimate the trend.',
          ipa: '/wi ʃʊd riːˈdrɔː ɪt frɒm ˈzɪərəʊ; ˈʌðəwaɪz ði ˈɔːdiəns wɪl ˌəʊvərˈestɪmeɪt ðə trend/',
          cn: '我们应该从 0 开始重画，否则观众会高估这个趋势。',
        },
        {
          speaker: 'Alex',
          en: 'Also, we need to mention the sample size; 50 students is not the same as 5,000.',
          ipa: '/ˈɔːlsəʊ, wi niːd tu ˈmenʃən ðə ˈsɑːmpəl saɪz; ˈfɪfti ˈstjuːdənts ɪz nɒt ðə seɪm æz faɪv ˈθaʊzənd/',
          cn: '另外我们需要说明样本量；50 个学生和 5000 个学生是两回事。',
        },
        {
          speaker: 'Sophie',
          en: 'Honest data is harder to make, but a clearer story is worth it.',
          ipa: '/ˈɒnɪst ˈdeɪtə ɪz ˈhɑːdə tu meɪk, bʌt ə ˈklɪərə ˈstɔːri ɪz wɜːθ ɪt/',
          cn: '诚实的数据更难做，但一个更清晰的故事值得。',
        },
      ],
    },
    questions: [
      {
        q: {
          en: 'According to the main passage, why is "more screens, fewer books" not the same as "less attention"?',
          ipa: '/əˈkɔːdɪŋ tu ðə meɪn ˈpæsɪdʒ, waɪ ɪz mɔː skriːnz ˈfjuːə bʊks nɒt ðə seɪm æz les əˈtenʃən/',
          cn: '为何"屏幕更多、书更少"不等于"注意力更少"？',
        },
        a: {
          en: 'Because the data shows attention has shifted to a new place, not disappeared.',
          ipa: '/bɪˈkɒz ðə ˈdeɪtə ʃəʊz əˈtenʃən hæz ʃɪftɪd tu ə njuː pleɪs, nɒt ˌdɪsəˈpɪəd/',
          cn: '因为数据显示注意力是转移了，而不是消失了。',
        },
      },
      {
        q: {
          en: 'What is the writer’s warning about averages?',
          ipa: '/wɒt ɪz ðə ˈraɪtəz ˈwɔːnɪŋ əˈbaʊt ˈævərɪdʒɪz/',
          cn: '作者对平均值发出了什么警告？',
        },
        a: {
          en: 'An average can hide huge inequality between top and bottom groups.',
          ipa: '/ən ˈævərɪdʒ kæn haɪd hjuːdʒ ˌɪnɪˈkwɒləti bɪˈtwiːn tɒp ænd ˈbɒtəm ɡruːps/',
          cn: '平均值可能会掩盖最高与最低人群之间巨大的差距。',
        },
      },
      {
        q: {
          en: 'In the companion piece, what does "12 percent had bodies behind it" suggest?',
          ipa: '/ɪn ðə kəmˈpænjən piːs, wɒt dʌz twelv pəˈsent hæd ˈbɒdiz bɪˈhaɪnd ɪt səˈdʒest/',
          cn: '配篇中"12% 背后有人"提示了什么？',
        },
        a: {
          en: 'Statistics represent real people with real, concrete experiences, not abstract numbers.',
          ipa: '/stəˈtɪstɪks ˌreprɪˈzent ˈriːəl ˈpiːpəl wɪð ˈriːəl, ˈkɒŋkriːt ɪkˈspɪərɪənsɪz, nɒt ˈæbstrækt ˈnʌmbəz/',
          cn: '统计代表的是有真实经历的真实的人，不是抽象的数字。',
        },
      },
      {
        q: {
          en: 'How does the chart in the dialogue mislead the reader?',
          ipa: '/haʊ dʌz ðə tʃɑːt ɪn ðə ˈdaɪəlɒɡ mɪsˈliːd ðə ˈriːdə/',
          cn: '对话中那张图表如何误导读者？',
        },
        a: {
          en: 'It exaggerates the difference because the y-axis does not start at zero.',
          ipa: '/ɪt ɪɡˈzædʒəreɪts ðə ˈdɪfrəns bɪˈkɒz ðə waɪ ˈæksɪs dʌz nɒt stɑːt æt ˈzɪərəʊ/',
          cn: '它放大了差距，因为纵轴不是从零开始。',
        },
      },
      {
        q: {
          en: 'Use a comparative form to summarise the relationship between books read and screen time.',
          ipa: '/juːz ə kəmˈpærətɪv fɔːm tu ˈsʌməraɪz ðə rɪˈleɪʃənʃɪp/',
          cn: '用比较级总结读书和屏幕时间的关系。',
        },
        a: {
          en: 'Students today read fewer books but spend three times as much time on screens.',
          ipa: '/ˈstjuːdənts təˈdeɪ riːd ˈfjuːə bʊks bʌt spend θriː taɪmz æz mʌtʃ taɪm ɒn skriːnz/',
          cn: '今天的学生读的书更少，但花在屏幕上的时间是过去的三倍。',
        },
      },
    ],
    vocabulary: [
      { text: 'data', ipa: '/ˈdeɪtə/', syllables: ['da', 'ta'], pos: 'noun', meaning: '数据', cefr: 'B1', example: 'Honest data is hard to make.' },
      { text: 'statistic', ipa: '/stəˈtɪstɪk/', syllables: ['sta', 'tis', 'tic'], pos: 'noun', meaning: '统计数字', cefr: 'B2', example: 'A statistic has bodies behind it.' },
      { text: 'statistics', ipa: '/stəˈtɪstɪks/', syllables: ['sta', 'tis', 'tics'], pos: 'noun', meaning: '统计；统计学', cefr: 'B2', example: 'Statistics are easy to misuse.' },
      { text: 'figure', ipa: '/ˈfɪɡə/', syllables: ['fig', 'ure'], pos: 'noun', meaning: '数字；数据', cefr: 'B1', example: 'Behind every figure, a method.' },
      { text: 'indicate', ipa: '/ˈɪndɪkeɪt/', syllables: ['in', 'di', 'cate'], pos: 'verb', meaning: '表明；指示', cefr: 'B2', example: 'The numbers indicate a shift.' },
      { text: 'trend', ipa: '/trend/', syllables: ['trend'], pos: 'noun', meaning: '趋势', cefr: 'B1', example: 'The audience may overestimate the trend.' },
      { text: 'graph', ipa: '/ɡrɑːf/', syllables: ['graph'], pos: 'noun', meaning: '图表', cefr: 'B1', example: 'A graph that drops sharply.' },
      { text: 'scale', ipa: '/skeɪl/', syllables: ['scale'], pos: 'noun', meaning: '刻度；规模', cefr: 'B1', example: 'The scale starts at 95 percent.' },
      { text: 'average', ipa: '/ˈævərɪdʒ/', syllables: ['av', 'er', 'age'], pos: 'noun', meaning: '平均值', cefr: 'B1', example: 'On average, three times more.' },
      { text: 'percent', ipa: '/pəˈsent/', syllables: ['per', 'cent'], pos: 'noun', meaning: '百分比', cefr: 'A2', example: 'Twelve percent of families.' },
      { text: 'sample', ipa: '/ˈsɑːmpəl/', syllables: ['sam', 'ple'], pos: 'noun', meaning: '样本', cefr: 'B1', example: 'The sample size matters.' },
      { text: 'method', ipa: '/ˈmeθəd/', syllables: ['meth', 'od'], pos: 'noun', meaning: '方法', cefr: 'B1', example: 'Behind every figure is a method.' },
      { text: 'misuse', ipa: '/ˌmɪsˈjuːz/', syllables: ['mis', 'use'], pos: 'verb', meaning: '滥用', cefr: 'B2', example: 'Statistics are easy to misuse.' },
      { text: 'household', ipa: '/ˈhaʊshəʊld/', syllables: ['house', 'hold'], pos: 'noun', meaning: '家庭', cefr: 'B1', example: 'Average household income.' },
      { text: 'income', ipa: '/ˈɪnkʌm/', syllables: ['in', 'come'], pos: 'noun', meaning: '收入', cefr: 'B1', example: 'Income rose 8 percent.' },
      { text: 'ordinary', ipa: '/ˈɔːdɪnəri/', syllables: ['or', 'di', 'na', 'ry'], pos: 'adjective', meaning: '普通的', cefr: 'B1', example: 'Made of ordinary days.' },
      { text: 'record', ipa: '/rɪˈkɔːd/', syllables: ['re', 'cord'], pos: 'verb', meaning: '记录', cefr: 'B1', example: 'Someone decided to record it.' },
      { text: 'announce', ipa: '/əˈnaʊns/', syllables: ['an', 'nounce'], pos: 'verb', meaning: '宣布', cefr: 'B1', example: 'A report announced the change.' },
      { text: 'wrap', ipa: '/ræp/', syllables: ['wrap'], pos: 'verb', meaning: '包', cefr: 'B1', example: 'Boxes wrapped in newspapers.' },
      { text: 'distant', ipa: '/ˈdɪstənt/', syllables: ['dis', 'tant'], pos: 'adjective', meaning: '遥远的', cefr: 'B1', example: 'Data feels distant.' },
      { text: 'overestimate', ipa: '/ˌəʊvərˈestɪmeɪt/', syllables: ['o', 'ver', 'es', 'ti', 'mate'], pos: 'verb', meaning: '高估', cefr: 'B2', example: 'They will overestimate the trend.' },
      { text: 'inequality', ipa: '/ˌɪnɪˈkwɒləti/', syllables: ['in', 'e', 'qual', 'i', 'ty'], pos: 'noun', meaning: '不平等', cefr: 'B2', example: 'Hidden inequality.' },
      { text: 'opposite', ipa: '/ˈɒpəzɪt/', syllables: ['op', 'po', 'site'], pos: 'noun', meaning: '反面；对立', cefr: 'A2', example: 'Data is not the opposite of stories.' },
      { text: 'skeleton', ipa: '/ˈskelɪtən/', syllables: ['skel', 'e', 'ton'], pos: 'noun', meaning: '骨架', cefr: 'B2', example: 'The skeleton beneath the story.' },
      { text: 'sharp', ipa: '/ʃɑːp/', syllables: ['sharp'], pos: 'adjective', meaning: '陡的；尖锐的', cefr: 'B1', example: 'A sharp drop.' },
      { text: 'kitten', ipa: '/ˈkɪtən/', syllables: ['kit', 'ten'], pos: 'noun', meaning: '小猫', cefr: 'A2', example: 'The kitten hid for days.' },
      { text: 'audience', ipa: '/ˈɔːdiəns/', syllables: ['au', 'di', 'ence'], pos: 'noun', meaning: '观众', cefr: 'B1', example: 'The audience may misread it.' },
    ],
    grammar: [
      {
        pattern: 'more / less + N + than ...',
        name: '比较级 + 名词的标准结构',
        explain: '可数名词用 fewer，不可数名词用 less，但 more 适用于两者。注意 30 percent fewer books = 比基线少 30%。',
        examples: [
          { en: 'Students read 30 percent fewer books.', cn: '学生读的书少了 30%。' },
          { en: 'They have less free time than before.', cn: '他们的空闲时间比以前少。' },
        ],
      },
      {
        pattern: 'N times as + adj/adv + as ...',
        name: 'N 倍于... 的倍数比较',
        explain: '"X times as much/many as Y" = X 倍于 Y。注意 as much 不可数，as many 可数。也可写成 "X times more than Y"。',
        examples: [
          { en: 'They spend three times as much time on screens.', cn: '他们花在屏幕上的时间是原来的三倍。' },
          { en: 'The new dorm is twice as large as the old one.', cn: '新宿舍是旧的两倍大。' },
        ],
      },
      {
        pattern: 'rise/fall by + percent',
        name: '统计语言：rose by / dropped by',
        explain: '"rose by 8 percent" = 上升了 8%。区别 "rose to 8 percent" (上升到 8%)、"rose at 8 percent" (按 8% 的速率)。',
        examples: [
          { en: 'Income rose by 8 percent.', cn: '收入上涨了 8%。' },
          { en: 'The graph dropped by half.', cn: '图表下跌了一半。' },
        ],
      },
      {
        pattern: 'A + comparative + than + B',
        name: '一般比较级',
        explain: '形容词比较级 = -er 或 more + adj。注意 happier (单音节 -y → -ier)，more difficult (多音节)。',
        examples: [
          { en: 'Honest data is harder than dishonest data.', cn: '诚实的数据比不诚实的难做。' },
          { en: 'A higher number is not always better.', cn: '更高的数字未必更好。' },
        ],
      },
      {
        pattern: 'Verb-ing phrase, S + V.',
        name: '现在分词作时间状语',
        explain: '动名词或现在分词作时间状语，相当于 when / while + clause。本课例："Reading numbers carefully, we begin to see ..."',
        examples: [
          { en: 'Reading numbers carefully, we see the story.', cn: '认真读数据，我们能看见故事。' },
          { en: 'Looking at the chart, I noticed the trick.', cn: '看着图表，我注意到了那个把戏。' },
        ],
      },
      {
        pattern: 'For instance, ...',
        name: '举例衔接词',
        explain: '"For instance" 与 "for example" 同义，更书面。常放句首加逗号。后面通常是一个独立的句子或一个具体例子。',
        examples: [
          { en: 'For instance, the average hides inequality.', cn: '例如，平均数掩盖了不平等。' },
          { en: 'For instance, screen time has tripled.', cn: '例如，屏幕时间已经翻了三倍。' },
        ],
      },
    ],
  },
];
