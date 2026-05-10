// ============================================================
// lessons-sr-part4.ts
// English 50 · Track SR · Lesson 22-28 (C2 tail + C3 head)
// ============================================================
import type { Lesson } from './types';

export const lessonsSrPart4: Lesson[] = [
  // ============================================================
  // Lesson 22 · The Day Inspiration Struck
  // ============================================================
  {
    id: 22,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'The Day Inspiration Struck',
      cn: '灵感降临的一天',
      slug: 'the-day-inspiration-struck',
    },
    goals: [
      '能用基础倒装句(Never had I, Only when)增强叙述张力',
      '能描述灵感产生的过程与瞬间',
      '能区分 inspire / inspiration / inspired 的用法',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Day Inspiration Struck', cn: '灵感降临的那一天' },
        sentences: [
          {
            en: 'Never had I expected that a quiet Tuesday afternoon would change the way I write.',
            ipa: '/ˈnevə hæd aɪ ɪkˈspektɪd ðæt ə ˈkwaɪət ˈtjuːzdeɪ ˌɑːftəˈnuːn wʊd tʃeɪndʒ ðə weɪ aɪ raɪt/',
            cn: '我从未想到一个安静的周二下午会改变我写作的方式。',
          },
          {
            en: 'I had been staring at a blank page for nearly an hour, and nothing came to mind.',
            ipa: '/aɪ həd biːn ˈsteərɪŋ ət ə blæŋk peɪdʒ fə ˈnɪəli ən ˈaʊə, ənd ˈnʌθɪŋ keɪm tə maɪnd/',
            cn: '我盯着一张白纸将近一个小时,什么也想不出来。',
          },
          {
            en: 'Only when I stepped outside did I notice the rain had stopped and a faint rainbow was hanging above the rooftops.',
            ipa: '/ˈəʊnli wen aɪ stept ˌaʊtˈsaɪd dɪd aɪ ˈnəʊtɪs ðə reɪn həd stɒpt ənd ə feɪnt ˈreɪnbəʊ wəz ˈhæŋɪŋ əˈbʌv ðə ˈruːftɒps/',
            cn: '只有当我走出门外,我才注意到雨停了,屋顶上挂着一道淡淡的彩虹。',
          },
          {
            en: 'In that moment, a sudden idea struck me, almost like a small bell ringing inside my head.',
            ipa: '/ɪn ðæt ˈməʊmənt, ə ˈsʌdn aɪˈdɪə strʌk miː, ˈɔːlməʊst laɪk ə smɔːl bel ˈrɪŋɪŋ ɪnˈsaɪd maɪ hed/',
            cn: '就在那一刻,一个突然的念头击中了我,仿佛脑海里有一只小铃铛在响。',
          },
          {
            en: 'I rushed back to my desk and began writing without stopping for twenty minutes.',
            ipa: '/aɪ rʌʃt bæk tə maɪ desk ənd bɪˈɡæn ˈraɪtɪŋ wɪˈðaʊt ˈstɒpɪŋ fə ˈtwenti ˈmɪnɪts/',
            cn: '我冲回书桌,一口气写了二十分钟没有停。',
          },
          {
            en: 'The breakthrough was not a grand theory but a single honest sentence about how silence can speak.',
            ipa: '/ðə ˈbreɪkθruː wəz nɒt ə ɡrænd ˈθɪəri bət ə ˈsɪŋɡl ˈɒnɪst ˈsentəns əˈbaʊt haʊ ˈsaɪləns kən spiːk/',
            cn: '那个突破并不是什么宏大的理论,而是一句关于沉默如何说话的诚实的话。',
          },
          {
            en: 'Looking back, I realised that inspiration rarely arrives when we sit and wait for it.',
            ipa: '/ˈlʊkɪŋ bæk, aɪ ˈrɪəlaɪzd ðət ˌɪnspəˈreɪʃn ˈreəli əˈraɪvz wen wi sɪt ənd weɪt fər ɪt/',
            cn: '回头看,我意识到灵感很少在我们坐着等它的时候到来。',
          },
          {
            en: 'It usually shows up when we move, when we step away, or when we let our minds wander.',
            ipa: '/ɪt ˈjuːʒəli ʃəʊz ʌp wen wi muːv, wen wi step əˈweɪ, ɔː wen wi let ˈaʊə maɪndz ˈwɒndə/',
            cn: '它通常在我们走动、离开桌子或让思绪游荡时出现。',
          },
          {
            en: 'Since that afternoon, I have kept a small notebook in my pocket so that no spark slips away unwritten.',
            ipa: '/sɪns ðæt ˌɑːftəˈnuːn, aɪ həv kept ə smɔːl ˈnəʊtbʊk ɪn maɪ ˈpɒkɪt səʊ ðət nəʊ spɑːk slɪps əˈweɪ ʌnˈrɪtn/',
            cn: '从那个下午起,我口袋里一直放着一本小本子,免得任何一点火花未经书写就溜走。',
          },
          {
            en: 'Inspiration, I have learned, is less a gift from the sky than a habit of paying attention.',
            ipa: '/ˌɪnspəˈreɪʃn, aɪ həv lɜːnd, ɪz les ə ɡɪft frəm ðə skaɪ ðən ə ˈhæbɪt əv ˈpeɪɪŋ əˈtenʃn/',
            cn: '我学到,灵感与其说是天上掉下的礼物,不如说是一种保持注意力的习惯。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'Where Writers Find Ideas', cn: '作家在哪里寻找灵感' },
        sentences: [
          {
            en: 'Many writers say their best ideas come during long walks rather than at their desks.',
            ipa: '/ˈmeni ˈraɪtəz seɪ ðeə best aɪˈdɪəz kʌm ˈdjʊərɪŋ lɒŋ wɔːks ˈrɑːðə ðən ət ðeə desks/',
            cn: '很多作家说他们最好的点子是在长时间散步中、而不是在书桌前出现的。',
          },
          {
            en: 'Walking lets the mind drift, and a drifting mind often catches what a focused one misses.',
            ipa: '/ˈwɔːkɪŋ lets ðə maɪnd drɪft, ənd ə ˈdrɪftɪŋ maɪnd ˈɒfn ˈkætʃɪz wɒt ə ˈfəʊkəst wʌn ˈmɪsɪz/',
            cn: '走路让思绪游移,而游移的思绪常常能捕捉到专注的思绪所错过的东西。',
          },
          {
            en: 'Some keep a notebook by their bed because dreams sometimes leave behind useful images.',
            ipa: '/sʌm kiːp ə ˈnəʊtbʊk baɪ ðeə bed bɪˈkɒz driːmz ˈsʌmtaɪmz liːv bɪˈhaɪnd ˈjuːsfʊl ˈɪmɪdʒɪz/',
            cn: '有些人会在床边放本子,因为梦境有时会留下有用的画面。',
          },
          {
            en: 'Others find that conversation with a stranger sparks unexpected thoughts.',
            ipa: '/ˈʌðəz faɪnd ðət ˌkɒnvəˈseɪʃn wɪð ə ˈstreɪndʒə spɑːks ˌʌnɪkˈspektɪd θɔːts/',
            cn: '另一些人则发现,和陌生人交谈会激发意想不到的想法。',
          },
          {
            en: 'What unites them all is patience: ideas come when we stop chasing them.',
            ipa: '/wɒt jʊˈnaɪts ðəm ɔːl ɪz ˈpeɪʃns: aɪˈdɪəz kʌm wen wi stɒp ˈtʃeɪsɪŋ ðəm/',
            cn: '把他们联系在一起的是耐心:当我们不再追赶它们时,点子就来了。',
          },
          {
            en: 'In the end, inspiration is less about luck and more about the quiet practice of noticing.',
            ipa: '/ɪn ði end, ˌɪnspəˈreɪʃn ɪz les əˈbaʊt lʌk ənd mɔːr əˈbaʊt ðə ˈkwaɪət ˈpræktɪs əv ˈnəʊtɪsɪŋ/',
            cn: '最终,灵感不那么关乎运气,更多是关于安静地观察这件事的练习。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Sophie and Alex chat in the school garden after class.', cn: 'Sophie 和 Alex 课后在校园花园里聊天。' },
      lines: [
        {
          speaker: 'Sophie',
          en: 'I have been stuck on this essay all week. Nothing I write feels alive.',
          ipa: '/aɪ həv biːn stʌk ɒn ðɪs ˈeseɪ ɔːl wiːk. ˈnʌθɪŋ aɪ raɪt fiːlz əˈlaɪv/',
          cn: '这篇作文我卡了一整周。我写的什么都没有生气。',
        },
        {
          speaker: 'Alex',
          en: 'Maybe try walking for ten minutes first. Only when I move does my brain seem to wake up.',
          ipa: '/ˈmeɪbi traɪ ˈwɔːkɪŋ fə ten ˈmɪnɪts fɜːst. ˈəʊnli wen aɪ muːv dəz maɪ breɪn siːm tə weɪk ʌp/',
          cn: '也许先走个十分钟。只有当我动起来,我的大脑才像是醒过来。',
        },
        {
          speaker: 'Sophie',
          en: 'That sounds counterintuitive. I always thought sitting longer was the answer.',
          ipa: '/ðæt saʊndz ˌkaʊntərɪnˈtjuːɪtɪv. aɪ ˈɔːlweɪz θɔːt ˈsɪtɪŋ ˈlɒŋɡə wəz ði ˈɑːnsə/',
          cn: '这听上去反直觉。我一直以为坐得更久才是答案。',
        },
        {
          speaker: 'Alex',
          en: 'Sitting longer makes us tired, not insightful. Inspiration likes a little oxygen.',
          ipa: '/ˈsɪtɪŋ ˈlɒŋɡə meɪks əs ˈtaɪəd, nɒt ˈɪnsaɪtfʊl. ˌɪnspəˈreɪʃn laɪks ə ˈlɪtl ˈɒksɪdʒən/',
          cn: '坐得更久只会让人累,不会让人有见地。灵感喜欢一点氧气。',
        },
        {
          speaker: 'Sophie',
          en: 'Fine, I will try. If a sudden idea strikes, I will text you immediately.',
          ipa: '/faɪn, aɪ wɪl traɪ. ɪf ə ˈsʌdn aɪˈdɪə straɪks, aɪ wɪl tekst juː ɪˈmiːdiətli/',
          cn: '好吧,我去试试。如果突然有了灵感,我立刻给你发消息。',
        },
        {
          speaker: 'Alex',
          en: 'Better still, write it down before you text. Sparks fade fast.',
          ipa: '/ˈbetə stɪl, raɪt ɪt daʊn bɪˈfɔː juː tekst. spɑːks feɪd fɑːst/',
          cn: '更好的做法是先写下来再发消息。火花消失得快。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'Why did the writer step outside?', ipa: '/waɪ dɪd ðə ˈraɪtə step ˌaʊtˈsaɪd/', cn: '作者为什么走到外面?' },
        a: {
          en: 'Because she had been staring at a blank page for nearly an hour with no ideas.',
          ipa: '/bɪˈkɒz ʃi həd biːn ˈsteərɪŋ ət ə blæŋk peɪdʒ fə ˈnɪəli ən ˈaʊə wɪð nəʊ aɪˈdɪəz/',
          cn: '因为她已经盯着白纸看了将近一个小时,毫无灵感。',
        },
      },
      {
        q: { en: 'What does the writer mean by "inspiration is a habit of paying attention"?', ipa: '/wɒt dəz ðə ˈraɪtə miːn baɪ ˌɪnspəˈreɪʃn ɪz ə ˈhæbɪt əv ˈpeɪɪŋ əˈtenʃn/', cn: '作者所说"灵感是一种保持注意力的习惯"是什么意思?' },
        a: {
          en: 'She means that ideas come to people who keep noticing the small details around them, not to those who simply wait.',
          ipa: '/ʃi miːnz ðət aɪˈdɪəz kʌm tə ˈpiːpl huː kiːp ˈnəʊtɪsɪŋ ðə smɔːl ˈdiːteɪlz əˈraʊnd ðəm, nɒt tə ðəʊz huː ˈsɪmpli weɪt/',
          cn: '她的意思是灵感来自那些不断留意身边细节的人,而不是只会等待的人。',
        },
        hint: '推论题',
      },
      {
        q: { en: 'How did inversion strengthen the opening sentence?', ipa: '/haʊ dɪd ɪnˈvɜːʒn ˈstreŋθn ði ˈəʊpənɪŋ ˈsentəns/', cn: '倒装句如何让开头句子更有力?' },
        a: {
          en: 'Putting "Never had I expected" at the front emphasises surprise and draws the reader in immediately.',
          ipa: '/ˈpʊtɪŋ ˈnevə hæd aɪ ɪkˈspektɪd ət ðə frʌnt ˈemfəsaɪzɪz səˈpraɪz ənd drɔːz ðə ˈriːdə ɪn ɪˈmiːdiətli/',
          cn: '把 "Never had I expected" 放在句首强调了惊讶感,立刻吸引读者。',
        },
      },
      {
        q: { en: 'According to the companion text, what unites different writers?', ipa: '/əˈkɔːdɪŋ tə ðə kəmˈpænjən tekst, wɒt jʊˈnaɪts ˈdɪfrənt ˈraɪtəz/', cn: '配篇说,不同的作家之间有什么共同点?' },
        a: {
          en: 'Patience — they let ideas come instead of chasing them.',
          ipa: '/ˈpeɪʃns — ðeɪ let aɪˈdɪəz kʌm ɪnˈsted əv ˈtʃeɪsɪŋ ðəm/',
          cn: '耐心——他们让点子自然到来,而不是追着它跑。',
        },
      },
    ],
    vocabulary: [
      { text: 'inspiration', ipa: '/ˌɪnspəˈreɪʃn/', syllables: ['in', 'spi', 'ra', 'tion'], pos: 'noun', meaning: '灵感', cefr: 'B1', example: 'Her inspiration came from a quiet afternoon walk.' },
      { text: 'breakthrough', ipa: '/ˈbreɪkθruː/', syllables: ['break', 'through'], pos: 'noun', meaning: '突破', cefr: 'B2', example: 'The honest sentence was her real breakthrough.' },
      { text: 'sudden', ipa: '/ˈsʌdn/', syllables: ['sud', 'den'], pos: 'adjective', meaning: '突然的', cefr: 'B1', example: 'A sudden idea struck me.' },
      { text: 'strike', ipa: '/straɪk/', syllables: ['strike'], pos: 'verb', meaning: '(想法)突然出现;击中', cefr: 'B1', example: 'An idea struck me at midnight.' },
      { text: 'blank', ipa: '/blæŋk/', syllables: ['blank'], pos: 'adjective', meaning: '空白的', cefr: 'B1', example: 'She stared at a blank page.' },
      { text: 'faint', ipa: '/feɪnt/', syllables: ['faint'], pos: 'adjective', meaning: '微弱的', cefr: 'B2', example: 'A faint rainbow appeared above the rooftops.' },
      { text: 'rooftop', ipa: '/ˈruːftɒp/', syllables: ['roof', 'top'], pos: 'noun', meaning: '屋顶', cefr: 'B1', example: 'Birds rested on the rooftop.' },
      { text: 'rush', ipa: '/rʌʃ/', syllables: ['rush'], pos: 'verb', meaning: '冲;赶', cefr: 'B1', example: 'She rushed back to her desk.' },
      { text: 'honest', ipa: '/ˈɒnɪst/', syllables: ['hon', 'est'], pos: 'adjective', meaning: '诚实的', cefr: 'B1', example: 'It was an honest sentence.' },
      { text: 'silence', ipa: '/ˈsaɪləns/', syllables: ['si', 'lence'], pos: 'noun', meaning: '沉默', cefr: 'B1', example: 'Silence can speak louder than words.' },
      { text: 'rarely', ipa: '/ˈreəli/', syllables: ['rare', 'ly'], pos: 'adverb', meaning: '很少地', cefr: 'B1', example: 'Inspiration rarely arrives on demand.' },
      { text: 'wander', ipa: '/ˈwɒndə/', syllables: ['wan', 'der'], pos: 'verb', meaning: '漫游;游荡', cefr: 'B1', example: 'Let your mind wander for a while.' },
      { text: 'spark', ipa: '/spɑːk/', syllables: ['spark'], pos: 'noun', meaning: '火花;一闪而过的念头', cefr: 'B2', example: 'Catch every spark before it fades.' },
      { text: 'pocket', ipa: '/ˈpɒkɪt/', syllables: ['pock', 'et'], pos: 'noun', meaning: '口袋', cefr: 'A2', example: 'I keep a notebook in my pocket.' },
      { text: 'unwritten', ipa: '/ʌnˈrɪtn/', syllables: ['un', 'writ', 'ten'], pos: 'adjective', meaning: '未写下的', cefr: 'B2', example: 'Many ideas slip away unwritten.' },
      { text: 'gift', ipa: '/ɡɪft/', syllables: ['gift'], pos: 'noun', meaning: '礼物;天赋', cefr: 'A2', example: 'Inspiration is not just a gift from the sky.' },
      { text: 'attention', ipa: '/əˈtenʃn/', syllables: ['at', 'ten', 'tion'], pos: 'noun', meaning: '注意力', cefr: 'B1', example: 'Pay attention to small details.' },
      { text: 'drift', ipa: '/drɪft/', syllables: ['drift'], pos: 'verb', meaning: '漂移;游移', cefr: 'B2', example: 'A drifting mind catches what a focused one misses.' },
      { text: 'image', ipa: '/ˈɪmɪdʒ/', syllables: ['im', 'age'], pos: 'noun', meaning: '画面;图像', cefr: 'B1', example: 'Dreams leave behind useful images.' },
      { text: 'stranger', ipa: '/ˈstreɪndʒə/', syllables: ['stran', 'ger'], pos: 'noun', meaning: '陌生人', cefr: 'A2', example: 'A chat with a stranger sparked her idea.' },
      { text: 'patience', ipa: '/ˈpeɪʃns/', syllables: ['pa', 'tience'], pos: 'noun', meaning: '耐心', cefr: 'B1', example: 'Writing takes patience.' },
      { text: 'chase', ipa: '/tʃeɪs/', syllables: ['chase'], pos: 'verb', meaning: '追赶', cefr: 'B1', example: 'Stop chasing the perfect idea.' },
      { text: 'practice', ipa: '/ˈpræktɪs/', syllables: ['prac', 'tice'], pos: 'noun', meaning: '练习', cefr: 'A2', example: 'Noticing is a quiet practice.' },
      { text: 'notice', ipa: '/ˈnəʊtɪs/', syllables: ['no', 'tice'], pos: 'verb', meaning: '注意到', cefr: 'A2', example: 'She noticed a faint rainbow.' },
      { text: 'counterintuitive', ipa: '/ˌkaʊntərɪnˈtjuːɪtɪv/', syllables: ['coun', 'ter', 'in', 'tu', 'i', 'tive'], pos: 'adjective', meaning: '反直觉的', cefr: 'B2', example: 'Walking helps writing, which sounds counterintuitive.' },
      { text: 'oxygen', ipa: '/ˈɒksɪdʒən/', syllables: ['ox', 'y', 'gen'], pos: 'noun', meaning: '氧气', cefr: 'B1', example: 'Inspiration likes a little oxygen.' },
      { text: 'fade', ipa: '/feɪd/', syllables: ['fade'], pos: 'verb', meaning: '褪去;消失', cefr: 'B2', example: 'Sparks fade fast if you do not write them down.' },
    ],
    grammar: [
      {
        pattern: 'Never + had + S + Vpp ...',
        name: '基础倒装(否定副词置于句首)',
        explain: '当 never / rarely / seldom / hardly / no sooner 等否定/半否定副词位于句首时,主谓需要部分倒装(把助动词提到主语前)。强调"前所未有/出乎意料",比正常语序更有文学张力。注意只动助动词,实义动词不动:Never had I expected = I had never expected。',
        examples: [
          { en: 'Never had I expected such a sudden idea.', cn: '我从未想到会有这样突然的灵感。' },
          { en: 'Rarely does she leave her desk before noon.', cn: '她很少在中午之前离开书桌。' },
        ],
      },
      {
        pattern: 'Only when + clause, + aux + S + V ...',
        name: 'Only when 引导的倒装',
        explain: 'Only when / Only after / Only by 放在句首时,主句需要倒装。强调"只有在……才……"。Only when I stepped outside did I notice... = I noticed... only when I stepped outside,但前者更突出条件。注意 did 是助动词,真正的动词 notice 用原形。',
        examples: [
          { en: 'Only when I stepped outside did I notice the rainbow.', cn: '只有当我走到外面,我才注意到那道彩虹。' },
          { en: 'Only after she walked did the idea come.', cn: '只有在散步之后,那个念头才出现。' },
        ],
      },
      {
        pattern: 'have/has + been + Ving',
        name: '现在完成进行时',
        explain: '强调动作从过去某点持续到现在,可能仍在继续,常含「累」「久」「持续」等情绪。与现在完成时的区别:完成时关注「结果」(I have written three pages),完成进行时关注「过程/持续」(I have been writing for an hour)。',
        examples: [
          { en: 'I have been staring at a blank page for an hour.', cn: '我盯着白纸看了一个小时。' },
          { en: 'She has been keeping a notebook in her pocket.', cn: '她口袋里一直放着一个本子。' },
        ],
      },
      {
        pattern: 'less A than B',
        name: '比较结构:与其说 A 不如说 B',
        explain: '"less A than B" 表示"与其说是 A,不如说是 B",用于纠正读者的预期。比 "not so much A as B" 更书面。注意 A、B 通常是同一词性,且语义形成对照(gift vs. habit)。',
        examples: [
          { en: 'Inspiration is less a gift than a habit.', cn: '灵感与其说是礼物,不如说是一种习惯。' },
          { en: 'It is less about luck than about noticing.', cn: '这与其说关乎运气,不如说关乎观察。' },
        ],
      },
      {
        pattern: 'so that + clause',
        name: '目的状语从句',
        explain: 'so that 引导目的状语,意为"以便、为了"。从句中常用 can / could / will / would 等情态动词。注意与结果状语 "so ... that ..."(如此……以至于)的区别:目的句强调主观意图,结果句强调客观后果。',
        examples: [
          { en: 'I keep a notebook so that no spark slips away.', cn: '我随身带着本子,免得任何火花溜走。' },
          { en: 'She walks every day so that her mind stays clear.', cn: '她每天散步,这样大脑保持清醒。' },
        ],
      },
      {
        pattern: 'It is/was X that ...',
        name: '强调句(回顾)',
        explain: '强调句把要突出的成分放在 It is/was 与 that 之间,可强调主语、宾语、状语。本课通过倒装实现强调,与 It-cleft 强调句构成对照:倒装更具文学性,强调句更稳重清晰。',
        examples: [
          { en: 'It was that quiet afternoon that changed my writing.', cn: '正是那个安静的下午改变了我的写作。' },
          { en: 'It is patience that brings real ideas.', cn: '正是耐心带来了真正的想法。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 23 · Two Sides of Social Media
  // ============================================================
  {
    id: 23,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'Two Sides of Social Media',
      cn: '社交媒体的两面',
      slug: 'two-sides-of-social-media',
    },
    goals: [
      '能用平衡的论证结构(on the one hand / on the other hand)讨论议题',
      '能区分社交媒体的积极与消极影响',
      '能使用 platform / exposure / anxiety 等核心词',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Two Sides of Social Media', cn: '社交媒体的两面' },
        sentences: [
          {
            en: 'Social media has become so woven into our daily life that it is hard to imagine a week without it.',
            ipa: '/ˈsəʊʃl ˈmiːdiə həz bɪˈkʌm səʊ ˈwəʊvn ˈɪntə ˈaʊə ˈdeɪli laɪf ðət ɪt ɪz hɑːd tu ɪˈmædʒɪn ə wiːk wɪˈðaʊt ɪt/',
            cn: '社交媒体已经深深织入我们的日常生活,以至于很难想象没有它的一周是什么样。',
          },
          {
            en: 'On the one hand, these platforms let us stay close to friends who live far away and share moments instantly.',
            ipa: '/ɒn ðə wʌn hænd, ðiːz ˈplætfɔːmz let əs steɪ kləʊs tə frendz huː lɪv fɑːr əˈweɪ ənd ʃeə ˈməʊmənts ˈɪnstəntli/',
            cn: '一方面,这些平台让我们与远方的朋友保持亲近,并即时分享生活的瞬间。',
          },
          {
            en: 'They also give ordinary people a voice, allowing small ideas to reach a wide audience overnight.',
            ipa: '/ðeɪ ˈɔːlsəʊ ɡɪv ˈɔːdnri ˈpiːpl ə vɔɪs, əˈlaʊɪŋ smɔːl aɪˈdɪəz tə riːtʃ ə waɪd ˈɔːdiəns ˌəʊvəˈnaɪt/',
            cn: '它们也给了普通人一个声音,让小小的想法一夜之间触达广泛的受众。',
          },
          {
            en: 'On the other hand, the same platforms can quietly raise our anxiety by showing only the polished sides of others.',
            ipa: '/ɒn ði ˈʌðə hænd, ðə seɪm ˈplætfɔːmz kən ˈkwaɪətli reɪz ˈaʊər æŋˈzaɪəti baɪ ˈʃəʊɪŋ ˈəʊnli ðə ˈpɒlɪʃt saɪdz əv ˈʌðəz/',
            cn: '另一方面,同样的平台也会悄悄拉高我们的焦虑,因为它们只展示别人光鲜的一面。',
          },
          {
            en: 'Constant exposure to filtered photos can make our own life feel dull by comparison.',
            ipa: '/ˈkɒnstənt ɪkˈspəʊʒə tə ˈfɪltəd ˈfəʊtəʊz kən meɪk ˈaʊər əʊn laɪf fiːl dʌl baɪ kəmˈpærɪsn/',
            cn: '持续接触修过的照片,会让我们自己的生活在对比之下显得乏味。',
          },
          {
            en: 'Moreover, endless scrolling steals time that could be spent on reading, exercise, or honest conversation.',
            ipa: '/mɔːrˈəʊvə, ˈendləs ˈskrəʊlɪŋ stiːlz taɪm ðət kəd biː spent ɒn ˈriːdɪŋ, ˈeksəsaɪz, ɔːr ˈɒnɪst ˌkɒnvəˈseɪʃn/',
            cn: '而且,无止境的刷动会偷走本可以用于阅读、运动或真诚交谈的时间。',
          },
          {
            en: 'However, the technology itself is not the problem; the way we use it is.',
            ipa: '/haʊˈevə, ðə tekˈnɒlədʒi ɪtˈself ɪz nɒt ðə ˈprɒbləm; ðə weɪ wi juːz ɪt ɪz/',
            cn: '然而,技术本身并不是问题,问题是我们使用它的方式。',
          },
          {
            en: 'If we choose accounts that teach, inspire, or make us laugh, the experience can be genuinely positive.',
            ipa: '/ɪf wi tʃuːz əˈkaʊnts ðət tiːtʃ, ɪnˈspaɪə, ɔː meɪk əs lɑːf, ði ɪkˈspɪəriəns kən biː ˈdʒenjuɪnli ˈpɒzətɪv/',
            cn: '如果我们选择那些教会我们、激励我们或让我们大笑的账号,这种体验可以是真正积极的。',
          },
          {
            en: 'In contrast, if we follow accounts that trigger envy, our mood will sink without us noticing.',
            ipa: '/ɪn ˈkɒntrɑːst, ɪf wi ˈfɒləʊ əˈkaʊnts ðət ˈtrɪɡər ˈenvi, ˈaʊə muːd wɪl sɪŋk wɪˈðaʊt əs ˈnəʊtɪsɪŋ/',
            cn: '相反,如果我们关注的是引发嫉妒的账号,我们的心情会在不知不觉中下沉。',
          },
          {
            en: 'A balanced relationship with social media starts with one simple habit: pausing to ask why we are opening the app.',
            ipa: '/ə ˈbælənst rɪˈleɪʃnʃɪp wɪð ˈsəʊʃl ˈmiːdiə stɑːts wɪð wʌn ˈsɪmpl ˈhæbɪt: ˈpɔːzɪŋ tu ɑːsk waɪ wi ɑː ˈəʊpənɪŋ ði æp/',
            cn: '与社交媒体保持平衡的关系,始于一个简单的习惯:在打开应用前停一停,问问自己为什么要打开它。',
          },
          {
            en: 'In the end, the screen reflects our intention; what we look at shapes how we feel.',
            ipa: '/ɪn ði end, ðə skriːn rɪˈflekts ˈaʊər ɪnˈtenʃn; wɒt wi lʊk ət ʃeɪps haʊ wi fiːl/',
            cn: '最终,屏幕映照的是我们的意图;我们看见什么,塑造着我们的感受。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Week Without My Phone', cn: '没有手机的一周' },
        sentences: [
          {
            en: 'Last spring, I tried a one-week experiment: no social media at all.',
            ipa: '/lɑːst sprɪŋ, aɪ traɪd ə wʌn-wiːk ɪkˈsperɪmənt: nəʊ ˈsəʊʃl ˈmiːdiə ət ɔːl/',
            cn: '去年春天,我做了一个为期一周的小实验:完全不碰社交媒体。',
          },
          {
            en: 'The first two days felt strange; my fingers kept reaching for an app that was no longer there.',
            ipa: '/ðə fɜːst tuː deɪz felt streɪndʒ; maɪ ˈfɪŋɡəz kept ˈriːtʃɪŋ fər ən æp ðət wəz nəʊ ˈlɒŋɡə ðeə/',
            cn: '前两天感觉很怪;我的手指总想去点一个已经不在那里的应用。',
          },
          {
            en: 'By day four, I noticed something surprising: I was sleeping deeper and reading more pages each night.',
            ipa: '/baɪ deɪ fɔː, aɪ ˈnəʊtɪst ˈsʌmθɪŋ səˈpraɪzɪŋ: aɪ wəz ˈsliːpɪŋ ˈdiːpə ənd ˈriːdɪŋ mɔː ˈpeɪdʒɪz iːtʃ naɪt/',
            cn: '到第四天,我发现了一件惊讶的事:我睡得更深,每晚读的页数也更多。',
          },
          {
            en: 'I also realised I had been comparing myself to strangers without admitting it.',
            ipa: '/aɪ ˈɔːlsəʊ ˈrɪəlaɪzd aɪ həd biːn kəmˈpeərɪŋ maɪˈself tə ˈstreɪndʒəz wɪˈðaʊt ədˈmɪtɪŋ ɪt/',
            cn: '我也意识到,自己一直在和陌生人比较,只是没有承认。',
          },
          {
            en: 'When the week ended, I did not delete the apps, but I unfollowed accounts that drained me.',
            ipa: '/wen ðə wiːk ˈendɪd, aɪ dɪd nɒt dɪˈliːt ði æps, bət aɪ ʌnˈfɒləʊd əˈkaʊnts ðət dreɪnd miː/',
            cn: '一周结束后,我没有删掉那些应用,但取消关注了让我消耗的账号。',
          },
          {
            en: 'The lesson was simple: social media should serve me, not the other way around.',
            ipa: '/ðə ˈlesn wəz ˈsɪmpl: ˈsəʊʃl ˈmiːdiə ʃəd sɜːv miː, nɒt ði ˈʌðə weɪ əˈraʊnd/',
            cn: '我学到的道理很简单:社交媒体应当服务我,而不是反过来。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Jamie and Sophie discuss screen time on the bus home.', cn: 'Jamie 和 Sophie 在回家的公交车上讨论屏幕时间。' },
      lines: [
        {
          speaker: 'Jamie',
          en: 'My screen-time report says I spent five hours scrolling yesterday. Five.',
          ipa: '/maɪ skriːn-taɪm rɪˈpɔːt sez aɪ spent faɪv ˈaʊəz ˈskrəʊlɪŋ ˈjestədeɪ. faɪv/',
          cn: '我的屏幕时间报告说我昨天刷了五个小时。五个。',
        },
        {
          speaker: 'Sophie',
          en: 'On the one hand, that is a lot. On the other hand, what were you actually watching?',
          ipa: '/ɒn ðə wʌn hænd, ðæt ɪz ə lɒt. ɒn ði ˈʌðə hænd, wɒt wɜː juː ˈæktʃuəli ˈwɒtʃɪŋ/',
          cn: '一方面,这确实很多。另一方面,你到底在看什么?',
        },
        {
          speaker: 'Jamie',
          en: 'Mostly perfect-looking lives. By the end I felt small and tired.',
          ipa: '/ˈməʊstli ˈpɜːfɪkt-ˈlʊkɪŋ laɪvz. baɪ ði end aɪ felt smɔːl ənd ˈtaɪəd/',
          cn: '大多是别人完美的生活。到最后我觉得自己很渺小,也很累。',
        },
        {
          speaker: 'Sophie',
          en: 'That is the trap of constant exposure. The platforms show you the highlight, never the full reel.',
          ipa: '/ðæt ɪz ðə træp əv ˈkɒnstənt ɪkˈspəʊʒə. ðə ˈplætfɔːmz ʃəʊ juː ðə ˈhaɪlaɪt, ˈnevə ðə fʊl riːl/',
          cn: '那就是持续曝光的陷阱。平台只给你看精华,从不给你完整的素材。',
        },
        {
          speaker: 'Jamie',
          en: 'So should I delete everything? That feels too extreme.',
          ipa: '/səʊ ʃəd aɪ dɪˈliːt ˈevriθɪŋ? ðæt fiːlz tuː ɪkˈstriːm/',
          cn: '那我应该全删掉吗?那感觉太极端了。',
        },
        {
          speaker: 'Sophie',
          en: 'Try unfollowing what makes you anxious and keeping what makes you smile. Curate, do not quit.',
          ipa: '/traɪ ʌnˈfɒləʊɪŋ wɒt meɪks juː ˈæŋkʃəs ənd ˈkiːpɪŋ wɒt meɪks juː smaɪl. ˈkjʊəreɪt, dʊ nɒt kwɪt/',
          cn: '试着取关让你焦虑的、留下让你微笑的。挑选内容,而不是退出。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'What positive effects of social media does the writer mention?', ipa: '/wɒt ˈpɒzətɪv ɪˈfekts əv ˈsəʊʃl ˈmiːdiə dəz ðə ˈraɪtə ˈmenʃn/', cn: '作者提到了社交媒体的哪些积极影响?' },
        a: {
          en: 'It keeps us close to distant friends and lets ordinary people share their ideas widely.',
          ipa: '/ɪt kiːps əs kləʊs tə ˈdɪstənt frendz ənd lets ˈɔːdnri ˈpiːpl ʃeə ðeər aɪˈdɪəz ˈwaɪdli/',
          cn: '它让我们与远方的朋友保持亲近,也让普通人广泛分享他们的想法。',
        },
      },
      {
        q: { en: 'According to the writer, why does social media raise anxiety?', ipa: '/əˈkɔːdɪŋ tə ðə ˈraɪtə, waɪ dəz ˈsəʊʃl ˈmiːdiə reɪz æŋˈzaɪəti/', cn: '作者认为社交媒体为什么会增加焦虑?' },
        a: {
          en: 'Because it shows only the polished sides of others, making our own life feel dull by comparison.',
          ipa: '/bɪˈkɒz ɪt ʃəʊz ˈəʊnli ðə ˈpɒlɪʃt saɪdz əv ˈʌðəz, ˈmeɪkɪŋ ˈaʊər əʊn laɪf fiːl dʌl baɪ kəmˈpærɪsn/',
          cn: '因为它只展示别人光鲜的一面,使我们自己的生活在对比之下显得乏味。',
        },
      },
      {
        q: { en: 'What did the companion writer learn from her week-long experiment?', ipa: '/wɒt dɪd ðə kəmˈpænjən ˈraɪtə lɜːn frəm hə wiːk-lɒŋ ɪkˈsperɪmənt/', cn: '配篇作者从一周实验中学到了什么?' },
        a: {
          en: 'She learned that social media should serve her, so she unfollowed accounts that drained her.',
          ipa: '/ʃi lɜːnd ðət ˈsəʊʃl ˈmiːdiə ʃəd sɜːv hɜː, səʊ ʃi ʌnˈfɒləʊd əˈkaʊnts ðət dreɪnd hɜː/',
          cn: '她明白社交媒体应当服务自己,因此取关了那些让她消耗的账号。',
        },
        hint: '主旨题',
      },
      {
        q: { en: 'What is the writer\'s overall attitude towards social media?', ipa: '/wɒt ɪz ðə ˈraɪtəz ˈəʊvərɔːl ˈætɪtjuːd təˈwɔːdz ˈsəʊʃl ˈmiːdiə/', cn: '作者对社交媒体的总体态度是什么?' },
        a: {
          en: 'Balanced — neither blindly positive nor wholly negative; it depends on how we use it.',
          ipa: '/ˈbælənst — ˈnaɪðə ˈblaɪndli ˈpɒzətɪv nɔː ˈhəʊlli ˈneɡətɪv; ɪt dɪˈpendz ɒn haʊ wi juːz ɪt/',
          cn: '平衡的——既不盲目褒,也不完全贬;关键在于我们如何使用它。',
        },
        hint: '态度题',
      },
    ],
    vocabulary: [
      { text: 'platform', ipa: '/ˈplætfɔːm/', syllables: ['plat', 'form'], pos: 'noun', meaning: '平台', cefr: 'B1', example: 'Different platforms reward different content.' },
      { text: 'exposure', ipa: '/ɪkˈspəʊʒə/', syllables: ['ex', 'po', 'sure'], pos: 'noun', meaning: '接触;曝光', cefr: 'B2', example: 'Constant exposure to ads dulls our attention.' },
      { text: 'anxiety', ipa: '/æŋˈzaɪəti/', syllables: ['anx', 'i', 'e', 'ty'], pos: 'noun', meaning: '焦虑', cefr: 'B2', example: 'Comparison can quietly raise anxiety.' },
      { text: 'instantly', ipa: '/ˈɪnstəntli/', syllables: ['in', 'stant', 'ly'], pos: 'adverb', meaning: '即时地', cefr: 'B1', example: 'We can share photos instantly.' },
      { text: 'audience', ipa: '/ˈɔːdiəns/', syllables: ['au', 'di', 'ence'], pos: 'noun', meaning: '受众', cefr: 'B1', example: 'A small idea can reach a wide audience overnight.' },
      { text: 'overnight', ipa: '/ˌəʊvəˈnaɪt/', syllables: ['o', 'ver', 'night'], pos: 'adverb', meaning: '一夜之间', cefr: 'B1', example: 'The video became famous overnight.' },
      { text: 'polished', ipa: '/ˈpɒlɪʃt/', syllables: ['pol', 'ished'], pos: 'adjective', meaning: '抛光的;精致的', cefr: 'B2', example: 'They show polished photos, not real moments.' },
      { text: 'filtered', ipa: '/ˈfɪltəd/', syllables: ['fil', 'tered'], pos: 'adjective', meaning: '过滤过的;修过的', cefr: 'B2', example: 'Filtered images create unrealistic standards.' },
      { text: 'dull', ipa: '/dʌl/', syllables: ['dull'], pos: 'adjective', meaning: '乏味的', cefr: 'B1', example: 'Our life can feel dull by comparison.' },
      { text: 'comparison', ipa: '/kəmˈpærɪsn/', syllables: ['com', 'par', 'i', 'son'], pos: 'noun', meaning: '比较', cefr: 'B1', example: 'By comparison, my routine seemed quiet.' },
      { text: 'endless', ipa: '/ˈendləs/', syllables: ['end', 'less'], pos: 'adjective', meaning: '无尽的', cefr: 'B1', example: 'Endless scrolling steals time.' },
      { text: 'scroll', ipa: '/skrəʊl/', syllables: ['scroll'], pos: 'verb', meaning: '滚动屏幕', cefr: 'B1', example: 'I scrolled for two hours without noticing.' },
      { text: 'genuinely', ipa: '/ˈdʒenjuɪnli/', syllables: ['gen', 'u', 'ine', 'ly'], pos: 'adverb', meaning: '真正地', cefr: 'B2', example: 'Some accounts are genuinely useful.' },
      { text: 'positive', ipa: '/ˈpɒzətɪv/', syllables: ['pos', 'i', 'tive'], pos: 'adjective', meaning: '积极的', cefr: 'B1', example: 'The experience can be positive.' },
      { text: 'negative', ipa: '/ˈneɡətɪv/', syllables: ['neg', 'a', 'tive'], pos: 'adjective', meaning: '消极的', cefr: 'B1', example: 'Negative feeds drain energy.' },
      { text: 'trigger', ipa: '/ˈtrɪɡə/', syllables: ['trig', 'ger'], pos: 'verb', meaning: '触发;引发', cefr: 'B2', example: 'Some posts trigger envy without us noticing.' },
      { text: 'envy', ipa: '/ˈenvi/', syllables: ['en', 'vy'], pos: 'noun', meaning: '嫉妒', cefr: 'B2', example: 'Envy is easy to feel and hard to admit.' },
      { text: 'mood', ipa: '/muːd/', syllables: ['mood'], pos: 'noun', meaning: '心情', cefr: 'B1', example: 'Our mood can sink quickly online.' },
      { text: 'balanced', ipa: '/ˈbælənst/', syllables: ['bal', 'anced'], pos: 'adjective', meaning: '平衡的', cefr: 'B2', example: 'A balanced relationship with apps takes effort.' },
      { text: 'pause', ipa: '/pɔːz/', syllables: ['pause'], pos: 'verb', meaning: '停顿', cefr: 'B1', example: 'Pause before opening the app.' },
      { text: 'intention', ipa: '/ɪnˈtenʃn/', syllables: ['in', 'ten', 'tion'], pos: 'noun', meaning: '意图', cefr: 'B2', example: 'The screen reflects our intention.' },
      { text: 'shape', ipa: '/ʃeɪp/', syllables: ['shape'], pos: 'verb', meaning: '塑造', cefr: 'B1', example: 'What we look at shapes how we feel.' },
      { text: 'experiment', ipa: '/ɪkˈsperɪmənt/', syllables: ['ex', 'per', 'i', 'ment'], pos: 'noun', meaning: '实验', cefr: 'B1', example: 'I tried a one-week experiment.' },
      { text: 'admit', ipa: '/ədˈmɪt/', syllables: ['ad', 'mit'], pos: 'verb', meaning: '承认', cefr: 'B1', example: 'I had to admit I had been comparing myself.' },
      { text: 'unfollow', ipa: '/ʌnˈfɒləʊ/', syllables: ['un', 'fol', 'low'], pos: 'verb', meaning: '取消关注', cefr: 'B1', example: 'She unfollowed accounts that drained her.' },
      { text: 'drain', ipa: '/dreɪn/', syllables: ['drain'], pos: 'verb', meaning: '使疲惫;耗尽', cefr: 'B2', example: 'Some feeds drain our energy.' },
      { text: 'curate', ipa: '/ˈkjʊəreɪt/', syllables: ['cu', 'rate'], pos: 'verb', meaning: '精选;策展', cefr: 'B2', example: 'Curate your feed instead of quitting it.' },
      { text: 'extreme', ipa: '/ɪkˈstriːm/', syllables: ['ex', 'treme'], pos: 'adjective', meaning: '极端的', cefr: 'B1', example: 'Deleting everything feels too extreme.' },
    ],
    grammar: [
      {
        pattern: 'On the one hand ... On the other hand ...',
        name: '平衡论证结构',
        explain: '英语议论文中最常见的对比框架,用于呈现一个议题的两面。"On the one hand" 引出第一面,"On the other hand" 引出对立面。注意是 "the one hand"(定冠词)而非 "one hand"。两个分句各自完整,通常各占一段或一长句。',
        examples: [
          { en: 'On the one hand, social media connects us. On the other hand, it can isolate us.', cn: '一方面,社交媒体让我们相连;另一方面,它也能让我们孤立。' },
          { en: 'On the one hand the price is high. On the other hand the quality is excellent.', cn: '一方面价格高,另一方面质量出色。' },
        ],
      },
      {
        pattern: 'so + adj. + that ...',
        name: '结果状语从句',
        explain: '"so + 形容词/副词 + that 从句" 表示"如此……以至于……",强调因果。与第 22 课目的句 "so that"(为了)对比:so that 后跟意图,so...that 后跟结果。注意 so 后只能跟形容词或副词,不能跟名词;名词用 "such...that"。',
        examples: [
          { en: 'It is so woven into our life that quitting feels strange.', cn: '它如此深入我们的生活,以至于戒掉它感觉很怪。' },
          { en: 'The post was so popular that it reached millions overnight.', cn: '那条帖子太受欢迎了,一夜之间触达百万人。' },
        ],
      },
      {
        pattern: 'allow / let / make + O + V',
        name: '使役动词的搭配差异',
        explain: 'allow O to V(允许做)、let O V(让做,无 to)、make O V(使做,无 to)。三者都表示"让某人做某事",但语气与正式度不同:allow 偏正式且常隐含许可;let 中性口语;make 强迫或致使。被动语态时,make 要加回 to:He was made to leave。',
        examples: [
          { en: 'Platforms allow ordinary people to reach a wide audience.', cn: '平台让普通人触达广泛的受众。' },
          { en: 'Filtered photos make our own life feel dull.', cn: '修过的照片让我们的生活显得乏味。' },
        ],
      },
      {
        pattern: 'However / Moreover / In contrast',
        name: '高级连接副词',
        explain: 'However(然而)用于转折;Moreover(而且)用于递进、补充同向论据;In contrast(相反)用于对比两个事物。注意它们多置于句首并以逗号隔开。比 but / and 更书面,适合议论文。',
        examples: [
          { en: 'However, the technology itself is not the problem.', cn: '然而,技术本身并不是问题。' },
          { en: 'Moreover, endless scrolling steals our time.', cn: '而且,无尽的刷动偷走我们的时间。' },
        ],
      },
      {
        pattern: 'what + clause as subject',
        name: '主语从句:what 引导',
        explain: 'what 引导的从句可以充当主语,意为"……的东西/事情"。"What we look at shapes how we feel" = The thing we look at shapes our feelings。注意从句整体看作单数,谓语用第三人称单数。',
        examples: [
          { en: 'What we look at shapes how we feel.', cn: '我们看见什么,塑造着我们的感受。' },
          { en: 'What you follow becomes what you believe.', cn: '你关注什么,就会相信什么。' },
        ],
      },
      {
        pattern: 'It is X that ...',
        name: '强调句应用',
        explain: '通过 "It is/was ... that ..." 结构突出句中的某个成分。本课"the way we use it" 被强调时可写为 "It is the way we use it that matters",比直接陈述更突出"使用方式"才是关键。注意 that 之后的部分要符合从句结构。',
        examples: [
          { en: 'It is the way we use it that matters.', cn: '关键是我们使用它的方式。' },
          { en: 'It was Sophie that suggested unfollowing toxic accounts.', cn: '正是 Sophie 建议取消关注那些有害的账号。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 24 · The Library That Saved Me
  // ============================================================
  {
    id: 24,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'The Library That Saved Me',
      cn: '拯救我的图书馆',
      slug: 'the-library-that-saved-me',
    },
    goals: [
      '能用形容词性从句(who / which / where / that)结合情感描写',
      '能描述一个空间对自己的意义',
      '能使用 refuge / solace / guide 等情感色彩词',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Library That Saved Me', cn: '那个救了我的图书馆' },
        sentences: [
          {
            en: 'In the year that everything at home felt unstable, the small district library became my quiet refuge.',
            ipa: '/ɪn ðə jɪə ðət ˈevriθɪŋ ət həʊm felt ʌnˈsteɪbl, ðə smɔːl ˈdɪstrɪkt ˈlaɪbrəri bɪˈkeɪm maɪ ˈkwaɪət ˈrefjuːdʒ/',
            cn: '在那一年家里一切都不稳定的时候,那个小小的区图书馆成了我安静的避风港。',
          },
          {
            en: 'It was a low yellow building whose front door always stuck a little when you pushed it.',
            ipa: '/ɪt wəz ə ləʊ ˈjeləʊ ˈbɪldɪŋ huːz frʌnt dɔːr ˈɔːlweɪz stʌk ə ˈlɪtl wen juː pʊʃt ɪt/',
            cn: '它是一栋低矮的黄色小楼,前门每次推开时总要卡一下。',
          },
          {
            en: 'Inside, the air smelled of old paper and floor polish, a combination which still calms me whenever I encounter it.',
            ipa: '/ɪnˈsaɪd, ði eə smelt əv əʊld ˈpeɪpə ənd flɔː ˈpɒlɪʃ, ə ˌkɒmbɪˈneɪʃn wɪtʃ stɪl kɑːmz miː wenˈevər aɪ ɪnˈkaʊntər ɪt/',
            cn: '里面的空气里混着旧纸和地板蜡的味道,这种气味至今每次闻到都能让我平静下来。',
          },
          {
            en: 'There was a corner near the back window where afternoon light fell softly across the wooden table.',
            ipa: '/ðeə wəz ə ˈkɔːnə nɪə ðə bæk ˈwɪndəʊ weər ˌɑːftəˈnuːn laɪt fel ˈsɒftli əˈkrɒs ðə ˈwʊdn ˈteɪbl/',
            cn: '靠后窗有一个角落,午后的阳光柔柔地落在木桌上。',
          },
          {
            en: 'I sat there almost every Saturday, working through novels that helped me feel less alone.',
            ipa: '/aɪ sæt ðeər ˈɔːlməʊst ˈevri ˈsætədeɪ, ˈwɜːkɪŋ θruː ˈnɒvlz ðət helpt miː fiːl les əˈləʊn/',
            cn: '几乎每个周六我都坐在那里,读着那些让我不那么孤单的小说。',
          },
          {
            en: 'The librarian, a kind woman who never asked too many questions, always slid a fresh recommendation across the desk.',
            ipa: '/ðə laɪˈbreəriən, ə kaɪnd ˈwʊmən huː ˈnevər ɑːskt tuː ˈmeni ˈkwestʃənz, ˈɔːlweɪz slɪd ə freʃ ˌrekəmenˈdeɪʃn əˈkrɒs ðə desk/',
            cn: '图书管理员是一位从不多问问题的善良女士,她总是把一本新的推荐书悄悄推过桌面给我。',
          },
          {
            en: 'In the books I borrowed, I found characters whose worries echoed mine, and that small recognition was a deep solace.',
            ipa: '/ɪn ðə bʊks aɪ ˈbɒrəʊd, aɪ faʊnd ˈkærəktəz huːz ˈwʌriz ˈekəʊd maɪn, ənd ðæt smɔːl ˌrekəɡˈnɪʃn wəz ə diːp ˈsɒləs/',
            cn: '在我借的书里,我遇到了忧愁与我相似的角色,那一点点的"被认出"就是深深的慰藉。',
          },
          {
            en: 'The library was not a place that solved my problems, but it was the place that gave me space to breathe.',
            ipa: '/ðə ˈlaɪbrəri wəz nɒt ə pleɪs ðət sɒlvd maɪ ˈprɒbləmz, bət ɪt wəz ðə pleɪs ðət ɡeɪv miː speɪs tə briːð/',
            cn: '图书馆不是一个解决我难题的地方,但它是给我呼吸空间的地方。',
          },
          {
            en: 'Years later, I returned to thank the librarian, but the building had been replaced by a coffee shop.',
            ipa: '/jɪəz ˈleɪtə, aɪ rɪˈtɜːnd tə θæŋk ðə laɪˈbreəriən, bət ðə ˈbɪldɪŋ həd biːn rɪˈpleɪst baɪ ə ˈkɒfi ʃɒp/',
            cn: '多年以后我回去想感谢那位管理员,可那栋楼已被一家咖啡馆取代。',
          },
          {
            en: 'I stood on the pavement for a long time, feeling grateful and quietly heartbroken at the same time.',
            ipa: '/aɪ stʊd ɒn ðə ˈpeɪvmənt fər ə lɒŋ taɪm, ˈfiːlɪŋ ˈɡreɪtfʊl ənd ˈkwaɪətli ˈhɑːtbrəʊkən ət ðə seɪm taɪm/',
            cn: '我在人行道上站了很久,既感激又悄悄心碎。',
          },
          {
            en: 'Some places save us once and then disappear, leaving only the version of ourselves that they helped to grow.',
            ipa: '/sʌm ˈpleɪsɪz seɪv əs wʌns ənd ðen ˌdɪsəˈpɪə, ˈliːvɪŋ ˈəʊnli ðə ˈvɜːʒn əv aʊəˈselvz ðət ðeɪ helpt tə ɡrəʊ/',
            cn: '有些地方只救我们一次,然后就消失,只留下它们曾帮助我们长成的那个自己。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'Why Libraries Matter', cn: '图书馆为什么重要' },
        sentences: [
          {
            en: 'A library is not only a building full of books; it is a public space where anyone can sit without paying.',
            ipa: '/ə ˈlaɪbrəri ɪz nɒt ˈəʊnli ə ˈbɪldɪŋ fʊl əv bʊks; ɪt ɪz ə ˈpʌblɪk speɪs weər ˈeniwʌn kən sɪt wɪˈðaʊt ˈpeɪɪŋ/',
            cn: '图书馆不只是一栋装满书的楼,它是一个不需要消费就能停留的公共空间。',
          },
          {
            en: 'For students with crowded homes, it offers the silence which allows real concentration.',
            ipa: '/fə ˈstjuːdnts wɪð ˈkraʊdɪd həʊmz, ɪt ˈɒfəz ðə ˈsaɪləns wɪtʃ əˈlaʊz ˈrɪəl ˌkɒnsənˈtreɪʃn/',
            cn: '对家中拥挤的学生来说,它提供了能让人真正专注的安静。',
          },
          {
            en: 'For older readers, it is a place where they meet familiar faces without the pressure to spend money.',
            ipa: '/fər ˈəʊldə ˈriːdəz, ɪt ɪz ə pleɪs weə ðeɪ miːt fəˈmɪliə ˈfeɪsɪz wɪˈðaʊt ðə ˈpreʃə tə spend ˈmʌni/',
            cn: '对年长的读者来说,它是一个能见到熟面孔、又不必为消费操心的地方。',
          },
          {
            en: 'Librarians, who often act as quiet guides, recommend books that match a reader\'s mood as much as their level.',
            ipa: '/laɪˈbreəriənz, huː ˈɒfn ækt əz ˈkwaɪət ɡaɪdz, ˌrekəˈmend bʊks ðət mætʃ ə ˈriːdəz muːd əz mʌtʃ əz ðeə ˈlevl/',
            cn: '图书管理员常常是安静的向导,他们推荐的书既贴合读者的水平,也贴合他们的心情。',
          },
          {
            en: 'When a library closes, a small piece of the city\'s soul closes with it.',
            ipa: '/wen ə ˈlaɪbrəri ˈkləʊzɪz, ə smɔːl piːs əv ðə ˈsɪtiz səʊl ˈkləʊzɪz wɪð ɪt/',
            cn: '当一座图书馆关闭时,这座城市的一小片灵魂也随之关闭。',
          },
          {
            en: 'Defending these quiet rooms is one of the most ordinary and most important things a community can do.',
            ipa: '/dɪˈfendɪŋ ðiːz ˈkwaɪət ruːmz ɪz wʌn əv ðə məʊst ˈɔːdnri ənd məʊst ɪmˈpɔːtnt θɪŋz ə kəˈmjuːnəti kən duː/',
            cn: '守护这些安静的房间,是一个社区最平凡、也最重要的事情之一。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Sophie tells Ms. Carter about a library she used to visit.', cn: 'Sophie 向 Carter 老师讲起她以前常去的一座图书馆。' },
      lines: [
        {
          speaker: 'Sophie',
          en: 'There was a tiny library on Wei Road that I went to almost every Saturday in middle school.',
          ipa: '/ðeə wəz ə ˈtaɪni ˈlaɪbrəri ɒn weɪ rəʊd ðət aɪ went tʊ ˈɔːlməʊst ˈevri ˈsætədeɪ ɪn ˈmɪdl skuːl/',
          cn: '魏路上有一座小图书馆,中学时我几乎每个周六都去。',
        },
        {
          speaker: 'Ms. Carter',
          en: 'What drew you back so often? Was it a book series?',
          ipa: '/wɒt druː juː bæk səʊ ˈɒfn? wəz ɪt ə bʊk ˈsɪəriːz/',
          cn: '是什么让你一次次回去?是某个系列书吗?',
        },
        {
          speaker: 'Sophie',
          en: 'It was the silence, mainly. And a librarian whose recommendations always seemed to know what I needed.',
          ipa: '/ɪt wəz ðə ˈsaɪləns, ˈmeɪnli. ənd ə laɪˈbreəriən huːz ˌrekəmenˈdeɪʃnz ˈɔːlweɪz siːmd tə nəʊ wɒt aɪ ˈniːdɪd/',
          cn: '主要是那份安静。还有一位管理员,她的推荐书像总能知道我需要什么。',
        },
        {
          speaker: 'Ms. Carter',
          en: 'A good librarian is half teacher, half guide. Did you ever go back?',
          ipa: '/ə ɡʊd laɪˈbreəriən ɪz hɑːf ˈtiːtʃə, hɑːf ɡaɪd. dɪd juː ˈevə ɡəʊ bæk/',
          cn: '一位好的管理员一半是老师,一半是向导。你有再回去过吗?',
        },
        {
          speaker: 'Sophie',
          en: 'I tried last year, but it had been replaced by a coffee shop. I felt grateful and a little lost.',
          ipa: '/aɪ traɪd lɑːst jɪə, bət ɪt həd biːn rɪˈpleɪst baɪ ə ˈkɒfi ʃɒp. aɪ felt ˈɡreɪtfʊl ənd ə ˈlɪtl lɒst/',
          cn: '去年我试着回去,但它已经变成了咖啡馆。我感到感激,又有点失落。',
        },
        {
          speaker: 'Ms. Carter',
          en: 'Then write it down. Some places stay alive in the sentences we keep writing about them.',
          ipa: '/ðen raɪt ɪt daʊn. sʌm ˈpleɪsɪz steɪ əˈlaɪv ɪn ðə ˈsentənsɪz wi kiːp ˈraɪtɪŋ əˈbaʊt ðəm/',
          cn: '那就写下来。有些地方靠我们持续书写的句子继续活着。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'Why did the writer go to the library every Saturday?', ipa: '/waɪ dɪd ðə ˈraɪtə ɡəʊ tə ðə ˈlaɪbrəri ˈevri ˈsætədeɪ/', cn: '作者为什么每个周六都去图书馆?' },
        a: {
          en: 'Because home felt unstable, and the library gave her a quiet refuge with books that helped her feel less alone.',
          ipa: '/bɪˈkɒz həʊm felt ʌnˈsteɪbl, ənd ðə ˈlaɪbrəri ɡeɪv hɜː ə ˈkwaɪət ˈrefjuːdʒ wɪð bʊks ðət helpt hɜː fiːl les əˈləʊn/',
          cn: '因为家里感觉不稳定,图书馆给了她一个安静的避风港,书让她不再那么孤单。',
        },
      },
      {
        q: { en: 'How does the writer describe the librarian?', ipa: '/haʊ dəz ðə ˈraɪtə dɪˈskraɪb ðə laɪˈbreəriən/', cn: '作者如何描述那位管理员?' },
        a: {
          en: 'A kind woman who never asked too many questions and always offered fresh book recommendations.',
          ipa: '/ə kaɪnd ˈwʊmən huː ˈnevər ɑːskt tuː ˈmeni ˈkwestʃənz ənd ˈɔːlweɪz ˈɒfəd freʃ ˌrekəmenˈdeɪʃnz/',
          cn: '一位从不多问、总是为她推荐新书的善良女士。',
        },
      },
      {
        q: { en: 'What does "Some places save us once and then disappear" suggest?', ipa: '/wɒt dʌz sʌm ˈpleɪsɪz seɪv əs wʌns ənd ðen ˌdɪsəˈpɪə səˈdʒest/', cn: '"有些地方只救我们一次然后就消失"这句话暗示了什么?' },
        a: {
          en: 'It suggests that even though a place is gone, the personal growth it shaped remains in us.',
          ipa: '/ɪt səˈdʒests ðət ˈiːvn ðəʊ ə pleɪs ɪz ɡɒn, ðə ˈpɜːsənl ɡrəʊθ ɪt ʃeɪpt rɪˈmeɪnz ɪn əs/',
          cn: '它暗示即使那个地方消失了,它在我们身上塑造的成长仍然留下来。',
        },
        hint: '推论题',
      },
      {
        q: { en: 'According to the companion text, why are libraries important to communities?', ipa: '/əˈkɔːdɪŋ tə ðə kəmˈpænjən tekst, waɪ ɑː ˈlaɪbrəriz ɪmˈpɔːtnt tə kəˈmjuːnətiz/', cn: '配篇说,图书馆为什么对社区重要?' },
        a: {
          en: 'They are free public spaces that offer silence, companionship, and quiet guidance to everyone.',
          ipa: '/ðeɪ ɑː friː ˈpʌblɪk ˈspeɪsɪz ðət ˈɒfə ˈsaɪləns, kəmˈpæniənʃɪp, ənd ˈkwaɪət ˈɡaɪdns tʊ ˈevriwʌn/',
          cn: '它们是免费的公共空间,为所有人提供安静、陪伴和不动声色的引导。',
        },
      },
    ],
    vocabulary: [
      { text: 'refuge', ipa: '/ˈrefjuːdʒ/', syllables: ['ref', 'uge'], pos: 'noun', meaning: '避风港', cefr: 'B2', example: 'The library became her quiet refuge.' },
      { text: 'solace', ipa: '/ˈsɒləs/', syllables: ['sol', 'ace'], pos: 'noun', meaning: '慰藉', cefr: 'B2', example: 'Recognising her own worries in a book was a deep solace.' },
      { text: 'guide', ipa: '/ɡaɪd/', syllables: ['guide'], pos: 'noun', meaning: '向导', cefr: 'A2', example: 'A librarian is half teacher, half guide.' },
      { text: 'unstable', ipa: '/ʌnˈsteɪbl/', syllables: ['un', 'sta', 'ble'], pos: 'adjective', meaning: '不稳定的', cefr: 'B2', example: 'Everything at home felt unstable.' },
      { text: 'district', ipa: '/ˈdɪstrɪkt/', syllables: ['dis', 'trict'], pos: 'noun', meaning: '区;地区', cefr: 'B1', example: 'The district library was small but warm.' },
      { text: 'polish', ipa: '/ˈpɒlɪʃ/', syllables: ['pol', 'ish'], pos: 'noun', meaning: '抛光蜡', cefr: 'B2', example: 'It smelled of old paper and floor polish.' },
      { text: 'combination', ipa: '/ˌkɒmbɪˈneɪʃn/', syllables: ['com', 'bi', 'na', 'tion'], pos: 'noun', meaning: '组合', cefr: 'B1', example: 'A combination of smells calmed her down.' },
      { text: 'encounter', ipa: '/ɪnˈkaʊntə/', syllables: ['en', 'coun', 'ter'], pos: 'verb', meaning: '遇见', cefr: 'B2', example: 'I still calm whenever I encounter that smell.' },
      { text: 'softly', ipa: '/ˈsɒftli/', syllables: ['soft', 'ly'], pos: 'adverb', meaning: '柔柔地', cefr: 'B1', example: 'Light fell softly across the table.' },
      { text: 'novel', ipa: '/ˈnɒvl/', syllables: ['nov', 'el'], pos: 'noun', meaning: '小说', cefr: 'A2', example: 'The novels helped her feel less alone.' },
      { text: 'librarian', ipa: '/laɪˈbreəriən/', syllables: ['li', 'brar', 'i', 'an'], pos: 'noun', meaning: '图书管理员', cefr: 'B1', example: 'The librarian slid a recommendation across the desk.' },
      { text: 'recommendation', ipa: '/ˌrekəmenˈdeɪʃn/', syllables: ['rec', 'om', 'men', 'da', 'tion'], pos: 'noun', meaning: '推荐', cefr: 'B1', example: 'Her recommendation always matched my mood.' },
      { text: 'character', ipa: '/ˈkærəktə/', syllables: ['char', 'ac', 'ter'], pos: 'noun', meaning: '人物;角色', cefr: 'B1', example: 'I found characters whose worries echoed mine.' },
      { text: 'echo', ipa: '/ˈekəʊ/', syllables: ['ech', 'o'], pos: 'verb', meaning: '回响;呼应', cefr: 'B2', example: 'Their worries echoed mine.' },
      { text: 'recognition', ipa: '/ˌrekəɡˈnɪʃn/', syllables: ['rec', 'og', 'ni', 'tion'], pos: 'noun', meaning: '识别;认出', cefr: 'B2', example: 'Even small recognition can feel like home.' },
      { text: 'breathe', ipa: '/briːð/', syllables: ['breathe'], pos: 'verb', meaning: '呼吸', cefr: 'A2', example: 'It gave me space to breathe.' },
      { text: 'pavement', ipa: '/ˈpeɪvmənt/', syllables: ['pave', 'ment'], pos: 'noun', meaning: '人行道', cefr: 'B1', example: 'I stood on the pavement for a long time.' },
      { text: 'grateful', ipa: '/ˈɡreɪtfʊl/', syllables: ['grate', 'ful'], pos: 'adjective', meaning: '感激的', cefr: 'B1', example: 'I felt grateful and a little lost.' },
      { text: 'heartbroken', ipa: '/ˈhɑːtbrəʊkən/', syllables: ['heart', 'bro', 'ken'], pos: 'adjective', meaning: '心碎的', cefr: 'B2', example: 'She felt quietly heartbroken.' },
      { text: 'disappear', ipa: '/ˌdɪsəˈpɪə/', syllables: ['dis', 'ap', 'pear'], pos: 'verb', meaning: '消失', cefr: 'A2', example: 'Some places save us and then disappear.' },
      { text: 'version', ipa: '/ˈvɜːʒn/', syllables: ['ver', 'sion'], pos: 'noun', meaning: '版本', cefr: 'B1', example: 'They leave a version of ourselves behind.' },
      { text: 'concentration', ipa: '/ˌkɒnsənˈtreɪʃn/', syllables: ['con', 'cen', 'tra', 'tion'], pos: 'noun', meaning: '专注', cefr: 'B2', example: 'Silence allows real concentration.' },
      { text: 'crowded', ipa: '/ˈkraʊdɪd/', syllables: ['crowd', 'ed'], pos: 'adjective', meaning: '拥挤的', cefr: 'B1', example: 'For students with crowded homes, the library helps.' },
      { text: 'familiar', ipa: '/fəˈmɪliə/', syllables: ['fa', 'mil', 'iar'], pos: 'adjective', meaning: '熟悉的', cefr: 'B1', example: 'Older readers meet familiar faces there.' },
      { text: 'pressure', ipa: '/ˈpreʃə/', syllables: ['pres', 'sure'], pos: 'noun', meaning: '压力', cefr: 'B1', example: 'No pressure to spend money.' },
      { text: 'soul', ipa: '/səʊl/', syllables: ['soul'], pos: 'noun', meaning: '灵魂', cefr: 'B2', example: 'A piece of the city\'s soul closes with it.' },
      { text: 'defend', ipa: '/dɪˈfend/', syllables: ['de', 'fend'], pos: 'verb', meaning: '守护;捍卫', cefr: 'B1', example: 'Defending quiet rooms matters.' },
      { text: 'community', ipa: '/kəˈmjuːnəti/', syllables: ['com', 'mu', 'ni', 'ty'], pos: 'noun', meaning: '社区', cefr: 'B1', example: 'A community keeps its libraries alive.' },
    ],
    grammar: [
      {
        pattern: 'whose + noun (relative clause)',
        name: '所有格关系代词 whose',
        explain: 'whose 引导限制性或非限制性定语从句,表示"……的(人/物)"。可指人,也可指物或抽象名词:a building whose front door stuck(一栋前门会卡的楼)、characters whose worries echoed mine(其忧愁与我相似的角色)。比 "the door of which" 更自然简洁。',
        examples: [
          { en: 'It was a building whose door always stuck.', cn: '那是一栋门总会卡住的楼。' },
          { en: 'I found characters whose worries echoed mine.', cn: '我发现了一些其忧愁与我相似的角色。' },
        ],
      },
      {
        pattern: 'where + clause (relative)',
        name: '关系副词 where',
        explain: 'where 引导定语从句,修饰表示地点的名词,作用相当于 "in/at which"。"a corner where afternoon light fell" = "a corner in which afternoon light fell"。注意不能用 which 代替,除非加上介词。',
        examples: [
          { en: 'There was a corner where afternoon light fell softly.', cn: '有一个角落,午后阳光柔柔地落下。' },
          { en: 'It is a place where they meet familiar faces.', cn: '那是一个他们会遇见熟面孔的地方。' },
        ],
      },
      {
        pattern: 'who / which / that (defining relative clauses)',
        name: '限制性定语从句',
        explain: 'who 修饰人,which 修饰物,that 两者皆可。限制性从句没有逗号,删除后主句意义不完整。"books that helped me feel less alone" 中的 that 不可省(因 that 是从句主语);若是宾语则可省略:"the recommendations (that) she gave me"。',
        examples: [
          { en: 'The novels that helped me changed my year.', cn: '那些帮助我的小说改变了我的那一年。' },
          { en: 'The librarian who never asked questions became my guide.', cn: '那位从不多问的管理员成了我的向导。' },
        ],
      },
      {
        pattern: 'had been + Vpp (past perfect passive)',
        name: '过去完成时被动语态',
        explain: '"had been + 过去分词" 表示"在过去某时点之前已经被……"。"the building had been replaced by a coffee shop" 强调"我回去时,它已经被换成咖啡馆"——动作发生在"回去"之前。注意时间逻辑:主句过去时,从句要更"过去"则用 had been done。',
        examples: [
          { en: 'The building had been replaced by a coffee shop.', cn: '那栋楼已经被换成了咖啡馆。' },
          { en: 'When I returned, the books had been moved away.', cn: '我回去时,书已经被搬走了。' },
        ],
      },
      {
        pattern: 'V-ing as adverbial (participle)',
        name: '现在分词作伴随状语',
        explain: '现在分词短语放句末或句首作伴随/结果状语,表示与主句同时或紧接发生的动作。"feeling grateful and quietly heartbroken" = "and felt grateful..."。比从句更紧凑、文学性更强。注意分词逻辑主语必须与主句主语一致。',
        examples: [
          { en: 'I stood on the pavement, feeling grateful.', cn: '我站在人行道上,心怀感激。' },
          { en: 'Some places disappear, leaving only a version of ourselves.', cn: '有些地方消失,只留下我们的某个版本。' },
        ],
      },
      {
        pattern: 'as much as ...',
        name: '比较结构:程度同等',
        explain: '"as much as" 表示"和……一样多/同样程度"。"books that match a reader\'s mood as much as their level"——既匹配心情,也匹配水平,同等重要。和 "not so much A as B"(与其说 A 不如说 B)区分:as much as 强调并列。',
        examples: [
          { en: 'A good book matches your mood as much as your level.', cn: '一本好书既贴合你的心情,也贴合你的水平。' },
          { en: 'She missed the silence as much as the books.', cn: '她想念那份安静,就像想念那些书一样。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 25 · Halfway There (mid-course reflection)
  // ============================================================
  {
    id: 25,
    track: 'sr',
    cefr: 'B1',
    title: {
      en: 'Halfway There',
      cn: '学习走到一半的反思',
      slug: 'halfway-there',
    },
    goals: [
      '能在一段反思性写作中混合使用多种时态',
      '能回顾学习历程并表达进步与不足',
      '能区分现在完成、过去完成与一般过去的语义差异',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Halfway There', cn: '走到一半' },
        sentences: [
          {
            en: 'Twenty-five lessons in, I am no longer the student who began this course expecting quick results.',
            ipa: '/ˈtwenti-faɪv ˈlesnz ɪn, aɪ əm nəʊ ˈlɒŋɡə ðə ˈstjuːdnt huː bɪˈɡæn ðɪs kɔːs ɪkˈspektɪŋ kwɪk rɪˈzʌlts/',
            cn: '上完二十五课后,我已不再是当初带着"速成"期待开始这门课的那个学生。',
          },
          {
            en: 'When I started, I thought identity, opportunity, and inspiration were just words to memorise.',
            ipa: '/wen aɪ ˈstɑːtɪd, aɪ θɔːt aɪˈdentəti, ˌɒpəˈtjuːnəti, ənd ˌɪnspəˈreɪʃn wɜː dʒʌst wɜːdz tə ˈmeməraɪz/',
            cn: '刚开始时,我以为 identity、opportunity、inspiration 不过是要背的单词。',
          },
          {
            en: 'I have since realised that each one carries a small story, and that stories are how the language sticks.',
            ipa: '/aɪ həv sɪns ˈrɪəlaɪzd ðət iːtʃ wʌn ˈkæriz ə smɔːl ˈstɔːri, ənd ðət ˈstɔːriz ɑː haʊ ðə ˈlæŋɡwɪdʒ stɪks/',
            cn: '后来我意识到,每个词都承载着一个小小的故事,而故事正是语言扎根的方式。',
          },
          {
            en: 'Lessons on regret, perspective, and willpower were the ones that surprised me most.',
            ipa: '/ˈlesnz ɒn rɪˈɡret, pəˈspektɪv, ənd ˈwɪlpaʊə wɜː ðə wʌnz ðət səˈpraɪzd miː məʊst/',
            cn: '关于 regret、perspective 和 willpower 的几课最让我惊讶。',
          },
          {
            en: 'They were not difficult grammatically, but they pushed me to translate ideas I had only ever held in Chinese.',
            ipa: '/ðeɪ wɜː nɒt ˈdɪfɪkəlt ɡrəˈmætɪkli, bət ðeɪ pʊʃt miː tə trænzˈleɪt aɪˈdɪəz aɪ həd ˈəʊnli ˈevə held ɪn tʃaɪˈniːz/',
            cn: '它们的语法并不难,却推着我去翻译那些我从前只用中文承载过的想法。',
          },
          {
            en: 'I still struggle with inversion, and I sometimes mix up the perfect tenses, but I no longer panic.',
            ipa: '/aɪ stɪl ˈstrʌɡl wɪð ɪnˈvɜːʒn, ənd aɪ ˈsʌmtaɪmz mɪks ʌp ðə ˈpɜːfɪkt ˈtensɪz, bət aɪ nəʊ ˈlɒŋɡə ˈpænɪk/',
            cn: '我仍然搞不太定倒装句,有时也会把完成时弄混,但我已经不再慌张。',
          },
          {
            en: 'A mistake, I have learned, is just a sentence asking to be rewritten.',
            ipa: '/ə mɪsˈteɪk, aɪ həv lɜːnd, ɪz dʒʌst ə ˈsentəns ˈɑːskɪŋ tə biː riːˈrɪtn/',
            cn: '我学到,错误不过是一句请求被改写的话。',
          },
          {
            en: 'Looking ahead, the next twenty-five lessons will move from personal stories into bigger arguments — about technology, climate, and the things schools rarely teach.',
            ipa: '/ˈlʊkɪŋ əˈhed, ðə nekst ˈtwenti-faɪv ˈlesnz wɪl muːv frəm ˈpɜːsənl ˈstɔːriz ˈɪntə ˈbɪɡə ˈɑːɡjumənts — əˈbaʊt tekˈnɒlədʒi, ˈklaɪmət, ənd ðə θɪŋz skuːlz ˈreəli tiːtʃ/',
            cn: '展望未来,接下来的二十五课会从个人故事走向更大的议题——技术、气候,以及学校少教的东西。',
          },
          {
            en: 'I am not sure I will finish on time, but I am sure I will finish honestly, in my own voice.',
            ipa: '/aɪ əm nɒt ʃɔːr aɪ wɪl ˈfɪnɪʃ ɒn taɪm, bət aɪ əm ʃɔːr aɪ wɪl ˈfɪnɪʃ ˈɒnɪstli, ɪn maɪ əʊn vɔɪs/',
            cn: '我不确定能否按时完成,但我确定我会诚实地完成,用自己的声音。',
          },
          {
            en: 'For now, I am simply halfway there — tired, curious, and quietly proud.',
            ipa: '/fə naʊ, aɪ əm ˈsɪmpli ˈhɑːfweɪ ðeə — ˈtaɪəd, ˈkjʊəriəs, ənd ˈkwaɪətli praʊd/',
            cn: '现在,我只是走到了一半——有些疲惫、有些好奇,也悄悄地骄傲。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'What a Mid-course Pause Is For', cn: '半程停下,是为了什么' },
        sentences: [
          {
            en: 'Pausing in the middle of a long course is not laziness; it is maintenance.',
            ipa: '/ˈpɔːzɪŋ ɪn ðə ˈmɪdl əv ə lɒŋ kɔːs ɪz nɒt ˈleɪzinəs; ɪt ɪz ˈmeɪntənəns/',
            cn: '在一段长课程中段停下,不是懒惰,而是保养。',
          },
          {
            en: 'Without a pause, learners often confuse motion with progress.',
            ipa: '/wɪˈðaʊt ə pɔːz, ˈlɜːnəz ˈɒfn kənˈfjuːz ˈməʊʃn wɪð ˈprəʊɡres/',
            cn: '没有暂停,学习者常常把"在动"误当成"在进步"。',
          },
          {
            en: 'A short reflection lets us see what has stuck and what has slipped away.',
            ipa: '/ə ʃɔːt rɪˈflekʃn lets əs siː wɒt həz stʌk ənd wɒt həz slɪpt əˈweɪ/',
            cn: '一段短短的反思,能让我们看清什么已经留下,什么已经溜走。',
          },
          {
            en: 'It also reminds us why we started, which is the question that keeps a long journey honest.',
            ipa: '/ɪt ˈɔːlsəʊ rɪˈmaɪndz əs waɪ wi ˈstɑːtɪd, wɪtʃ ɪz ðə ˈkwestʃn ðət kiːps ə lɒŋ ˈdʒɜːni ˈɒnɪstli/',
            cn: '它也提醒我们当初为什么开始——而这正是让长路保持诚实的问题。',
          },
          {
            en: 'Schedule your pauses, or your pauses will schedule you.',
            ipa: '/ˈʃedjuːl jɔː ˈpɔːzɪz, ɔː jɔː ˈpɔːzɪz wɪl ˈʃedjuːl juː/',
            cn: '主动安排你的暂停,否则暂停会反过来安排你。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Sophie and her mother chat after dinner about the course so far.', cn: '晚饭后,Sophie 和妈妈聊起这门课目前的进展。' },
      lines: [
        {
          speaker: 'Mom',
          en: 'You have been at this course for half a year. Do you feel different?',
          ipa: '/juː həv biːn ət ðɪs kɔːs fə hɑːf ə jɪə. dʊ juː fiːl ˈdɪfrənt/',
          cn: '这门课你已经学了半年。感觉自己不一样了吗?',
        },
        {
          speaker: 'Sophie',
          en: 'Yes, but not in the way I expected. My grammar is steadier, but more importantly my reading is calmer.',
          ipa: '/jes, bət nɒt ɪn ðə weɪ aɪ ɪkˈspektɪd. maɪ ˈɡræmə ɪz ˈstedɪə, bət mɔːr ɪmˈpɔːtntli maɪ ˈriːdɪŋ ɪz ˈkɑːmə/',
          cn: '是的,但和我预想的不一样。我的语法更稳了,但更重要的是,我阅读时心更静。',
        },
        {
          speaker: 'Mom',
          en: 'What about the parts you still find hard?',
          ipa: '/wɒt əˈbaʊt ðə pɑːts juː stɪl faɪnd hɑːd/',
          cn: '那你还觉得难的部分呢?',
        },
        {
          speaker: 'Sophie',
          en: 'Inversion sentences and writing arguments. I freeze when a topic gets too abstract.',
          ipa: '/ɪnˈvɜːʒn ˈsentənsɪz ənd ˈraɪtɪŋ ˈɑːɡjumənts. aɪ friːz wen ə ˈtɒpɪk ɡets tuː ˈæbstrækt/',
          cn: '倒装句和议论文。话题一抽象,我就僵住。',
        },
        {
          speaker: 'Mom',
          en: 'Then take it slowly. Halfway is a good place to breathe, not to sprint.',
          ipa: '/ðen teɪk ɪt ˈsləʊli. ˈhɑːfweɪ ɪz ə ɡʊd pleɪs tə briːð, nɒt tə sprɪnt/',
          cn: '那就慢慢来。半程是用来呼吸的,不是用来冲刺的。',
        },
        {
          speaker: 'Sophie',
          en: 'I will try. I have promised myself one honest sentence a day, and that has been enough so far.',
          ipa: '/aɪ wɪl traɪ. aɪ həv ˈprɒmɪst maɪˈself wʌn ˈɒnɪst ˈsentəns ə deɪ, ənd ðət həz biːn ɪˈnʌf səʊ fɑː/',
          cn: '我会试试。我答应过自己每天写一句诚实的话,目前为止这就够了。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'How has the writer changed since starting the course?', ipa: '/haʊ həz ðə ˈraɪtə tʃeɪndʒd sɪns ˈstɑːtɪŋ ðə kɔːs/', cn: '自从开始这门课后,作者发生了哪些变化?' },
        a: {
          en: 'She no longer expects quick results and now sees vocabulary as small stories rather than items to memorise.',
          ipa: '/ʃi nəʊ ˈlɒŋɡə ɪkˈspekts kwɪk rɪˈzʌlts ənd naʊ siːz vəˈkæbjələri əz smɔːl ˈstɔːriz ˈrɑːðə ðən ˈaɪtəmz tə ˈmeməraɪz/',
          cn: '她不再期待速成,现在把词汇看作小故事,而不是要背的条目。',
        },
      },
      {
        q: { en: 'What does the writer say about mistakes?', ipa: '/wɒt dəz ðə ˈraɪtə seɪ əˈbaʊt mɪsˈteɪks/', cn: '作者对错误是怎么说的?' },
        a: {
          en: 'A mistake is just a sentence asking to be rewritten.',
          ipa: '/ə mɪsˈteɪk ɪz dʒʌst ə ˈsentəns ˈɑːskɪŋ tə biː riːˈrɪtn/',
          cn: '错误只是一句请求被改写的话。',
        },
      },
      {
        q: { en: 'Why does the companion text say "Schedule your pauses"?', ipa: '/waɪ dəz ðə kəmˈpænjən tekst seɪ ˈʃedjuːl jɔː ˈpɔːzɪz/', cn: '为什么配篇说"主动安排你的暂停"?' },
        a: {
          en: 'Because if we do not pause on purpose, exhaustion or distraction will force us to pause anyway.',
          ipa: '/bɪˈkɒz ɪf wi dʊ nɒt pɔːz ɒn ˈpɜːpəs, ɪɡˈzɔːstʃn ɔː dɪˈstrækʃn wɪl fɔːs əs tə pɔːz ˈeniweɪ/',
          cn: '因为如果不主动暂停,疲惫或分心反正会逼我们停下。',
        },
        hint: '推论题',
      },
      {
        q: { en: 'What is the overall tone of the article?', ipa: '/wɒt ɪz ði ˈəʊvərɔːl təʊn əv ði ˈɑːtɪkl/', cn: '这篇文章的整体语气是什么?' },
        a: {
          en: 'Reflective and quietly proud — tired but honest about both progress and remaining gaps.',
          ipa: '/rɪˈflektɪv ənd ˈkwaɪətli praʊd — ˈtaɪəd bət ˈɒnɪst əˈbaʊt bəʊθ ˈprəʊɡres ənd rɪˈmeɪnɪŋ ɡæps/',
          cn: '反思而悄然自豪——疲惫,但诚实地面对进步和不足。',
        },
        hint: '态度题',
      },
    ],
    vocabulary: [
      // L25 复习课 — 不再重复列入此前已出现的词族(per spec),只列新生关联词
      { text: 'halfway', ipa: '/ˌhɑːfˈweɪ/', syllables: ['half', 'way'], pos: 'adverb', meaning: '半程地', cefr: 'B1', example: 'I am halfway there.' },
      { text: 'memorise', ipa: '/ˈmeməraɪz/', syllables: ['mem', 'or', 'ise'], pos: 'verb', meaning: '记忆;背诵', cefr: 'B1', example: 'I used to memorise word lists blindly.' },
      { text: 'carry', ipa: '/ˈkæri/', syllables: ['car', 'ry'], pos: 'verb', meaning: '承载', cefr: 'A2', example: 'Each word carries a small story.' },
      { text: 'stick', ipa: '/stɪk/', syllables: ['stick'], pos: 'verb', meaning: '黏住;留在记忆里', cefr: 'B1', example: 'Stories are how the language sticks.' },
      { text: 'grammatically', ipa: '/ɡrəˈmætɪkli/', syllables: ['gram', 'mat', 'i', 'cal', 'ly'], pos: 'adverb', meaning: '在语法上', cefr: 'B2', example: 'The lessons were not difficult grammatically.' },
      { text: 'panic', ipa: '/ˈpænɪk/', syllables: ['pan', 'ic'], pos: 'verb', meaning: '惊慌', cefr: 'B1', example: 'I no longer panic when I make mistakes.' },
      { text: 'rewrite', ipa: '/riːˈraɪt/', syllables: ['re', 'write'], pos: 'verb', meaning: '改写', cefr: 'B1', example: 'A mistake asks to be rewritten.' },
      { text: 'argument', ipa: '/ˈɑːɡjumənt/', syllables: ['ar', 'gu', 'ment'], pos: 'noun', meaning: '论点;议论', cefr: 'B1', example: 'Bigger arguments come next.' },
      { text: 'curious', ipa: '/ˈkjʊəriəs/', syllables: ['cu', 'ri', 'ous'], pos: 'adjective', meaning: '好奇的', cefr: 'A2', example: 'I am tired but curious.' },
      { text: 'proud', ipa: '/praʊd/', syllables: ['proud'], pos: 'adjective', meaning: '自豪的', cefr: 'A2', example: 'Quietly proud, not loudly so.' },
      { text: 'maintenance', ipa: '/ˈmeɪntənəns/', syllables: ['main', 'te', 'nance'], pos: 'noun', meaning: '维持;保养', cefr: 'B2', example: 'A pause is maintenance, not laziness.' },
      { text: 'laziness', ipa: '/ˈleɪzinəs/', syllables: ['la', 'zi', 'ness'], pos: 'noun', meaning: '懒惰', cefr: 'B1', example: 'Pausing is not laziness.' },
      { text: 'motion', ipa: '/ˈməʊʃn/', syllables: ['mo', 'tion'], pos: 'noun', meaning: '运动;动作', cefr: 'B2', example: 'Do not confuse motion with progress.' },
      { text: 'progress', ipa: '/ˈprəʊɡres/', syllables: ['prog', 'ress'], pos: 'noun', meaning: '进步', cefr: 'B1', example: 'Real progress takes pauses.' },
      { text: 'reflection', ipa: '/rɪˈflekʃn/', syllables: ['re', 'flec', 'tion'], pos: 'noun', meaning: '反思', cefr: 'B1', example: 'A short reflection clarifies things.' },
      { text: 'remind', ipa: '/rɪˈmaɪnd/', syllables: ['re', 'mind'], pos: 'verb', meaning: '提醒', cefr: 'A2', example: 'Reflection reminds us why we started.' },
      { text: 'schedule', ipa: '/ˈʃedjuːl/', syllables: ['sched', 'ule'], pos: 'verb', meaning: '安排', cefr: 'B1', example: 'Schedule your pauses on purpose.' },
      { text: 'steadier', ipa: '/ˈstedɪə/', syllables: ['stead', 'i', 'er'], pos: 'adjective', meaning: '更稳的', cefr: 'B1', example: 'My grammar is steadier now.' },
      { text: 'calmer', ipa: '/ˈkɑːmə/', syllables: ['calm', 'er'], pos: 'adjective', meaning: '更平静的', cefr: 'B1', example: 'My reading is calmer.' },
      { text: 'freeze', ipa: '/friːz/', syllables: ['freeze'], pos: 'verb', meaning: '僵住', cefr: 'B1', example: 'I freeze when topics get abstract.' },
      { text: 'sprint', ipa: '/sprɪnt/', syllables: ['sprint'], pos: 'verb', meaning: '冲刺', cefr: 'B2', example: 'Halfway is not for sprinting.' },
      { text: 'abstract', ipa: '/ˈæbstrækt/', syllables: ['ab', 'stract'], pos: 'adjective', meaning: '抽象的', cefr: 'B2', example: 'Abstract topics still scare me a little.' },
      { text: 'voice', ipa: '/vɔɪs/', syllables: ['voice'], pos: 'noun', meaning: '声音;语气', cefr: 'A2', example: 'I will finish in my own voice.' },
      { text: 'honestly', ipa: '/ˈɒnɪstli/', syllables: ['hon', 'est', 'ly'], pos: 'adverb', meaning: '诚实地', cefr: 'B1', example: 'I will finish honestly.' },
      { text: 'exhaustion', ipa: '/ɪɡˈzɔːstʃn/', syllables: ['ex', 'haus', 'tion'], pos: 'noun', meaning: '疲惫', cefr: 'B2', example: 'Exhaustion will pause you if you do not.' },
      { text: 'distraction', ipa: '/dɪˈstrækʃn/', syllables: ['dis', 'trac', 'tion'], pos: 'noun', meaning: '分心', cefr: 'B2', example: 'Distraction is the enemy of pauses.' },
    ],
    grammar: [
      {
        pattern: 'Mixed tenses review (past / present perfect / future)',
        name: '混合时态综合复习',
        explain: '反思性写作通常糅合多种时态:过去式回忆开始(I started, I thought)、现在完成时连接现在(I have realised)、现在式陈述当下状态(I am no longer...)、将来时展望(the next lessons will move)。掌握时态切换的关键是问"这个动作发生在何时,与现在的关系如何"。',
        examples: [
          { en: 'When I started, I thought words were just to memorise. I have since realised they carry stories.', cn: '刚开始时,我以为词只是用来背的;我后来意识到它们承载故事。' },
          { en: 'I am halfway there, and the next lessons will move into bigger arguments.', cn: '我走到一半了,接下来的几课会进入更大的议题。' },
        ],
      },
      {
        pattern: 'have/has + Vpp (present perfect)',
        name: '现在完成时:经验与变化',
        explain: '现在完成时连接过去与现在,表示"截至现在为止已经……"。"I have realised" 强调认知的累积结果,"I have learned" 强调到目前为止的总结。与过去式区别:过去式只描述过去事件,与现在不直接相连。',
        examples: [
          { en: 'I have realised that each word carries a story.', cn: '我已经意识到每个词都承载故事。' },
          { en: 'A mistake, I have learned, is just a sentence asking to be rewritten.', cn: '我学到,错误不过是一句请求被改写的话。' },
        ],
      },
      {
        pattern: 'no longer / not ... any longer',
        name: '"不再"的两种表达',
        explain: 'no longer 多用于书面,位置在 be 动词或助动词后、实义动词前:"I am no longer the student..."。口语更常用 not ... any longer / not ... anymore,放在句末。三者意义相同,正式度不同。',
        examples: [
          { en: 'I am no longer the student who expected quick results.', cn: '我不再是那个期待速成的学生了。' },
          { en: 'I do not panic anymore.', cn: '我不再慌张了。' },
        ],
      },
      {
        pattern: 'V-ing as noun (gerund subject/object)',
        name: '动名词作主语/宾语',
        explain: '动名词 V-ing 可以充当主语、宾语、表语,意为"做某事(这件事)"。"Pausing in the middle of a long course is not laziness" 中 Pausing 是主语,谓语用单数。比 to-V 作主语更自然(英语主语位置上更倾向 V-ing)。',
        examples: [
          { en: 'Pausing in the middle of a long course is maintenance.', cn: '在长课程中段暂停是一种保养。' },
          { en: 'Memorising words without context rarely works.', cn: '脱离语境地背单词很少有效。' },
        ],
      },
      {
        pattern: 'rather than',
        name: '"而不是"的对比',
        explain: 'rather than 用于对比两个并列成分,"前者而非后者"。"see vocabulary as small stories rather than items to memorise"。注意 rather than 后接动词时,通常用原形或 V-ing,与前面保持一致:"I read rather than scroll" / "I prefer reading rather than scrolling"。',
        examples: [
          { en: 'I see words as small stories rather than items to memorise.', cn: '我把词看作小故事,而不是要背的条目。' },
          { en: 'Halfway is for breathing rather than sprinting.', cn: '半程是用来呼吸的,而不是冲刺的。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 26 · The Internet Made Me Feel Lonely
  // ============================================================
  {
    id: 26,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'The Internet Made Me Feel Lonely',
      cn: '网络让我觉得孤独',
      slug: 'the-internet-made-me-feel-lonely',
    },
    goals: [
      '能用使役动词 make / let / have 描述被动经历',
      '能讨论"连接的悖论":越连接越孤独',
      '能使用 isolation / paradox / screen-time 等抽象名词',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Internet Made Me Feel Lonely', cn: '网络让我觉得孤独' },
        sentences: [
          {
            en: 'It is one of the strange paradoxes of our age that the more connected we appear, the more isolated many of us actually feel.',
            ipa: '/ɪt ɪz wʌn əv ðə streɪndʒ ˈpærədɒksɪz əv ˈaʊər eɪdʒ ðət ðə mɔː kəˈnektɪd wi əˈpɪə, ðə mɔːr ˈaɪsəleɪtɪd ˈmeni əv əs ˈæktʃuəli fiːl/',
            cn: '我们这个时代的奇怪悖论之一是:我们看上去越是相连,实际上很多人却越觉得孤立。',
          },
          {
            en: 'My phone has roughly two thousand contacts, yet last Sunday afternoon I could not think of a single person to call.',
            ipa: '/maɪ fəʊn həz ˈrʌfli tuː ˈθaʊznd ˈkɒntækts, jet lɑːst ˈsʌndi ˌɑːftəˈnuːn aɪ kəd nɒt θɪŋk əv ə ˈsɪŋɡl ˈpɜːsən tə kɔːl/',
            cn: '我手机里大约有两千个联系人,可上周日下午我却想不出能打电话的一个人。',
          },
          {
            en: 'The internet makes it incredibly easy to broadcast our lives, but it lets us hide our real feelings behind cheerful captions.',
            ipa: '/ði ˈɪntənet meɪks ɪt ɪnˈkredəbli ˈiːzi tə ˈbrɔːdkɑːst ˈaʊə laɪvz, bət ɪt lets əs haɪd ˈaʊə ˈrɪəl ˈfiːlɪŋz bɪˈhaɪnd ˈtʃɪəfʊl ˈkæpʃnz/',
            cn: '互联网让我们极容易把自己的生活广播出去,但它也让我们能把真实情感藏在欢快的文字配图后面。',
          },
          {
            en: 'When I had my friends look at my recent posts, they said the photos made me look perfectly fine.',
            ipa: '/wen aɪ həd maɪ frendz lʊk ət maɪ ˈriːsnt pəʊsts, ðeɪ sed ðə ˈfəʊtəʊz meɪd miː lʊk ˈpɜːfɪktli faɪn/',
            cn: '当我让朋友看我最近发的帖子时,他们说那些照片让我看上去完全没事。',
          },
          {
            en: 'They had no idea I had spent three weekends in a row barely speaking to anyone.',
            ipa: '/ðeɪ həd nəʊ aɪˈdɪə aɪ həd spent θriː ˈwiːkendz ɪn ə rəʊ ˈbeəli ˈspiːkɪŋ tʊ ˈeniwʌn/',
            cn: '他们完全不知道我有连续三个周末几乎没和任何人说过话。',
          },
          {
            en: 'Endless screen-time creates a strange illusion: it lets us watch other lives so closely that we forget to live our own.',
            ipa: '/ˈendləs skriːn-taɪm kriˈeɪts ə streɪndʒ ɪˈluːʒn: ɪt lets əs wɒtʃ ˈʌðə laɪvz səʊ ˈkləʊsli ðət wi fəˈɡet tə lɪv ˈaʊər əʊn/',
            cn: '无止境的屏幕时间制造一种奇怪的幻觉:它让我们如此近距离地观看别人的生活,以至于忘记了过自己的。',
          },
          {
            en: 'Isolation grows quietly, the way a plant grows in a dark corner — not noticed at first, then suddenly hard to ignore.',
            ipa: '/ˌaɪsəˈleɪʃn ɡrəʊz ˈkwaɪətli, ðə weɪ ə plɑːnt ɡrəʊz ɪn ə dɑːk ˈkɔːnə — nɒt ˈnəʊtɪst ət fɜːst, ðen ˈsʌdnli hɑːd tʊ ɪɡˈnɔː/',
            cn: '孤立悄悄生长,就像一株植物在黑暗的角落里生长——一开始没人注意,然后突然就难以忽视。',
          },
          {
            en: 'What helped me was small and unromantic: I made myself walk to a friend\'s house every Wednesday, no excuses.',
            ipa: '/wɒt helpt miː wəz smɔːl ənd ʌnrəʊˈmæntɪk: aɪ meɪd maɪˈself wɔːk tʊ ə frendz haʊs ˈevri ˈwenzdeɪ, nəʊ ɪkˈskjuːsɪz/',
            cn: '帮到我的方法很小、很不浪漫:我强迫自己每周三走路去朋友家,不允许找借口。',
          },
          {
            en: 'A real conversation, even an awkward one, fed something the screen could never feed.',
            ipa: '/ə ˈrɪəl ˌkɒnvəˈseɪʃn, ˈiːvn ən ˈɔːkwəd wʌn, fed ˈsʌmθɪŋ ðə skriːn kəd ˈnevə fiːd/',
            cn: '一次真实的交谈,哪怕尴尬,也能喂饱屏幕永远喂不饱的某种东西。',
          },
          {
            en: 'The internet is not the enemy; the enemy is letting it become the only window we ever look through.',
            ipa: '/ði ˈɪntənet ɪz nɒt ði ˈenəmi; ði ˈenəmi ɪz ˈletɪŋ ɪt bɪˈkʌm ði ˈəʊnli ˈwɪndəʊ wi ˈevə lʊk θruː/',
            cn: '互联网不是敌人;敌人是让它成为我们唯一向外张望的那扇窗。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'The Loneliness Studies', cn: '关于孤独的几项研究' },
        sentences: [
          {
            en: 'Recent research has found that heavy social-media users report higher rates of loneliness than light users.',
            ipa: '/ˈriːsnt rɪˈsɜːtʃ həz faʊnd ðət ˈhevi ˈsəʊʃl-ˈmiːdiə ˈjuːzəz rɪˈpɔːt ˈhaɪə reɪts əv ˈləʊnlinəs ðən laɪt ˈjuːzəz/',
            cn: '近期研究发现,重度社交媒体使用者报告的孤独感水平,高于轻度使用者。',
          },
          {
            en: 'The pattern holds across different age groups, although it is sharpest among teenagers.',
            ipa: '/ðə ˈpætn həʊldz əˈkrɒs ˈdɪfrənt eɪdʒ ɡruːps, ɔːlˈðəʊ ɪt ɪz ˈʃɑːpɪst əˈmʌŋst ˈtiːneɪdʒəz/',
            cn: '这种规律在不同年龄段都成立,但在青少年中最为明显。',
          },
          {
            en: 'Researchers do not blame the technology alone; they highlight the way it replaces, rather than supplements, in-person contact.',
            ipa: '/rɪˈsɜːtʃəz dʊ nɒt bleɪm ðə tekˈnɒlədʒi əˈləʊn; ðeɪ ˈhaɪlaɪt ðə weɪ ɪt rɪˈpleɪsɪz, ˈrɑːðə ðən ˈsʌplɪments, ɪn-ˈpɜːsən ˈkɒntækt/',
            cn: '研究者并不只把责任推给技术本身,他们指出问题在于它正在取代而不是补充面对面的接触。',
          },
          {
            en: 'A short daily call with a real friend was, in several studies, more protective than dozens of online interactions.',
            ipa: '/ə ʃɔːt ˈdeɪli kɔːl wɪð ə ˈrɪəl frend wəz, ɪn ˈsevrəl ˈstʌdiz, mɔː prəˈtektɪv ðən ˈdʌznz əv ˈɒnlaɪn ˌɪntərˈækʃnz/',
            cn: '在多项研究中,一次和真实朋友的简短日常通话,比几十次线上互动更具保护作用。',
          },
          {
            en: 'The takeaway is not to abandon the internet, but to make it serve our offline relationships rather than replace them.',
            ipa: '/ðə ˈteɪkəweɪ ɪz nɒt tʊ əˈbændən ði ˈɪntənet, bət tʊ meɪk ɪt sɜːv ˈaʊər ˈɒflaɪn rɪˈleɪʃnʃɪps ˈrɑːðə ðən rɪˈpleɪs ðəm/',
            cn: '结论不是抛弃互联网,而是让它服务于我们的线下关系,而不是取而代之。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Alex notices Sophie has been quiet and asks her about it.', cn: 'Alex 注意到 Sophie 最近很安静,便问她。' },
      lines: [
        {
          speaker: 'Alex',
          en: 'You have been online a lot but oddly silent in real life. Everything okay?',
          ipa: '/juː həv biːn ˈɒnlaɪn ə lɒt bət ˈɒdli ˈsaɪlənt ɪn ˈrɪəl laɪf. ˈevriθɪŋ ˈəʊkeɪ/',
          cn: '你最近上网很多,在现实里却奇怪地安静。还好吗?',
        },
        {
          speaker: 'Sophie',
          en: 'Honestly? Scrolling has been making me feel worse, but I cannot stop.',
          ipa: '/ˈɒnɪstli? ˈskrəʊlɪŋ həz biːn ˈmeɪkɪŋ miː fiːl wɜːs, bət aɪ ˈkænət stɒp/',
          cn: '老实说,刷手机一直让我心情更糟,但我停不下来。',
        },
        {
          speaker: 'Alex',
          en: 'Have you tried having someone hold your phone for an evening? Sometimes you have to outsource willpower.',
          ipa: '/həv juː traɪd ˈhævɪŋ ˈsʌmwʌn həʊld jɔː fəʊn fər ən ˈiːvnɪŋ? ˈsʌmtaɪmz juː həv tʊ ˌaʊtˈsɔːs ˈwɪlpaʊə/',
          cn: '你试过让别人帮你保管一晚手机吗?有时候你得把意志力外包。',
        },
        {
          speaker: 'Sophie',
          en: 'That sounds dramatic. But maybe that is the point — the screen has become a small addiction.',
          ipa: '/ðæt saʊndz drəˈmætɪk. bət ˈmeɪbi ðæt ɪz ðə pɔɪnt — ðə skriːn həz bɪˈkʌm ə smɔːl əˈdɪkʃn/',
          cn: '这听上去有点夸张。但也许这正是关键——屏幕已经变成一种小小的成瘾。',
        },
        {
          speaker: 'Alex',
          en: 'Come over Wednesday. We will cook badly and talk about anything except notifications.',
          ipa: '/kʌm ˈəʊvə ˈwenzdeɪ. wi wɪl kʊk ˈbædli ənd tɔːk əˈbaʊt ˈeniθɪŋ ɪkˈsept ˌnəʊtɪfɪˈkeɪʃnz/',
          cn: '周三来我家。我们做点不太成功的菜,聊点除了通知之外的任何东西。',
        },
        {
          speaker: 'Sophie',
          en: 'Deal. I will let my phone stay in my bag the whole evening.',
          ipa: '/diːl. aɪ wɪl let maɪ fəʊn steɪ ɪn maɪ bæɡ ðə həʊl ˈiːvnɪŋ/',
          cn: '成交。我会让手机一整晚都待在包里。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'What paradox does the writer describe?', ipa: '/wɒt ˈpærədɒks dəz ðə ˈraɪtə dɪˈskraɪb/', cn: '作者描述了一个什么悖论?' },
        a: {
          en: 'The more connected we appear online, the more isolated we may actually feel.',
          ipa: '/ðə mɔː kəˈnektɪd wi əˈpɪər ˈɒnlaɪn, ðə mɔːr ˈaɪsəleɪtɪd wi meɪ ˈæktʃuəli fiːl/',
          cn: '我们在网上看上去越连接,实际上可能越孤独。',
        },
      },
      {
        q: { en: 'Why did the writer\'s friends not realise she felt lonely?', ipa: '/waɪ dɪd ðə ˈraɪtəz frendz nɒt ˈrɪəlaɪz ʃi felt ˈləʊnli/', cn: '为什么作者的朋友没意识到她觉得孤独?' },
        a: {
          en: 'Because her cheerful posts and photos hid her real feelings.',
          ipa: '/bɪˈkɒz hə ˈtʃɪəfʊl pəʊsts ənd ˈfəʊtəʊz hɪd hə ˈrɪəl ˈfiːlɪŋz/',
          cn: '因为她欢快的帖子和照片掩盖了她真实的感受。',
        },
      },
      {
        q: { en: 'How did the writer start dealing with her isolation?', ipa: '/haʊ dɪd ðə ˈraɪtə stɑːt ˈdiːlɪŋ wɪð hər ˌaɪsəˈleɪʃn/', cn: '作者是如何开始应对孤立感的?' },
        a: {
          en: 'She forced herself to walk to a friend\'s house every Wednesday for a real conversation.',
          ipa: '/ʃi fɔːst hɜːˈself tə wɔːk tə ə frendz haʊs ˈevri ˈwenzdeɪ fər ə ˈrɪəl ˌkɒnvəˈseɪʃn/',
          cn: '她强迫自己每周三步行去朋友家,进行一次真实的交谈。',
        },
      },
      {
        q: { en: 'What is the main message of the article?', ipa: '/wɒt ɪz ðə meɪn ˈmesɪdʒ əv ði ˈɑːtɪkl/', cn: '文章的主要信息是什么?' },
        a: {
          en: 'The internet itself is not the problem; the problem is letting it replace real human contact.',
          ipa: '/ði ˈɪntənet ɪtˈself ɪz nɒt ðə ˈprɒbləm; ðə ˈprɒbləm ɪz ˈletɪŋ ɪt rɪˈpleɪs ˈrɪəl ˈhjuːmən ˈkɒntækt/',
          cn: '互联网本身不是问题,问题在于让它取代真实的人际接触。',
        },
        hint: '主旨题',
      },
    ],
    vocabulary: [
      { text: 'paradox', ipa: '/ˈpærədɒks/', syllables: ['par', 'a', 'dox'], pos: 'noun', meaning: '悖论', cefr: 'B2', example: 'The internet creates a strange paradox.' },
      { text: 'isolation', ipa: '/ˌaɪsəˈleɪʃn/', syllables: ['i', 'so', 'la', 'tion'], pos: 'noun', meaning: '孤立', cefr: 'B2', example: 'Isolation grows quietly.' },
      { text: 'screen-time', ipa: '/ˈskriːntaɪm/', syllables: ['screen', 'time'], pos: 'noun', meaning: '屏幕时间', cefr: 'B2', example: 'Endless screen-time creates illusions.' },
      { text: 'connected', ipa: '/kəˈnektɪd/', syllables: ['con', 'nec', 'ted'], pos: 'adjective', meaning: '连接的', cefr: 'B1', example: 'We appear connected, yet feel apart.' },
      { text: 'isolated', ipa: '/ˈaɪsəleɪtɪd/', syllables: ['i', 'so', 'la', 'ted'], pos: 'adjective', meaning: '孤立的', cefr: 'B2', example: 'Many of us feel isolated online.' },
      { text: 'roughly', ipa: '/ˈrʌfli/', syllables: ['rough', 'ly'], pos: 'adverb', meaning: '大致', cefr: 'B1', example: 'I have roughly two thousand contacts.' },
      { text: 'contact', ipa: '/ˈkɒntækt/', syllables: ['con', 'tact'], pos: 'noun', meaning: '联系人;接触', cefr: 'B1', example: 'In-person contact matters most.' },
      { text: 'broadcast', ipa: '/ˈbrɔːdkɑːst/', syllables: ['broad', 'cast'], pos: 'verb', meaning: '广播;广而告之', cefr: 'B2', example: 'It is easy to broadcast our lives online.' },
      { text: 'cheerful', ipa: '/ˈtʃɪəfʊl/', syllables: ['cheer', 'ful'], pos: 'adjective', meaning: '欢快的', cefr: 'B1', example: 'Cheerful captions can hide real feelings.' },
      { text: 'caption', ipa: '/ˈkæpʃn/', syllables: ['cap', 'tion'], pos: 'noun', meaning: '配文;说明文字', cefr: 'B2', example: 'Behind every caption is a real day.' },
      { text: 'illusion', ipa: '/ɪˈluːʒn/', syllables: ['il', 'lu', 'sion'], pos: 'noun', meaning: '幻觉', cefr: 'B2', example: 'Constant scrolling creates an illusion of connection.' },
      { text: 'awkward', ipa: '/ˈɔːkwəd/', syllables: ['awk', 'ward'], pos: 'adjective', meaning: '尴尬的', cefr: 'B1', example: 'Even an awkward conversation helps.' },
      { text: 'feed', ipa: '/fiːd/', syllables: ['feed'], pos: 'verb', meaning: '喂养;满足', cefr: 'A2', example: 'Real talk feeds something the screen cannot.' },
      { text: 'enemy', ipa: '/ˈenəmi/', syllables: ['en', 'e', 'my'], pos: 'noun', meaning: '敌人', cefr: 'B1', example: 'The internet is not the enemy.' },
      { text: 'window', ipa: '/ˈwɪndəʊ/', syllables: ['win', 'dow'], pos: 'noun', meaning: '窗户', cefr: 'A1', example: 'Do not let it become your only window.' },
      { text: 'loneliness', ipa: '/ˈləʊnlinəs/', syllables: ['lone', 'li', 'ness'], pos: 'noun', meaning: '孤独', cefr: 'B1', example: 'Loneliness rises with heavy use.' },
      { text: 'sharp', ipa: '/ʃɑːp/', syllables: ['sharp'], pos: 'adjective', meaning: '尖锐的;明显的', cefr: 'B1', example: 'The pattern is sharpest among teenagers.' },
      { text: 'replace', ipa: '/rɪˈpleɪs/', syllables: ['re', 'place'], pos: 'verb', meaning: '取代', cefr: 'B1', example: 'Online chat should not replace real contact.' },
      { text: 'supplement', ipa: '/ˈsʌplɪment/', syllables: ['sup', 'ple', 'ment'], pos: 'verb', meaning: '补充', cefr: 'B2', example: 'Use it to supplement, not replace.' },
      { text: 'protective', ipa: '/prəˈtektɪv/', syllables: ['pro', 'tec', 'tive'], pos: 'adjective', meaning: '保护性的', cefr: 'B2', example: 'A daily call is more protective than dozens of likes.' },
      { text: 'dozen', ipa: '/ˈdʌzn/', syllables: ['doz', 'en'], pos: 'noun', meaning: '一打;十几', cefr: 'A2', example: 'Dozens of online interactions still feel empty.' },
      { text: 'interaction', ipa: '/ˌɪntərˈækʃn/', syllables: ['in', 'ter', 'ac', 'tion'], pos: 'noun', meaning: '互动', cefr: 'B2', example: 'Online interactions are not enough on their own.' },
      { text: 'takeaway', ipa: '/ˈteɪkəweɪ/', syllables: ['take', 'a', 'way'], pos: 'noun', meaning: '要点;启示', cefr: 'B2', example: 'The takeaway is simple.' },
      { text: 'abandon', ipa: '/əˈbændən/', syllables: ['a', 'ban', 'don'], pos: 'verb', meaning: '抛弃', cefr: 'B2', example: 'You do not need to abandon the internet.' },
      { text: 'offline', ipa: '/ˈɒflaɪn/', syllables: ['off', 'line'], pos: 'adjective', meaning: '线下的', cefr: 'B1', example: 'Make it serve your offline life.' },
      { text: 'addiction', ipa: '/əˈdɪkʃn/', syllables: ['ad', 'dic', 'tion'], pos: 'noun', meaning: '成瘾', cefr: 'B2', example: 'The screen has become a small addiction.' },
      { text: 'outsource', ipa: '/ˌaʊtˈsɔːs/', syllables: ['out', 'source'], pos: 'verb', meaning: '外包', cefr: 'B2', example: 'Sometimes you must outsource willpower.' },
      { text: 'notification', ipa: '/ˌnəʊtɪfɪˈkeɪʃn/', syllables: ['no', 'ti', 'fi', 'ca', 'tion'], pos: 'noun', meaning: '通知', cefr: 'B2', example: 'Talk about anything except notifications.' },
    ],
    grammar: [
      {
        pattern: 'make + O + V (bare infinitive)',
        name: '使役动词 make:迫使',
        explain: 'make 作使役动词时,后接宾语 + 动词原形(无 to),表示"使/让某人做某事",带强迫意味。"the photos made me look fine"。被动语态时要加回 to:"I was made to look fine"。注意 make 也可接宾语 + 形容词:"made me feel lonely"。',
        examples: [
          { en: 'The photos made me look perfectly fine.', cn: '那些照片让我看上去完全没事。' },
          { en: 'Scrolling makes me feel worse, not better.', cn: '刷手机让我感觉更糟,不是更好。' },
        ],
      },
      {
        pattern: 'let + O + V (bare infinitive)',
        name: '使役动词 let:允许',
        explain: 'let 后接宾语 + 动词原形,表示"允许、让(自然发生)"。"it lets us hide our real feelings"。let 没有被动语态(用 be allowed to 替代)。与 make(强制)、have(安排)的区别:let 是被动放任。',
        examples: [
          { en: 'It lets us hide our real feelings.', cn: '它让我们藏起真实情感。' },
          { en: 'I let my phone stay in my bag all evening.', cn: '我让手机一整晚都待在包里。' },
        ],
      },
      {
        pattern: 'have + O + V (bare infinitive) / V-ing',
        name: '使役动词 have:安排/经历',
        explain: 'have 作使役动词:接 V 原形表"安排、要求"(I had my friends look at my posts);接 V-ing 表"使持续做"(I had them looking at...)。比 make 更中性,常带"礼貌请求"或"经历"意味。注意还有 "have something done" 的被动结构(L20 已学)。',
        examples: [
          { en: 'I had my friends look at my recent posts.', cn: '我让朋友们看了我最近发的帖子。' },
          { en: 'She had her sister hold her phone for the night.', cn: '她让妹妹帮她保管了一晚手机。' },
        ],
      },
      {
        pattern: 'the more ..., the more ...',
        name: '比较递进结构',
        explain: '"the + 比较级 ..., the + 比较级 ..." 表示"越……越……",两个分句构成同步变化关系。前后都需用比较级形式。可表示积极或消极的关联:"The more we connect online, the more isolated we feel"。',
        examples: [
          { en: 'The more connected we appear, the more isolated we feel.', cn: '我们看上去越连接,实际越孤立。' },
          { en: 'The more I scrolled, the worse I felt.', cn: '我刷得越多,感觉越糟。' },
        ],
      },
      {
        pattern: 'V-ing as subject (gerund clause)',
        name: '动名词短语作主语',
        explain: '动名词短语可作主语,表示"做某事(本身)"。"Letting it become the only window... is the enemy" 中 Letting... 是整个主语;视作单数,谓语用 is。比较 to-V 主语:gerund 更"客观陈述",to-V 多带具体未来意图。',
        examples: [
          { en: 'Letting it become your only window is the real danger.', cn: '让它成为你唯一的窗户,才是真正的危险。' },
          { en: 'Walking to a friend\'s house every week saved me.', cn: '每周走路去朋友家,救了我。' },
        ],
      },
      {
        pattern: 'so ... that (clause)',
        name: '结果状语从句(回顾)',
        explain: '"so + adv./adj. + that 从句" 表"如此……以至于"。本课例:"watch other lives so closely that we forget to live our own"。注意修饰对象只能是形容词或副词;若修饰名词请用 such...that:"such a closely watched life that..."。',
        examples: [
          { en: 'We watch other lives so closely that we forget our own.', cn: '我们如此近距离地看别人的生活,以至于忘了自己的。' },
          { en: 'She felt so isolated that she avoided messaging anyone.', cn: '她感到如此孤立,以至于不愿给任何人发消息。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 27 · When Robots Take Over Routine
  // ============================================================
  {
    id: 27,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'When Robots Take Over Routine',
      cn: '机器人接管日常',
      slug: 'when-robots-take-over-routine',
    },
    goals: [
      '能用将来进行时与将来完成时谈论自动化的影响',
      '能讨论 automation / efficiency / displaced 等议题',
      '能分析"被机器替代"对人类工作的两面影响',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'When Robots Take Over Routine', cn: '当机器人接管日常工作' },
        sentences: [
          {
            en: 'By the time today\'s high-school students enter the workforce, automation will have changed almost every routine job they once imagined.',
            ipa: '/baɪ ðə taɪm təˈdeɪz ˈhaɪskuːl ˈstjuːdnts ˈentə ðə ˈwɜːkfɔːs, ˌɔːtəˈmeɪʃn wɪl həv tʃeɪndʒd ˈɔːlməʊst ˈevri ruːˈtiːn dʒɒb ðeɪ wʌns ɪˈmædʒɪnd/',
            cn: '等到今天的高中生踏入职场时,自动化已经改变了几乎所有他们曾经想象的常规工作。',
          },
          {
            en: 'In ten years, machines will be sorting parcels, scanning receipts, and answering simple questions while we sleep.',
            ipa: '/ɪn ten jɪəz, məˈʃiːnz wɪl biː ˈsɔːtɪŋ ˈpɑːslz, ˈskænɪŋ rɪˈsiːts, ənd ˈɑːnsərɪŋ ˈsɪmpl ˈkwestʃənz waɪl wi sliːp/',
            cn: '十年后,机器会在我们睡觉时分拣包裹、扫描小票、回答简单问题。',
          },
          {
            en: 'The benefits are real: tasks will be completed faster, costs will fall, and dangerous work will be done with fewer injuries.',
            ipa: '/ðə ˈbenɪfɪts ɑː ˈrɪəl: tɑːsks wɪl biː kəmˈpliːtɪd ˈfɑːstə, kɒsts wɪl fɔːl, ənd ˈdeɪndʒərəs wɜːk wɪl biː dʌn wɪð ˈfjuːə ˈɪndʒəriz/',
            cn: '好处是真实的:任务完成更快、成本下降、危险工作出现更少的伤亡。',
          },
          {
            en: 'However, efficiency rarely arrives without a price.',
            ipa: '/haʊˈevə, ɪˈfɪʃnsi ˈreəli əˈraɪvz wɪˈðaʊt ə praɪs/',
            cn: '然而,效率很少在没有代价的情况下到来。',
          },
          {
            en: 'Workers whose jobs depend on repetition will be displaced first, and many of them will not have the savings or training to switch fields easily.',
            ipa: '/ˈwɜːkəz huːz dʒɒbz dɪˈpend ɒn ˌrepɪˈtɪʃn wɪl biː dɪsˈpleɪst fɜːst, ənd ˈmeni əv ðəm wɪl nɒt həv ðə ˈseɪvɪŋz ɔː ˈtreɪnɪŋ tə swɪtʃ fiːldz ˈiːzɪli/',
            cn: '工作依靠重复操作的工人会最先被替代,他们中很多人没有储蓄或培训去轻松转行。',
          },
          {
            en: 'A company may celebrate its rising productivity while a small town quietly loses half of its income.',
            ipa: '/ə ˈkʌmpəni meɪ ˈselɪbreɪt ɪts ˈraɪzɪŋ ˌprɒdʌkˈtɪvəti waɪl ə smɔːl taʊn ˈkwaɪətli ˈluːzɪz hɑːf əv ɪts ˈɪnkʌm/',
            cn: '一家公司可能为自己上升的生产率欢庆,而一个小镇却悄悄失去了它一半的收入。',
          },
          {
            en: 'For young people preparing for this future, the safest skills are the ones machines still find difficult: judgment, empathy, and creative problem-solving.',
            ipa: '/fə jʌŋ ˈpiːpl prɪˈpeərɪŋ fə ðɪs ˈfjuːtʃə, ðə ˈseɪfɪst skɪlz ɑː ðə wʌnz məˈʃiːnz stɪl faɪnd ˈdɪfɪkəlt: ˈdʒʌdʒmənt, ˈempəθi, ənd kriˈeɪtɪv ˈprɒbləm-ˈsɒlvɪŋ/',
            cn: '对正在为未来做准备的年轻人来说,最稳妥的能力是机器至今仍觉得困难的几样:判断力、共情和创造性解决问题的能力。',
          },
          {
            en: 'A nurse who comforts a frightened patient is doing something no algorithm has yet learned to do.',
            ipa: '/ə nɜːs huː ˈkʌmfəts ə ˈfraɪtnd ˈpeɪʃnt ɪz ˈduːɪŋ ˈsʌmθɪŋ nəʊ ˈælɡərɪðm həz jet lɜːnd tə duː/',
            cn: '一位护士安抚受惊的病人,做着任何算法至今都没学会的事。',
          },
          {
            en: 'In thirty years, robots will likely have taken over most predictable tasks, but caring, teaching, and storytelling will probably still belong to us.',
            ipa: '/ɪn ˈθɜːti jɪəz, ˈrəʊbɒts wɪl ˈlaɪkli həv ˈteɪkn ˈəʊvə məʊst prɪˈdɪktəbl tɑːsks, bət ˈkeərɪŋ, ˈtiːtʃɪŋ, ənd ˈstɔːritelɪŋ wɪl ˈprɒbəbli stɪl bɪˈlɒŋ tʊ əs/',
            cn: '三十年后,机器人很可能已经接管了大部分可预测的任务,但照护、教学与讲故事很可能仍属于我们。',
          },
          {
            en: 'The question is not whether automation will arrive, but whether we will have shaped it to serve people, instead of letting it shape people to serve it.',
            ipa: '/ðə ˈkwestʃn ɪz nɒt ˈweðər ˌɔːtəˈmeɪʃn wɪl əˈraɪv, bət ˈweðə wi wɪl həv ʃeɪpt ɪt tə sɜːv ˈpiːpl, ɪnˈsted əv ˈletɪŋ ɪt ʃeɪp ˈpiːpl tə sɜːv ɪt/',
            cn: '问题不在于自动化会不会来,而在于我们是否塑造了它服务人,还是任由它塑造人去服务它。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'Two Towns, One Decade', cn: '两座小镇,十年之间' },
        sentences: [
          {
            en: 'Imagine two small towns, both home to factories that made household electronics.',
            ipa: '/ɪˈmædʒɪn tuː smɔːl taʊnz, bəʊθ həʊm tə ˈfæktəriz ðət meɪd ˈhaʊshəʊld ɪˌlekˈtrɒnɪks/',
            cn: '想象两座小镇,各有一家生产家用电子产品的工厂。',
          },
          {
            en: 'Town A invested in retraining its workers as soon as automated lines arrived.',
            ipa: '/taʊn eɪ ɪnˈvestɪd ɪn riːˈtreɪnɪŋ ɪts ˈwɜːkəz əz suːn əz ˈɔːtəmeɪtɪd laɪnz əˈraɪvd/',
            cn: 'A 镇在自动化生产线到来之初,就开始为工人提供再培训。',
          },
          {
            en: 'Town B did nothing until a quarter of its families had already moved away.',
            ipa: '/taʊn biː dɪd ˈnʌθɪŋ ʌnˈtɪl ə ˈkwɔːtər əv ɪts ˈfæməliz həd ɔːlˈredi muːvd əˈweɪ/',
            cn: 'B 镇却什么也没做,直到四分之一的家庭已经搬走。',
          },
          {
            en: 'Ten years later, the towns looked nothing alike: A was busy with new small businesses; B was full of empty shops.',
            ipa: '/ten jɪəz ˈleɪtə, ðə taʊnz lʊkt ˈnʌθɪŋ əˈlaɪk: eɪ wəz ˈbɪzi wɪð njuː smɔːl ˈbɪznɪsɪz; biː wəz fʊl əv ˈempti ʃɒps/',
            cn: '十年之后,两座镇截然不同:A 镇热闹地长出了许多小生意,B 镇满是关门的店铺。',
          },
          {
            en: 'Automation by itself decided neither outcome; the policy choices around it did.',
            ipa: '/ˌɔːtəˈmeɪʃn baɪ ɪtˈself dɪˈsaɪdɪd ˈnaɪðər ˈaʊtkʌm; ðə ˈpɒləsi ˈtʃɔɪsɪz əˈraʊnd ɪt dɪd/',
            cn: '自动化本身没有决定任何一种结局,围绕它的政策选择才决定了。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Mr. Smith leads a class discussion on automation.', cn: 'Smith 老师带领课堂讨论自动化议题。' },
      lines: [
        {
          speaker: 'Mr. Smith',
          en: 'In ten years, what kind of work do you think you will be doing?',
          ipa: '/ɪn ten jɪəz, wɒt kaɪnd əv wɜːk dʊ juː θɪŋk juː wɪl biː ˈduːɪŋ/',
          cn: '十年后,你们觉得自己会在做什么样的工作?',
        },
        {
          speaker: 'Jamie',
          en: 'Honestly, I am not sure. Half of the jobs I planned for might not exist by then.',
          ipa: '/ˈɒnɪstli, aɪ əm nɒt ʃɔː. hɑːf əv ðə dʒɒbz aɪ plænd fɔː maɪt nɒt ɪɡˈzɪst baɪ ðen/',
          cn: '老实说,我不太确定。我曾规划的一半职业到那时可能已经不存在了。',
        },
        {
          speaker: 'Sophie',
          en: 'Maybe that is the wrong question. What stays useful even when machines improve?',
          ipa: '/ˈmeɪbi ðæt ɪz ðə rɒŋ ˈkwestʃn. wɒt steɪz ˈjuːsfʊl ˈiːvn wen məˈʃiːnz ɪmˈpruːv/',
          cn: '也许这是错的问题。什么能力,即使机器进步了也仍然有用?',
        },
        {
          speaker: 'Mr. Smith',
          en: 'Good. Anything that combines judgment, empathy, and unique experience tends to age well.',
          ipa: '/ɡʊd. ˈeniθɪŋ ðət kəmˈbaɪnz ˈdʒʌdʒmənt, ˈempəθi, ənd juːˈniːk ɪkˈspɪəriəns tendz tʊ eɪdʒ wel/',
          cn: '好。任何结合判断力、共情和独特经历的能力都比较经得起时间。',
        },
        {
          speaker: 'Alex',
          en: 'But what about people who have been doing repetitive work for decades?',
          ipa: '/bət wɒt əˈbaʊt ˈpiːpl huː həv biːn ˈduːɪŋ rɪˈpetətɪv wɜːk fə ˈdekeɪdz/',
          cn: '那做了几十年重复性工作的人怎么办?',
        },
        {
          speaker: 'Mr. Smith',
          en: 'That is the real test of any society — whether it retrains the displaced or quietly leaves them behind.',
          ipa: '/ðæt ɪz ðə ˈrɪəl test əv ˈeni səˈsaɪəti — ˈweðər ɪt riːˈtreɪnz ðə dɪsˈpleɪst ɔː ˈkwaɪətli liːvz ðəm bɪˈhaɪnd/',
          cn: '这正是任何社会的真正考验——是否重新培训被替代的人,还是悄悄把他们留在身后。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'What benefits of automation does the writer mention?', ipa: '/wɒt ˈbenɪfɪts əv ˌɔːtəˈmeɪʃn dəz ðə ˈraɪtə ˈmenʃn/', cn: '作者提到了自动化的哪些好处?' },
        a: {
          en: 'Faster task completion, lower costs, and fewer injuries in dangerous work.',
          ipa: '/ˈfɑːstə tɑːsk kəmˈpliːʃn, ˈləʊə kɒsts, ənd ˈfjuːər ˈɪndʒəriz ɪn ˈdeɪndʒərəs wɜːk/',
          cn: '任务更快完成、成本下降、危险工作的伤亡更少。',
        },
      },
      {
        q: { en: 'Which skills does the writer recommend young people develop?', ipa: '/wɪtʃ skɪlz dəz ðə ˈraɪtə ˌrekəˈmend jʌŋ ˈpiːpl dɪˈveləp/', cn: '作者建议年轻人发展哪些技能?' },
        a: {
          en: 'Judgment, empathy, and creative problem-solving — skills machines still find difficult.',
          ipa: '/ˈdʒʌdʒmənt, ˈempəθi, ənd kriˈeɪtɪv ˈprɒbləm-ˈsɒlvɪŋ — skɪlz məˈʃiːnz stɪl faɪnd ˈdɪfɪkəlt/',
          cn: '判断力、共情和创造性解决问题——机器仍觉得困难的能力。',
        },
      },
      {
        q: { en: 'What does the companion text imply about Town A and Town B?', ipa: '/wɒt dəz ðə kəmˈpænjən tekst ɪmˈplaɪ əˈbaʊt taʊn eɪ ənd taʊn biː/', cn: '配篇关于 A、B 两镇暗示了什么?' },
        a: {
          en: 'That outcomes were determined less by automation itself than by whether each town invested in retraining.',
          ipa: '/ðət ˈaʊtkʌmz wɜː dɪˈtɜːmɪnd les baɪ ˌɔːtəˈmeɪʃn ɪtˈself ðən baɪ ˈweðər iːtʃ taʊn ɪnˈvestɪd ɪn riːˈtreɪnɪŋ/',
          cn: '结果与其说由自动化本身决定,不如说由每个镇是否投入再培训决定。',
        },
        hint: '推论题',
      },
      {
        q: { en: 'What is the writer\'s final question to readers?', ipa: '/wɒt ɪz ðə ˈraɪtəz ˈfaɪnl ˈkwestʃn tə ˈriːdəz/', cn: '作者最后向读者抛出的问题是什么?' },
        a: {
          en: 'Whether we will shape automation to serve people, or let it shape people to serve it.',
          ipa: '/ˈweðə wi wɪl ʃeɪp ˌɔːtəˈmeɪʃn tə sɜːv ˈpiːpl, ɔː let ɪt ʃeɪp ˈpiːpl tə sɜːv ɪt/',
          cn: '我们是要塑造自动化去服务人,还是让它塑造人去服务它。',
        },
      },
    ],
    vocabulary: [
      { text: 'automation', ipa: '/ˌɔːtəˈmeɪʃn/', syllables: ['au', 'to', 'ma', 'tion'], pos: 'noun', meaning: '自动化', cefr: 'B2', example: 'Automation will reshape the workforce.' },
      { text: 'efficiency', ipa: '/ɪˈfɪʃnsi/', syllables: ['ef', 'fi', 'cien', 'cy'], pos: 'noun', meaning: '效率', cefr: 'B2', example: 'Efficiency rarely arrives without a price.' },
      { text: 'displaced', ipa: '/dɪsˈpleɪst/', syllables: ['dis', 'placed'], pos: 'adjective', meaning: '被替代的;被迫离开的', cefr: 'B2', example: 'Repetitive workers will be displaced first.' },
      { text: 'workforce', ipa: '/ˈwɜːkfɔːs/', syllables: ['work', 'force'], pos: 'noun', meaning: '劳动力', cefr: 'B2', example: 'Today\'s students will enter a different workforce.' },
      { text: 'parcel', ipa: '/ˈpɑːsl/', syllables: ['par', 'cel'], pos: 'noun', meaning: '包裹', cefr: 'B1', example: 'Machines now sort parcels overnight.' },
      { text: 'receipt', ipa: '/rɪˈsiːt/', syllables: ['re', 'ceipt'], pos: 'noun', meaning: '收据', cefr: 'B1', example: 'Automated checkouts scan every receipt.' },
      { text: 'injury', ipa: '/ˈɪndʒəri/', syllables: ['in', 'ju', 'ry'], pos: 'noun', meaning: '伤亡;伤害', cefr: 'B1', example: 'Dangerous work will cause fewer injuries.' },
      { text: 'repetition', ipa: '/ˌrepɪˈtɪʃn/', syllables: ['re', 'pe', 'ti', 'tion'], pos: 'noun', meaning: '重复', cefr: 'B2', example: 'Jobs based on repetition are most at risk.' },
      { text: 'savings', ipa: '/ˈseɪvɪŋz/', syllables: ['sav', 'ings'], pos: 'noun', meaning: '存款', cefr: 'B1', example: 'Many displaced workers lack savings.' },
      { text: 'training', ipa: '/ˈtreɪnɪŋ/', syllables: ['train', 'ing'], pos: 'noun', meaning: '培训', cefr: 'A2', example: 'Retraining decides each town\'s future.' },
      { text: 'productivity', ipa: '/ˌprɒdʌkˈtɪvəti/', syllables: ['pro', 'duc', 'tiv', 'i', 'ty'], pos: 'noun', meaning: '生产率', cefr: 'B2', example: 'Rising productivity does not always benefit all.' },
      { text: 'income', ipa: '/ˈɪnkʌm/', syllables: ['in', 'come'], pos: 'noun', meaning: '收入', cefr: 'B1', example: 'A small town can lose half its income.' },
      { text: 'judgment', ipa: '/ˈdʒʌdʒmənt/', syllables: ['judg', 'ment'], pos: 'noun', meaning: '判断力', cefr: 'B2', example: 'Good judgment ages well.' },
      { text: 'empathy', ipa: '/ˈempəθi/', syllables: ['em', 'pa', 'thy'], pos: 'noun', meaning: '共情', cefr: 'B2', example: 'Empathy is hard for algorithms.' },
      { text: 'algorithm', ipa: '/ˈælɡərɪðm/', syllables: ['al', 'go', 'rithm'], pos: 'noun', meaning: '算法', cefr: 'B2', example: 'No algorithm has truly learned to comfort.' },
      { text: 'comfort', ipa: '/ˈkʌmfət/', syllables: ['com', 'fort'], pos: 'verb', meaning: '安抚', cefr: 'B1', example: 'A nurse comforts a frightened patient.' },
      { text: 'frightened', ipa: '/ˈfraɪtnd/', syllables: ['fright', 'ened'], pos: 'adjective', meaning: '受惊的', cefr: 'B1', example: 'A frightened patient needs human care.' },
      { text: 'predictable', ipa: '/prɪˈdɪktəbl/', syllables: ['pre', 'dict', 'a', 'ble'], pos: 'adjective', meaning: '可预测的', cefr: 'B2', example: 'Predictable tasks are the easiest to automate.' },
      { text: 'caring', ipa: '/ˈkeərɪŋ/', syllables: ['car', 'ing'], pos: 'noun', meaning: '关怀;照护', cefr: 'B1', example: 'Caring still belongs to humans.' },
      { text: 'storytelling', ipa: '/ˈstɔːritelɪŋ/', syllables: ['sto', 'ry', 'tell', 'ing'], pos: 'noun', meaning: '讲故事', cefr: 'B2', example: 'Storytelling resists automation.' },
      { text: 'shape', ipa: '/ʃeɪp/', syllables: ['shape'], pos: 'verb', meaning: '塑造', cefr: 'B1', example: 'Will we shape it, or let it shape us?' },
      { text: 'household', ipa: '/ˈhaʊshəʊld/', syllables: ['house', 'hold'], pos: 'noun', meaning: '家庭', cefr: 'B1', example: 'Household electronics are made in factories.' },
      { text: 'electronics', ipa: '/ɪˌlekˈtrɒnɪks/', syllables: ['e', 'lec', 'tron', 'ics'], pos: 'noun', meaning: '电子产品', cefr: 'B1', example: 'The factory once made household electronics.' },
      { text: 'invest', ipa: '/ɪnˈvest/', syllables: ['in', 'vest'], pos: 'verb', meaning: '投资', cefr: 'B1', example: 'Town A invested in retraining early.' },
      { text: 'retrain', ipa: '/riːˈtreɪn/', syllables: ['re', 'train'], pos: 'verb', meaning: '再培训', cefr: 'B2', example: 'A society must retrain the displaced.' },
      { text: 'outcome', ipa: '/ˈaʊtkʌm/', syllables: ['out', 'come'], pos: 'noun', meaning: '结果', cefr: 'B2', example: 'Policy choices decided each outcome.' },
      { text: 'policy', ipa: '/ˈpɒləsi/', syllables: ['pol', 'i', 'cy'], pos: 'noun', meaning: '政策', cefr: 'B1', example: 'Policy shapes the impact of new technology.' },
    ],
    grammar: [
      {
        pattern: 'will be + Ving (future continuous)',
        name: '将来进行时:将来某时正在做',
        explain: '将来进行时表示"将来某个时间点正在进行的动作",或"自然而然将会发生"。"Machines will be sorting parcels"——十年后机器正在分拣包裹。语气比 will + V 更柔和、更可视化,常用于预测和未来场景描写。',
        examples: [
          { en: 'In ten years, machines will be sorting parcels.', cn: '十年后,机器将正在分拣包裹。' },
          { en: 'I will be working on my essay this evening.', cn: '今晚我将在写作文。' },
        ],
      },
      {
        pattern: 'will have + Vpp (future perfect)',
        name: '将来完成时:将来某时之前已完成',
        explain: '将来完成时表示"到将来某个时间点为止,某动作已经完成"。"Automation will have changed almost every routine job"——到那时候,变化已经发生。常与 by + 时间点 / by the time 从句搭配。',
        examples: [
          { en: 'Automation will have changed every routine job by then.', cn: '到那时,自动化已改变所有常规工作。' },
          { en: 'By 2050, robots will have taken over predictable tasks.', cn: '到 2050 年,机器人已接管可预测任务。' },
        ],
      },
      {
        pattern: 'By the time + clause(present), main(future perfect)',
        name: 'by the time 引导时间状语从句',
        explain: '"By the time + 一般现在时从句, 主句用将来完成时" 表示"到……时(从句动作),(主句动作)已经完成"。注意从句不能用 will,用现在时表示将来。这是英语时间状语从句的固定规则。',
        examples: [
          { en: 'By the time students enter the workforce, automation will have changed everything.', cn: '等学生进入职场,自动化已经改变了一切。' },
          { en: 'By the time you wake up, the parcels will have been sorted.', cn: '等你醒来,包裹已经被分拣好。' },
        ],
      },
      {
        pattern: 'whose + N (relative clause review)',
        name: '所有格 whose 引导定语从句(回顾)',
        explain: 'whose 表示"……的(人/物)",前节已学;本课用于"Workers whose jobs depend on repetition will be displaced first"。注意 whose 不仅指人,也指事物或抽象名词,比 "of which" 更口语化自然。',
        examples: [
          { en: 'Workers whose jobs rely on repetition are most at risk.', cn: '工作依赖重复操作的工人风险最高。' },
          { en: 'A town whose income halved cannot recover quickly.', cn: '一座收入减半的小镇难以快速恢复。' },
        ],
      },
      {
        pattern: 'instead of + V-ing',
        name: '"而不是"的介词结构',
        explain: 'instead of 是介词,后必须接名词或动名词 V-ing。"shape it... instead of letting it shape us" 用 V-ing 形式。注意与 rather than 的区别:rather than 是连词,可接 V 原形或 V-ing,搭配更灵活;instead of 只能接名词性成分。',
        examples: [
          { en: 'We should shape it instead of letting it shape us.', cn: '我们应当塑造它,而不是让它塑造我们。' },
          { en: 'She walked instead of taking the bus.', cn: '她走路,而不是坐公交。' },
        ],
      },
      {
        pattern: 'whether ... or ... (noun clause)',
        name: 'whether 引导名词性从句',
        explain: 'whether 引导宾语从句或主语从句,表示"是否、是……还是……"。"The question is not whether automation will arrive, but whether we will have shaped it..."。whether 比 if 更书面,且可置于句首作主语,if 不能。',
        examples: [
          { en: 'The question is whether we will shape automation in time.', cn: '问题是我们能否及时塑造自动化。' },
          { en: 'Whether the town survives depends on its policy.', cn: '小镇能否存续,取决于它的政策。' },
        ],
      },
    ],
  },

  // ============================================================
  // Lesson 28 · Books vs. Screens
  // ============================================================
  {
    id: 28,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'Books vs. Screens',
      cn: '纸书与屏幕',
      slug: 'books-vs-screens',
    },
    goals: [
      '能用平衡的对比结构讨论纸书与屏幕阅读',
      '能区分 retain / attention / depth 的搭配',
      '能在议论中给出例证与让步',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Books vs. Screens', cn: '纸书与屏幕' },
        sentences: [
          {
            en: 'Whether we read better on paper or on screens has become one of the most quietly debated questions of our generation.',
            ipa: '/ˈweðə wi riːd ˈbetə ɒn ˈpeɪpə ɔːr ɒn skriːnz həz bɪˈkʌm wʌn əv ðə məʊst ˈkwaɪətli dɪˈbeɪtɪd ˈkwestʃənz əv ˈaʊə ˌdʒenəˈreɪʃn/',
            cn: '我们在纸上还是屏幕上读得更好,已经成了我们这一代人之间最被悄悄争论的问题之一。',
          },
          {
            en: 'Screens offer convenience that paper cannot match: a single tablet can carry hundreds of titles and travel anywhere.',
            ipa: '/skriːnz ˈɒfə kənˈviːniəns ðət ˈpeɪpə ˈkænət mætʃ: ə ˈsɪŋɡl ˈtæblət kən ˈkæri ˈhʌndrədz əv ˈtaɪtlz ənd ˈtrævl ˈeniweə/',
            cn: '屏幕提供着纸书无法比拟的便利:一台平板可以承载数百本书,带去任何地方。',
          },
          {
            en: 'Highlighting, searching, and translating are all instant, which encourages curious readers to dig deeper.',
            ipa: '/ˈhaɪlaɪtɪŋ, ˈsɜːtʃɪŋ, ənd trænzˈleɪtɪŋ ɑːr ɔːl ˈɪnstənt, wɪtʃ ɪnˈkʌrɪdʒɪz ˈkjʊəriəs ˈriːdəz tə dɪɡ ˈdiːpə/',
            cn: '高亮、检索和翻译都是即时的,这鼓励好奇的读者向更深处挖掘。',
          },
          {
            en: 'However, several studies suggest that we tend to retain less from screens, especially when the text is long or complex.',
            ipa: '/haʊˈevə, ˈsevrəl ˈstʌdiz səˈdʒest ðət wi tend tə rɪˈteɪn les frəm skriːnz, ɪˈspeʃəli wen ðə tekst ɪz lɒŋ ɔː ˈkɒmpleks/',
            cn: '然而,多项研究表明,我们从屏幕上记住的内容更少,尤其当文本较长或复杂时。',
          },
          {
            en: 'One reason is the constant temptation to switch tabs; attention leaks out through every notification.',
            ipa: '/wʌn ˈriːzn ɪz ðə ˈkɒnstənt tempˈteɪʃn tə swɪtʃ tæbz; əˈtenʃn liːks aʊt θruː ˈevri ˌnəʊtɪfɪˈkeɪʃn/',
            cn: '一个原因是不断切换标签页的诱惑;注意力从每一个通知中漏走。',
          },
          {
            en: 'Paper, by contrast, asks for our full presence; the page does not blink, ping, or update itself.',
            ipa: '/ˈpeɪpə, baɪ ˈkɒntrɑːst, ɑːsks fər ˈaʊə fʊl ˈprezns; ðə peɪdʒ dʌz nɒt blɪŋk, pɪŋ, ɔːr ʌpˈdeɪt ɪtˈself/',
            cn: '纸,相比之下,要求我们的全部在场;书页不会闪烁、提示或自动更新。',
          },
          {
            en: 'For me, novels still belong on paper, while news and study notes work better on screens that I can search.',
            ipa: '/fə miː, ˈnɒvlz stɪl bɪˈlɒŋ ɒn ˈpeɪpə, waɪl njuːz ənd ˈstʌdi nəʊts wɜːk ˈbetə ɒn skriːnz ðət aɪ kən sɜːtʃ/',
            cn: '对我来说,小说仍然属于纸,而新闻和学习笔记在我能搜索的屏幕上效果更好。',
          },
          {
            en: 'The choice is not between modern and old-fashioned, but between depth and breadth.',
            ipa: '/ðə tʃɔɪs ɪz nɒt bɪˈtwiːn ˈmɒdn ənd ˌəʊldˈfæʃnd, bət bɪˈtwiːn depθ ənd bredθ/',
            cn: '这个选择不是现代与守旧之间的取舍,而是深度与广度之间的取舍。',
          },
          {
            en: 'A wise reader uses both: screens to gather and explore, paper to slow down and absorb.',
            ipa: '/ə waɪz ˈriːdə ˈjuːzɪz bəʊθ: skriːnz tə ˈɡæðər ənd ɪkˈsplɔː, ˈpeɪpə tə sləʊ daʊn ənd əbˈzɔːb/',
            cn: '聪明的读者两者都用:用屏幕收集与探索,用纸张放慢与吸收。',
          },
          {
            en: 'In the end, the medium matters less than our willingness to give a book the attention it deserves.',
            ipa: '/ɪn ði end, ðə ˈmiːdiəm ˈmætəz les ðən ˈaʊə ˈwɪlɪŋnəs tə ɡɪv ə bʊk ði əˈtenʃn ɪt dɪˈzɜːvz/',
            cn: '最终,媒介本身的重要性,远不及我们是否愿意给一本书它应得的注意力。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Reader\'s Two-shelf Habit', cn: '一位读者的两架书' },
        sentences: [
          {
            en: 'A friend of mine keeps two reading lists, one for paper and one for her tablet.',
            ipa: '/ə frend əv maɪn kiːps tuː ˈriːdɪŋ lɪsts, wʌn fə ˈpeɪpə ənd wʌn fə hə ˈtæblət/',
            cn: '我的一个朋友有两份书单,一份给纸书,一份给平板。',
          },
          {
            en: 'On paper she keeps the books she wants to remember, slow novels and poetry collections.',
            ipa: '/ɒn ˈpeɪpə ʃi kiːps ðə bʊks ʃi wɒnts tə rɪˈmembə, sləʊ ˈnɒvlz ənd ˈpəʊɪtri kəˈlekʃnz/',
            cn: '纸上放的是她想记住的书:慢节奏的小说和诗集。',
          },
          {
            en: 'On her tablet she keeps the books she wants to skim, technical guides and quick reference texts.',
            ipa: '/ɒn hə ˈtæblət ʃi kiːps ðə bʊks ʃi wɒnts tə skɪm, ˈteknɪkl ɡaɪdz ənd kwɪk ˈrefrəns teksts/',
            cn: '平板上放的是她想速读的书:技术指南和参考资料。',
          },
          {
            en: 'She says the two formats train different muscles: paper teaches patience, screens teach speed.',
            ipa: '/ʃi sez ðə tuː ˈfɔːmæts treɪn ˈdɪfrənt ˈmʌslz: ˈpeɪpə ˈtiːtʃɪz ˈpeɪʃns, skriːnz tiːtʃ spiːd/',
            cn: '她说两种媒介锻炼的是不同的肌肉:纸张教耐心,屏幕教速度。',
          },
          {
            en: 'When she writes, the slow muscle helps her find the right word; the fast muscle helps her finish the page.',
            ipa: '/wen ʃi raɪts, ðə sləʊ ˈmʌsl helps hə faɪnd ðə raɪt wɜːd; ðə fɑːst ˈmʌsl helps hə ˈfɪnɪʃ ðə peɪdʒ/',
            cn: '当她写作时,慢的肌肉帮她找到对的词,快的肌肉帮她完成那一页。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Sophie and Jamie compare reading habits at the school library.', cn: 'Sophie 和 Jamie 在学校图书馆比较彼此的阅读习惯。' },
      lines: [
        {
          speaker: 'Jamie',
          en: 'I read most of my novels on my phone now. It feels efficient.',
          ipa: '/aɪ riːd məʊst əv maɪ ˈnɒvlz ɒn maɪ fəʊn naʊ. ɪt fiːlz ɪˈfɪʃnt/',
          cn: '我现在大部分小说都在手机上看。感觉很高效。',
        },
        {
          speaker: 'Sophie',
          en: 'Efficient, but do you remember them a week later?',
          ipa: '/ɪˈfɪʃnt, bət dʊ juː rɪˈmembə ðəm ə wiːk ˈleɪtə/',
          cn: '高效,但一周之后你还记得吗?',
        },
        {
          speaker: 'Jamie',
          en: 'Honestly, no. The plot blurs because I read between notifications.',
          ipa: '/ˈɒnɪstli, nəʊ. ðə plɒt blɜːz bɪˈkɒz aɪ riːd bɪˈtwiːn ˌnəʊtɪfɪˈkeɪʃnz/',
          cn: '老实说,不记得。情节会模糊,因为我是在通知之间读的。',
        },
        {
          speaker: 'Sophie',
          en: 'That is the depth-versus-breadth trade-off. Try one paper novel a month and see what changes.',
          ipa: '/ðæt ɪz ðə depθ-ˈvɜːsəs-bredθ ˈtreɪdɒf. traɪ wʌn ˈpeɪpə ˈnɒvl ə mʌnθ ənd siː wɒt ˈtʃeɪndʒɪz/',
          cn: '这就是深度与广度的取舍。每月试一本纸质小说,看看会怎样。',
        },
        {
          speaker: 'Jamie',
          en: 'Fine, I will start with the one you keep recommending. But I keep my screen for news.',
          ipa: '/faɪn, aɪ wɪl stɑːt wɪð ðə wʌn juː kiːp ˌrekəˈmendɪŋ. bət aɪ kiːp maɪ skriːn fə njuːz/',
          cn: '好,我从你一直推荐的那本开始。但新闻我还是在屏幕上看。',
        },
        {
          speaker: 'Sophie',
          en: 'Perfectly reasonable. The medium is a tool, not a moral choice.',
          ipa: '/ˈpɜːfɪktli ˈriːznəbl. ðə ˈmiːdiəm ɪz ə tuːl, nɒt ə ˈmɒrəl tʃɔɪs/',
          cn: '完全合理。媒介是工具,不是道德选择。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'What advantages do screens offer for reading, according to the writer?', ipa: '/wɒt ədˈvɑːntɪdʒɪz dʊ skriːnz ˈɒfə fə ˈriːdɪŋ, əˈkɔːdɪŋ tə ðə ˈraɪtə/', cn: '作者认为屏幕阅读有什么优势?' },
        a: {
          en: 'Convenience, portability, and instant highlighting, searching and translating.',
          ipa: '/kənˈviːniəns, ˌpɔːtəˈbɪləti, ənd ˈɪnstənt ˈhaɪlaɪtɪŋ, ˈsɜːtʃɪŋ ənd trænzˈleɪtɪŋ/',
          cn: '便携、便利,以及即时的高亮、检索与翻译。',
        },
      },
      {
        q: { en: 'Why does the writer think we retain less from screens?', ipa: '/waɪ dəz ðə ˈraɪtə θɪŋk wi rɪˈteɪn les frəm skriːnz/', cn: '作者为什么认为我们从屏幕上记住的更少?' },
        a: {
          en: 'Because notifications and tab-switching constantly leak away our attention.',
          ipa: '/bɪˈkɒz ˌnəʊtɪfɪˈkeɪʃnz ənd tæb-ˈswɪtʃɪŋ ˈkɒnstəntli liːk əˈweɪ ˈaʊər əˈtenʃn/',
          cn: '因为通知和切换标签页不断让我们的注意力流失。',
        },
      },
      {
        q: { en: 'What does the companion text suggest reading on each format trains?', ipa: '/wɒt dəz ðə kəmˈpænjən tekst səˈdʒest ˈriːdɪŋ ɒn iːtʃ ˈfɔːmæt treɪnz/', cn: '配篇说每种媒介锻炼的是什么?' },
        a: {
          en: 'Paper trains patience; screens train speed.',
          ipa: '/ˈpeɪpə treɪnz ˈpeɪʃns; skriːnz treɪn spiːd/',
          cn: '纸张锻炼耐心,屏幕锻炼速度。',
        },
      },
      {
        q: { en: 'What is the writer\'s main point?', ipa: '/wɒt ɪz ðə ˈraɪtəz meɪn pɔɪnt/', cn: '作者的主要观点是什么?' },
        a: {
          en: 'The medium matters less than the attention we are willing to give the text.',
          ipa: '/ðə ˈmiːdiəm ˈmætəz les ðən ði əˈtenʃn wi ɑː ˈwɪlɪŋ tə ɡɪv ðə tekst/',
          cn: '媒介本身的重要性,不及我们愿意给文本的注意力。',
        },
        hint: '主旨题',
      },
    ],
    vocabulary: [
      { text: 'retain', ipa: '/rɪˈteɪn/', syllables: ['re', 'tain'], pos: 'verb', meaning: '保留;记住', cefr: 'B2', example: 'We retain less from long screen reading.' },
      { text: 'attention', ipa: '/əˈtenʃn/', syllables: ['at', 'ten', 'tion'], pos: 'noun', meaning: '注意力', cefr: 'B1', example: 'Attention leaks through every notification.' },
      { text: 'depth', ipa: '/depθ/', syllables: ['depth'], pos: 'noun', meaning: '深度', cefr: 'B2', example: 'Paper rewards depth.' },
      { text: 'breadth', ipa: '/bredθ/', syllables: ['breadth'], pos: 'noun', meaning: '广度', cefr: 'B2', example: 'Screens reward breadth.' },
      { text: 'debate', ipa: '/dɪˈbeɪt/', syllables: ['de', 'bate'], pos: 'verb', meaning: '辩论', cefr: 'B1', example: 'It is a quietly debated question.' },
      { text: 'convenience', ipa: '/kənˈviːniəns/', syllables: ['con', 've', 'ni', 'ence'], pos: 'noun', meaning: '便利', cefr: 'B1', example: 'Screens offer real convenience.' },
      { text: 'tablet', ipa: '/ˈtæblət/', syllables: ['tab', 'let'], pos: 'noun', meaning: '平板电脑', cefr: 'A2', example: 'A tablet can carry hundreds of titles.' },
      { text: 'highlight', ipa: '/ˈhaɪlaɪt/', syllables: ['high', 'light'], pos: 'verb', meaning: '高亮', cefr: 'B1', example: 'I highlight key sentences as I read.' },
      { text: 'instant', ipa: '/ˈɪnstənt/', syllables: ['in', 'stant'], pos: 'adjective', meaning: '即时的', cefr: 'B1', example: 'Translation is instant on a screen.' },
      { text: 'curious', ipa: '/ˈkjʊəriəs/', syllables: ['cu', 'ri', 'ous'], pos: 'adjective', meaning: '好奇的', cefr: 'A2', example: 'Curious readers dig deeper.' },
      { text: 'complex', ipa: '/ˈkɒmpleks/', syllables: ['com', 'plex'], pos: 'adjective', meaning: '复杂的', cefr: 'B1', example: 'Long, complex texts demand paper.' },
      { text: 'temptation', ipa: '/tempˈteɪʃn/', syllables: ['temp', 'ta', 'tion'], pos: 'noun', meaning: '诱惑', cefr: 'B2', example: 'The temptation to switch tabs is constant.' },
      { text: 'leak', ipa: '/liːk/', syllables: ['leak'], pos: 'verb', meaning: '泄漏;流失', cefr: 'B2', example: 'Attention leaks through interruptions.' },
      { text: 'presence', ipa: '/ˈprezns/', syllables: ['pres', 'ence'], pos: 'noun', meaning: '在场;专注', cefr: 'B2', example: 'Paper asks for our full presence.' },
      { text: 'blink', ipa: '/blɪŋk/', syllables: ['blink'], pos: 'verb', meaning: '闪烁;眨眼', cefr: 'B1', example: 'The page does not blink at us.' },
      { text: 'update', ipa: '/ʌpˈdeɪt/', syllables: ['up', 'date'], pos: 'verb', meaning: '更新', cefr: 'B1', example: 'Paper does not update itself.' },
      { text: 'modern', ipa: '/ˈmɒdn/', syllables: ['mod', 'ern'], pos: 'adjective', meaning: '现代的', cefr: 'A2', example: 'It is not about modern versus old.' },
      { text: 'old-fashioned', ipa: '/ˌəʊldˈfæʃnd/', syllables: ['old', 'fash', 'ioned'], pos: 'adjective', meaning: '老式的', cefr: 'B1', example: 'Paper is not simply old-fashioned.' },
      { text: 'gather', ipa: '/ˈɡæðə/', syllables: ['gath', 'er'], pos: 'verb', meaning: '收集', cefr: 'B1', example: 'Use screens to gather information.' },
      { text: 'explore', ipa: '/ɪkˈsplɔː/', syllables: ['ex', 'plore'], pos: 'verb', meaning: '探索', cefr: 'B1', example: 'Screens help us explore widely.' },
      { text: 'absorb', ipa: '/əbˈzɔːb/', syllables: ['ab', 'sorb'], pos: 'verb', meaning: '吸收', cefr: 'B2', example: 'Paper helps us absorb deeply.' },
      { text: 'medium', ipa: '/ˈmiːdiəm/', syllables: ['me', 'di', 'um'], pos: 'noun', meaning: '媒介', cefr: 'B2', example: 'The medium is a tool, not a verdict.' },
      { text: 'willingness', ipa: '/ˈwɪlɪŋnəs/', syllables: ['will', 'ing', 'ness'], pos: 'noun', meaning: '意愿', cefr: 'B2', example: 'Willingness matters more than format.' },
      { text: 'deserve', ipa: '/dɪˈzɜːv/', syllables: ['de', 'serve'], pos: 'verb', meaning: '配得;应得', cefr: 'B1', example: 'Give the book the attention it deserves.' },
      { text: 'poetry', ipa: '/ˈpəʊɪtri/', syllables: ['po', 'e', 'try'], pos: 'noun', meaning: '诗歌', cefr: 'B1', example: 'She keeps poetry on paper.' },
      { text: 'skim', ipa: '/skɪm/', syllables: ['skim'], pos: 'verb', meaning: '略读', cefr: 'B2', example: 'She skims technical guides on her tablet.' },
      { text: 'reference', ipa: '/ˈrefrəns/', syllables: ['ref', 'er', 'ence'], pos: 'noun', meaning: '参考资料', cefr: 'B1', example: 'Reference texts work well on screens.' },
      { text: 'format', ipa: '/ˈfɔːmæt/', syllables: ['for', 'mat'], pos: 'noun', meaning: '格式;媒介形式', cefr: 'B1', example: 'Each format trains a different muscle.' },
      { text: 'patience', ipa: '/ˈpeɪʃns/', syllables: ['pa', 'tience'], pos: 'noun', meaning: '耐心', cefr: 'B1', example: 'Paper teaches patience.' },
      { text: 'plot', ipa: '/plɒt/', syllables: ['plot'], pos: 'noun', meaning: '情节', cefr: 'B1', example: 'The plot blurs when I read between notifications.' },
    ],
    grammar: [
      {
        pattern: 'Whether ... or ... (subject clause)',
        name: 'whether 引导主语从句',
        explain: 'whether 不仅可作宾语从句,也能作主语从句:"Whether we read better on paper or on screens has become..."(我们在纸上还是屏幕上读得更好,已经成了……)。注意此时不能用 if 替代,且整个从句视作单数,谓语用 has。',
        examples: [
          { en: 'Whether we read on paper or on screens matters less than our attention.', cn: '我们在纸上还是屏幕上读,不如注意力重要。' },
          { en: 'Whether the policy works depends on the people.', cn: '政策是否奏效,取决于人。' },
        ],
      },
      {
        pattern: 'tend to + V',
        name: '"倾向于"的常用搭配',
        explain: '"tend to + 动词原形" 表示"倾向于、容易……"。常用于陈述统计倾向或群体特征,语气比 always 缓和。"We tend to retain less from screens"——并非绝对,而是统计上更可能。注意 tend 是不及物动词,不可写成 "tend that"。',
        examples: [
          { en: 'We tend to retain less from screens.', cn: '我们倾向于从屏幕上记住更少。' },
          { en: 'Long texts tend to feel harder online.', cn: '长文本在网上容易显得更难。' },
        ],
      },
      {
        pattern: 'by contrast / in contrast',
        name: '"相比之下"的对比连接',
        explain: 'by contrast / in contrast 用于对比两个对象,意为"相比之下"。可放句首或句中,逗号隔开。"Paper, by contrast, asks for our full presence"。与 however(然而,转折)区别:by contrast 强调"对照",however 强调"转向"。',
        examples: [
          { en: 'Paper, by contrast, asks for our full presence.', cn: '相比之下,纸张要求我们的全部专注。' },
          { en: 'In contrast, screens reward speed over depth.', cn: '相比之下,屏幕奖励速度而非深度。' },
        ],
      },
      {
        pattern: 'A matters less than B',
        name: '"A 的重要性不及 B"',
        explain: '"A matters less than B" / "A is less important than B" 是英语常见的对比结构,把读者的注意从 A 引向 B。本课:"the medium matters less than our willingness"。注意 matter 在此是不及物动词,后接 than 引出比较对象。',
        examples: [
          { en: 'The medium matters less than our willingness.', cn: '媒介本身不及我们的意愿重要。' },
          { en: 'Speed matters less than understanding.', cn: '速度不及理解重要。' },
        ],
      },
      {
        pattern: 'V-ing as parallel listing',
        name: '动名词并列表达',
        explain: '将多个动作并列为名词成分时,常用 V-ing 形式保持平行:"Highlighting, searching, and translating are all instant"。所有项必须保持同一形式(都用 V-ing,或都用 to V),否则破坏平行结构。这是议论文常用的列举句式。',
        examples: [
          { en: 'Highlighting, searching, and translating are instant on screens.', cn: '高亮、搜索、翻译在屏幕上都是即时的。' },
          { en: 'Caring, teaching, and storytelling still belong to humans.', cn: '照护、教学和讲故事仍然属于人类。' },
        ],
      },
      {
        pattern: 'while (contrast)',
        name: 'while 引导对比从句',
        explain: 'while 除了表"当……时"(时间),还可表对比"然而、而"。"Novels still belong on paper, while news works better on screens." 此时 while 同 whereas,引导一个并列对比的子句。注意 while 用法语境靠句意区分。',
        examples: [
          { en: 'Novels belong on paper, while news works better on screens.', cn: '小说属于纸,而新闻在屏幕上更好。' },
          { en: 'Town A retrained workers, while Town B did nothing.', cn: 'A 镇再培训工人,而 B 镇什么都没做。' },
        ],
      },
    ],
  },
];
