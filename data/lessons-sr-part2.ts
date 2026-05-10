// ============================================================
// lessons-sr-part2.ts
// English 50 · Track SR · Lesson 8-14 (C1 tail + C2 head)
// ============================================================
import type { Lesson } from './types';

export const lessonsSrPart2: Lesson[] = [
  // ============================================================
  // Lesson 8 · The Inspiration Behind a Choice
  // ============================================================
  {
    id: 8,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'The Inspiration Behind a Choice',
      cn: '一个选择背后的灵感',
      slug: 'the-inspiration-behind-a-choice',
    },
    goals: [
      '能区分动名词与不定式作宾语时的细微差别',
      '能用 prefer / decide / inspire 表达动机与选择',
      '能写一段讲述某次决定背后启发来源的短文',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Why I Chose the Violin', cn: '我为什么选择小提琴' },
        sentences: [
          {
            en: 'Last spring, I decided to learn the violin instead of continuing with the piano.',
            ipa: '/lɑːst sprɪŋ aɪ dɪˈsaɪdɪd tə lɜːn ðə vaɪəˈlɪn ɪnˈsted əv kənˈtɪnjuːɪŋ wɪð ðə piˈænoʊ/',
            cn: '去年春天,我决定学小提琴,而不是继续学钢琴。',
          },
          {
            en: 'Many people asked me what had inspired such a sudden choice.',
            ipa: '/ˈmeni ˈpiːpl ɑːskt miː wɒt həd ɪnˈspaɪəd sʌtʃ ə ˈsʌdn tʃɔɪs/',
            cn: '很多人问我,是什么启发了这个突然的选择。',
          },
          {
            en: 'The honest answer is a small concert I attended in a quiet church.',
            ipa: '/ði ˈɒnɪst ˈɑːnsə ɪz ə smɔːl ˈkɒnsət aɪ əˈtendɪd ɪn ə ˈkwaɪət tʃɜːtʃ/',
            cn: '诚实地说,答案是我在一座安静教堂里参加的一场小型音乐会。',
          },
          {
            en: 'A girl my age stood up and began to play, and the room stopped breathing.',
            ipa: '/ə ɡɜːl maɪ eɪdʒ stʊd ʌp ənd bɪˈɡæn tə pleɪ ənd ðə ruːm stɒpt ˈbriːðɪŋ/',
            cn: '一个和我同龄的女孩站起来开始演奏,整个房间仿佛屏住了呼吸。',
          },
          {
            en: 'I remember thinking that I wanted to make people feel something like that.',
            ipa: '/aɪ rɪˈmembə ˈθɪŋkɪŋ ðət aɪ ˈwɒntɪd tə meɪk ˈpiːpl fiːl ˈsʌmθɪŋ laɪk ðæt/',
            cn: '我记得自己当时在想,我也想让人产生那样的感受。',
          },
          {
            en: 'I prefer playing an instrument that asks me to listen carefully to every note.',
            ipa: '/aɪ prɪˈfɜː ˈpleɪɪŋ ən ˈɪnstrəmənt ðət ɑːsks miː tə ˈlɪsn ˈkeəfli tʊ ˈevri noʊt/',
            cn: '我更喜欢一种要求我仔细聆听每一个音的乐器。',
          },
          {
            en: 'The piano had felt safe, but the violin forced me to slow down and pay attention.',
            ipa: '/ðə piˈænoʊ həd felt seɪf bət ðə vaɪəˈlɪn fɔːst miː tə sloʊ daʊn ənd peɪ əˈtenʃn/',
            cn: '钢琴让我觉得安全,但小提琴迫使我慢下来、专注起来。',
          },
          {
            en: 'My teacher warned me that I would regret quitting the piano so early.',
            ipa: '/maɪ ˈtiːtʃə wɔːnd miː ðət aɪ wʊd rɪˈɡret ˈkwɪtɪŋ ðə piˈænoʊ soʊ ˈɜːli/',
            cn: '我的老师警告我,这么早放弃钢琴我会后悔。',
          },
          {
            en: 'Yet I have not regretted it once, even on the days when my fingers ached.',
            ipa: '/jet aɪ həv nɒt rɪˈɡretɪd ɪt wʌns ˈiːvn ɒn ðə deɪz wen maɪ ˈfɪŋɡəz eɪkt/',
            cn: '但我一次也没后悔过,即使在手指酸痛的日子里。',
          },
          {
            en: 'The inspiration I felt in that church still keeps me practising every evening.',
            ipa: '/ði ˌɪnspəˈreɪʃn aɪ felt ɪn ðæt tʃɜːtʃ stɪl kiːps miː ˈpræktɪsɪŋ ˈevri ˈiːvnɪŋ/',
            cn: '那场教堂里的灵感至今仍让我每晚坚持练琴。',
          },
          {
            en: 'I have learned that one moment can quietly change the direction of a year.',
            ipa: '/aɪ həv lɜːnd ðət wʌn ˈmoʊmənt kən ˈkwaɪətli tʃeɪndʒ ðə dɪˈrekʃn əv ə jɪə/',
            cn: '我明白了,一个瞬间可以悄悄改变一年的方向。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'My Brother Chose Differently', cn: '我哥哥的选择不同' },
        sentences: [
          {
            en: 'My brother heard the same concert, but he decided to keep playing the piano.',
            ipa: '/maɪ ˈbrʌðə hɜːd ðə seɪm ˈkɒnsət bət hi dɪˈsaɪdɪd tə kiːp ˈpleɪɪŋ ðə piˈænoʊ/',
            cn: '我哥哥听了同一场音乐会,但他决定继续弹钢琴。',
          },
          {
            en: 'He says he prefers to build on something he already understands.',
            ipa: '/hi sez hi prɪˈfɜːz tə bɪld ɒn ˈsʌmθɪŋ hi ɔːlˈredi ˌʌndəˈstændz/',
            cn: '他说他更愿意在自己已经理解的东西上继续深入。',
          },
          {
            en: 'For him, mastery means refusing to switch instruments every time he sees something new.',
            ipa: '/fə hɪm ˈmɑːstəri miːnz rɪˈfjuːzɪŋ tə swɪtʃ ˈɪnstrəmənts ˈevri taɪm hi siːz ˈsʌmθɪŋ njuː/',
            cn: '对他来说,精通意味着不能每次见到新东西就换乐器。',
          },
          {
            en: 'I admire his discipline, although I cannot copy it.',
            ipa: '/aɪ ədˈmaɪə hɪz ˈdɪsɪplɪn ɔːlˈðoʊ aɪ ˈkænɒt ˈkɒpi ɪt/',
            cn: '我佩服他的自律,虽然我做不到。',
          },
          {
            en: 'We argue sometimes, but we agree that inspiration arrives without warning.',
            ipa: '/wi ˈɑːɡjuː ˈsʌmtaɪmz bət wi əˈɡriː ðət ˌɪnspəˈreɪʃn əˈraɪvz wɪˈðaʊt ˈwɔːnɪŋ/',
            cn: '我们有时会争论,但都同意:灵感来时毫无预兆。',
          },
          {
            en: 'What matters is whether you choose to act on it.',
            ipa: '/wɒt ˈmætəz ɪz ˈweðə ju tʃuːz tʊ ækt ɒn ɪt/',
            cn: '重要的是你是否选择对它采取行动。',
          },
          {
            en: 'Two siblings, one concert, two different paths — and that seems perfectly fair.',
            ipa: '/tuː ˈsɪblɪŋz wʌn ˈkɒnsət tuː ˈdɪfrənt pɑːθs ənd ðæt siːmz ˈpɜːfɪktli feə/',
            cn: '两个兄妹,一场音乐会,两条不同的路——这看起来再公平不过。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'After violin lesson', cn: '小提琴课后' },
      lines: [
        {
          speaker: 'Ms. Carter',
          en: 'You looked very focused today. What inspired that?',
          ipa: '/ju lʊkt ˈveri ˈfoʊkəst təˈdeɪ wɒt ɪnˈspaɪəd ðæt/',
          cn: '你今天非常专注,是什么启发了你?',
        },
        {
          speaker: 'Sophie',
          en: 'I watched a recording last night and decided to try slowing down.',
          ipa: '/aɪ wɒtʃt ə rɪˈkɔːdɪŋ lɑːst naɪt ənd dɪˈsaɪdɪd tə traɪ ˈsloʊɪŋ daʊn/',
          cn: '我昨晚看了一段录像,决定试着慢下来。',
        },
        {
          speaker: 'Ms. Carter',
          en: 'Do you prefer to practise alone or with a teacher nearby?',
          ipa: '/du ju prɪˈfɜː tə ˈpræktɪs əˈloʊn ɔː wɪð ə ˈtiːtʃə ˈnɪəbaɪ/',
          cn: '你更喜欢一个人练,还是老师在旁边时练?',
        },
        {
          speaker: 'Sophie',
          en: 'Alone, mostly. I need quiet to hear my mistakes.',
          ipa: '/əˈloʊn ˈmoʊstli aɪ niːd ˈkwaɪət tə hɪə maɪ mɪsˈteɪks/',
          cn: '主要是一个人。我需要安静才能听见自己的错误。',
        },
        {
          speaker: 'Ms. Carter',
          en: 'That is a sign of a serious player. Keep choosing the harder path.',
          ipa: '/ðæt ɪz ə saɪn əv ə ˈsɪəriəs ˈpleɪə kiːp ˈtʃuːzɪŋ ðə ˈhɑːdə pɑːθ/',
          cn: '这是认真演奏者的标志。继续选择更难的那条路。',
        },
        {
          speaker: 'Sophie',
          en: 'I will. I do not want to forget why I started.',
          ipa: '/aɪ wɪl aɪ du nɒt wɒnt tə fəˈɡet waɪ aɪ ˈstɑːtɪd/',
          cn: '我会的。我不想忘记自己为什么开始。',
        },
      ],
    },
    questions: [
      {
        q: {
          en: 'What inspired the writer to learn the violin?',
          ipa: '/wɒt ɪnˈspaɪəd ðə ˈraɪtə tə lɜːn ðə vaɪəˈlɪn/',
          cn: '是什么启发了作者去学小提琴?',
        },
        a: {
          en: 'A small concert in a quiet church, where a girl her age performed.',
          ipa: '/ə smɔːl ˈkɒnsət ɪn ə ˈkwaɪət tʃɜːtʃ weər ə ɡɜːl hə eɪdʒ pəˈfɔːmd/',
          cn: '一座安静教堂里的小型音乐会,一个同龄女孩在那里演奏。',
        },
        hint: '在主篇第三、四句。',
      },
      {
        q: {
          en: 'Why does the writer prefer the violin to the piano?',
          ipa: '/waɪ dʌz ðə ˈraɪtə prɪˈfɜː ðə vaɪəˈlɪn tə ðə piˈænoʊ/',
          cn: '为什么作者更喜欢小提琴,而不是钢琴?',
        },
        a: {
          en: 'Because the violin forces her to slow down and listen to every note.',
          ipa: '/bɪˈkɒz ðə vaɪəˈlɪn ˈfɔːsɪz hə tə sloʊ daʊn ənd ˈlɪsn tʊ ˈevri noʊt/',
          cn: '因为小提琴迫使她慢下来,聆听每一个音。',
        },
      },
      {
        q: {
          en: 'How does the brother view his own choice?',
          ipa: '/haʊ dʌz ðə ˈbrʌðə vjuː hɪz oʊn tʃɔɪs/',
          cn: '哥哥如何看待自己的选择?',
        },
        a: {
          en: 'He sees mastery as refusing to switch instruments and instead going deeper.',
          ipa: '/hi siːz ˈmɑːstəri əz rɪˈfjuːzɪŋ tə swɪtʃ ˈɪnstrəmənts ənd ɪnˈsted ˈɡoʊɪŋ ˈdiːpə/',
          cn: '他认为精通就是不换乐器,而是钻得更深。',
        },
      },
      {
        q: {
          en: 'What is the main idea of the passage?',
          ipa: '/wɒt ɪz ðə meɪn aɪˈdɪə əv ðə ˈpæsɪdʒ/',
          cn: '本文的主旨是什么?',
        },
        a: {
          en: 'A single moment of inspiration can quietly redirect the path you take.',
          ipa: '/ə ˈsɪŋɡl ˈmoʊmənt əv ˌɪnspəˈreɪʃn kən ˈkwaɪətli ˌriːdaɪˈrekt ðə pɑːθ ju teɪk/',
          cn: '一个灵感的瞬间可以悄然改变你前行的道路。',
        },
        hint: '主旨题,看主篇结尾两句。',
      },
    ],
    vocabulary: [
      { text: 'inspire', ipa: '/ɪnˈspaɪə/', syllables: ['in', 'spire'], pos: 'verb', meaning: '启发,激励', cefr: 'B1', example: 'The concert inspired her to start learning the violin.' },
      { text: 'inspiration', ipa: '/ˌɪnspəˈreɪʃn/', syllables: ['in', 'spi', 'ra', 'tion'], pos: 'noun', meaning: '灵感', cefr: 'B1', example: 'She found inspiration in an unexpected place.' },
      { text: 'prefer', ipa: '/prɪˈfɜː/', syllables: ['pre', 'fer'], pos: 'verb', meaning: '更喜欢', cefr: 'A2', example: 'I prefer reading to watching TV.' },
      { text: 'decide', ipa: '/dɪˈsaɪd/', syllables: ['de', 'cide'], pos: 'verb', meaning: '决定', cefr: 'A2', example: 'He decided to study abroad.' },
      { text: 'decision', ipa: '/dɪˈsɪʒn/', syllables: ['de', 'ci', 'sion'], pos: 'noun', meaning: '决定', cefr: 'B1' },
      { text: 'choice', ipa: '/tʃɔɪs/', pos: 'noun', meaning: '选择', cefr: 'A2' },
      { text: 'instrument', ipa: '/ˈɪnstrəmənt/', syllables: ['in', 'stru', 'ment'], pos: 'noun', meaning: '乐器,工具', cefr: 'B1' },
      { text: 'violin', ipa: '/ˌvaɪəˈlɪn/', syllables: ['vi', 'o', 'lin'], pos: 'noun', meaning: '小提琴', cefr: 'A2' },
      { text: 'piano', ipa: '/piˈænoʊ/', syllables: ['pi', 'a', 'no'], pos: 'noun', meaning: '钢琴', cefr: 'A1' },
      { text: 'concert', ipa: '/ˈkɒnsət/', syllables: ['con', 'cert'], pos: 'noun', meaning: '音乐会', cefr: 'A2' },
      { text: 'attend', ipa: '/əˈtend/', syllables: ['at', 'tend'], pos: 'verb', meaning: '参加,出席', cefr: 'B1' },
      { text: 'practise', ipa: '/ˈpræktɪs/', syllables: ['prac', 'tise'], pos: 'verb', meaning: '练习', cefr: 'A2' },
      { text: 'note', ipa: '/noʊt/', pos: 'noun', meaning: '音符;笔记', cefr: 'A2' },
      { text: 'force', ipa: '/fɔːs/', pos: 'verb', meaning: '迫使', cefr: 'B1' },
      { text: 'attention', ipa: '/əˈtenʃn/', syllables: ['at', 'ten', 'tion'], pos: 'noun', meaning: '注意力', cefr: 'A2' },
      { text: 'warn', ipa: '/wɔːn/', pos: 'verb', meaning: '警告', cefr: 'B1' },
      { text: 'quit', ipa: '/kwɪt/', pos: 'verb', meaning: '放弃,辞去', cefr: 'B1' },
      { text: 'ache', ipa: '/eɪk/', pos: 'verb', meaning: '疼痛', cefr: 'B1' },
      { text: 'direction', ipa: '/dɪˈrekʃn/', syllables: ['di', 'rec', 'tion'], pos: 'noun', meaning: '方向', cefr: 'A2' },
      { text: 'mastery', ipa: '/ˈmɑːstəri/', syllables: ['mas', 'te', 'ry'], pos: 'noun', meaning: '精通', cefr: 'B2' },
      { text: 'switch', ipa: '/swɪtʃ/', pos: 'verb', meaning: '转换', cefr: 'B1' },
      { text: 'admire', ipa: '/ədˈmaɪə/', syllables: ['ad', 'mire'], pos: 'verb', meaning: '钦佩', cefr: 'B1' },
      { text: 'discipline', ipa: '/ˈdɪsɪplɪn/', syllables: ['dis', 'ci', 'pline'], pos: 'noun', meaning: '自律,纪律', cefr: 'B2' },
      { text: 'argue', ipa: '/ˈɑːɡjuː/', syllables: ['ar', 'gue'], pos: 'verb', meaning: '争论', cefr: 'B1' },
      { text: 'sibling', ipa: '/ˈsɪblɪŋ/', syllables: ['sib', 'ling'], pos: 'noun', meaning: '兄弟姐妹', cefr: 'B1' },
      { text: 'path', ipa: '/pɑːθ/', pos: 'noun', meaning: '道路,路径', cefr: 'A2' },
      { text: 'instead', ipa: '/ɪnˈsted/', syllables: ['in', 'stead'], pos: 'adverb', meaning: '相反,代替', cefr: 'A2' },
      { text: 'forget', ipa: '/fəˈɡet/', syllables: ['for', 'get'], pos: 'verb', meaning: '忘记', cefr: 'A1' },
    ],
    grammar: [
      {
        pattern: 'V + to do (infinitive) vs. V + V-ing (gerund)',
        name: '动词后接不定式 / 动名词的差别',
        explain: '英语动词后接 to do 或 V-ing,语义有差别。decide / want / hope / promise / refuse 后接 to do,表达「想做的下一步动作」;enjoy / mind / finish / avoid / suggest 后接 V-ing,表达「行为本身」。部分动词两者都可接但意思不同:remember to do(记得去做)/ remember doing(记得做过);stop to do(停下来去做)/ stop doing(停止做)。本课重点:decide to do、prefer to do / doing、keep doing。',
        examples: [
          { en: 'I decided to learn the violin.', cn: '我决定学小提琴。' },
          { en: 'I prefer playing alone.', cn: '我更喜欢一个人演奏。' },
          { en: 'He kept practising every evening.', cn: '他每晚坚持练琴。' },
          { en: 'I remember telling you about the concert.', cn: '我记得跟你说过那场音乐会。' },
        ],
      },
      {
        pattern: 'prefer A to B / prefer doing A to doing B',
        name: 'prefer 表偏好',
        explain: 'prefer 后可接名词、to do、doing。比较时用 to(不是 than):I prefer tea to coffee. / I prefer walking to driving. 注意 would prefer 通常接 to do。',
        examples: [
          { en: 'I prefer the violin to the piano.', cn: '比起钢琴我更喜欢小提琴。' },
          { en: 'She prefers reading to watching films.', cn: '她更喜欢阅读而不是看电影。' },
        ],
      },
      {
        pattern: 'force / inspire / warn + sb + to do',
        name: '使役/劝告动词 + 宾语 + to do',
        explain: 'force, inspire, warn, ask, tell, advise 这类动词常接「宾语 + to do」结构,表达让某人做某事。注意 make / let / have 后面是「宾语 + 原形 V」,不带 to。',
        examples: [
          { en: 'The violin forced me to slow down.', cn: '小提琴迫使我慢下来。' },
          { en: 'She inspired him to keep going.', cn: '她激励他继续下去。' },
          { en: 'My teacher warned me not to quit.', cn: '老师警告我不要放弃。' },
        ],
      },
      {
        pattern: 'instead of + N / V-ing',
        name: 'instead of 替代结构',
        explain: 'instead of 后接名词或动名词,表示「而不是……」。它是介词短语,所以后面不接 to do。常与 decided / chose / prefer 搭配使用。',
        examples: [
          { en: 'I learned the violin instead of continuing with the piano.', cn: '我学了小提琴而不是继续弹钢琴。' },
          { en: 'She walked instead of taking the bus.', cn: '她走路而不是坐公交。' },
        ],
      },
      {
        pattern: 'It is + adj + to do / that-clause',
        name: '形式主语 it',
        explain: '当 to do 或 that 从句作主语时,常用 it 作形式主语。结构:It is + 形容词 + (for sb) + to do / that 从句。',
        examples: [
          { en: 'It is hard to forget that moment.', cn: '很难忘记那个瞬间。' },
          { en: 'It seems fair that we made different choices.', cn: '我们做了不同选择,这看起来很公平。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 9 · Things I Disagree With
  // ============================================================
  {
    id: 9,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'Things I Disagree With',
      cn: '我不同意的那些观点',
      slug: 'things-i-disagree-with',
    },
    goals: [
      '能用 however / although / on the other hand 等连接词表达让步与对比',
      '能区分 disagree / oppose / object to 等近义词',
      '能写一段表达温和异议的短文',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Polite Disagreement', cn: '礼貌的异议' },
        sentences: [
          {
            en: 'In my class, disagreeing politely is harder than people think.',
            ipa: '/ɪn maɪ klɑːs ˌdɪsəˈɡriːɪŋ pəˈlaɪtli ɪz ˈhɑːdə ðən ˈpiːpl θɪŋk/',
            cn: '在我的班级里,礼貌地表达异议比人们想象的更难。',
          },
          {
            en: 'Some students raise their voices at once, while others stay silent and nod.',
            ipa: '/sʌm ˈstjuːdnts reɪz ðeə ˈvɔɪsɪz ət wʌns waɪl ˈʌðəz steɪ ˈsaɪlənt ənd nɒd/',
            cn: '有些同学立刻提高嗓门,有些则沉默地点头。',
          },
          {
            en: 'However, neither approach really shows respect for the other person.',
            ipa: '/haʊˈevə ˈnaɪðə əˈproʊtʃ ˈrɪəli ʃoʊz rɪˈspekt fə ði ˈʌðə ˈpɜːsn/',
            cn: '然而,这两种做法其实都不是真正的尊重。',
          },
          {
            en: 'I have come to believe that disagreement is a kind of skill.',
            ipa: '/aɪ həv kʌm tə bɪˈliːv ðət ˌdɪsəˈɡriːmənt ɪz ə kaɪnd əv skɪl/',
            cn: '我渐渐相信,反对其实是一种技能。',
          },
          {
            en: 'You first listen to the other perspective, even if it sounds strange to you.',
            ipa: '/ju fɜːst ˈlɪsn tʊ ði ˈʌðə pəˈspektɪv ˈiːvn ɪf ɪt saʊndz streɪndʒ tə ju/',
            cn: '你要先倾听对方的观点,即便它对你来说很奇怪。',
          },
          {
            en: 'Then you describe what you understood, so that the speaker feels heard.',
            ipa: '/ðen ju dɪˈskraɪb wɒt ju ˌʌndəˈstʊd soʊ ðət ðə ˈspiːkə fiːlz hɜːd/',
            cn: '然后你复述你听到的内容,这样说话者会感到被听见。',
          },
          {
            en: 'Although it is uncomfortable at first, this habit has changed how my classmates argue with me.',
            ipa: '/ɔːlˈðoʊ ɪt ɪz ʌnˈkʌmftəbl ət fɜːst ðɪs ˈhæbɪt həz tʃeɪndʒd haʊ maɪ ˈklɑːsmeɪts ˈɑːɡjuː wɪð miː/',
            cn: '虽然一开始不舒服,但这个习惯改变了同学们和我争论的方式。',
          },
          {
            en: 'I disagree most often with the idea that being loud means being right.',
            ipa: '/aɪ ˌdɪsəˈɡriː moʊst ˈɒfn wɪð ði aɪˈdɪə ðət ˈbiːɪŋ laʊd miːnz ˈbiːɪŋ raɪt/',
            cn: '我最常反对的观点是:嗓门大就等于有道理。',
          },
          {
            en: 'On the other hand, I cannot accept silence as agreement either.',
            ipa: '/ɒn ði ˈʌðə hænd aɪ ˈkænɒt əkˈsept ˈsaɪləns əz əˈɡriːmənt ˈaɪðə/',
            cn: '另一方面,我也不能把沉默当成同意。',
          },
          {
            en: 'Real respect, in my view, means saying what you actually think, but saying it kindly.',
            ipa: '/rɪəl rɪˈspekt ɪn maɪ vjuː miːnz ˈseɪɪŋ wɒt ju ˈæktʃuəli θɪŋk bət ˈseɪɪŋ ɪt ˈkaɪndli/',
            cn: '在我看来,真正的尊重是说出你真正的想法,但要温和地说。',
          },
          {
            en: 'Last week, I told a friend I disagreed with her plan, and she thanked me later.',
            ipa: '/lɑːst wiːk aɪ toʊld ə frend aɪ ˌdɪsəˈɡriːd wɪð hə plæn ənd ʃi θæŋkt miː ˈleɪtə/',
            cn: '上周,我告诉一位朋友我不同意她的计划,后来她感谢了我。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'When I Could Not Speak Up', cn: '当我没能开口的时候' },
        sentences: [
          {
            en: 'There was a meeting last term when I should have spoken, but I did not.',
            ipa: '/ðeə wɒz ə ˈmiːtɪŋ lɑːst tɜːm wen aɪ ʃʊd həv ˈspoʊkən bət aɪ dɪd nɒt/',
            cn: '上学期有一场会议,我本该发言,却没有。',
          },
          {
            en: 'The class voted to cut our reading time, although most of us secretly disagreed.',
            ipa: '/ðə klɑːs ˈvoʊtɪd tə kʌt aʊə ˈriːdɪŋ taɪm ɔːlˈðoʊ moʊst əv ʌs ˈsiːkrɪtli ˌdɪsəˈɡriːd/',
            cn: '班级投票削减了阅读时间,虽然我们大多数人心里并不同意。',
          },
          {
            en: 'I told myself I would speak next time, however small my voice felt.',
            ipa: '/aɪ toʊld maɪˈself aɪ wʊd spiːk nekst taɪm haʊˈevə smɔːl maɪ vɔɪs felt/',
            cn: '我告诉自己,下次我会发言,无论我的声音多小。',
          },
          {
            en: 'Disagreement is not a fight; it is a way of contributing.',
            ipa: '/ˌdɪsəˈɡriːmənt ɪz nɒt ə faɪt ɪt ɪz ə weɪ əv kənˈtrɪbjuːtɪŋ/',
            cn: '反对不是斗争;它是一种贡献。',
          },
          {
            en: 'Although I missed that opportunity, I have promised not to miss the next one.',
            ipa: '/ɔːlˈðoʊ aɪ mɪst ðæt ˌɒpəˈtjuːnəti aɪ həv ˈprɒmɪst nɒt tə mɪs ðə nekst wʌn/',
            cn: '虽然我错过了那个机会,但我已经答应自己不会错过下一次。',
          },
          {
            en: 'That promise still inspires me whenever a hard discussion begins.',
            ipa: '/ðæt ˈprɒmɪs stɪl ɪnˈspaɪəz miː wenˈevə ə hɑːd dɪsˈkʌʃn bɪˈɡɪnz/',
            cn: '每当有艰难的讨论开始时,那个承诺仍在激励我。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'After a class debate', cn: '一次课堂辩论之后' },
      lines: [
        {
          speaker: 'Alex',
          en: 'I felt you disagreed with me, but you stayed quiet.',
          ipa: '/aɪ felt ju ˌdɪsəˈɡriːd wɪð miː bət ju steɪd ˈkwaɪət/',
          cn: '我感觉你不同意我,但你一直没说话。',
        },
        {
          speaker: 'Sophie',
          en: 'I did disagree, however I needed time to find the right words.',
          ipa: '/aɪ dɪd ˌdɪsəˈɡriː haʊˈevə aɪ ˈniːdɪd taɪm tə faɪnd ðə raɪt wɜːdz/',
          cn: '我确实不同意,不过我需要时间找到合适的话。',
        },
        {
          speaker: 'Alex',
          en: 'Tell me now. I would rather hear it than guess.',
          ipa: '/tel miː naʊ aɪ wʊd ˈrɑːðə hɪər ɪt ðən ɡes/',
          cn: '现在告诉我吧。我宁愿听到,也不想猜。',
        },
        {
          speaker: 'Sophie',
          en: 'Your example felt unfair to the people you described.',
          ipa: '/jɔːr ɪɡˈzɑːmpl felt ʌnˈfeə tə ðə ˈpiːpl ju dɪˈskraɪbd/',
          cn: '你举的例子对你描述的那些人来说不公平。',
        },
        {
          speaker: 'Alex',
          en: 'That is fair. Although I do not fully agree, I see your perspective.',
          ipa: '/ðæt ɪz feə ɔːlˈðoʊ aɪ du nɒt ˈfʊli əˈɡriː aɪ siː jɔː pəˈspektɪv/',
          cn: '说得对。虽然我不完全同意,但我理解你的角度。',
        },
        {
          speaker: 'Sophie',
          en: 'Thanks for asking instead of getting angry.',
          ipa: '/θæŋks fər ˈɑːskɪŋ ɪnˈsted əv ˈɡetɪŋ ˈæŋɡri/',
          cn: '谢谢你来问我而不是生气。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'What two unhelpful reactions does the writer mention?', ipa: '/wɒt tuː ʌnˈhelpfl rɪˈækʃnz dʌz ðə ˈraɪtə ˈmenʃn/', cn: '作者提到了哪两种没帮助的反应?' },
        a: { en: 'Raising the voice immediately, or staying silent and just nodding.', ipa: '/ˈreɪzɪŋ ðə vɔɪs ɪˈmiːdiətli ɔː ˈsteɪɪŋ ˈsaɪlənt ənd dʒʌst ˈnɒdɪŋ/', cn: '立刻提高嗓门,或者保持沉默只是点头。' },
      },
      {
        q: { en: 'How does the writer suggest disagreeing well?', ipa: '/haʊ dʌz ðə ˈraɪtə səˈdʒest ˌdɪsəˈɡriːɪŋ wel/', cn: '作者建议如何很好地表达异议?' },
        a: { en: 'First listen to the perspective, then describe it, then say what you actually think kindly.', ipa: '/fɜːst ˈlɪsn tʊ ðə pəˈspektɪv ðen dɪˈskraɪb ɪt ðen seɪ wɒt ju ˈæktʃuəli θɪŋk ˈkaɪndli/', cn: '先倾听观点,然后复述,再温和地说出你真正的想法。' },
      },
      {
        q: { en: 'Why does the companion piece say "disagreement is not a fight"?', ipa: '/waɪ dʌz ðə kəmˈpænjən piːs seɪ ˌdɪsəˈɡriːmənt ɪz nɒt ə faɪt/', cn: '为什么配篇说「反对不是斗争」?' },
        a: { en: 'Because the writer sees disagreement as a way of contributing, not attacking.', ipa: '/bɪˈkɒz ðə ˈraɪtə siːz ˌdɪsəˈɡriːmənt əz ə weɪ əv kənˈtrɪbjuːtɪŋ nɒt əˈtækɪŋ/', cn: '因为作者把反对视为贡献,而非攻击。' },
        hint: '推理题。',
      },
      {
        q: { en: 'What does the word "perspective" mean here?', ipa: '/wɒt dʌz ðə wɜːd pəˈspektɪv miːn hɪə/', cn: 'perspective 在这里是什么意思?' },
        a: { en: 'A way of looking at something — someone\'s viewpoint or angle.', ipa: '/ə weɪ əv ˈlʊkɪŋ ət ˈsʌmθɪŋ ˈsʌmwʌnz ˈvjuːpɔɪnt ɔːr ˈæŋɡl/', cn: '看待事物的方式——某人的观点或角度。' },
      },
    ],
    vocabulary: [
      { text: 'disagree', ipa: '/ˌdɪsəˈɡriː/', syllables: ['dis', 'a', 'gree'], pos: 'verb', meaning: '不同意', cefr: 'A2', example: 'I disagree with that opinion.' },
      { text: 'disagreement', ipa: '/ˌdɪsəˈɡriːmənt/', syllables: ['dis', 'a', 'gree', 'ment'], pos: 'noun', meaning: '分歧', cefr: 'B1' },
      { text: 'agree', ipa: '/əˈɡriː/', pos: 'verb', meaning: '同意', cefr: 'A1' },
      { text: 'agreement', ipa: '/əˈɡriːmənt/', pos: 'noun', meaning: '同意,协议', cefr: 'A2' },
      { text: 'perspective', ipa: '/pəˈspektɪv/', syllables: ['per', 'spec', 'tive'], pos: 'noun', meaning: '观点,视角', cefr: 'B1' },
      { text: 'accept', ipa: '/əkˈsept/', syllables: ['ac', 'cept'], pos: 'verb', meaning: '接受', cefr: 'A2' },
      { text: 'respect', ipa: '/rɪˈspekt/', syllables: ['re', 'spect'], pos: 'noun', meaning: '尊重', cefr: 'A2' },
      { text: 'polite', ipa: '/pəˈlaɪt/', syllables: ['po', 'lite'], pos: 'adjective', meaning: '礼貌的', cefr: 'A2' },
      { text: 'politely', ipa: '/pəˈlaɪtli/', pos: 'adverb', meaning: '礼貌地', cefr: 'B1' },
      { text: 'silent', ipa: '/ˈsaɪlənt/', syllables: ['si', 'lent'], pos: 'adjective', meaning: '沉默的', cefr: 'B1' },
      { text: 'silence', ipa: '/ˈsaɪləns/', pos: 'noun', meaning: '沉默', cefr: 'B1' },
      { text: 'voice', ipa: '/vɔɪs/', pos: 'noun', meaning: '声音,嗓音', cefr: 'A2' },
      { text: 'nod', ipa: '/nɒd/', pos: 'verb', meaning: '点头', cefr: 'B1' },
      { text: 'approach', ipa: '/əˈproʊtʃ/', syllables: ['ap', 'proach'], pos: 'noun', meaning: '方法,办法', cefr: 'B1' },
      { text: 'describe', ipa: '/dɪˈskraɪb/', syllables: ['de', 'scribe'], pos: 'verb', meaning: '描述', cefr: 'A2' },
      { text: 'uncomfortable', ipa: '/ʌnˈkʌmftəbl/', syllables: ['un', 'com', 'fort', 'a', 'ble'], pos: 'adjective', meaning: '不舒服的,尴尬的', cefr: 'B1' },
      { text: 'habit', ipa: '/ˈhæbɪt/', syllables: ['ha', 'bit'], pos: 'noun', meaning: '习惯', cefr: 'A2' },
      { text: 'classmate', ipa: '/ˈklɑːsmeɪt/', syllables: ['class', 'mate'], pos: 'noun', meaning: '同学', cefr: 'A2' },
      { text: 'loud', ipa: '/laʊd/', pos: 'adjective', meaning: '大声的', cefr: 'A2' },
      { text: 'kindly', ipa: '/ˈkaɪndli/', pos: 'adverb', meaning: '温和地', cefr: 'B1' },
      { text: 'actually', ipa: '/ˈæktʃuəli/', syllables: ['ac', 'tu', 'al', 'ly'], pos: 'adverb', meaning: '实际上,真正地', cefr: 'A2' },
      { text: 'vote', ipa: '/voʊt/', pos: 'verb', meaning: '投票', cefr: 'B1' },
      { text: 'meeting', ipa: '/ˈmiːtɪŋ/', pos: 'noun', meaning: '会议', cefr: 'A2' },
      { text: 'contribute', ipa: '/kənˈtrɪbjuːt/', syllables: ['con', 'tri', 'bute'], pos: 'verb', meaning: '贡献', cefr: 'B1' },
      { text: 'discussion', ipa: '/dɪˈskʌʃn/', syllables: ['dis', 'cus', 'sion'], pos: 'noun', meaning: '讨论', cefr: 'A2' },
      { text: 'unfair', ipa: '/ʌnˈfeə/', pos: 'adjective', meaning: '不公平的', cefr: 'B1' },
      { text: 'fight', ipa: '/faɪt/', pos: 'noun', meaning: '战斗,争吵', cefr: 'A2' },
      { text: 'angry', ipa: '/ˈæŋɡri/', pos: 'adjective', meaning: '生气的', cefr: 'A1' },
    ],
    grammar: [
      {
        pattern: 'however / nevertheless (副词,常用逗号断开)',
        name: '让步连接副词 however',
        explain: 'however 是连接副词,不能直接连接两个分句,通常前用句号或分号,后接逗号。例:He tried hard. However, he failed. 而 but 是并列连词,直接连接两个分句:He tried hard, but he failed. 不要写成 However he failed(漏逗号)。',
        examples: [
          { en: 'I did disagree. However, I needed time to find the right words.', cn: '我确实不同意。不过,我需要时间组织语言。' },
          { en: 'It was hard; however, it was worth it.', cn: '这很难,但是值得。' },
        ],
      },
      {
        pattern: 'although / though + clause',
        name: '让步从句 although',
        explain: 'although 是从属连词,引导让步状语从句,后接完整分句。意思相当于「虽然」。注意:although 与 but 不能同时使用。错误:Although it was hard, but I tried. 正确:Although it was hard, I tried.',
        examples: [
          { en: 'Although it is uncomfortable, this habit helps.', cn: '虽然不舒服,这个习惯有帮助。' },
          { en: 'Although I missed that chance, I will not miss the next.', cn: '虽然我错过了那次,我不会错过下一次。' },
        ],
      },
      {
        pattern: 'on the other hand / in contrast',
        name: '对比连接语',
        explain: 'on the other hand 用于呈现对立的另一面,通常前已有 on (the) one hand 或上文一个观点。in contrast 类似但更书面。两者都置于句首,后跟逗号。',
        examples: [
          { en: 'On the other hand, I cannot accept silence as agreement.', cn: '另一方面,我也不能把沉默当成同意。' },
          { en: 'In contrast, my brother prefers to stay quiet.', cn: '相比之下,我哥哥更愿意保持沉默。' },
        ],
      },
      {
        pattern: 'would rather + V (do) than + V (do)',
        name: 'would rather 偏好结构',
        explain: '表达「宁愿……而不愿……」。两个动词都用原形,不带 to。比 prefer 更口语化、强调主观选择。',
        examples: [
          { en: 'I would rather hear it than guess.', cn: '我宁愿听到也不想猜。' },
          { en: 'She would rather walk than wait.', cn: '她宁愿走路也不愿等。' },
        ],
      },
      {
        pattern: 'so that + clause',
        name: '目的状语从句',
        explain: 'so that 引导目的状语从句,意思是「以便……」。从句中常带 can / could / would。注意区别 so + adj + that(如此……以致)。',
        examples: [
          { en: 'You describe what you understood, so that the speaker feels heard.', cn: '你复述你听到的,这样说话者会感到被听见。' },
          { en: 'I spoke clearly so that everyone could follow.', cn: '我说得清楚,这样大家都能跟上。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 10 · When Plans Fall Apart
  // ============================================================
  {
    id: 10,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'When Plans Fall Apart',
      cn: '当计划崩塌的时候',
      slug: 'when-plans-fall-apart',
    },
    goals: [
      '能用 zero conditional 表达普遍规律',
      '能用 first conditional 表达可能发生的未来情况',
      '能写一段描述计划失败后如何调整的短文',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Trip That Did Not Happen', cn: '没能成行的那趟旅行' },
        sentences: [
          {
            en: 'My friends and I had planned a hiking trip for months.',
            ipa: '/maɪ frendz ənd aɪ həd plænd ə ˈhaɪkɪŋ trɪp fə mʌnθs/',
            cn: '我和朋友们已经计划这次徒步好几个月了。',
          },
          {
            en: 'If the weather is bad, the mountain road becomes unsafe — that is simply how it works.',
            ipa: '/ɪf ðə ˈweðər ɪz bæd ðə ˈmaʊntɪn roʊd bɪˈkʌmz ʌnˈseɪf ðæt ɪz ˈsɪmpli haʊ ɪt wɜːks/',
            cn: '如果天气糟糕,山路就会变得不安全——事情就是这样。',
          },
          {
            en: 'On the morning we were supposed to leave, the rain refused to stop.',
            ipa: '/ɒn ðə ˈmɔːnɪŋ wi wə səˈpoʊzd tə liːv ðə reɪn rɪˈfjuːzd tə stɒp/',
            cn: '我们本该出发的那个早晨,雨一直不肯停。',
          },
          {
            en: 'If we go now, we will get stuck halfway, my friend warned.',
            ipa: '/ɪf wi ɡoʊ naʊ wi wɪl ɡet stʌk ˈhɑːfweɪ maɪ frend wɔːnd/',
            cn: '「如果我们现在出发,半路就会被困住,」我朋友警告说。',
          },
          {
            en: 'I was disappointed, however the decision was clearly the right one.',
            ipa: '/aɪ wɒz ˌdɪsəˈpɔɪntɪd haʊˈevə ðə dɪˈsɪʒn wɒz ˈklɪəli ðə raɪt wʌn/',
            cn: '我很失望,但这个决定显然是对的。',
          },
          {
            en: 'We sat in a small café and watched the rain blur the window.',
            ipa: '/wi sæt ɪn ə smɔːl ˈkæfeɪ ənd wɒtʃt ðə reɪn blɜː ðə ˈwɪndoʊ/',
            cn: '我们坐在一家小咖啡馆里,看着雨把窗户模糊。',
          },
          {
            en: 'Although the trip had failed, the conversation that followed surprised me.',
            ipa: '/ɔːlˈðoʊ ðə trɪp həd feɪld ðə ˌkɒnvəˈseɪʃn ðət ˈfɒloʊd səˈpraɪzd miː/',
            cn: '虽然旅行失败了,但接下来的对话却让我惊讶。',
          },
          {
            en: 'We talked about what we feared, what we hoped for, and what we would change about ourselves.',
            ipa: '/wi tɔːkt əˈbaʊt wɒt wi fɪəd wɒt wi hoʊpt fɔː ənd wɒt wi wʊd tʃeɪndʒ əˈbaʊt aʊəˈselvz/',
            cn: '我们聊到害怕的事、期盼的事,以及想改变的自己。',
          },
          {
            en: 'If you cannot adapt, even your best plans will leave you stranded.',
            ipa: '/ɪf ju ˈkænɒt əˈdæpt ˈiːvn jɔː best plænz wɪl liːv ju ˈstrændɪd/',
            cn: '如果你无法适应,再好的计划也会让你陷入困境。',
          },
          {
            en: 'I went home that evening with no photos, but with a clearer sense of my own friends.',
            ipa: '/aɪ went hoʊm ðæt ˈiːvnɪŋ wɪð noʊ ˈfoʊtoʊz bət wɪð ə ˈklɪərə sens əv maɪ oʊn frendz/',
            cn: '那晚我没带照片回家,但更清晰地了解了我的朋友们。',
          },
          {
            en: 'A failed plan, it turns out, can become its own kind of inspiration.',
            ipa: '/ə feɪld plæn ɪt tɜːnz aʊt kən bɪˈkʌm ɪts oʊn kaɪnd əv ˌɪnspəˈreɪʃn/',
            cn: '事实证明,失败的计划本身也能成为一种灵感。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Backup Habit', cn: '一个备用计划的习惯' },
        sentences: [
          {
            en: 'My grandmother always says: if you only have one plan, you have no plan.',
            ipa: '/maɪ ˈɡrændmʌðər ˈɔːlweɪz sez ɪf ju ˈoʊnli həv wʌn plæn ju həv noʊ plæn/',
            cn: '我外婆总说:如果只有一个计划,你就等于没有计划。',
          },
          {
            en: 'She prefers to think through what she will do if her first idea fails.',
            ipa: '/ʃi prɪˈfɜːz tə θɪŋk θruː wɒt ʃi wɪl du ɪf hə fɜːst aɪˈdɪə feɪlz/',
            cn: '她更喜欢提前想清楚,万一第一种方案失败该怎么办。',
          },
          {
            en: 'If the bus is late, she walks. If the rain comes, she carries an umbrella.',
            ipa: '/ɪf ðə bʌs ɪz leɪt ʃi wɔːks ɪf ðə reɪn kʌmz ʃi ˈkæriz ən ʌmˈbrelə/',
            cn: '公交晚了她就步行;下雨了她就带伞。',
          },
          {
            en: 'It looks anxious, but actually it is a quiet form of confidence.',
            ipa: '/ɪt lʊks ˈæŋkʃəs bət ˈæktʃuəli ɪt ɪz ə ˈkwaɪət fɔːm əv ˈkɒnfɪdəns/',
            cn: '看似焦虑,其实这是一种安静的自信。',
          },
          {
            en: 'She trusts that small problems will appear, although she does not know which.',
            ipa: '/ʃi trʌsts ðət smɔːl ˈprɒbləmz wɪl əˈpɪə ɔːlˈðoʊ ʃi dʌz nɒt noʊ wɪtʃ/',
            cn: '她相信小麻烦总会出现,只是不知道是哪一种。',
          },
          {
            en: 'I have started borrowing this habit, and life has become a little less dramatic.',
            ipa: '/aɪ həv ˈstɑːtɪd ˈbɒroʊɪŋ ðɪs ˈhæbɪt ənd laɪf həz bɪˈkʌm ə ˈlɪtl les drəˈmætɪk/',
            cn: '我开始借用这个习惯,生活也不再那么戏剧化。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'In the café during the rain', cn: '雨中咖啡馆里' },
      lines: [
        {
          speaker: 'Jamie',
          en: 'If we leave in an hour, will the road still be open?',
          ipa: '/ɪf wi liːv ɪn ən ˈaʊə wɪl ðə roʊd stɪl bi ˈoʊpən/',
          cn: '如果我们一小时后出发,路还会开放吗?',
        },
        {
          speaker: 'Sophie',
          en: 'Probably not. If the rain continues, the rangers usually close it.',
          ipa: '/ˈprɒbəbli nɒt ɪf ðə reɪn kənˈtɪnjuːz ðə ˈreɪndʒəz ˈjuːʒuəli kloʊz ɪt/',
          cn: '恐怕不会。如果雨继续下,护林员通常会封路。',
        },
        {
          speaker: 'Jamie',
          en: 'Then I would rather stay here than waste a whole day driving.',
          ipa: '/ðen aɪ wʊd ˈrɑːðə steɪ hɪə ðən weɪst ə hoʊl deɪ ˈdraɪvɪŋ/',
          cn: '那我宁愿待在这里,也不愿浪费一整天开车。',
        },
        {
          speaker: 'Sophie',
          en: 'Although I am disappointed, I think we should adapt.',
          ipa: '/ɔːlˈðoʊ aɪ əm ˌdɪsəˈpɔɪntɪd aɪ θɪŋk wi ʃʊd əˈdæpt/',
          cn: '虽然我很失望,但我觉得我们应该调整。',
        },
        {
          speaker: 'Jamie',
          en: 'Let us plan something for next weekend, and bring a backup this time.',
          ipa: '/let ʌs plæn ˈsʌmθɪŋ fə nekst ˈwiːkend ənd brɪŋ ə ˈbækʌp ðɪs taɪm/',
          cn: '我们安排下周末吧,这次准备一个备用方案。',
        },
        {
          speaker: 'Sophie',
          en: 'Agreed. If the weather is fine, we hike; if not, we explore the town.',
          ipa: '/əˈɡriːd ɪf ðə ˈweðər ɪz faɪn wi haɪk ɪf nɒt wi ɪkˈsplɔː ðə taʊn/',
          cn: '同意。天气好就徒步,不好就逛镇子。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'Why did the friends cancel the trip?', ipa: '/waɪ dɪd ðə frendz ˈkænsl ðə trɪp/', cn: '朋友们为什么取消旅行?' },
        a: { en: 'Because heavy rain made the mountain road unsafe.', ipa: '/bɪˈkɒz ˈhevi reɪn meɪd ðə ˈmaʊntɪn roʊd ʌnˈseɪf/', cn: '因为大雨让山路变得不安全。' },
      },
      {
        q: { en: 'What did the writer end up doing instead?', ipa: '/wɒt dɪd ðə ˈraɪtə end ʌp ˈduːɪŋ ɪnˈsted/', cn: '作者最终做了什么?' },
        a: { en: 'They sat in a café and had an unexpectedly meaningful conversation.', ipa: '/ðeɪ sæt ɪn ə ˈkæfeɪ ənd həd ən ʌnɪkˈspektɪdli ˈmiːnɪŋfl ˌkɒnvəˈseɪʃn/', cn: '他们坐在咖啡馆,进行了一场意外深入的谈话。' },
      },
      {
        q: { en: 'What is the grandmother\'s philosophy about plans?', ipa: '/wɒt ɪz ðə ˈɡrændmʌðəz fɪˈlɒsəfi əˈbaʊt plænz/', cn: '外婆对计划有什么看法?' },
        a: { en: 'If you only have one plan, you have no plan — always prepare a backup.', ipa: '/ɪf ju ˈoʊnli həv wʌn plæn ju həv noʊ plæn ˈɔːlweɪz prɪˈpeə ə ˈbækʌp/', cn: '如果只有一个计划,就等于没有计划——总要准备备用方案。' },
      },
      {
        q: { en: 'What does the writer mean by "a failed plan can become inspiration"?', ipa: '/wɒt dʌz ðə ˈraɪtə miːn baɪ ə feɪld plæn kən bɪˈkʌm ˌɪnspəˈreɪʃn/', cn: '作者说「失败的计划也能成为灵感」是什么意思?' },
        a: { en: 'When plans fail, they can lead to unexpected insights and stronger relationships.', ipa: '/wen plænz feɪl ðeɪ kən liːd tʊ ʌnɪkˈspektɪd ˈɪnsaɪts ənd ˈstrɒŋɡə rɪˈleɪʃnʃɪps/', cn: '计划失败时,反而可能带来意外的洞察与更深的关系。' },
        hint: '推断主旨。',
      },
    ],
    vocabulary: [
      { text: 'plan', ipa: '/plæn/', pos: 'noun', meaning: '计划', cefr: 'A1' },
      { text: 'fail', ipa: '/feɪl/', pos: 'verb', meaning: '失败', cefr: 'A2' },
      { text: 'failed', ipa: '/feɪld/', pos: 'adjective', meaning: '失败的', cefr: 'B1' },
      { text: 'adapt', ipa: '/əˈdæpt/', syllables: ['a', 'dapt'], pos: 'verb', meaning: '适应,调整', cefr: 'B1', example: 'You must adapt when plans change.' },
      { text: 'hiking', ipa: '/ˈhaɪkɪŋ/', syllables: ['hi', 'king'], pos: 'noun', meaning: '远足,徒步', cefr: 'B1' },
      { text: 'mountain', ipa: '/ˈmaʊntɪn/', syllables: ['moun', 'tain'], pos: 'noun', meaning: '山', cefr: 'A1' },
      { text: 'unsafe', ipa: '/ʌnˈseɪf/', pos: 'adjective', meaning: '不安全的', cefr: 'B1' },
      { text: 'refuse', ipa: '/rɪˈfjuːz/', syllables: ['re', 'fuse'], pos: 'verb', meaning: '拒绝', cefr: 'B1' },
      { text: 'stuck', ipa: '/stʌk/', pos: 'adjective', meaning: '被困住的', cefr: 'B1' },
      { text: 'halfway', ipa: '/ˈhɑːfweɪ/', syllables: ['half', 'way'], pos: 'adverb', meaning: '半路,半途', cefr: 'B1' },
      { text: 'disappointed', ipa: '/ˌdɪsəˈpɔɪntɪd/', syllables: ['dis', 'a', 'ppoint', 'ed'], pos: 'adjective', meaning: '失望的', cefr: 'A2' },
      { text: 'café', ipa: '/ˈkæfeɪ/', pos: 'noun', meaning: '咖啡馆', cefr: 'A1' },
      { text: 'blur', ipa: '/blɜː/', pos: 'verb', meaning: '使模糊', cefr: 'B2' },
      { text: 'fear', ipa: '/fɪə/', pos: 'verb', meaning: '害怕', cefr: 'B1' },
      { text: 'hope', ipa: '/hoʊp/', pos: 'verb', meaning: '希望', cefr: 'A1' },
      { text: 'conversation', ipa: '/ˌkɒnvəˈseɪʃn/', syllables: ['con', 'ver', 'sa', 'tion'], pos: 'noun', meaning: '对话', cefr: 'A2' },
      { text: 'stranded', ipa: '/ˈstrændɪd/', syllables: ['stran', 'ded'], pos: 'adjective', meaning: '滞留的,被困的', cefr: 'B2' },
      { text: 'photo', ipa: '/ˈfoʊtoʊ/', pos: 'noun', meaning: '照片', cefr: 'A1' },
      { text: 'sense', ipa: '/sens/', pos: 'noun', meaning: '感觉,意识', cefr: 'A2' },
      { text: 'backup', ipa: '/ˈbækʌp/', syllables: ['back', 'up'], pos: 'noun', meaning: '备用方案', cefr: 'B1' },
      { text: 'umbrella', ipa: '/ʌmˈbrelə/', syllables: ['um', 'brel', 'la'], pos: 'noun', meaning: '雨伞', cefr: 'A2' },
      { text: 'anxious', ipa: '/ˈæŋkʃəs/', syllables: ['an', 'xious'], pos: 'adjective', meaning: '焦虑的', cefr: 'B1' },
      { text: 'confidence', ipa: '/ˈkɒnfɪdəns/', syllables: ['con', 'fi', 'dence'], pos: 'noun', meaning: '自信', cefr: 'B1' },
      { text: 'borrow', ipa: '/ˈbɒroʊ/', syllables: ['bor', 'row'], pos: 'verb', meaning: '借用', cefr: 'A2' },
      { text: 'dramatic', ipa: '/drəˈmætɪk/', syllables: ['dra', 'ma', 'tic'], pos: 'adjective', meaning: '戏剧化的', cefr: 'B1' },
      { text: 'ranger', ipa: '/ˈreɪndʒə/', syllables: ['ran', 'ger'], pos: 'noun', meaning: '护林员', cefr: 'B2' },
      { text: 'cancel', ipa: '/ˈkænsl/', syllables: ['can', 'cel'], pos: 'verb', meaning: '取消', cefr: 'A2' },
      { text: 'explore', ipa: '/ɪkˈsplɔː/', syllables: ['ex', 'plore'], pos: 'verb', meaning: '探索', cefr: 'B1' },
    ],
    grammar: [
      {
        pattern: 'If + present, present (zero conditional)',
        name: '零条件句:普遍真理 / 规律',
        explain: 'zero conditional 表达「事实就是这样」的普遍规律或自然法则。两个分句都用一般现在时。意思接近 when。例:If you heat ice, it melts.(冰加热就会化。)注意它与 first conditional 的区别:first conditional 谈具体未来某一次,而 zero 谈通则。',
        examples: [
          { en: 'If the weather is bad, the road becomes unsafe.', cn: '如果天气糟糕,路就会变得不安全。' },
          { en: 'If you cannot adapt, plans leave you stranded.', cn: '如果你不会调整,计划会让你陷入困境。' },
        ],
      },
      {
        pattern: 'If + present, will + V (first conditional)',
        name: '第一条件句:可能发生的未来',
        explain: 'first conditional 谈论将来可能发生的具体情况。条件分句用一般现在时(不能用 will),主句用 will / can / may + 原形动词。例:If it rains tomorrow, we will stay home.',
        examples: [
          { en: 'If we go now, we will get stuck halfway.', cn: '如果我们现在出发,半路会被困住。' },
          { en: 'If the weather is fine, we will hike.', cn: '如果天气好,我们就去徒步。' },
        ],
      },
      {
        pattern: 'be supposed to + V',
        name: 'be supposed to 应该,本应',
        explain: '表示「按计划/规则应该……」。常带有「但实际没做到」的隐含意思。过去式 was/were supposed to 强调「本应却没」。',
        examples: [
          { en: 'We were supposed to leave at six.', cn: '我们本该六点出发。' },
          { en: 'You are supposed to bring an umbrella.', cn: '你本该带把伞。' },
        ],
      },
      {
        pattern: 'turn out (to be / that)',
        name: 'turn out 结果证明',
        explain: '表示「结果证明……」。后可接形容词、to be、that 从句。It turns out (that) … 是常见结构。',
        examples: [
          { en: 'A failed plan turns out to be its own kind of inspiration.', cn: '失败的计划原来是另一种灵感。' },
          { en: 'It turned out that the road was closed.', cn: '结果证明那条路被封了。' },
        ],
      },
      {
        pattern: 'end up + V-ing / with N',
        name: 'end up 最后变成',
        explain: '表示「最终(以某种方式)收场」。后接 V-ing 或 with + 名词。带有「不是原本计划,但最后这样了」的语气。',
        examples: [
          { en: 'We ended up sitting in a café all afternoon.', cn: '我们最后在咖啡馆坐了一下午。' },
          { en: 'I ended up with a clearer sense of my friends.', cn: '我最终对朋友有了更清晰的认识。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 11 · A Book That Changed Me
  // ============================================================
  {
    id: 11,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'A Book That Changed Me',
      cn: '一本改变了我的书',
      slug: 'a-book-that-changed-me',
    },
    goals: [
      '能用限定性定语从句修饰人或物',
      '能区分 who / which / that / whose 的用法',
      '能写一段评论一本书对你产生影响的短文',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Novel I Read Twice', cn: '我读了两遍的小说' },
        sentences: [
          {
            en: 'There is a novel that I read twice in the same year.',
            ipa: '/ðeə ɪz ə ˈnɒvl ðət aɪ red twaɪs ɪn ðə seɪm jɪə/',
            cn: '有一本小说,我在同一年里读了两遍。',
          },
          {
            en: 'It is a story which is set in a small coastal town in the 1970s.',
            ipa: '/ɪt ɪz ə ˈstɔːri wɪtʃ ɪz set ɪn ə smɔːl ˈkoʊstl taʊn ɪn ðə ˈnaɪntiːn ˈsevəntiz/',
            cn: '故事发生在二十世纪七十年代的一个海边小镇。',
          },
          {
            en: 'The main character is a girl whose mother has just died.',
            ipa: '/ðə meɪn ˈkærəktə ɪz ə ɡɜːl huːz ˈmʌðə həz dʒʌst daɪd/',
            cn: '主角是一个母亲刚去世的女孩。',
          },
          {
            en: 'She lives with an aunt who barely speaks to her.',
            ipa: '/ʃi lɪvz wɪð ən ɑːnt huː ˈbeəli spiːks tə hə/',
            cn: '她和一个几乎不与她说话的姨妈住在一起。',
          },
          {
            en: 'The theme that struck me most was the slow rebuilding of trust.',
            ipa: '/ðə θiːm ðət strʌk miː moʊst wɒz ðə sloʊ ˌriːˈbɪldɪŋ əv trʌst/',
            cn: '最让我震撼的主题是信任的缓慢重建。',
          },
          {
            en: 'However, what I love is not the plot but the way the author describes silence.',
            ipa: '/haʊˈevə wɒt aɪ lʌv ɪz nɒt ðə plɒt bət ðə weɪ ði ˈɔːθə dɪˈskraɪbz ˈsaɪləns/',
            cn: '然而,我真正喜欢的不是情节,而是作者描写沉默的方式。',
          },
          {
            en: 'Whole pages pass with almost no dialogue, which somehow feels honest.',
            ipa: '/hoʊl ˈpeɪdʒɪz pɑːs wɪð ˈɔːlmoʊst noʊ ˈdaɪəlɒɡ wɪtʃ ˈsʌmhaʊ fiːlz ˈɒnɪst/',
            cn: '整页整页几乎没有对话,这反而让人觉得真实。',
          },
          {
            en: 'On my first reading, I cared about whether the girl would forgive her aunt.',
            ipa: '/ɒn maɪ fɜːst ˈriːdɪŋ aɪ keəd əˈbaʊt ˈweðə ðə ɡɜːl wʊd fəˈɡɪv hə ɑːnt/',
            cn: '第一次读时,我关心女孩会不会原谅姨妈。',
          },
          {
            en: 'On my second reading, I noticed every small kindness that the aunt had quietly offered.',
            ipa: '/ɒn maɪ ˈsekənd ˈriːdɪŋ aɪ ˈnoʊtɪst ˈevri smɔːl ˈkaɪndnəs ðət ði ɑːnt həd ˈkwaɪətli ˈɒfəd/',
            cn: '第二次读时,我注意到姨妈悄悄给予的每一个小小的善意。',
          },
          {
            en: 'A book that you can re-read like this is a book that grows with you.',
            ipa: '/ə bʊk ðət ju kən riːˈriːd laɪk ðɪs ɪz ə bʊk ðət ɡroʊz wɪð ju/',
            cn: '一本能这样重读的书,是一本与你一起成长的书。',
          },
          {
            en: 'It taught me that some characters reveal themselves only when you choose to read again.',
            ipa: '/ɪt tɔːt miː ðət sʌm ˈkærəktəz rɪˈviːl ðəmˈselvz ˈoʊnli wen ju tʃuːz tə riːd əˈɡen/',
            cn: '它让我明白,有些角色只有当你选择再读一遍时才会露出真面目。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'Why I Keep a Reading Journal', cn: '为什么我坚持写阅读日志' },
        sentences: [
          {
            en: 'I have a small notebook in which I write one line about every book I finish.',
            ipa: '/aɪ həv ə smɔːl ˈnoʊtbʊk ɪn wɪtʃ aɪ raɪt wʌn laɪn əˈbaʊt ˈevri bʊk aɪ ˈfɪnɪʃ/',
            cn: '我有一本小本子,里面给每读完的书写一句话。',
          },
          {
            en: 'The line is the sentence that I want to remember a year later.',
            ipa: '/ðə laɪn ɪz ðə ˈsentəns ðət aɪ wɒnt tə rɪˈmembər ə jɪə ˈleɪtə/',
            cn: '那句话是我希望一年后还记得的话。',
          },
          {
            en: 'It can be a quote, a feeling, or a question that the author left open.',
            ipa: '/ɪt kən bi ə kwoʊt ə ˈfiːlɪŋ ɔːr ə ˈkwestʃən ðət ði ˈɔːθə left ˈoʊpən/',
            cn: '可以是一句引文、一种感觉,或者作者留下的开放性问题。',
          },
          {
            en: 'When I look back, I can see how my taste has changed over the years.',
            ipa: '/wen aɪ lʊk bæk aɪ kən siː haʊ maɪ teɪst həz tʃeɪndʒd ˈoʊvə ðə jɪəz/',
            cn: '回头看,我能看到这些年里自己品味的变化。',
          },
          {
            en: 'Books which I once loved sometimes look thinner now, and that is fine.',
            ipa: '/bʊks wɪtʃ aɪ wʌns lʌvd ˈsʌmtaɪmz lʊk ˈθɪnə naʊ ənd ðæt ɪz faɪn/',
            cn: '曾经热爱的书,现在有时显得单薄,这没关系。',
          },
          {
            en: 'Reading, after all, is a conversation between who you were and who you are.',
            ipa: '/ˈriːdɪŋ ˈɑːftər ɔːl ɪz ə ˌkɒnvəˈseɪʃn bɪˈtwiːn huː ju wɜː ənd huː ju ɑː/',
            cn: '毕竟,阅读是过去的你与现在的你的一场对话。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Sharing books at lunch', cn: '午餐时分享读物' },
      lines: [
        {
          speaker: 'Alex',
          en: 'Which book have you re-read most often?',
          ipa: '/wɪtʃ bʊk həv ju riːˈred moʊst ˈɒfn/',
          cn: '你最常重读的是哪本书?',
        },
        {
          speaker: 'Sophie',
          en: 'A novel about a girl whose mother has just died.',
          ipa: '/ə ˈnɒvl əˈbaʊt ə ɡɜːl huːz ˈmʌðə həz dʒʌst daɪd/',
          cn: '一本讲一个母亲刚去世的女孩的小说。',
        },
        {
          speaker: 'Alex',
          en: 'That sounds heavy. What is the part that you remember most?',
          ipa: '/ðæt saʊndz ˈhevi wɒt ɪz ðə pɑːt ðət ju rɪˈmembə moʊst/',
          cn: '听上去很沉重。你最记得哪一部分?',
        },
        {
          speaker: 'Sophie',
          en: 'A page where the aunt silently puts a coat over the girl who has fallen asleep.',
          ipa: '/ə peɪdʒ weər ði ɑːnt ˈsaɪləntli pʊts ə koʊt ˈoʊvə ðə ɡɜːl huː həz ˈfɔːlən əˈsliːp/',
          cn: '其中一页,姨妈默默给睡着的女孩盖上一件外套。',
        },
        {
          speaker: 'Alex',
          en: 'Why does that scene matter to you?',
          ipa: '/waɪ dʌz ðæt siːn ˈmætə tə ju/',
          cn: '为什么那一幕对你重要?',
        },
        {
          speaker: 'Sophie',
          en: 'Because love that is shown without words is the love I trust most.',
          ipa: '/bɪˈkɒz lʌv ðət ɪz ʃoʊn wɪˈðaʊt wɜːdz ɪz ðə lʌv aɪ trʌst moʊst/',
          cn: '因为不靠语言表达的爱,是我最信任的爱。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'What kind of book is the writer describing?', ipa: '/wɒt kaɪnd əv bʊk ɪz ðə ˈraɪtə dɪˈskraɪbɪŋ/', cn: '作者描述的是哪类书?' },
        a: { en: 'A novel set in a small coastal town in the 1970s about a grieving girl.', ipa: '/ə ˈnɒvl set ɪn ə smɔːl ˈkoʊstl taʊn ɪn ðə ˈnaɪntiːn ˈsevəntiz əˈbaʊt ə ˈɡriːvɪŋ ɡɜːl/', cn: '一部以七十年代海边小镇为背景、讲述一个悲伤女孩的小说。' },
      },
      {
        q: { en: 'What changed between the first and second readings?', ipa: '/wɒt tʃeɪndʒd bɪˈtwiːn ðə fɜːst ənd ˈsekənd ˈriːdɪŋz/', cn: '第一次和第二次阅读之间发生了什么变化?' },
        a: { en: 'The first time, the writer focused on plot; the second time, on small acts of kindness.', ipa: '/ðə fɜːst taɪm ðə ˈraɪtə ˈfoʊkəst ɒn plɒt ðə ˈsekənd taɪm ɒn smɔːl ækts əv ˈkaɪndnəs/', cn: '第一次关注情节,第二次关注小小的善意。' },
      },
      {
        q: { en: 'Why does the writer keep a reading journal?', ipa: '/waɪ dʌz ðə ˈraɪtə kiːp ə ˈriːdɪŋ ˈdʒɜːnl/', cn: '作者为什么写阅读日志?' },
        a: { en: 'To track how her taste and self change over time through what she remembers.', ipa: '/tə træk haʊ hə teɪst ənd self tʃeɪndʒ ˈoʊvə taɪm θruː wɒt ʃi rɪˈmembəz/', cn: '为了通过她记住的内容,追踪自己的品味与自我随时间的变化。' },
      },
      {
        q: { en: 'What does "a book that grows with you" mean?', ipa: '/wɒt dʌz ə bʊk ðət ɡroʊz wɪð ju miːn/', cn: '「与你一起成长的书」是什么意思?' },
        a: { en: 'A book that gives new meaning each time you re-read it as you change.', ipa: '/ə bʊk ðət ɡɪvz njuː ˈmiːnɪŋ iːtʃ taɪm ju riːˈriːd ɪt əz ju tʃeɪndʒ/', cn: '一本你每次重读都因自身改变而获得新意义的书。' },
        hint: '词义/比喻题。',
      },
    ],
    vocabulary: [
      { text: 'novel', ipa: '/ˈnɒvl/', syllables: ['nov', 'el'], pos: 'noun', meaning: '小说', cefr: 'A2' },
      { text: 'character', ipa: '/ˈkærəktə/', syllables: ['char', 'ac', 'ter'], pos: 'noun', meaning: '人物,角色', cefr: 'B1' },
      { text: 'theme', ipa: '/θiːm/', pos: 'noun', meaning: '主题', cefr: 'B1', example: 'The theme of the novel is forgiveness.' },
      { text: 'plot', ipa: '/plɒt/', pos: 'noun', meaning: '情节', cefr: 'B1' },
      { text: 'author', ipa: '/ˈɔːθə/', syllables: ['au', 'thor'], pos: 'noun', meaning: '作者', cefr: 'A2' },
      { text: 'influence', ipa: '/ˈɪnfluəns/', syllables: ['in', 'flu', 'ence'], pos: 'noun', meaning: '影响', cefr: 'B1' },
      { text: 'coastal', ipa: '/ˈkoʊstl/', syllables: ['coas', 'tal'], pos: 'adjective', meaning: '沿海的', cefr: 'B1' },
      { text: 'grieve', ipa: '/ɡriːv/', pos: 'verb', meaning: '悲伤', cefr: 'B2' },
      { text: 'aunt', ipa: '/ɑːnt/', pos: 'noun', meaning: '姨妈,姑妈', cefr: 'A1' },
      { text: 'barely', ipa: '/ˈbeəli/', syllables: ['bare', 'ly'], pos: 'adverb', meaning: '几乎不', cefr: 'B1' },
      { text: 'rebuilding', ipa: '/ˌriːˈbɪldɪŋ/', syllables: ['re', 'build', 'ing'], pos: 'noun', meaning: '重建', cefr: 'B2' },
      { text: 'trust', ipa: '/trʌst/', pos: 'noun', meaning: '信任', cefr: 'B1' },
      { text: 'forgive', ipa: '/fəˈɡɪv/', syllables: ['for', 'give'], pos: 'verb', meaning: '原谅', cefr: 'B1' },
      { text: 'kindness', ipa: '/ˈkaɪndnəs/', syllables: ['kind', 'ness'], pos: 'noun', meaning: '善意', cefr: 'B1' },
      { text: 'reveal', ipa: '/rɪˈviːl/', syllables: ['re', 'veal'], pos: 'verb', meaning: '揭示', cefr: 'B1' },
      { text: 'page', ipa: '/peɪdʒ/', pos: 'noun', meaning: '一页', cefr: 'A1' },
      { text: 'quote', ipa: '/kwoʊt/', pos: 'noun', meaning: '引文', cefr: 'B1' },
      { text: 'taste', ipa: '/teɪst/', pos: 'noun', meaning: '品味', cefr: 'B1' },
      { text: 'thinner', ipa: '/ˈθɪnə/', pos: 'adjective', meaning: '更单薄的', cefr: 'A2' },
      { text: 'journal', ipa: '/ˈdʒɜːnl/', syllables: ['jour', 'nal'], pos: 'noun', meaning: '日志,期刊', cefr: 'B1' },
      { text: 'somehow', ipa: '/ˈsʌmhaʊ/', syllables: ['some', 'how'], pos: 'adverb', meaning: '不知怎么的', cefr: 'B1' },
      { text: 'honest', ipa: '/ˈɒnɪst/', syllables: ['hon', 'est'], pos: 'adjective', meaning: '真诚的', cefr: 'A2' },
      { text: 'whether', ipa: '/ˈweðə/', syllables: ['wheth', 'er'], pos: 'conjunction', meaning: '是否', cefr: 'B1' },
      { text: 'notice', ipa: '/ˈnoʊtɪs/', syllables: ['no', 'tice'], pos: 'verb', meaning: '注意到', cefr: 'A2' },
      { text: 'silently', ipa: '/ˈsaɪləntli/', pos: 'adverb', meaning: '悄悄地', cefr: 'B1' },
      { text: 'asleep', ipa: '/əˈsliːp/', pos: 'adjective', meaning: '睡着的', cefr: 'A2' },
      { text: 'grow', ipa: '/ɡroʊ/', pos: 'verb', meaning: '成长', cefr: 'A1' },
    ],
    grammar: [
      {
        pattern: 'N + that / which + V (defining relative clause, 物)',
        name: '限定性定语从句:that / which 修饰物',
        explain: '限定性定语从句给前面的名词提供必要信息(没有它句子意思不完整),前后不加逗号。修饰物时用 that 或 which,that 更口语。从句中作主语时不能省略,作宾语时可以省略。',
        examples: [
          { en: 'The theme that struck me most was trust.', cn: '最打动我的主题是信任。' },
          { en: 'It is a story which is set in a small town.', cn: '这是一个发生在小镇上的故事。' },
        ],
      },
      {
        pattern: 'N + who / that + V (defining relative clause, 人)',
        name: '限定性定语从句:who / that 修饰人',
        explain: '修饰人用 who(主语/宾语)或 whom(正式宾语),口语中也可用 that。作宾语时可以省略关系词。例:the girl (who/that) I met yesterday.',
        examples: [
          { en: 'She lives with an aunt who barely speaks to her.', cn: '她和一个几乎不与她说话的姨妈住在一起。' },
          { en: 'The author who wrote this book is unknown to me.', cn: '写这本书的作者我并不认识。' },
        ],
      },
      {
        pattern: 'N + whose + N + V',
        name: '限定性定语从句:whose 修饰所属',
        explain: 'whose 表「……的」,既可指人也可指物的所属关系。从句中 whose + 名词整体作主语或宾语成分。例:a book whose cover is red.',
        examples: [
          { en: 'The main character is a girl whose mother has just died.', cn: '主角是一个母亲刚去世的女孩。' },
          { en: 'I met a writer whose novels I admire.', cn: '我见到了一位我欣赏其小说的作家。' },
        ],
      },
      {
        pattern: 'preposition + which (formal)',
        name: '介词 + which 引导的定语从句',
        explain: '正式书面语可把介词提到 which 前:in which / on which / for which。口语中往往把介词留在从句末:the notebook which I write in。注意不能用 in that。',
        examples: [
          { en: 'I have a notebook in which I write one line about every book.', cn: '我有一个本子,里面给每本书写一句话。' },
          { en: 'The day on which we met was rainy.', cn: '我们见面的那天下雨了。' },
        ],
      },
      {
        pattern: 'what + clause (= the thing(s) that)',
        name: 'what 引导名词性从句',
        explain: 'what 等于「the thing(s) that」,引导名词性从句,作主语、宾语或表语。注意:what 不能修饰前面已有的名词;若有先行词须用 that / which。',
        examples: [
          { en: 'What I love is the way the author describes silence.', cn: '我喜欢的是作者描写沉默的方式。' },
          { en: 'I noticed what the aunt had quietly offered.', cn: '我注意到了姨妈悄悄给予的东西。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 12 · Letters Across Generations
  // ============================================================
  {
    id: 12,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'Letters Across Generations',
      cn: '跨越几代人的书信',
      slug: 'letters-across-generations',
    },
    goals: [
      '能识别并使用基本被动语态(一般现在、一般过去)',
      '能用 generation / tradition / exchange 等词族描述代际话题',
      '能写一段比较长辈与年轻人书信习惯的短文',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'A Box of Old Letters', cn: '一盒旧信' },
        sentences: [
          {
            en: 'A wooden box was discovered in my grandmother\'s attic last summer.',
            ipa: '/ə ˈwʊdn bɒks wɒz dɪsˈkʌvəd ɪn maɪ ˈɡrændmʌðəz ˈætɪk lɑːst ˈsʌmə/',
            cn: '去年夏天,在外婆的阁楼里发现了一个木盒。',
          },
          {
            en: 'Inside it, more than two hundred letters had been carefully kept for decades.',
            ipa: '/ɪnˈsaɪd ɪt mɔː ðən tuː ˈhʌndrəd ˈletəz həd biːn ˈkeəfəli kept fə ˈdekeɪdz/',
            cn: '里面,两百多封信被小心地保存了几十年。',
          },
          {
            en: 'Most of them were written between my grandmother and her best friend in the 1960s.',
            ipa: '/moʊst əv ðəm wə ˈrɪtn bɪˈtwiːn maɪ ˈɡrændmʌðər ənd hə best frend ɪn ðə ˈnaɪntiːn ˈsɪkstiz/',
            cn: '大多数信是六十年代外婆和她最好的朋友互写的。',
          },
          {
            en: 'A letter, in those days, was sometimes the only way two people could exchange news.',
            ipa: '/ə ˈletə ɪn ðoʊz deɪz wɒz ˈsʌmtaɪmz ði ˈoʊnli weɪ tuː ˈpiːpl kʊd ɪksˈtʃeɪndʒ njuːz/',
            cn: '在那个年代,书信有时是两个人交换近况的唯一方式。',
          },
          {
            en: 'I was surprised by how slowly each thought had been built up.',
            ipa: '/aɪ wɒz səˈpraɪzd baɪ haʊ ˈsloʊli iːtʃ θɔːt həd biːn bɪlt ʌp/',
            cn: '我惊讶于每一个念头都是被慢慢建立起来的。',
          },
          {
            en: 'A letter is rarely sent without being read again and again before it leaves the desk.',
            ipa: '/ə ˈletə ɪz ˈreəli sent wɪˈðaʊt ˈbiːɪŋ red əˈɡen ənd əˈɡen bɪˈfɔːr ɪt liːvz ðə desk/',
            cn: '一封信很少在没有反复重读的情况下就被寄出。',
          },
          {
            en: 'My grandmother explained that the tradition had been quietly passed down by her own mother.',
            ipa: '/maɪ ˈɡrændmʌðər ɪkˈspleɪnd ðət ðə trəˈdɪʃn həd biːn ˈkwaɪətli pɑːst daʊn baɪ hər oʊn ˈmʌðə/',
            cn: '外婆解释说,这个传统是由她母亲悄悄传下来的。',
          },
          {
            en: 'However, in our generation, messages are sent the moment they are typed.',
            ipa: '/haʊˈevə ɪn ˈaʊə ˌdʒenəˈreɪʃn ˈmesɪdʒɪz ə sent ðə ˈmoʊmənt ðeɪ ə taɪpt/',
            cn: '然而,在我们这代,消息一打出来就发送出去了。',
          },
          {
            en: 'I decided to write one slow letter every month, although it felt strange at first.',
            ipa: '/aɪ dɪˈsaɪdɪd tə raɪt wʌn sloʊ ˈletə ˈevri mʌnθ ɔːlˈðoʊ ɪt felt streɪndʒ ət fɜːst/',
            cn: '我决定每月写一封慢信,虽然一开始觉得奇怪。',
          },
          {
            en: 'The first one was sent to my grandmother, who had inspired the idea.',
            ipa: '/ðə fɜːst wʌn wɒz sent tə maɪ ˈɡrændmʌðə huː həd ɪnˈspaɪəd ði aɪˈdɪə/',
            cn: '第一封寄给了外婆,正是她启发了这个想法。',
          },
          {
            en: 'Two weeks later, a thick envelope was placed quietly on my pillow.',
            ipa: '/tuː wiːks ˈleɪtə ə θɪk ˈenvəloʊp wɒz pleɪst ˈkwaɪətli ɒn maɪ ˈpɪloʊ/',
            cn: '两周后,一封厚厚的信被静静放在我的枕头上。',
          },
          {
            en: 'A generation, I realised, can be reached by paper as well as by screens.',
            ipa: '/ə ˌdʒenəˈreɪʃn aɪ ˈrɪəlaɪzd kən bi riːtʃt baɪ ˈpeɪpər əz wel əz baɪ skriːnz/',
            cn: '我意识到,与上一代沟通,可以通过纸,也可以通过屏幕。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'Why Letters Slow Time', cn: '为什么书信让时间变慢' },
        sentences: [
          {
            en: 'When a message is typed, it is often gone before the thought is finished.',
            ipa: '/wen ə ˈmesɪdʒ ɪz taɪpt ɪt ɪz ˈɒfn ɡɒn bɪˈfɔː ðə θɔːt ɪz ˈfɪnɪʃt/',
            cn: '当消息被打字发送时,常常念头还没成形它就消失了。',
          },
          {
            en: 'Letters, on the other hand, are folded, addressed, and carried by hand.',
            ipa: '/ˈletəz ɒn ði ˈʌðə hænd ə ˈfoʊldɪd əˈdrest ənd ˈkærɪd baɪ hænd/',
            cn: '而书信被折好、写上地址、由人手送达。',
          },
          {
            en: 'Each step gives you another chance to change your mind.',
            ipa: '/iːtʃ step ɡɪvz ju əˈnʌðə tʃɑːns tə tʃeɪndʒ jɔː maɪnd/',
            cn: '每一步都给你一次改主意的机会。',
          },
          {
            en: 'Although a letter is slower, it carries the weight of the time it took.',
            ipa: '/ɔːlˈðoʊ ə ˈletə ɪz ˈsloʊə ɪt ˈkæriz ðə weɪt əv ðə taɪm ɪt tʊk/',
            cn: '虽然书信更慢,但它承载着写信所花的时间。',
          },
          {
            en: 'My friends laugh at me, however they always read what I send.',
            ipa: '/maɪ frendz lɑːf ət miː haʊˈevə ðeɪ ˈɔːlweɪz riːd wɒt aɪ send/',
            cn: '我朋友会笑我,但他们总会读我寄出的内容。',
          },
          {
            en: 'Slowness, in this case, has become a small form of respect.',
            ipa: '/ˈsloʊnəs ɪn ðɪs keɪs həz bɪˈkʌm ə smɔːl fɔːm əv rɪˈspekt/',
            cn: '在这件事上,慢已经成为一种小小的尊重。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Reading old letters with grandmother', cn: '与外婆一起读旧信' },
      lines: [
        {
          speaker: 'Grandma',
          en: 'These were written before your mother was born.',
          ipa: '/ðiːz wə ˈrɪtn bɪˈfɔː jɔː ˈmʌðə wɒz bɔːn/',
          cn: '这些信是在你妈妈出生之前写的。',
        },
        {
          speaker: 'Sophie',
          en: 'How long did one letter usually take to arrive?',
          ipa: '/haʊ lɒŋ dɪd wʌn ˈletə ˈjuːʒuəli teɪk tʊ əˈraɪv/',
          cn: '一封信通常要多久才能寄到?',
        },
        {
          speaker: 'Grandma',
          en: 'About a week, although some were delayed by the weather.',
          ipa: '/əˈbaʊt ə wiːk ɔːlˈðoʊ sʌm wə dɪˈleɪd baɪ ðə ˈweðə/',
          cn: '大约一周,有些会因为天气被耽搁。',
        },
        {
          speaker: 'Sophie',
          en: 'Were any of them ever lost?',
          ipa: '/wər ˈeni əv ðəm ˈevə lɒst/',
          cn: '有没有信丢过?',
        },
        {
          speaker: 'Grandma',
          en: 'Yes. Two were never delivered, and that was painful.',
          ipa: '/jes tuː wə ˈnevə dɪˈlɪvəd ənd ðæt wɒz ˈpeɪnfl/',
          cn: '有的。两封从来没送到,那让人很难受。',
        },
        {
          speaker: 'Sophie',
          en: 'I will keep yours much more carefully than that.',
          ipa: '/aɪ wɪl kiːp jɔːz mʌtʃ mɔː ˈkeəfəli ðən ðæt/',
          cn: '你的信我会比那些保管得更小心。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'Where were the old letters found?', ipa: '/weə wə ði oʊld ˈletəz faʊnd/', cn: '旧信是在哪里找到的?' },
        a: { en: 'In a wooden box in the writer\'s grandmother\'s attic.', ipa: '/ɪn ə ˈwʊdn bɒks ɪn ðə ˈraɪtəz ˈɡrændmʌðəz ˈætɪk/', cn: '在作者外婆阁楼里的一个木盒中。' },
      },
      {
        q: { en: 'What surprised the writer about the letters?', ipa: '/wɒt səˈpraɪzd ðə ˈraɪtər əˈbaʊt ðə ˈletəz/', cn: '这些信什么地方让作者惊讶?' },
        a: { en: 'How slowly each thought had been built up before the letter was sent.', ipa: '/haʊ ˈsloʊli iːtʃ θɔːt həd biːn bɪlt ʌp bɪˈfɔː ðə ˈletə wɒz sent/', cn: '每一个想法在寄出之前都是被慢慢建立起来的。' },
      },
      {
        q: { en: 'How did the grandmother respond to the writer\'s first letter?', ipa: '/haʊ dɪd ðə ˈɡrændmʌðə rɪˈspɒnd tə ðə ˈraɪtəz fɜːst ˈletə/', cn: '外婆对作者的第一封信作何回应?' },
        a: { en: 'She placed a thick envelope quietly on the writer\'s pillow two weeks later.', ipa: '/ʃi pleɪst ə θɪk ˈenvəloʊp ˈkwaɪətli ɒn ðə ˈraɪtəz ˈpɪloʊ tuː wiːks ˈleɪtə/', cn: '两周后,她把一封厚信悄悄放在了作者的枕头上。' },
      },
      {
        q: { en: 'What does the companion piece argue about slowness?', ipa: '/wɒt dʌz ðə kəmˈpænjən piːs ˈɑːɡjuː əˈbaʊt ˈsloʊnəs/', cn: '配篇对「慢」做了什么论述?' },
        a: { en: 'That slowness has become a small form of respect for the reader.', ipa: '/ðət ˈsloʊnəs həz bɪˈkʌm ə smɔːl fɔːm əv rɪˈspekt fə ðə ˈriːdə/', cn: '慢已成为对读者的一种小小的尊重。' },
        hint: '主旨/作者态度题。',
      },
    ],
    vocabulary: [
      { text: 'generation', ipa: '/ˌdʒenəˈreɪʃn/', syllables: ['gen', 'er', 'a', 'tion'], pos: 'noun', meaning: '一代人', cefr: 'B1', example: 'Each generation has its own habits.' },
      { text: 'tradition', ipa: '/trəˈdɪʃn/', syllables: ['tra', 'di', 'tion'], pos: 'noun', meaning: '传统', cefr: 'B1' },
      { text: 'traditional', ipa: '/trəˈdɪʃənl/', pos: 'adjective', meaning: '传统的', cefr: 'A2' },
      { text: 'exchange', ipa: '/ɪksˈtʃeɪndʒ/', syllables: ['ex', 'change'], pos: 'verb', meaning: '交换', cefr: 'B1' },
      { text: 'letter', ipa: '/ˈletə/', syllables: ['let', 'ter'], pos: 'noun', meaning: '信件,字母', cefr: 'A1' },
      { text: 'envelope', ipa: '/ˈenvəloʊp/', syllables: ['en', 've', 'lope'], pos: 'noun', meaning: '信封', cefr: 'A2' },
      { text: 'attic', ipa: '/ˈætɪk/', syllables: ['at', 'tic'], pos: 'noun', meaning: '阁楼', cefr: 'B1' },
      { text: 'wooden', ipa: '/ˈwʊdn/', syllables: ['wood', 'en'], pos: 'adjective', meaning: '木制的', cefr: 'A2' },
      { text: 'discover', ipa: '/dɪsˈkʌvə/', syllables: ['dis', 'cov', 'er'], pos: 'verb', meaning: '发现', cefr: 'A2' },
      { text: 'decade', ipa: '/ˈdekeɪd/', syllables: ['dec', 'ade'], pos: 'noun', meaning: '十年', cefr: 'B1' },
      { text: 'message', ipa: '/ˈmesɪdʒ/', syllables: ['mes', 'sage'], pos: 'noun', meaning: '消息', cefr: 'A2' },
      { text: 'type', ipa: '/taɪp/', pos: 'verb', meaning: '打字', cefr: 'A2' },
      { text: 'screen', ipa: '/skriːn/', pos: 'noun', meaning: '屏幕', cefr: 'A2' },
      { text: 'fold', ipa: '/foʊld/', pos: 'verb', meaning: '折叠', cefr: 'B1' },
      { text: 'address', ipa: '/əˈdres/', syllables: ['ad', 'dress'], pos: 'verb', meaning: '写地址', cefr: 'A2' },
      { text: 'deliver', ipa: '/dɪˈlɪvə/', syllables: ['de', 'liv', 'er'], pos: 'verb', meaning: '投递', cefr: 'B1' },
      { text: 'delay', ipa: '/dɪˈleɪ/', syllables: ['de', 'lay'], pos: 'verb', meaning: '延迟', cefr: 'B1' },
      { text: 'arrive', ipa: '/əˈraɪv/', syllables: ['ar', 'rive'], pos: 'verb', meaning: '到达', cefr: 'A1' },
      { text: 'thick', ipa: '/θɪk/', pos: 'adjective', meaning: '厚的', cefr: 'A2' },
      { text: 'pillow', ipa: '/ˈpɪloʊ/', syllables: ['pil', 'low'], pos: 'noun', meaning: '枕头', cefr: 'A2' },
      { text: 'painful', ipa: '/ˈpeɪnfl/', syllables: ['pain', 'ful'], pos: 'adjective', meaning: '痛苦的', cefr: 'B1' },
      { text: 'realise', ipa: '/ˈrɪəlaɪz/', syllables: ['re', 'al', 'ise'], pos: 'verb', meaning: '意识到', cefr: 'A2' },
      { text: 'thought', ipa: '/θɔːt/', pos: 'noun', meaning: '想法', cefr: 'A2' },
      { text: 'paper', ipa: '/ˈpeɪpə/', syllables: ['pa', 'per'], pos: 'noun', meaning: '纸,纸张', cefr: 'A1' },
      { text: 'weight', ipa: '/weɪt/', pos: 'noun', meaning: '重量,分量', cefr: 'B1' },
      { text: 'slow', ipa: '/sloʊ/', pos: 'adjective', meaning: '慢的', cefr: 'A1' },
      { text: 'slowness', ipa: '/ˈsloʊnəs/', pos: 'noun', meaning: '缓慢', cefr: 'B2' },
      { text: 'desk', ipa: '/desk/', pos: 'noun', meaning: '书桌', cefr: 'A1' },
    ],
    grammar: [
      {
        pattern: 'S + am/is/are + V-ed (passive, present simple)',
        name: '一般现在时被动语态',
        explain: '被动语态强调动作的承受者。结构:be 动词 + 过去分词。一般现在时被动用 am/is/are + 过去分词。常用于规则、流程、客观陈述。例:Letters are written by hand.',
        examples: [
          { en: 'Messages are sent the moment they are typed.', cn: '消息一打出来就被发出。' },
          { en: 'Letters are folded, addressed, and carried by hand.', cn: '信被折好、写上地址、由人手送达。' },
        ],
      },
      {
        pattern: 'S + was/were + V-ed (passive, past simple)',
        name: '一般过去时被动语态',
        explain: '过去发生的、强调被动作的事件,用 was/were + 过去分词。可加 by + 施动者。例:The box was discovered last summer (by my cousin).',
        examples: [
          { en: 'A wooden box was discovered in the attic.', cn: '阁楼里发现了一个木盒。' },
          { en: 'Most of them were written in the 1960s.', cn: '它们大多写于六十年代。' },
        ],
      },
      {
        pattern: 'S + has/have been + V-ed (passive, present perfect)',
        name: '现在完成时被动',
        explain: '强调过去动作对现在的影响,被动语态用 has/have been + 过去分词。常与 for / since / so far 搭配。',
        examples: [
          { en: 'The tradition has been passed down quietly.', cn: '这个传统被悄悄传了下来。' },
          { en: 'The letters have been kept for decades.', cn: '这些信被保存了几十年。' },
        ],
      },
      {
        pattern: 'S + had been + V-ed (passive, past perfect)',
        name: '过去完成时被动',
        explain: '表示过去某时之前已完成的被动动作,用 had been + 过去分词。常出现在故事叙述中,描述「先前已发生」的状态。',
        examples: [
          { en: 'Each thought had been built up slowly.', cn: '每一个念头都是被慢慢建立起来的。' },
          { en: 'The letters had been kept for decades before they were found.', cn: '这些信被保存几十年之后才被发现。' },
        ],
      },
      {
        pattern: 'be + V-ed + by sb (agent)',
        name: '被动句中的 by + 施动者',
        explain: '当需要指出动作执行者时,用 by + 施动者。如果施动者不重要或未知,可省略。',
        examples: [
          { en: 'The tradition was passed down by her own mother.', cn: '这个传统是由她的母亲传下来的。' },
          { en: 'Two letters were never delivered.', cn: '有两封信从未被送达。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 13 · The Power of Habit (C2 head)
  // ============================================================
  {
    id: 13,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'The Power of Habit',
      cn: '习惯的力量',
      slug: 'the-power-of-habit',
    },
    goals: [
      '能用动名词作主语和宾语',
      '能用 routine / persistence / willpower 等词族描述行为',
      '能写一段分析自己一个习惯的短文',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'What I Learned from Running', cn: '我从跑步中学到的' },
        sentences: [
          {
            en: 'Running every morning was something I never thought I would enjoy.',
            ipa: '/ˈrʌnɪŋ ˈevri ˈmɔːnɪŋ wɒz ˈsʌmθɪŋ aɪ ˈnevə θɔːt aɪ wʊd ɪnˈdʒɔɪ/',
            cn: '每天早上跑步是我从没想过自己会喜欢的事。',
          },
          {
            en: 'For most of my life, getting out of bed before seven felt impossible.',
            ipa: '/fə moʊst əv maɪ laɪf ˈɡetɪŋ aʊt əv bed bɪˈfɔː ˈsevn felt ɪmˈpɒsəbl/',
            cn: '在我人生大部分时间里,七点前起床都像不可能完成的任务。',
          },
          {
            en: 'However, last winter I decided to test what willpower I actually had.',
            ipa: '/haʊˈevə lɑːst ˈwɪntə aɪ dɪˈsaɪdɪd tə test wɒt ˈwɪlˌpaʊə aɪ ˈæktʃuəli hæd/',
            cn: '然而,去年冬天我决定测试一下自己究竟有多少意志力。',
          },
          {
            en: 'The first week was painful, although I refused to skip a single morning.',
            ipa: '/ðə fɜːst wiːk wɒz ˈpeɪnfl ɔːlˈðoʊ aɪ rɪˈfjuːzd tə skɪp ə ˈsɪŋɡl ˈmɔːnɪŋ/',
            cn: '第一周很痛苦,但我拒绝跳过哪怕一个早晨。',
          },
          {
            en: 'Surprisingly, by the third week, finishing the route became its own reward.',
            ipa: '/səˈpraɪzɪŋli baɪ ðə θɜːd wiːk ˈfɪnɪʃɪŋ ðə ruːt bɪˈkeɪm ɪts oʊn rɪˈwɔːd/',
            cn: '意外的是,到第三周,跑完那条路本身就是奖励。',
          },
          {
            en: 'Persistence, I realised, is less about feeling motivated and more about showing up.',
            ipa: '/pəˈsɪstəns aɪ ˈrɪəlaɪzd ɪz les əˈbaʊt ˈfiːlɪŋ ˈmoʊtɪveɪtɪd ənd mɔː əˈbaʊt ˈʃoʊɪŋ ʌp/',
            cn: '我意识到,坚持不在于感觉有动力,而在于到场。',
          },
          {
            en: 'On bad days, simply putting on my shoes was already half the battle.',
            ipa: '/ɒn bæd deɪz ˈsɪmpli ˈpʊtɪŋ ɒn maɪ ʃuːz wɒz ɔːlˈredi hɑːf ðə ˈbætl/',
            cn: '在状态不好的日子里,光是穿上鞋就已经赢了一半。',
          },
          {
            en: 'A habit that you trust does not require you to decide each morning.',
            ipa: '/ə ˈhæbɪt ðət ju trʌst dʌz nɒt rɪˈkwaɪə ju tə dɪˈsaɪd iːtʃ ˈmɔːnɪŋ/',
            cn: '一个你信任的习惯,不需要你每天早上重新做决定。',
          },
          {
            en: 'Deciding once, and following through, is what real routine looks like.',
            ipa: '/dɪˈsaɪdɪŋ wʌns ənd ˈfɒloʊɪŋ θruː ɪz wɒt rɪəl ruːˈtiːn lʊks laɪk/',
            cn: '决定一次,然后贯彻到底——这就是真正的日常。',
          },
          {
            en: 'I now run with friends, although I also enjoy mornings alone with the sound of my breath.',
            ipa: '/aɪ naʊ rʌn wɪð frendz ɔːlˈðoʊ aɪ ˈɔːlsoʊ ɪnˈdʒɔɪ ˈmɔːnɪŋz əˈloʊn wɪð ðə saʊnd əv maɪ breθ/',
            cn: '现在我和朋友一起跑,但也喜欢独自一人听着自己呼吸的早晨。',
          },
          {
            en: 'A small daily choice has, in this way, quietly reshaped a year.',
            ipa: '/ə smɔːl ˈdeɪli tʃɔɪs həz ɪn ðɪs weɪ ˈkwaɪətli riːˈʃeɪpt ə jɪə/',
            cn: '一个小小的每日选择,就这样悄悄重塑了一年。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'When the Habit Breaks', cn: '当习惯断裂时' },
        sentences: [
          {
            en: 'Last month I caught a cold and missed running for nine days in a row.',
            ipa: '/lɑːst mʌnθ aɪ kɔːt ə koʊld ənd mɪst ˈrʌnɪŋ fə naɪn deɪz ɪn ə roʊ/',
            cn: '上个月我感冒了,连续九天没有跑步。',
          },
          {
            en: 'Skipping one day is recoverable; missing nine felt like starting over.',
            ipa: '/ˈskɪpɪŋ wʌn deɪ ɪz rɪˈkʌvərəbl ˈmɪsɪŋ naɪn felt laɪk ˈstɑːtɪŋ ˈoʊvə/',
            cn: '断一天还能补回来;断九天就像从头开始。',
          },
          {
            en: 'I learned that returning to a routine is harder than building it the first time.',
            ipa: '/aɪ lɜːnd ðət rɪˈtɜːnɪŋ tʊ ə ruːˈtiːn ɪz ˈhɑːdə ðən ˈbɪldɪŋ ɪt ðə fɜːst taɪm/',
            cn: '我明白了,回到一个日常比第一次建立它更难。',
          },
          {
            en: 'Forgiving yourself, however, is part of any habit you intend to keep.',
            ipa: '/fəˈɡɪvɪŋ jɔːˈself haʊˈevə ɪz pɑːt əv ˈeni ˈhæbɪt ju ɪnˈtend tə kiːp/', cn: '然而,原谅自己是任何你想坚持的习惯的一部分。',
          },
          {
            en: 'I went out the next clear morning, slowly, with no goal but to be moving.',
            ipa: '/aɪ went aʊt ðə nekst klɪə ˈmɔːnɪŋ ˈsloʊli wɪð noʊ ɡoʊl bət tə bi ˈmuːvɪŋ/',
            cn: '我在下一个晴朗的早晨慢慢出门,没有目标,只是动起来。',
          },
          {
            en: 'Beginning again, in the end, is itself a form of willpower.',
            ipa: '/bɪˈɡɪnɪŋ əˈɡen ɪn ði end ɪz ɪtˈself ə fɔːm əv ˈwɪlˌpaʊə/',
            cn: '说到底,重新开始本身就是一种意志力。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Stretching after a run', cn: '跑步后拉伸' },
      lines: [
        {
          speaker: 'Jamie',
          en: 'How do you keep getting up on cold mornings?',
          ipa: '/haʊ du ju kiːp ˈɡetɪŋ ʌp ɒn koʊld ˈmɔːnɪŋz/',
          cn: '冷的早上你怎么坚持起床?',
        },
        {
          speaker: 'Sophie',
          en: 'I stopped relying on motivation. Showing up matters more.',
          ipa: '/aɪ stɒpt rɪˈlaɪɪŋ ɒn ˌmoʊtɪˈveɪʃn ˈʃoʊɪŋ ʌp ˈmætəz mɔː/',
          cn: '我不再依赖动力了,到场更重要。',
        },
        {
          speaker: 'Jamie',
          en: 'But what if you really do not feel like it?',
          ipa: '/bət wɒt ɪf ju ˈrɪəli du nɒt fiːl laɪk ɪt/',
          cn: '但如果真的不想呢?',
        },
        {
          speaker: 'Sophie',
          en: 'Then I do half. Running half is still running, however slow it is.',
          ipa: '/ðen aɪ du hɑːf ˈrʌnɪŋ hɑːf ɪz stɪl ˈrʌnɪŋ haʊˈevə sloʊ ɪt ɪz/',
          cn: '那我就跑一半。跑一半也是跑步,无论多慢。',
        },
        {
          speaker: 'Jamie',
          en: 'That is more forgiving than I expected.',
          ipa: '/ðæt ɪz mɔː fəˈɡɪvɪŋ ðən aɪ ɪkˈspektɪd/',
          cn: '这比我想象的更宽容。',
        },
        {
          speaker: 'Sophie',
          en: 'A habit that punishes you usually does not last.',
          ipa: '/ə ˈhæbɪt ðət ˈpʌnɪʃɪz ju ˈjuːʒuəli dʌz nɒt lɑːst/',
          cn: '一个惩罚你的习惯通常坚持不了。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'What changed for the writer by the third week of running?', ipa: '/wɒt tʃeɪndʒd fə ðə ˈraɪtə baɪ ðə θɜːd wiːk əv ˈrʌnɪŋ/', cn: '到跑步第三周时,作者发生了什么变化?' },
        a: { en: 'Finishing the route became its own reward.', ipa: '/ˈfɪnɪʃɪŋ ðə ruːt bɪˈkeɪm ɪts oʊn rɪˈwɔːd/', cn: '跑完那条路本身成为了奖励。' },
      },
      {
        q: { en: 'How does the writer define real persistence?', ipa: '/haʊ dʌz ðə ˈraɪtə dɪˈfaɪn rɪəl pəˈsɪstəns/', cn: '作者如何定义真正的坚持?' },
        a: { en: 'Less about feeling motivated, more about showing up consistently.', ipa: '/les əˈbaʊt ˈfiːlɪŋ ˈmoʊtɪveɪtɪd mɔːr əˈbaʊt ˈʃoʊɪŋ ʌp kənˈsɪstəntli/', cn: '不在于有动力,而在于持续到场。' },
      },
      {
        q: { en: 'What did the writer learn after missing nine days?', ipa: '/wɒt dɪd ðə ˈraɪtə lɜːnd ˈɑːftə ˈmɪsɪŋ naɪn deɪz/', cn: '断了九天后作者学到了什么?' },
        a: { en: 'That returning to a routine is harder than first building it, and self-forgiveness is part of the habit.', ipa: '/ðət rɪˈtɜːnɪŋ tʊ ə ruːˈtiːn ɪz ˈhɑːdə ðən fɜːst ˈbɪldɪŋ ɪt ənd self fəˈɡɪvnəs ɪz pɑːt əv ðə ˈhæbɪt/', cn: '回到日常比第一次建立更难,而且原谅自己是习惯的一部分。' },
      },
      {
        q: { en: 'What is the writer\'s overall view of habit?', ipa: '/wɒt ɪz ðə ˈraɪtəz ˈoʊvərɔːl vjuː əv ˈhæbɪt/', cn: '作者对习惯的整体看法是什么?' },
        a: { en: 'A trusted habit removes daily decisions and quietly reshapes a year.', ipa: '/ə ˈtrʌstɪd ˈhæbɪt rɪˈmuːvz ˈdeɪli dɪˈsɪʒnz ənd ˈkwaɪətli riːˈʃeɪps ə jɪə/', cn: '可信赖的习惯让你不必每天做决定,并悄悄重塑一年。' },
        hint: '主旨题。',
      },
      {
        q: { en: 'What does "showing up" mean in this passage?', ipa: '/wɒt dʌz ˈʃoʊɪŋ ʌp miːn ɪn ðɪs ˈpæsɪdʒ/', cn: '本文中 "showing up" 是什么意思?' },
        a: { en: 'Doing the action even when you do not feel ready or motivated.', ipa: '/ˈduːɪŋ ði ˈækʃn ˈiːvn wen ju du nɒt fiːl ˈredi ɔː ˈmoʊtɪveɪtɪd/', cn: '即使不想或没准备好,也去做这件事。' },
      },
    ],
    vocabulary: [
      { text: 'habit', ipa: '/ˈhæbɪt/', syllables: ['hab', 'it'], pos: 'noun', meaning: '习惯', cefr: 'A2' },
      { text: 'routine', ipa: '/ruːˈtiːn/', syllables: ['rou', 'tine'], pos: 'noun', meaning: '日常,例行', cefr: 'B1', example: 'Running is part of my morning routine.' },
      { text: 'persistence', ipa: '/pəˈsɪstəns/', syllables: ['per', 'sis', 'tence'], pos: 'noun', meaning: '坚持', cefr: 'B2' },
      { text: 'willpower', ipa: '/ˈwɪlˌpaʊə/', syllables: ['will', 'pow', 'er'], pos: 'noun', meaning: '意志力', cefr: 'B2' },
      { text: 'motivation', ipa: '/ˌmoʊtɪˈveɪʃn/', syllables: ['mo', 'ti', 'va', 'tion'], pos: 'noun', meaning: '动力', cefr: 'B1' },
      { text: 'motivated', ipa: '/ˈmoʊtɪveɪtɪd/', pos: 'adjective', meaning: '有动力的', cefr: 'B1' },
      { text: 'reward', ipa: '/rɪˈwɔːd/', syllables: ['re', 'ward'], pos: 'noun', meaning: '奖励', cefr: 'B1' },
      { text: 'route', ipa: '/ruːt/', pos: 'noun', meaning: '路线', cefr: 'B1' },
      { text: 'skip', ipa: '/skɪp/', pos: 'verb', meaning: '跳过,不做', cefr: 'B1' },
      { text: 'shoes', ipa: '/ʃuːz/', pos: 'noun', meaning: '鞋子', cefr: 'A1' },
      { text: 'battle', ipa: '/ˈbætl/', syllables: ['bat', 'tle'], pos: 'noun', meaning: '战斗', cefr: 'B1' },
      { text: 'breath', ipa: '/breθ/', pos: 'noun', meaning: '呼吸', cefr: 'B1' },
      { text: 'reshape', ipa: '/riːˈʃeɪp/', syllables: ['re', 'shape'], pos: 'verb', meaning: '重塑', cefr: 'B2' },
      { text: 'follow through', ipa: '/ˈfɒloʊ θruː/', pos: 'verb', meaning: '贯彻到底', cefr: 'B2' },
      { text: 'recoverable', ipa: '/rɪˈkʌvərəbl/', pos: 'adjective', meaning: '可恢复的', cefr: 'B2' },
      { text: 'forgive', ipa: '/fəˈɡɪv/', pos: 'verb', meaning: '原谅', cefr: 'B1' },
      { text: 'forgiveness', ipa: '/fəˈɡɪvnəs/', syllables: ['for', 'give', 'ness'], pos: 'noun', meaning: '原谅', cefr: 'B2' },
      { text: 'intend', ipa: '/ɪnˈtend/', syllables: ['in', 'tend'], pos: 'verb', meaning: '打算', cefr: 'B1' },
      { text: 'goal', ipa: '/ɡoʊl/', pos: 'noun', meaning: '目标', cefr: 'A2' },
      { text: 'rely', ipa: '/rɪˈlaɪ/', syllables: ['re', 'ly'], pos: 'verb', meaning: '依赖', cefr: 'B1' },
      { text: 'punish', ipa: '/ˈpʌnɪʃ/', syllables: ['pun', 'ish'], pos: 'verb', meaning: '惩罚', cefr: 'B1' },
      { text: 'last', ipa: '/lɑːst/', pos: 'verb', meaning: '持续', cefr: 'A2' },
      { text: 'cold', ipa: '/koʊld/', pos: 'noun', meaning: '感冒', cefr: 'A1' },
      { text: 'in a row', ipa: '/ɪn ə roʊ/', pos: 'phrase', meaning: '连续地', cefr: 'B1' },
      { text: 'stretch', ipa: '/stretʃ/', pos: 'verb', meaning: '拉伸', cefr: 'B1' },
      { text: 'reshape', ipa: '/riːˈʃeɪp/', pos: 'verb', meaning: '重塑', cefr: 'B2' },
      { text: 'morning', ipa: '/ˈmɔːnɪŋ/', pos: 'noun', meaning: '早晨', cefr: 'A1' },
    ],
    grammar: [
      {
        pattern: 'V-ing + V (gerund as subject)',
        name: '动名词作主语',
        explain: '动名词(V-ing)可以作主语,使句子具有「行为/活动」的意味。视为单数,谓语动词用单数。例:Running is healthy. 不可用 To run is healthy 来替代时,需注意正式程度——动名词作主语在描述习惯/活动时更自然。',
        examples: [
          { en: 'Running every morning was something I never enjoyed before.', cn: '每天早上跑步是我以前从不享受的事。' },
          { en: 'Beginning again is itself a form of willpower.', cn: '重新开始本身就是一种意志力。' },
        ],
      },
      {
        pattern: 'V + V-ing (gerund as object)',
        name: '动名词作宾语',
        explain: 'enjoy / mind / finish / avoid / suggest / keep / stop / consider 等动词后接动名词。例:I enjoy reading. 不可写 I enjoy to read。注意 stop doing(停止做)≠ stop to do(停下来去做)。',
        examples: [
          { en: 'I enjoy mornings alone with the sound of my breath.', cn: '我喜欢独自一人听着呼吸的早晨。' },
          { en: 'I refused to skip a single morning.', cn: '我拒绝跳过任何一个早晨。' },
        ],
      },
      {
        pattern: 'preposition + V-ing',
        name: '介词后接动名词',
        explain: '介词后只能接动名词,不能接 to do。常见结构:about / of / in / on / at / before / after + V-ing。例:I am good at swimming. 注意:to 在某些固定搭配中是介词,后接动名词,如 look forward to doing / be used to doing。',
        examples: [
          { en: 'Persistence is less about feeling motivated and more about showing up.', cn: '坚持不在于感觉有动力,而在于到场。' },
          { en: 'I stopped relying on motivation.', cn: '我不再依赖动力了。' },
        ],
      },
      {
        pattern: 'It + be + adj + V-ing',
        name: 'It is + 形容词 + V-ing',
        explain: '当动名词作主语过长时,可用 it 作形式主语。但更常见的是 It is + adj + to do 结构;V-ing 形式偏口语,描述「做某事的体验」。',
        examples: [
          { en: 'It is hard returning to a routine after a break.', cn: '中断后回到日常很难。' },
          { en: 'It was painful getting up that early.', cn: '那么早起床很痛苦。' },
        ],
      },
      {
        pattern: 'no/any/every + N + V-ing (reduced clause)',
        name: '动名词复合结构',
        explain: '动名词前可加物主代词或名词所有格表示「谁的动作」:my running, his showing up, the writer\'s missing nine days。在书面语中尤其有用,用于把一个动作打包成名词使用。',
        examples: [
          { en: 'My running every morning surprised my parents.', cn: '我每天早上跑步让父母意外。' },
          { en: 'His showing up early changed the team\'s mood.', cn: '他提前到场改变了团队气氛。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 14 · Why People Procrastinate
  // ============================================================
  {
    id: 14,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'Why People Procrastinate',
      cn: '人们为什么拖延',
      slug: 'why-people-procrastinate',
    },
    goals: [
      '能用 due to / owing to / because of 等原因连接语',
      '能区分原因介词短语与原因连词',
      '能写一段分析自己拖延行为的短文',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Hidden Logic of Putting Things Off', cn: '拖延背后隐藏的逻辑' },
        sentences: [
          {
            en: 'Procrastinating is often blamed on laziness, however the real reason is rarely that simple.',
            ipa: '/prəˈkræstɪneɪtɪŋ ɪz ˈɒfn bleɪmd ɒn ˈleɪzinəs haʊˈevə ðə rɪəl ˈriːzn ɪz ˈreəli ðæt ˈsɪmpl/',
            cn: '拖延常被归咎于懒,但真正的原因很少这么简单。',
          },
          {
            en: 'Many students delay their homework due to fear, not lack of effort.',
            ipa: '/ˈmeni ˈstjuːdnts dɪˈleɪ ðeə ˈhoʊmwɜːk djuː tə fɪə nɒt læk əv ˈefət/',
            cn: '很多学生拖延作业是因为害怕,而非不努力。',
          },
          {
            en: 'They are afraid that the result will not match the picture in their head.',
            ipa: '/ðeɪ ə əˈfreɪd ðət ðə rɪˈzʌlt wɪl nɒt mætʃ ðə ˈpɪktʃər ɪn ðeə hed/',
            cn: '他们害怕结果与脑中的画面不一致。',
          },
          {
            en: 'Owing to this fear, starting becomes harder than the work itself.',
            ipa: '/ˈoʊɪŋ tə ðɪs fɪə ˈstɑːtɪŋ bɪˈkʌmz ˈhɑːdə ðən ðə wɜːk ɪtˈself/',
            cn: '由于这种害怕,开始动手反而比工作本身更难。',
          },
          {
            en: 'Because of perfectionism, some people lose hours just deciding how to begin.',
            ipa: '/bɪˈkɒz əv pəˈfekʃənɪzəm sʌm ˈpiːpl luːz ˈaʊəz dʒʌst dɪˈsaɪdɪŋ haʊ tə bɪˈɡɪn/',
            cn: '由于完美主义,一些人光是决定怎么开始就会损失几个小时。',
          },
          {
            en: 'Others delay due to unclear deadlines, which always feel further away than they are.',
            ipa: '/ˈʌðəz dɪˈleɪ djuː tə ʌnˈklɪə ˈdedlaɪnz wɪtʃ ˈɔːlweɪz fiːl ˈfɜːðər əˈweɪ ðən ðeɪ ɑː/',
            cn: '另一些人拖延是因为截止日不清,总让人觉得比实际更远。',
          },
          {
            en: 'A useful trick I have learned is to break the task into pieces I can already do.',
            ipa: '/ə ˈjuːsfl trɪk aɪ həv lɜːnd ɪz tə breɪk ðə tɑːsk ˈɪntə ˈpiːsɪz aɪ kən ɔːlˈredi du/',
            cn: '我学到一个有用的小技巧:把任务拆成我已经能做的几小块。',
          },
          {
            en: 'If the first piece is small enough, motivation usually follows action, not the other way round.',
            ipa: '/ɪf ðə fɜːst piːs ɪz smɔːl ɪˈnʌf ˌmoʊtɪˈveɪʃn ˈjuːʒuəli ˈfɒloʊz ˈækʃn nɒt ði ˈʌðə weɪ raʊnd/',
            cn: '如果第一块足够小,动力通常跟在行动后面,而不是反过来。',
          },
          {
            en: 'However, blaming yourself afterwards rarely helps, because shame slows the next attempt.',
            ipa: '/haʊˈevə ˈbleɪmɪŋ jɔːˈself ˈɑːftəwədz ˈreəli helps bɪˈkɒz ʃeɪm sloʊz ðə nekst əˈtempt/',
            cn: '不过,事后责怪自己很少有用,因为羞愧会让下一次尝试更慢。',
          },
          {
            en: 'A kinder perspective treats procrastination as information, not as a personal failure.',
            ipa: '/ə ˈkaɪndə pəˈspektɪv triːts prəˌkræstɪˈneɪʃn əz ˌɪnfəˈmeɪʃn nɒt əz ə ˈpɜːsənl ˈfeɪljə/',
            cn: '更温和的视角是把拖延当作信息,而不是个人失败。',
          },
          {
            en: 'When you understand why you froze, you can change the conditions next time.',
            ipa: '/wen ju ˌʌndəˈstænd waɪ ju froʊz ju kən tʃeɪndʒ ðə kənˈdɪʃnz nekst taɪm/',
            cn: '当你明白自己为什么僵住,你就能在下一次改变条件。',
          },
          {
            en: 'Real change, in this sense, begins not with willpower but with curiosity.',
            ipa: '/rɪəl tʃeɪndʒ ɪn ðɪs sens bɪˈɡɪnz nɒt wɪð ˈwɪlˌpaʊə bət wɪð ˌkjʊəriˈɒsɪti/',
            cn: '从这个意义上说,真正的改变不是从意志力开始,而是从好奇心开始。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'My Two-Minute Rule', cn: '我的两分钟规则' },
        sentences: [
          {
            en: 'I once read about a rule: if a task takes less than two minutes, do it now.',
            ipa: '/aɪ wʌns red əˈbaʊt ə ruːl ɪf ə tɑːsk teɪks les ðən tuː ˈmɪnɪts du ɪt naʊ/',
            cn: '我读到过一条规则:如果一件事不到两分钟,现在就做。',
          },
          {
            en: 'Owing to this rule, my desk has been clearer for several months in a row.',
            ipa: '/ˈoʊɪŋ tə ðɪs ruːl maɪ desk həz biːn ˈklɪərə fə ˈsevrəl mʌnθs ɪn ə roʊ/',
            cn: '由于这条规则,我的书桌已连续好几个月更整洁。',
          },
          {
            en: 'However, the trick is not the rule itself but the habit it creates.',
            ipa: '/haʊˈevə ðə trɪk ɪz nɒt ðə ruːl ɪtˈself bət ðə ˈhæbɪt ɪt kriˈeɪts/',
            cn: '但关键不是规则本身,而是它创造的习惯。',
          },
          {
            en: 'Acting quickly on small things removes the deadlines that would otherwise pile up.',
            ipa: '/ˈæktɪŋ ˈkwɪkli ɒn smɔːl θɪŋz rɪˈmuːvz ðə ˈdedlaɪnz ðət wʊd ˈʌðəwaɪz paɪl ʌp/',
            cn: '迅速处理小事,可以让原本会堆积起来的截止日消失。',
          },
          {
            en: 'It also gives me momentum, which is harder to start than to keep.',
            ipa: '/ɪt ˈɔːlsoʊ ɡɪvz miː moʊˈmentəm wɪtʃ ɪz ˈhɑːdə tə stɑːt ðən tə kiːp/',
            cn: '它也给我动量,而动量是开始比保持更难的东西。',
          },
          {
            en: 'Procrastination, after all, often grows out of decisions we never quite finished.',
            ipa: '/prəˌkræstɪˈneɪʃn ˈɑːftər ɔːl ˈɒfn ɡroʊz aʊt əv dɪˈsɪʒnz wi ˈnevə kwaɪt ˈfɪnɪʃt/',
            cn: '说到底,拖延往往源自我们没真正完成的决定。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Studying together at the library', cn: '在图书馆一起学习' },
      lines: [
        {
          speaker: 'Alex',
          en: 'I have been staring at this essay for an hour.',
          ipa: '/aɪ həv biːn ˈsteərɪŋ ət ðɪs ˈeseɪ fər ən ˈaʊə/',
          cn: '我盯着这篇作文看了一小时。',
        },
        {
          speaker: 'Sophie',
          en: 'What is the smallest piece you could finish in five minutes?',
          ipa: '/wɒt ɪz ðə ˈsmɔːlɪst piːs ju kʊd ˈfɪnɪʃ ɪn faɪv ˈmɪnɪts/',
          cn: '哪一小块你能在五分钟内完成?',
        },
        {
          speaker: 'Alex',
          en: 'Probably the opening sentence, although I keep rewriting it in my head.',
          ipa: '/ˈprɒbəbli ði ˈoʊpənɪŋ ˈsentəns ɔːlˈðoʊ aɪ kiːp riːˈraɪtɪŋ ɪt ɪn maɪ hed/',
          cn: '大概是开头那句话,虽然我一直在脑子里改它。',
        },
        {
          speaker: 'Sophie',
          en: 'Owing to that habit, you never actually start.',
          ipa: '/ˈoʊɪŋ tə ðæt ˈhæbɪt ju ˈnevər ˈæktʃuəli stɑːt/',
          cn: '正因为这个习惯,你从来没真正开始。',
        },
        {
          speaker: 'Alex',
          en: 'So I should write a bad sentence first?',
          ipa: '/soʊ aɪ ʃʊd raɪt ə bæd ˈsentəns fɜːst/',
          cn: '所以我该先写一句烂句子?',
        },
        {
          speaker: 'Sophie',
          en: 'Exactly. A bad first sentence can be edited; an unwritten one cannot.',
          ipa: '/ɪɡˈzæktli ə bæd fɜːst ˈsentəns kən bi ˈedɪtɪd ən ʌnˈrɪtn wʌn ˈkænɒt/',
          cn: '没错。烂的第一句可以改;没写的根本改不了。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'According to the writer, what is procrastination most often caused by?', ipa: '/əˈkɔːdɪŋ tə ðə ˈraɪtə wɒt ɪz prəˌkræstɪˈneɪʃn moʊst ˈɒfn kɔːzd baɪ/', cn: '作者认为拖延最常见的原因是什么?' },
        a: { en: 'Fear and perfectionism, not laziness or lack of effort.', ipa: '/fɪər ənd pəˈfekʃənɪzəm nɒt ˈleɪzinəs ɔː læk əv ˈefət/', cn: '是害怕和完美主义,而不是懒或不努力。' },
      },
      {
        q: { en: 'What strategy does the writer suggest for starting?', ipa: '/wɒt ˈstrætədʒi dʌz ðə ˈraɪtə səˈdʒest fə ˈstɑːtɪŋ/', cn: '作者建议什么策略来开始?' },
        a: { en: 'Break the task into pieces small enough that you can already do them.', ipa: '/breɪk ðə tɑːsk ˈɪntə ˈpiːsɪz smɔːl ɪˈnʌf ðət ju kən ɔːlˈredi du ðəm/', cn: '把任务拆成小到你已经能做的几块。' },
      },
      {
        q: { en: 'Why does the writer say motivation follows action?', ipa: '/waɪ dʌz ðə ˈraɪtə seɪ ˌmoʊtɪˈveɪʃn ˈfɒloʊz ˈækʃn/', cn: '作者为什么说动力在行动之后?' },
        a: { en: 'Because once a small first piece is done, the next steps feel easier.', ipa: '/bɪˈkɒz wʌns ə smɔːl fɜːst piːs ɪz dʌn ðə nekst steps fiːl ˈiːziə/', cn: '因为一旦完成了第一小块,后面的步骤就会更轻松。' },
      },
      {
        q: { en: 'How does the writer reframe procrastination?', ipa: '/haʊ dʌz ðə ˈraɪtə riːˈfreɪm prəˌkræstɪˈneɪʃn/', cn: '作者如何重新看待拖延?' },
        a: { en: 'As information about why you froze, not as a personal failure.', ipa: '/əz ˌɪnfəˈmeɪʃn əˈbaʊt waɪ ju froʊz nɒt əz ə ˈpɜːsənl ˈfeɪljə/', cn: '把它当作关于自己为何僵住的信息,而非个人失败。' },
        hint: '主旨/作者态度。',
      },
      {
        q: { en: 'What is the two-minute rule?', ipa: '/wɒt ɪz ðə tuː ˈmɪnɪt ruːl/', cn: '两分钟规则是什么?' },
        a: { en: 'If a task takes less than two minutes, do it immediately rather than postponing it.', ipa: '/ɪf ə tɑːsk teɪks les ðən tuː ˈmɪnɪts du ɪt ɪˈmiːdiətli ˈrɑːðə ðən poʊstˈpoʊnɪŋ ɪt/', cn: '如果一件事不到两分钟,马上做,而不是推迟。' },
      },
    ],
    vocabulary: [
      { text: 'procrastinate', ipa: '/prəˈkræstɪneɪt/', syllables: ['pro', 'cras', 'ti', 'nate'], pos: 'verb', meaning: '拖延', cefr: 'B2', example: 'I tend to procrastinate before big tasks.' },
      { text: 'procrastination', ipa: '/prəˌkræstɪˈneɪʃn/', syllables: ['pro', 'cras', 'ti', 'na', 'tion'], pos: 'noun', meaning: '拖延', cefr: 'B2' },
      { text: 'deadline', ipa: '/ˈdedlaɪn/', syllables: ['dead', 'line'], pos: 'noun', meaning: '截止日期', cefr: 'B1' },
      { text: 'laziness', ipa: '/ˈleɪzinəs/', syllables: ['la', 'zi', 'ness'], pos: 'noun', meaning: '懒惰', cefr: 'B1' },
      { text: 'lazy', ipa: '/ˈleɪzi/', pos: 'adjective', meaning: '懒的', cefr: 'A2' },
      { text: 'effort', ipa: '/ˈefət/', syllables: ['ef', 'fort'], pos: 'noun', meaning: '努力', cefr: 'A2' },
      { text: 'blame', ipa: '/bleɪm/', pos: 'verb', meaning: '责怪,归咎', cefr: 'B1' },
      { text: 'afraid', ipa: '/əˈfreɪd/', syllables: ['a', 'fraid'], pos: 'adjective', meaning: '害怕的', cefr: 'A2' },
      { text: 'result', ipa: '/rɪˈzʌlt/', syllables: ['re', 'sult'], pos: 'noun', meaning: '结果', cefr: 'A2' },
      { text: 'match', ipa: '/mætʃ/', pos: 'verb', meaning: '匹配', cefr: 'B1' },
      { text: 'perfectionism', ipa: '/pəˈfekʃənɪzəm/', syllables: ['per', 'fec', 'tion', 'ism'], pos: 'noun', meaning: '完美主义', cefr: 'B2' },
      { text: 'unclear', ipa: '/ʌnˈklɪə/', syllables: ['un', 'clear'], pos: 'adjective', meaning: '不清楚的', cefr: 'B1' },
      { text: 'piece', ipa: '/piːs/', pos: 'noun', meaning: '一块,一部分', cefr: 'A2' },
      { text: 'task', ipa: '/tɑːsk/', pos: 'noun', meaning: '任务', cefr: 'A2' },
      { text: 'break (into)', ipa: '/breɪk/', pos: 'verb', meaning: '拆分', cefr: 'B1' },
      { text: 'shame', ipa: '/ʃeɪm/', pos: 'noun', meaning: '羞愧', cefr: 'B1' },
      { text: 'attempt', ipa: '/əˈtempt/', syllables: ['at', 'tempt'], pos: 'noun', meaning: '尝试', cefr: 'B1' },
      { text: 'condition', ipa: '/kənˈdɪʃn/', syllables: ['con', 'di', 'tion'], pos: 'noun', meaning: '条件', cefr: 'A2' },
      { text: 'curiosity', ipa: '/ˌkjʊəriˈɒsɪti/', syllables: ['cu', 'ri', 'os', 'i', 'ty'], pos: 'noun', meaning: '好奇心', cefr: 'B1' },
      { text: 'momentum', ipa: '/moʊˈmentəm/', syllables: ['mo', 'men', 'tum'], pos: 'noun', meaning: '动量,势头', cefr: 'B2' },
      { text: 'pile up', ipa: '/paɪl ʌp/', pos: 'phrase', meaning: '堆积', cefr: 'B1' },
      { text: 'edit', ipa: '/ˈedɪt/', syllables: ['ed', 'it'], pos: 'verb', meaning: '编辑', cefr: 'B1' },
      { text: 'unwritten', ipa: '/ʌnˈrɪtn/', syllables: ['un', 'writ', 'ten'], pos: 'adjective', meaning: '未写的', cefr: 'B2' },
      { text: 'postpone', ipa: '/poʊstˈpoʊn/', syllables: ['post', 'pone'], pos: 'verb', meaning: '推迟', cefr: 'B2' },
      { text: 'freeze', ipa: '/friːz/', pos: 'verb', meaning: '僵住', cefr: 'B1' },
      { text: 'reframe', ipa: '/riːˈfreɪm/', syllables: ['re', 'frame'], pos: 'verb', meaning: '重新看待', cefr: 'B2' },
      { text: 'failure', ipa: '/ˈfeɪljə/', syllables: ['fail', 'ure'], pos: 'noun', meaning: '失败', cefr: 'B1' },
      { text: 'essay', ipa: '/ˈeseɪ/', syllables: ['es', 'say'], pos: 'noun', meaning: '作文,论文', cefr: 'B1' },
    ],
    grammar: [
      {
        pattern: 'due to + N / V-ing',
        name: 'due to 由于',
        explain: 'due to 是介词短语,后接名词或动名词,表「由于、因为」。原本只跟在 be 后修饰名词(The delay was due to the rain),现代英语也常作句首状语。注意 due to 后不能直接接完整分句。',
        examples: [
          { en: 'Many students delay homework due to fear.', cn: '很多学生因为害怕而拖延作业。' },
          { en: 'The trip was cancelled due to bad weather.', cn: '旅行因恶劣天气被取消。' },
        ],
      },
      {
        pattern: 'owing to + N / V-ing',
        name: 'owing to 由于(更书面)',
        explain: 'owing to 与 due to 用法接近,但更书面化,常作句首状语。后接名词或动名词,不接完整分句。',
        examples: [
          { en: 'Owing to this fear, starting becomes harder.', cn: '由于这种害怕,开始变得更难。' },
          { en: 'Owing to the rule, my desk has stayed clearer.', cn: '由于这条规则,我的书桌一直更整洁。' },
        ],
      },
      {
        pattern: 'because of + N / V-ing',
        name: 'because of 因为(口语常用)',
        explain: 'because of 是介词短语,后接名词或动名词;because 是连词,后接完整分句。注意:不能写 because of he was late,要写 because he was late 或 because of his lateness。',
        examples: [
          { en: 'Because of perfectionism, some people lose hours.', cn: '因为完美主义,有些人会损失几小时。' },
          { en: 'I was late because of the rain.', cn: '我因为雨迟到了。' },
        ],
      },
      {
        pattern: 'because / since / as + clause',
        name: '原因连词',
        explain: 'because、since、as 都引导原因分句。because 强调原因本身,通常在主句之后;since / as 给出已知或显而易见的原因,常置于句首。',
        examples: [
          { en: 'Shame slows the next attempt because it adds pressure.', cn: '羞愧会让下一次尝试更慢,因为它增加了压力。' },
          { en: 'Since the deadline was unclear, I delayed.', cn: '既然截止日不清,我就拖延了。' },
        ],
      },
      {
        pattern: 'so + adj + that / so that',
        name: 'so ... that 与 so that 区分',
        explain: 'so + 形容词 + that 表「如此……以致」,引出结果;so that 表「以便」,引出目的(常带 can/could)。两者意思不同。',
        examples: [
          { en: 'The first piece is so small that you can already do it.', cn: '第一块太小了,以致于你已经能完成它。' },
          { en: 'Break the task into pieces so that starting feels easy.', cn: '把任务拆开,这样开始就会感觉容易。' },
        ],
      },
      {
        pattern: 'rather than + V / V-ing',
        name: 'rather than 而不是',
        explain: 'rather than 表「而不是……」,后接名词、动名词或原形动词。前后结构应保持平行。',
        examples: [
          { en: 'Do it now rather than postponing it.', cn: '现在就做,而不是推迟。' },
          { en: 'I write a bad sentence rather than write nothing.', cn: '我宁愿写一句烂句子,也不愿什么都不写。' },
        ],
      },
    ],
  },
];
