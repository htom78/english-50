// ============================================================
// lessons-sr-part7.ts
// English 50 · Track SR · Lesson 43-50 (C4: Refined Voice — capstone)
// ============================================================

import type { Lesson } from './types';

export const lessonsSrPart7: Lesson[] = [
  // ========================================================
  // Lesson 43 — The Mountain I Did Not Climb
  // ========================================================
  {
    id: 43,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'The Mountain I Did Not Climb',
      cn: '没去攀的那座山',
      slug: 'the-mountain-i-did-not-climb',
    },
    goals: [
      '能用 unreal past conditional 表达对未发生选择的设想',
      '能写一段 reflective narration,审视一个被放弃的可能性',
      '能区分 "would have done" 与 "could have done" 的态度差别',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Mountain I Did Not Climb', cn: '没去攀的那座山' },
        sentences: [
          {
            en: 'There is a mountain in my hometown that I never climbed, and I think about it more often than I expected.',
            ipa: '/ðeə ɪz ə ˈmaʊntɪn ɪn maɪ ˈhəʊmtaʊn ðæt aɪ ˈnevə klaɪmd, ænd aɪ θɪŋk əˈbaʊt ɪt mɔː ˈɒf(ə)n ðæn aɪ ɪkˈspektɪd/',
            cn: '我家乡有一座山,我从未攀登过它,而我想起它的次数,比我以为的要多。',
          },
          {
            en: 'The summer I turned fifteen, my cousins planned the climb, and they invited me along.',
            ipa: '/ðə ˈsʌmə aɪ tɜːnd fɪfˈtiːn, maɪ ˈkʌzɪnz plænd ðə klaɪm, ænd ðeɪ ɪnˈvaɪtɪd miː əˈlɒŋ/',
            cn: '我十五岁那年的夏天,表兄妹计划去登山,他们邀我同行。',
          },
          {
            en: 'I refused, not out of fear exactly, but because I told myself that there would always be another summer.',
            ipa: '/aɪ rɪˈfjuːzd, nɒt aʊt əv fɪə ɪɡˈzæktli, bʌt bɪˈkɒz aɪ təʊld maɪˈself ðæt ðeə wʊd ˈɔːlweɪz biː əˈnʌðə ˈsʌmə/',
            cn: '我拒绝了——并不全是因为害怕,而是我告诉自己,总会有下一个夏天。',
          },
          {
            en: 'If I had gone with them that morning, I would have seen the village from above, small and quiet under a sky I had never properly noticed.',
            ipa: '/ɪf aɪ həd ɡɒn wɪð ðem ðæt ˈmɔːnɪŋ, aɪ wʊd həv siːn ðə ˈvɪlɪdʒ frɒm əˈbʌv, smɔːl ænd ˈkwaɪət ˈʌndə ə skaɪ aɪ həd ˈnevə ˈprɒpəli ˈnəʊtɪst/',
            cn: '若那天清晨我同他们一起出发,本可以从高处俯瞰那村庄——它会在我从未真正留意过的天空下,显得渺小而宁静。',
          },
          {
            en: 'Instead, I stayed home, half-reading a book whose title I cannot now recall.',
            ipa: '/ɪnˈsted, aɪ steɪd həʊm, hɑːf-ˈriːdɪŋ ə bʊk huːz ˈtaɪtl̩ aɪ ˈkænɒt naʊ rɪˈkɔːl/',
            cn: '我留在家里,半读着一本如今连书名都记不清的书。',
          },
          {
            en: 'My cousins came back sunburnt and loud, full of stories I could only listen to from the edge.',
            ipa: '/maɪ ˈkʌzɪnz keɪm bæk ˈsʌnbɜːnt ænd laʊd, fʊl əv ˈstɔːriz aɪ kʊd ˈəʊnli ˈlɪsən tuː frɒm ði edʒ/',
            cn: '表兄妹归来时晒得通红、声音喧闹,带回了一堆我只能在角落听着的故事。',
          },
          {
            en: 'I would not call it regret, exactly; it is something quieter, a soft awareness that one version of me was left behind on that path.',
            ipa: '/aɪ wʊd nɒt kɔːl ɪt rɪˈɡret, ɪɡˈzæktli; ɪt ɪz ˈsʌmθɪŋ ˈkwaɪətə, ə sɒft əˈweənəs ðæt wʌn ˈvɜːʒən əv miː wɒz left bɪˈhaɪnd ɒn ðæt pɑːθ/',
            cn: '我不会确切地称它为后悔;那是更安静的东西——一种轻柔的自觉:我的某一个版本,被留在了那条路上。',
          },
          {
            en: 'Had I climbed it, I might not be the person who writes this paragraph today.',
            ipa: '/həd aɪ klaɪmd ɪt, aɪ maɪt nɒt biː ðə ˈpɜːsən huː raɪts ðɪs ˈpærəɡrɑːf təˈdeɪ/',
            cn: '若我攀过那山,今日写这段文字的或许不是我。',
          },
          {
            en: 'And so the mountain has become, in my mind, less a place than a small private symbol of every choice I quietly renounced.',
            ipa: '/ænd səʊ ðə ˈmaʊntɪn həz bɪˈkʌm, ɪn maɪ maɪnd, les ə pleɪs ðæn ə smɔːl ˈpraɪvət ˈsɪmbəl əv ˈevri tʃɔɪs aɪ ˈkwaɪətli rɪˈnaʊnst/',
            cn: '于是那座山在我心里,与其说是一处地方,不如说是一个小小的、私人的象征——它代表着我悄悄放弃的每一个选择。',
          },
          {
            en: 'I have made peace with it, mostly; and yet, on certain evenings, I still look toward the horizon as if something is waiting there.',
            ipa: '/aɪ həv meɪd piːs wɪð ɪt, ˈməʊstli; ænd jet, ɒn ˈsɜːtən ˈiːvnɪŋz, aɪ stɪl lʊk təˈwɔːdz ðə həˈraɪzən æz ɪf ˈsʌmθɪŋ ɪz ˈweɪtɪŋ ðeə/',
            cn: '我大体上已与它和解;然而某些黄昏,我仍会望向地平线,仿佛那里仍有什么在等。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Different Kind of Summit', cn: '另一种登顶' },
        sentences: [
          {
            en: 'My grandfather, who climbed many mountains in his youth, once told me that not every summit is made of rock.',
            ipa: '/maɪ ˈɡrænfɑːðə, huː klaɪmd ˈmeni ˈmaʊntɪnz ɪn hɪz juːθ, wʌns təʊld miː ðæt nɒt ˈevri ˈsʌmɪt ɪz meɪd əv rɒk/',
            cn: '我爷爷年轻时登过许多山,他曾告诉我,并非每一座山顶都是由岩石筑成。',
          },
          {
            en: 'He said that the hardest climb of his life was the year he stayed in one town to look after his ailing mother.',
            ipa: '/hiː sed ðæt ðə ˈhɑːdɪst klaɪm əv hɪz laɪf wɒz ðə jɪə hiː steɪd ɪn wʌn taʊn tuː lʊk ˈɑːftə hɪz ˈeɪlɪŋ ˈmʌðə/',
            cn: '他说,他一生最艰难的攀登,是他留在一座小镇照顾病重母亲的那一年。',
          },
          {
            en: 'It looked, from the outside, like he had given something up.',
            ipa: '/ɪt lʊkt, frɒm ði ˈaʊtsaɪd, laɪk hiː həd ˈɡɪvən ˈsʌmθɪŋ ʌp/',
            cn: '从外人看,他似乎放弃了什么。',
          },
          {
            en: 'But he said that staying, when leaving would have been easier, was its own kind of summit.',
            ipa: '/bʌt hiː sed ðæt ˈsteɪɪŋ, wen ˈliːvɪŋ wʊd həv biːn ˈiːziə, wɒz ɪts əʊn kaɪnd əv ˈsʌmɪt/',
            cn: '可他说,在离开会更容易的时候选择留下,本身就是一种登顶。',
          },
          {
            en: 'I think of his words whenever I am tempted to measure my life only by the things I did not do.',
            ipa: '/aɪ θɪŋk əv hɪz wɜːdz wenˈevə aɪ æm ˈtemptɪd tuː ˈmeʒə maɪ laɪf ˈəʊnli baɪ ðə θɪŋz aɪ dɪd nɒt duː/',
            cn: '每当我想用「没做的事」来衡量自己的人生,我便会想起他的话。',
          },
          {
            en: 'Some peaks are reached by going forward; others, by remaining still.',
            ipa: '/sʌm piːks ɑː riːtʃt baɪ ˈɡəʊɪŋ ˈfɔːwəd; ˈʌðəz, baɪ rɪˈmeɪnɪŋ stɪl/',
            cn: '有些山顶,是向前走才能抵达;另一些,是因为留下不动而抵达。',
          },
          {
            en: 'Both, he believed, ask a real kind of courage.',
            ipa: '/bəʊθ, hiː bɪˈliːvd, ɑːsk ə rɪəl kaɪnd əv ˈkʌrɪdʒ/',
            cn: '他相信,两者都需要真正的勇气。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Years later, Mia talks with her cousin Sophie about the climb she missed.',
        cn: '多年以后,Mia 与表姐 Sophie 谈起当年那次错过的登山。',
      },
      lines: [
        { speaker: 'Sophie', en: "Do you ever wonder what would have happened if you had come with us that summer?", ipa: '/duː juː ˈevə ˈwʌndə wɒt wʊd həv ˈhæpənd ɪf juː həd kʌm wɪð ʌs ðæt ˈsʌmə/', cn: '你有没有想过,如果那年夏天你和我们一起去,会发生什么?' },
        { speaker: 'Mia', en: "Honestly? I think about it more than I admit. I would probably remember the view, but I am not sure I would remember it as mine.", ipa: '/ˈɒnɪstli? aɪ θɪŋk əˈbaʊt ɪt mɔː ðæn aɪ ədˈmɪt. aɪ wʊd ˈprɒbəbli rɪˈmembə ðə vjuː, bʌt aɪ æm nɒt ʃʊə aɪ wʊd rɪˈmembə ɪt æz maɪn/', cn: '老实说?比我承认的要多。我大概会记得那个景色,但我不确定我会把它记成「属于我的」。' },
        { speaker: 'Sophie', en: "That is a strange thing to say.", ipa: '/ðæt ɪz ə streɪndʒ θɪŋ tuː seɪ/', cn: '这话挺奇怪。' },
        { speaker: 'Mia', en: "I mean — if I had gone, the climb would belong to all of us. Because I stayed, the not-climbing is somehow only mine.", ipa: '/aɪ miːn — ɪf aɪ həd ɡɒn, ðə klaɪm wʊd bɪˈlɒŋ tuː ɔːl əv ʌs. bɪˈkɒz aɪ steɪd, ðə nɒt-ˈklaɪmɪŋ ɪz ˈsʌmhaʊ ˈəʊnli maɪn/', cn: '我是说——如果我去了,那次登山就会属于我们所有人。可因为我留下了,「没登」这件事,反而只属于我自己。' },
        { speaker: 'Sophie', en: "You always did turn things sideways. Maybe one day we just go climb it, no symbolism attached.", ipa: '/juː ˈɔːlweɪz dɪd tɜːn θɪŋz ˈsaɪdweɪz. ˈmeɪbi wʌn deɪ wiː dʒʌst ɡəʊ klaɪm ɪt, nəʊ ˈsɪmbəlɪzəm əˈtætʃt/', cn: '你总爱把事情想歪。要不哪天我们就真的去爬一次,不附带任何象征意义。' },
        { speaker: 'Mia', en: "I would like that. Though I suspect the symbolism would sneak back in by sentence two.", ipa: '/aɪ wʊd laɪk ðæt. ðəʊ aɪ səˈspekt ðə ˈsɪmbəlɪzəm wʊd sniːk bæk ɪn baɪ ˈsentəns tuː/', cn: '我会喜欢的。虽然我怀疑,到第二句话,那种象征意义又会偷偷溜回来。' },
      ],
    },
    questions: [
      {
        q: { en: 'Why does the narrator say her decision was "not out of fear exactly"?', ipa: '/waɪ dʌz ðə ˈnæreɪtə seɪ hɜː dɪˈsɪʒən wɒz nɒt aʊt əv fɪə ɪɡˈzæktli/', cn: '为什么叙述者说她的决定「并不全是因为害怕」?' },
        a: { en: "Because she told herself there would always be another chance, so she did not feel an urgent need to go.", ipa: '/bɪˈkɒz ʃiː təʊld hɜːˈself ðeə wʊd ˈɔːlweɪz biː əˈnʌðə tʃɑːns, səʊ ʃiː dɪd nɒt fiːl ən ˈɜːdʒənt niːd tuː ɡəʊ/', cn: '因为她告诉自己总会有下一次机会,所以并不觉得有必须去的紧迫感。' },
        hint: '注意句中 "I told myself..."',
      },
      {
        q: { en: 'How does the grandfather redefine the meaning of a "summit"?', ipa: '/haʊ dʌz ðə ˈɡrænfɑːðə ˌriːdɪˈfaɪn ðə ˈmiːnɪŋ əv ə ˈsʌmɪt/', cn: '爷爷如何重新定义「登顶」?' },
        a: { en: "He suggests a summit is not always a literal mountain; sometimes staying through hardship is also reaching one.", ipa: '/hiː səˈdʒests ə ˈsʌmɪt ɪz nɒt ˈɔːlweɪz ə ˈlɪtərəl ˈmaʊntɪn; ˈsʌmtaɪmz ˈsteɪɪŋ θruː ˈhɑːdʃɪp ɪz ˈɔːlsəʊ ˈriːtʃɪŋ wʌn/', cn: '他认为登顶不一定是真实的山;有时坚守困境本身,也是一种抵达顶峰。' },
      },
      {
        q: { en: 'What does the mountain ultimately symbolise to the narrator?', ipa: '/wɒt dʌz ðə ˈmaʊntɪn ˈʌltɪmətli ˈsɪmbəlaɪz tuː ðə ˈnæreɪtə/', cn: '那座山对叙述者最终象征着什么?' },
        a: { en: "It symbolises every choice she quietly gave up, rather than any single missed event.", ipa: '/ɪt ˈsɪmbəlaɪzɪz ˈevri tʃɔɪs ʃiː ˈkwaɪətli ɡeɪv ʌp, ˈrɑːðə ðæn ˈeni ˈsɪŋɡl̩ mɪst ɪˈvent/', cn: '它象征着她悄悄放弃的每一个选择,而不只是某次错过的事件。' },
        hint: '看末段 "less a place than a small private symbol".',
      },
      {
        q: { en: 'Identify a sentence using unreal past conditional and explain its function.', ipa: '/aɪˈdentɪfaɪ ə ˈsentəns ˈjuːzɪŋ ʌnˈrɪəl pɑːst kənˈdɪʃənl̩ ænd ɪkˈspleɪn ɪts ˈfʌŋkʃən/', cn: '找出一句使用「过去虚拟条件」的句子,并说明其作用。' },
        a: { en: '"If I had gone with them that morning, I would have seen the village from above..." — it imagines an outcome that did not happen, expressing reflective speculation.', ipa: '/ɪf aɪ həd ɡɒn wɪð ðem ðæt ˈmɔːnɪŋ, aɪ wʊd həv siːn ðə ˈvɪlɪdʒ frɒm əˈbʌv — ɪt ɪˈmædʒɪnz ən ˈaʊtkʌm ðæt dɪd nɒt ˈhæpən, ɪkˈspresɪŋ rɪˈflektɪv ˌspekjʊˈleɪʃən/', cn: '"If I had gone... I would have seen..." 想象未发生的结果,表达对当时选择的回望式假设。' },
      },
    ],
    vocabulary: [
      { text: 'renounce', ipa: '/rɪˈnaʊns/', syllables: ['re', 'nounce'], pos: 'verb', meaning: '放弃,舍弃(尤指郑重地)', cefr: 'B2', example: 'She quietly renounced the path she had once dreamed of.' },
      { text: 'summit', ipa: '/ˈsʌmɪt/', syllables: ['sum', 'mit'], pos: 'noun', meaning: '山顶;最高点', cefr: 'B2', example: 'Not every summit is made of rock.' },
      { text: 'horizon', ipa: '/həˈraɪzən/', syllables: ['ho', 'ri', 'zon'], pos: 'noun', meaning: '地平线;视野', cefr: 'B2' },
      { text: 'sunburnt', ipa: '/ˈsʌnbɜːnt/', syllables: ['sun', 'burnt'], pos: 'adjective', meaning: '被晒黑的;晒伤的', cefr: 'B2' },
      { text: 'awareness', ipa: '/əˈweənəs/', syllables: ['a', 'ware', 'ness'], pos: 'noun', meaning: '意识;觉察', cefr: 'B2' },
      { text: 'paragraph', ipa: '/ˈpærəɡrɑːf/', syllables: ['par', 'a', 'graph'], pos: 'noun', meaning: '段落', cefr: 'B1' },
      { text: 'private', ipa: '/ˈpraɪvət/', syllables: ['pri', 'vate'], pos: 'adjective', meaning: '私人的,内心的', cefr: 'B1' },
      { text: 'symbol', ipa: '/ˈsɪmbəl/', syllables: ['sym', 'bol'], pos: 'noun', meaning: '象征;符号', cefr: 'B1' },
      { text: 'symbolise', ipa: '/ˈsɪmbəlaɪz/', syllables: ['sym', 'bol', 'ise'], pos: 'verb', meaning: '象征,代表', cefr: 'B2' },
      { text: 'symbolism', ipa: '/ˈsɪmbəlɪzəm/', syllables: ['sym', 'bol', 'ism'], pos: 'noun', meaning: '象征意义', cefr: 'B2' },
      { text: 'ailing', ipa: '/ˈeɪlɪŋ/', syllables: ['ail', 'ing'], pos: 'adjective', meaning: '生病的,身体不好的', cefr: 'B2' },
      { text: 'tempted', ipa: '/ˈtemptɪd/', syllables: ['temp', 'ted'], pos: 'adjective', meaning: '受到诱惑的;有...冲动的', cefr: 'B2' },
      { text: 'measure', ipa: '/ˈmeʒə/', syllables: ['mea', 'sure'], pos: 'verb', meaning: '衡量;测量', cefr: 'B1' },
      { text: 'sideways', ipa: '/ˈsaɪdweɪz/', syllables: ['side', 'ways'], pos: 'adverb', meaning: '横着;歪着(角度)', cefr: 'B2' },
      { text: 'sneak', ipa: '/sniːk/', syllables: ['sneak'], pos: 'verb', meaning: '偷偷溜过', cefr: 'B2' },
      { text: 'edge', ipa: '/edʒ/', syllables: ['edge'], pos: 'noun', meaning: '边缘', cefr: 'B1' },
      { text: 'quietly', ipa: '/ˈkwaɪətli/', syllables: ['qui', 'et', 'ly'], pos: 'adverb', meaning: '安静地;悄悄地', cefr: 'B1' },
      { text: 'literal', ipa: '/ˈlɪtərəl/', syllables: ['lit', 'er', 'al'], pos: 'adjective', meaning: '字面意义上的', cefr: 'B2' },
      { text: 'belong to', ipa: '/bɪˈlɒŋ tuː/', pos: 'phrase', meaning: '属于', cefr: 'B1' },
      { text: 'make peace with', ipa: '/meɪk piːs wɪð/', pos: 'phrase', meaning: '与...和解;接受', cefr: 'B2' },
      { text: 'look after', ipa: '/lʊk ˈɑːftə/', pos: 'phrase', meaning: '照顾', cefr: 'B1' },
      { text: 'on the edge', ipa: '/ɒn ði edʒ/', pos: 'phrase', meaning: '在边缘;在角落', cefr: 'B2' },
      { text: 'turn things sideways', ipa: '/tɜːn θɪŋz ˈsaɪdweɪz/', pos: 'phrase', meaning: '把事情想歪;另辟角度', cefr: 'B2' },
      { text: 'attached', ipa: '/əˈtætʃt/', syllables: ['at', 'tached'], pos: 'adjective', meaning: '附带的;附属的', cefr: 'B2' },
      { text: 'urgent', ipa: '/ˈɜːdʒənt/', syllables: ['ur', 'gent'], pos: 'adjective', meaning: '紧迫的', cefr: 'B1' },
      { text: 'speculation', ipa: '/ˌspekjʊˈleɪʃən/', syllables: ['spec', 'u', 'la', 'tion'], pos: 'noun', meaning: '推测;猜想', cefr: 'B2' },
      { text: 'hardship', ipa: '/ˈhɑːdʃɪp/', syllables: ['hard', 'ship'], pos: 'noun', meaning: '艰难;困境', cefr: 'B2' },
    ],
    grammar: [
      {
        pattern: 'If + S + had + V-ed, S + would/might/could have + V-ed',
        name: '过去虚拟条件句(unreal past conditional)',
        explain: '用于设想过去未发生的情况以及它本可能带来的结果。条件分句用 had + 过去分词,主句用 would/might/could have + 过去分词。"would have" 表确定的设想结果;"might have" 弱化为可能;"could have" 强调能力或机会。注意:与现在虚拟 "If I knew, I would..." 不同,过去虚拟谈论的是已不可改的过去,语气更带反思与遗憾。',
        examples: [
          { en: 'If I had gone with them, I would have seen the village from above.', cn: '如果我和他们一起去,本可以从高处俯瞰那村庄。' },
          { en: 'She might have stayed longer if the bus had not come early.', cn: '若不是公车提前到,她或许会再多留一会。' },
          { en: 'We could have finished it that night, but we chose to rest.', cn: '我们那晚本可以把它做完,只是选择了休息。' },
        ],
      },
      {
        pattern: 'Had + S + V-ed, S + would have + V-ed',
        name: '虚拟句倒装(literary inversion of unreal past)',
        explain: '将 "If I had..." 中的 if 省去,把 had 提到主语前,形成倒装,常见于书面或文学语体,语气更正式、内省。多用于表达深思后的反假设或叙事性回望。',
        examples: [
          { en: 'Had I climbed it, I might not be the person who writes this paragraph today.', cn: '若我攀过那山,今日写这段文字的或许不是我。' },
          { en: 'Had she known the truth, she would never have left.', cn: '她若早知真相,断然不会离开。' },
        ],
      },
      {
        pattern: 'less ... than ...',
        name: '比较替代式(less A than B)',
        explain: '用于"与其说是 A,不如说是 B"的对比。前后是同类范畴的两种描述,作者借此修正一种常见说法,把意义引向更准确的另一面。常见于文学性表达。',
        examples: [
          { en: 'The mountain has become less a place than a small private symbol.', cn: '那座山与其说是一处地方,不如说是一个小小的私人象征。' },
          { en: 'His silence felt less hostile than thoughtful.', cn: '他的沉默与其说是敌意,不如说是深思。' },
        ],
      },
      {
        pattern: 'something + adjective (post-modifier)',
        name: '名词后置形容词修饰',
        explain: '当 something / anything / nothing 之类不定代词被形容词修饰时,形容词必须放在其后,而非前面。这是英语固定结构,用于含混、抽象的描写。',
        examples: [
          { en: 'It is something quieter, a soft awareness.', cn: '那是更安静的东西,一种柔和的自觉。' },
          { en: 'I want something different tonight.', cn: '我今晚想要点不一样的。' },
        ],
      },
      {
        pattern: 'as if + clause',
        name: '"as if" 引导的虚拟从句',
        explain: '"as if" 后接从句,表示「仿佛...的样子」。当真实情况并非如此时,从句常用过去时(虚拟语气);当确实如此时,可用现在时。用于营造情感或氛围的距离感。',
        examples: [
          { en: 'I look toward the horizon as if something is waiting there.', cn: '我望向地平线,仿佛那里有什么在等。' },
          { en: 'He spoke as if he had known her for years.', cn: '他说话的样子,仿佛与她相识多年。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 44 — A Conversation Across Languages
  // ========================================================
  {
    id: 44,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'A Conversation Across Languages',
      cn: '跨语言的对话',
      slug: 'a-conversation-across-languages',
    },
    goals: [
      '能描述在双语 / 方言之间切换的真实经验',
      '能识别 code-switching 与 register shift 在语境中的功能',
      '能用 "in English / in Chinese" 之类的元语言表达谈论自己的语言行为',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'A Conversation Across Languages', cn: '跨语言的对话' },
        sentences: [
          {
            en: 'On Sunday afternoons, my grandmother calls, and our conversation slips between three different ways of speaking without anyone announcing the change.',
            ipa: '/ɒn ˈsʌndeɪ ˌɑːftəˈnuːnz, maɪ ˈɡrænmʌðə kɔːlz, ænd ˈaʊə ˌkɒnvəˈseɪʃən slɪps bɪˈtwiːn θriː ˈdɪfrənt weɪz əv ˈspiːkɪŋ wɪˈðaʊt ˈeniwʌn əˈnaʊnsɪŋ ðə tʃeɪndʒ/',
            cn: '每周日下午,祖母会打来电话——我们的对话在三种说话方式之间滑动,没人会宣告这种切换的开始。',
          },
          {
            en: 'She begins in our village dialect, soft and quick, with a melody I cannot fully reproduce.',
            ipa: '/ʃiː bɪˈɡɪnz ɪn ˈaʊə ˈvɪlɪdʒ ˈdaɪəlekt, sɒft ænd kwɪk, wɪð ə ˈmelədi aɪ ˈkænɒt ˈfʊli ˌriːprəˈdjuːs/',
            cn: '她以我们村里的方言开口——柔软而快速,带着一种我无法完全复刻的旋律。',
          },
          {
            en: 'I answer in Mandarin, slightly slower, the language school taught me to think in.',
            ipa: '/aɪ ˈɑːnsə ɪn mænˈdɑːrɪn, ˈslaɪtli ˈsləʊə, ðə ˈlæŋɡwɪdʒ skuːl tɔːt miː tuː θɪŋk ɪn/',
            cn: '我用普通话回答——稍慢一些;那是学校教我用以思考的语言。',
          },
          {
            en: 'Then a piece of vocabulary slides into English when no Chinese word feels close enough — "presentation", "deadline", "mood".',
            ipa: '/ðen ə piːs əv vəˈkæbjʊləri slaɪdz ˈɪntuː ˈɪŋɡlɪʃ wen nəʊ tʃaɪˈniːz wɜːd fiːlz kləʊs ɪˈnʌf — ˌprezənˈteɪʃən, ˈdedlaɪn, muːd/',
            cn: '紧接着,某个词会滑入英文——只因任何中文词都不够贴切,比如 "presentation", "deadline", "mood"。',
          },
          {
            en: 'My grandmother does not understand those English words, but she understands the rhythm: a daughter mid-sentence, looking for the right shape.',
            ipa: '/maɪ ˈɡrænmʌðə dʌz nɒt ˌʌndəˈstænd ðəʊz ˈɪŋɡlɪʃ wɜːdz, bʌt ʃiː ˌʌndəˈstændz ðə ˈrɪðəm: ə ˈdɔːtə mɪd-ˈsentəns, ˈlʊkɪŋ fɔː ðə raɪt ʃeɪp/',
            cn: '祖母听不懂那些英文词,但她听得懂那种节奏——一个孙女在句子中途寻找最合适的形状。',
          },
          {
            en: 'I have read that switching languages is not, as people sometimes say, "showing off"; it is the brain choosing whichever word arrives first with the meaning intact.',
            ipa: '/aɪ həv red ðæt ˈswɪtʃɪŋ ˈlæŋɡwɪdʒɪz ɪz nɒt, æz ˈpiːpl̩ ˈsʌmtaɪmz seɪ, ˈʃəʊɪŋ ɒf; ɪt ɪz ðə breɪn ˈtʃuːzɪŋ wɪtʃˈevə wɜːd əˈraɪvz fɜːst wɪð ðə ˈmiːnɪŋ ɪnˈtækt/',
            cn: '我读到过——切换语言并不像人们有时说的那样是"炫耀";那是大脑在挑选最先抵达、且意思完整的那个词。',
          },
          {
            en: 'In our family, the dialect carries warmth, Mandarin carries clarity, and English carries the parts of my life that did not exist when my grandmother was young.',
            ipa: '/ɪn ˈaʊə ˈfæmɪli, ðə ˈdaɪəlekt ˈkæriz wɔːmθ, mænˈdɑːrɪn ˈkæriz ˈklærəti, ænd ˈɪŋɡlɪʃ ˈkæriz ðə pɑːts əv maɪ laɪf ðæt dɪd nɒt ɪɡˈzɪst wen maɪ ˈɡrænmʌðə wɒz jʌŋ/',
            cn: '在我们家:方言负责温度,普通话负责清晰,英文负责我生活中那些祖母年轻时尚不存在的部分。',
          },
          {
            en: 'Each language gives me something the others cannot, and the conversation works precisely because we are willing to bridge the gaps rather than pretend they are not there.',
            ipa: '/iːtʃ ˈlæŋɡwɪdʒ ɡɪvz miː ˈsʌmθɪŋ ði ˈʌðəz ˈkænɒt, ænd ðə ˌkɒnvəˈseɪʃən wɜːks prɪˈsaɪsli bɪˈkɒz wiː ɑː ˈwɪlɪŋ tuː brɪdʒ ðə ɡæps ˈrɑːðə ðæn prɪˈtend ðeɪ ɑː nɒt ðeə/',
            cn: '每种语言都给我一些其他语言给不了的东西;而这场对话之所以能成立,正因为我们愿意去搭桥,而不是假装那些缝隙不存在。',
          },
          {
            en: 'When the call ends, I sit for a moment, hearing all three languages settle inside me like sediment in clear water.',
            ipa: '/wen ðə kɔːl endz, aɪ sɪt fɔː ə ˈməʊmənt, ˈhɪərɪŋ ɔːl θriː ˈlæŋɡwɪdʒɪz ˈsetl̩ ɪnˈsaɪd miː laɪk ˈsedɪmənt ɪn klɪə ˈwɔːtə/',
            cn: '电话挂断后,我会静坐片刻,听三种语言在我体内沉下去,像清水里慢慢落下的沉淀物。',
          },
          {
            en: 'None of them is exactly home; together, somehow, they almost are.',
            ipa: '/nʌn əv ðem ɪz ɪɡˈzæktli həʊm; təˈɡeðə, ˈsʌmhaʊ, ðeɪ ˈɔːlməʊst ɑː/',
            cn: '它们没有一种确切是「家」;可合在一起,竟差不多就是了。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'When Words Refuse to Translate', cn: '当词语拒绝被翻译' },
        sentences: [
          {
            en: 'Some words simply refuse to cross over.',
            ipa: '/sʌm wɜːdz ˈsɪmpli rɪˈfjuːz tuː krɒs ˈəʊvə/',
            cn: '有些词,就是不愿意被搬过去。',
          },
          {
            en: 'There is a Chinese word for the warmth of a late-night meal cooked by a parent, and English has nothing that fits.',
            ipa: '/ðeə ɪz ə tʃaɪˈniːz wɜːd fɔː ðə wɔːmθ əv ə leɪt-naɪt miːl kʊkt baɪ ə ˈpeərənt, ænd ˈɪŋɡlɪʃ hæz ˈnʌθɪŋ ðæt fɪts/',
            cn: '中文里有一个词,形容深夜由父母做的那顿饭的暖意;英文里找不出任何贴切的对应。',
          },
          {
            en: 'The reverse also happens: English has "serendipity", and the closest Chinese phrases feel either too plain or too poetic.',
            ipa: '/ðə rɪˈvɜːs ˈɔːlsəʊ ˈhæpənz: ˈɪŋɡlɪʃ hæz ˌserənˈdɪpɪti, ænd ðə ˈkləʊsɪst tʃaɪˈniːz ˈfreɪzɪz fiːl ˈaɪðə tuː pleɪn ɔː tuː pəʊˈetɪk/',
            cn: '反过来也是:英文里的 "serendipity",对应到中文,要么过于平白,要么过于诗化。',
          },
          {
            en: 'When something will not translate, we are reminded that languages are not labels stuck on the same world; they are different ways of cutting the world up.',
            ipa: '/wen ˈsʌmθɪŋ wɪl nɒt trænsˈleɪt, wiː ɑː rɪˈmaɪndɪd ðæt ˈlæŋɡwɪdʒɪz ɑː nɒt ˈleɪbəlz stʌk ɒn ðə seɪm wɜːld; ðeɪ ɑː ˈdɪfrənt weɪz əv ˈkʌtɪŋ ðə wɜːld ʌp/',
            cn: '当某样东西无法翻译时,它提醒我们:语言并不是贴在同一个世界上的标签;它们是切分世界的不同方式。',
          },
          {
            en: 'A bilingual mind, then, is not two minds; it is one mind that has learned to live with more than one map.',
            ipa: '/ə baɪˈlɪŋɡwəl maɪnd, ðen, ɪz nɒt tuː maɪndz; ɪt ɪz wʌn maɪnd ðæt həz lɜːnd tuː lɪv wɪð mɔː ðæn wʌn mæp/',
            cn: '所以,双语者并不是两颗大脑;而是一颗大脑,学会了同时怀着不止一张地图生活。',
          },
          {
            en: 'And on good days, those maps overlap; on harder days, they argue.',
            ipa: '/ænd ɒn ɡʊd deɪz, ðəʊz mæps ˌəʊvəˈlæp; ɒn ˈhɑːdə deɪz, ðeɪ ˈɑːɡjuː/',
            cn: '状态好的日子,那些地图相互重叠;状态不好的日子,它们彼此争吵。',
          },
          {
            en: 'Either way, the world becomes wider, even when it is harder to describe.',
            ipa: '/ˈaɪðə weɪ, ðə wɜːld bɪˈkʌmz ˈwaɪdə, ˈiːvən wen ɪt ɪz ˈhɑːdə tuː dɪˈskraɪb/',
            cn: '不论是哪种,世界都因此变得更宽——即便它因此更难被描述。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Mia and her classmate Alex compare what it feels like to switch between Chinese and English in class and at home.',
        cn: 'Mia 和同学 Alex 比较在课堂和家里中英切换的感受。',
      },
      lines: [
        { speaker: 'Alex', en: "When you do a presentation in English, do you feel like you're being a different person?", ipa: '/wen juː duː ə ˌprezənˈteɪʃən ɪn ˈɪŋɡlɪʃ, duː juː fiːl laɪk juːə ˈbiːɪŋ ə ˈdɪfrənt ˈpɜːsən/', cn: '你用英文做演讲的时候,会觉得自己变成另一个人吗?' },
        { speaker: 'Mia', en: "Not a different person — more like a different version. My English self is more direct. My Chinese self is more careful with feelings.", ipa: '/nɒt ə ˈdɪfrənt ˈpɜːsən — mɔː laɪk ə ˈdɪfrənt ˈvɜːʒən. maɪ ˈɪŋɡlɪʃ self ɪz mɔː dɪˈrekt. maɪ tʃaɪˈniːz self ɪz mɔː ˈkeəfʊl wɪð ˈfiːlɪŋz/', cn: '不是另一个人——更像是另一个版本。我的英文版本更直接,中文版本对感受更小心。' },
        { speaker: 'Alex', en: "I do that too. In English I just say 'I disagree.' In Chinese I always start with 'I think maybe...'", ipa: '/aɪ duː ðæt tuː. ɪn ˈɪŋɡlɪʃ aɪ dʒʌst seɪ aɪ ˌdɪsəˈɡriː. ɪn tʃaɪˈniːz aɪ ˈɔːlweɪz stɑːt wɪð aɪ θɪŋk ˈmeɪbi/', cn: '我也会这样。英文我直接说 "I disagree";中文里我总要从「我觉得可能...」开始。' },
        { speaker: 'Mia', en: "Right. The grammar of politeness is built differently in each language, so we end up with two different temperaments.", ipa: '/raɪt. ðə ˈɡræmə əv pəˈlaɪtnəs ɪz bɪlt ˈdɪfrəntli ɪn iːtʃ ˈlæŋɡwɪdʒ, səʊ wiː end ʌp wɪð tuː ˈdɪfrənt ˈtempərəmənts/', cn: '对。每种语言的礼貌结构是不一样建造的,于是我们就长出了两种不同的脾气。' },
        { speaker: 'Alex', en: "Two temperaments in one head — sometimes I wonder which one is actually 'me'.", ipa: '/tuː ˈtempərəmənts ɪn wʌn hed — ˈsʌmtaɪmz aɪ ˈwʌndə wɪtʃ wʌn ɪz ˈæktʃʊəli miː/', cn: '一颗脑袋里两种脾气——我有时会想,哪一个才是真正的「我」。' },
        { speaker: 'Mia', en: "Maybe both. Maybe the 'me' is the one who can move between them without losing the thread.", ipa: '/ˈmeɪbi bəʊθ. ˈmeɪbi ðə miː ɪz ðə wʌn huː kæn muːv bɪˈtwiːn ðem wɪˈðaʊt ˈluːzɪŋ ðə θred/', cn: '也许两个都是;也许真正的「我」,是那个能在两者之间移动而不丢失线索的人。' },
      ],
    },
    questions: [
      {
        q: { en: 'According to the narrator, why is code-switching not "showing off"?', ipa: '/əˈkɔːdɪŋ tuː ðə ˈnæreɪtə, waɪ ɪz kəʊd-ˈswɪtʃɪŋ nɒt ˈʃəʊɪŋ ɒf/', cn: '叙述者为什么认为「语言切换」不是炫耀?' },
        a: { en: "Because the brain reaches for whichever word arrives first with the meaning intact, not to impress others.", ipa: '/bɪˈkɒz ðə breɪn ˈriːtʃɪz fɔː wɪtʃˈevə wɜːd əˈraɪvz fɜːst wɪð ðə ˈmiːnɪŋ ɪnˈtækt, nɒt tuː ɪmˈpres ˈʌðəz/', cn: '因为大脑只是抓最先抵达、意义完整的那个词,与炫耀无关。' },
      },
      {
        q: { en: 'What does each of the three languages "carry" in the narrator\'s family?', ipa: '/wɒt dʌz iːtʃ əv ðə θriː ˈlæŋɡwɪdʒɪz ˈkæri ɪn ðə ˈnæreɪtəz ˈfæmɪli/', cn: '在叙述者家中,三种语言各承载什么?' },
        a: { en: "The dialect carries warmth, Mandarin carries clarity, and English carries the modern parts of her life.", ipa: '/ðə ˈdaɪəlekt ˈkæriz wɔːmθ, mænˈdɑːrɪn ˈkæriz ˈklærəti, ænd ˈɪŋɡlɪʃ ˈkæriz ðə ˈmɒdən pɑːts əv hɜː laɪf/', cn: '方言承载温度,普通话承载清晰,英文承载她生活中现代的部分。' },
      },
      {
        q: { en: 'Why does the companion piece say translation sometimes fails?', ipa: '/waɪ dʌz ðə kəmˈpænjən piːs seɪ trænsˈleɪʃən ˈsʌmtaɪmz feɪlz/', cn: '配篇为什么说翻译有时会失败?' },
        a: { en: "Because languages are not labels on the same world, but different ways of cutting the world up.", ipa: '/bɪˈkɒz ˈlæŋɡwɪdʒɪz ɑː nɒt ˈleɪbəlz ɒn ðə seɪm wɜːld, bʌt ˈdɪfrənt weɪz əv ˈkʌtɪŋ ðə wɜːld ʌp/', cn: '因为语言不是贴在同一个世界上的标签,而是切分世界的不同方式。' },
      },
      {
        q: { en: 'How do Mia and Alex describe their two-language selves?', ipa: '/haʊ duː ˈmɪə ænd ˈæleks dɪˈskraɪb ðeə tuː-ˈlæŋɡwɪdʒ selvz/', cn: 'Mia 与 Alex 如何描述自己「两种语言」中的自我?' },
        a: { en: "They describe them as two different versions or temperaments, with the real self being whoever can move between them.", ipa: '/ðeɪ dɪˈskraɪb ðem æz tuː ˈdɪfrənt ˈvɜːʒənz ɔː ˈtempərəmənts, wɪð ðə rɪəl self ˈbiːɪŋ huːˈevə kæn muːv bɪˈtwiːn ðem/', cn: '把它们形容为两个不同的版本或脾气,而真正的「我」是那个能在两者之间穿梭的人。' },
      },
    ],
    vocabulary: [
      { text: 'dialect', ipa: '/ˈdaɪəlekt/', syllables: ['di', 'a', 'lect'], pos: 'noun', meaning: '方言', cefr: 'B2' },
      { text: 'comprehend', ipa: '/ˌkɒmprɪˈhend/', syllables: ['com', 'pre', 'hend'], pos: 'verb', meaning: '理解,领会', cefr: 'B2' },
      { text: 'bridge', ipa: '/brɪdʒ/', syllables: ['bridge'], pos: 'verb', meaning: '架起桥;弥合(差距)', cefr: 'B2', example: 'We are willing to bridge the gaps.' },
      { text: 'reproduce', ipa: '/ˌriːprəˈdjuːs/', syllables: ['re', 'pro', 'duce'], pos: 'verb', meaning: '复刻;再现', cefr: 'B2' },
      { text: 'rhythm', ipa: '/ˈrɪðəm/', syllables: ['rhy', 'thm'], pos: 'noun', meaning: '节奏', cefr: 'B1' },
      { text: 'melody', ipa: '/ˈmelədi/', syllables: ['mel', 'o', 'dy'], pos: 'noun', meaning: '旋律', cefr: 'B1' },
      { text: 'intact', ipa: '/ɪnˈtækt/', syllables: ['in', 'tact'], pos: 'adjective', meaning: '完好无损的;完整的', cefr: 'B2' },
      { text: 'sediment', ipa: '/ˈsedɪmənt/', syllables: ['sed', 'i', 'ment'], pos: 'noun', meaning: '沉淀物', cefr: 'B2' },
      { text: 'settle', ipa: '/ˈsetl̩/', syllables: ['set', 'tle'], pos: 'verb', meaning: '沉下;安定', cefr: 'B1' },
      { text: 'bilingual', ipa: '/baɪˈlɪŋɡwəl/', syllables: ['bi', 'lin', 'gual'], pos: 'adjective', meaning: '双语的', cefr: 'B2' },
      { text: 'serendipity', ipa: '/ˌserənˈdɪpɪti/', syllables: ['ser', 'en', 'dip', 'i', 'ty'], pos: 'noun', meaning: '机缘巧合的美好发现', cefr: 'B2' },
      { text: 'overlap', ipa: '/ˌəʊvəˈlæp/', syllables: ['o', 'ver', 'lap'], pos: 'verb', meaning: '重叠', cefr: 'B2' },
      { text: 'temperament', ipa: '/ˈtempərəmənt/', syllables: ['tem', 'per', 'a', 'ment'], pos: 'noun', meaning: '性情;气质', cefr: 'B2' },
      { text: 'politeness', ipa: '/pəˈlaɪtnəs/', syllables: ['po', 'lite', 'ness'], pos: 'noun', meaning: '礼貌', cefr: 'B1' },
      { text: 'mandarin', ipa: '/ˈmændərɪn/', syllables: ['man', 'da', 'rin'], pos: 'noun', meaning: '普通话', cefr: 'B1' },
      { text: 'thread', ipa: '/θred/', syllables: ['thread'], pos: 'noun', meaning: '线索;思路', cefr: 'B2' },
      { text: 'announce', ipa: '/əˈnaʊns/', syllables: ['an', 'nounce'], pos: 'verb', meaning: '宣布', cefr: 'B1' },
      { text: 'precisely', ipa: '/prɪˈsaɪsli/', syllables: ['pre', 'cise', 'ly'], pos: 'adverb', meaning: '正是;恰好', cefr: 'B2' },
      { text: 'pretend', ipa: '/prɪˈtend/', syllables: ['pre', 'tend'], pos: 'verb', meaning: '假装', cefr: 'B1' },
      { text: 'modern', ipa: '/ˈmɒdən/', syllables: ['mod', 'ern'], pos: 'adjective', meaning: '现代的', cefr: 'A2' },
      { text: 'reverse', ipa: '/rɪˈvɜːs/', syllables: ['re', 'verse'], pos: 'noun', meaning: '反过来;相反', cefr: 'B2' },
      { text: 'label', ipa: '/ˈleɪbəl/', syllables: ['la', 'bel'], pos: 'noun', meaning: '标签', cefr: 'B1' },
      { text: 'argue', ipa: '/ˈɑːɡjuː/', syllables: ['ar', 'gue'], pos: 'verb', meaning: '争辩;争吵', cefr: 'B1' },
      { text: 'map', ipa: '/mæp/', syllables: ['map'], pos: 'noun', meaning: '地图;心智图景', cefr: 'A2' },
      { text: 'wider', ipa: '/ˈwaɪdə/', syllables: ['wid', 'er'], pos: 'adjective', meaning: '更宽的', cefr: 'A2' },
      { text: 'either way', ipa: '/ˈaɪðə weɪ/', pos: 'phrase', meaning: '不论哪种;两种都', cefr: 'B1' },
      { text: 'show off', ipa: '/ʃəʊ ɒf/', pos: 'phrase', meaning: '炫耀', cefr: 'B1' },
      { text: 'lose the thread', ipa: '/luːz ðə θred/', pos: 'phrase', meaning: '丢失思路', cefr: 'B2' },
    ],
    grammar: [
      {
        pattern: 'in + Language (in English / in Chinese)',
        name: '元语言介词短语(metalinguistic prepositional phrase)',
        explain: '"in + 语言名" 用于谈论自己用某种语言进行思考、写作或表达。它属于元语言用法——即用语言谈论语言本身。常见搭配:think in English / answer in Chinese / speak in dialect。注意区别:learn English(学这门语言) vs. speak in English(以这门语言说话)。',
        examples: [
          { en: 'I answer in Mandarin, slightly slower.', cn: '我用普通话回答,稍慢一些。' },
          { en: 'She begins in our village dialect.', cn: '她以我们村的方言开口。' },
          { en: 'I dream in two languages now.', cn: '我现在会用两种语言做梦。' },
        ],
      },
      {
        pattern: 'Code-switching (mixed register within one sentence)',
        name: '语码转换(同句内切换)',
        explain: '在双语 / 多语者口语和书写中,词或短语会在句子内切换语言,以填补「最贴切」的语义空缺。这不是错误,而是一种认知与文化现象。在写作中可用引号或斜体标注被借用的外语词,体现语言的边界感。',
        examples: [
          { en: 'A piece of vocabulary slides into English when no Chinese word feels close enough — "presentation", "deadline".', cn: '某个词会滑入英文——只因任何中文词都不够贴切。' },
          { en: 'He used the word saudade because no English word fit.', cn: '他用了 saudade 这个词,因为没有英文能贴合。' },
        ],
      },
      {
        pattern: 'whichever / wherever / whoever + clause',
        name: '复合关系代词',
        explain: '"whichever / whoever / wherever / whatever / however" 等是融合型(无先行词)的关系词,后接从句构成名词性或状语性结构,意为「无论哪一/谁/何处...都」。语气客观、概括,常用于书面解释或抽象表达。',
        examples: [
          { en: 'The brain chooses whichever word arrives first with the meaning intact.', cn: '大脑选择最先抵达且意义完整的那个词。' },
          { en: 'Whoever can move between them without losing the thread is the real self.', cn: '能在两者之间穿梭而不失思路的那个人,就是真正的自我。' },
        ],
      },
      {
        pattern: 'rather than + V-ing / noun phrase',
        name: '"rather than" 表对比选择',
        explain: '"rather than" 引出被否定的另一选择,表达「而不是...」。后接动名词或名词短语,与主句中的动词形式对应。注意它与 "instead of" 含义近,但 "rather than" 更书面、更强调主动选择。',
        examples: [
          { en: 'We bridge the gaps rather than pretend they are not there.', cn: '我们去搭桥,而不是假装那些缝隙不存在。' },
          { en: 'She listened carefully rather than interrupted.', cn: '她仔细聆听,而不是去打断。' },
        ],
      },
      {
        pattern: 'as + S + V (as people sometimes say)',
        name: '"as" 引导评注从句',
        explain: '"as" 在句中可引出对事实的评注、引用或对比说法,意思是「正如...所说 / 就像...那样」。从句通常采用主谓正常语序,语气中性,常用于书面表达。',
        examples: [
          { en: 'Switching languages is not, as people sometimes say, "showing off".', cn: '切换语言并不像人们有时说的那样是「炫耀」。' },
          { en: 'As the report indicates, the trend is still rising.', cn: '正如报告指出,这一趋势仍在上升。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 45 — Memory Has Its Own Calendar
  // ========================================================
  {
    id: 45,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'Memory Has Its Own Calendar',
      cn: '记忆自己的日历',
      slug: 'memory-has-its-own-calendar',
    },
    goals: [
      '能用抽象名词加关系从句描述心理或时间概念',
      '能写一段以「记忆」为题的反思性散文',
      '能区分 chronological time 与 emotional time 在叙述中的差异',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Memory Has Its Own Calendar', cn: '记忆自己的日历' },
        sentences: [
          {
            en: 'Memory, I have come to believe, keeps a calendar that does not match the one on the wall.',
            ipa: '/ˈmeməri, aɪ həv kʌm tuː bɪˈliːv, kiːps ə ˈkælɪndə ðæt dʌz nɒt mætʃ ðə wʌn ɒn ðə wɔːl/',
            cn: '我渐渐相信:记忆有它自己的一本日历,与挂在墙上的那本并不重合。',
          },
          {
            en: 'Some afternoons that lasted only an hour have grown wider in my mind than entire summers.',
            ipa: '/sʌm ˌɑːftəˈnuːnz ðæt ˈlɑːstɪd ˈəʊnli ən ˈaʊə həv ɡrəʊn ˈwaɪdə ɪn maɪ maɪnd ðæn ɪnˈtaɪə ˈsʌməz/',
            cn: '某些只持续了一小时的下午,在我心里已比整个夏天还要宽阔。',
          },
          {
            en: 'A short conversation with a teacher who once said the right thing at the right moment can outweigh a year of ordinary lessons.',
            ipa: '/ə ʃɔːt ˌkɒnvəˈseɪʃən wɪð ə ˈtiːtʃə huː wʌns sed ðə raɪt θɪŋ æt ðə raɪt ˈməʊmənt kæn ˌaʊtˈweɪ ə jɪə əv ˈɔːdɪnəri ˈlesənz/',
            cn: '一次老师在恰当时刻说出恰当话语的短短交谈,可以胜过一整年平常的课。',
          },
          {
            en: 'There are recollections that fade slowly, like ink in water, and others that arrive with a sharpness time has never managed to soften.',
            ipa: '/ðeə ɑː ˌrekəˈlekʃənz ðæt feɪd ˈsləʊli, laɪk ɪŋk ɪn ˈwɔːtə, ænd ˈʌðəz ðæt əˈraɪv wɪð ə ˈʃɑːpnəs taɪm həz ˈnevə ˈmænɪdʒd tuː ˈsɒfən/',
            cn: '有些回忆会缓慢褪色,像水中的墨;另一些则带着时间从未能软化的锐利,猝然抵达。',
          },
          {
            en: 'My grandmother, whose own memory has begun to slip, sometimes recalls in vivid detail a winter from sixty years ago, and forgets the meal she ate this morning.',
            ipa: '/maɪ ˈɡrænmʌðə, huːz əʊn ˈmeməri həz bɪˈɡʌn tuː slɪp, ˈsʌmtaɪmz rɪˈkɔːlz ɪn ˈvɪvɪd ˈdiːteɪl ə ˈwɪntə frɒm ˈsɪksti jɪəz əˈɡəʊ, ænd fəˈɡets ðə miːl ʃiː eɪt ðɪs ˈmɔːnɪŋ/',
            cn: '祖母——她自己的记忆已开始滑动——有时能清晰记起六十年前的某个冬天,却忘了今早吃过什么。',
          },
          {
            en: 'I used to find that strange; now I think it is the calendar of memory ranking moments by weight, not by date.',
            ipa: '/aɪ ˈjuːst tuː faɪnd ðæt streɪndʒ; naʊ aɪ θɪŋk ɪt ɪz ðə ˈkælɪndə əv ˈmeməri ˈræŋkɪŋ ˈməʊmənts baɪ weɪt, nɒt baɪ deɪt/',
            cn: '我从前觉得奇怪;现在我认为,那是记忆的日历——它按「分量」给时刻排序,而不是按日期。',
          },
          {
            en: 'What anchors a memory, I suspect, is not the event itself, but the feeling that ran underneath it.',
            ipa: '/wɒt ˈæŋkəz ə ˈmeməri, aɪ səˈspekt, ɪz nɒt ði ɪˈvent ɪtˈself, bʌt ðə ˈfiːlɪŋ ðæt ræn ˌʌndəˈniːθ ɪt/',
            cn: '我猜,真正把一段记忆固定下来的,不是事件本身,而是它底下流动的那种感受。',
          },
          {
            en: 'A boring afternoon in which something quietly broke can outlast a holiday in which everything looked perfect.',
            ipa: '/ə ˈbɔːrɪŋ ˌɑːftəˈnuːn ɪn wɪtʃ ˈsʌmθɪŋ ˈkwaɪətli brəʊk kæn ˌaʊtˈlɑːst ə ˈhɒlədeɪ ɪn wɪtʃ ˈevriθɪŋ lʊkt ˈpɜːfɪkt/',
            cn: '一个无聊却悄悄碎掉了什么的下午,可以比一个看起来完美的假期更长久。',
          },
          {
            en: 'And so I have stopped scolding myself for forgetting dates, names, and dinners; I have started thanking memory for keeping the parts that mattered to me without asking my permission.',
            ipa: '/ænd səʊ aɪ həv stɒpt ˈskəʊldɪŋ maɪˈself fɔː fəˈɡetɪŋ deɪts, neɪmz, ænd ˈdɪnəz; aɪ həv ˈstɑːtɪd ˈθæŋkɪŋ ˈmeməri fɔː ˈkiːpɪŋ ðə pɑːts ðæt ˈmætəd tuː miː wɪˈðaʊt ˈɑːskɪŋ maɪ pəˈmɪʃən/',
            cn: '于是我不再责备自己忘了日期、名字、饭菜;我开始感谢记忆——它替我留住那些对我重要的部分,从来没问过我的许可。',
          },
          {
            en: 'It is, in the end, a stranger calendar than the one I write in, but probably the more honest one.',
            ipa: '/ɪt ɪz, ɪn ði end, ə ˈstreɪndʒə ˈkælɪndə ðæn ðə wʌn aɪ raɪt ɪn, bʌt ˈprɒbəbli ðə mɔːr ˈɒnɪst wʌn/',
            cn: '说到底,这是一本比我手写那本更陌生的日历;却很可能是更诚实的那本。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'The Smell That Brought It Back', cn: '把回忆带回的气味' },
        sentences: [
          {
            en: 'Last spring, I walked past a bakery and a single smell — warm sugar and burnt edges — pulled me, without warning, into a kitchen I had forgotten.',
            ipa: '/lɑːst sprɪŋ, aɪ wɔːkt pɑːst ə ˈbeɪkəri ænd ə ˈsɪŋɡl̩ smel — wɔːm ˈʃʊɡə ænd bɜːnt ˈedʒɪz — pʊld miː, wɪˈðaʊt ˈwɔːnɪŋ, ˈɪntuː ə ˈkɪtʃɪn aɪ həd fəˈɡɒtən/',
            cn: '去年春天,我走过一家面包店,一种气味——温热的糖与轻微的焦边——毫无预兆地把我拉回了一间我早已忘掉的厨房。',
          },
          {
            en: 'It was my grandmother\'s kitchen, on a winter morning when I was six.',
            ipa: '/ɪt wɒz maɪ ˈɡrænmʌðəz ˈkɪtʃɪn, ɒn ə ˈwɪntə ˈmɔːnɪŋ wen aɪ wɒz sɪks/',
            cn: '那是祖母的厨房——在我六岁那年的一个冬天清晨。',
          },
          {
            en: 'I had not thought about that morning in over ten years, and yet for thirty seconds I was inside it again, complete.',
            ipa: '/aɪ həd nɒt θɔːt əˈbaʊt ðæt ˈmɔːnɪŋ ɪn ˈəʊvə ten jɪəz, ænd jet fɔː ˈθɜːti ˈsekəndz aɪ wɒz ɪnˈsaɪd ɪt əˈɡen, kəmˈpliːt/',
            cn: '我已超过十年不曾想起那个早晨,却仍在三十秒里完整地回到了它的里面。',
          },
          {
            en: 'Smell, more than sight or sound, seems to have a private door into older memory.',
            ipa: '/smel, mɔː ðæn saɪt ɔː saʊnd, siːmz tuː həv ə ˈpraɪvət dɔːr ˈɪntuː ˈəʊldə ˈmeməri/',
            cn: '比起视觉或声音,气味似乎拥有一扇通往更深记忆的私门。',
          },
          {
            en: 'Scientists call it olfactory memory; my grandmother would have called it the soul recognising itself.',
            ipa: '/ˈsaɪəntɪsts kɔːl ɪt ɒlˈfæktəri ˈmeməri; maɪ ˈɡrænmʌðə wʊd həv kɔːld ɪt ðə səʊl ˌrekəɡˈnaɪzɪŋ ɪtˈself/',
            cn: '科学家称之为「嗅觉记忆」;祖母大概会称它为「灵魂在认出自己」。',
          },
          {
            en: 'Either way, I stood on the street for a moment, smiling at no one, glad that something so small had remembered me back.',
            ipa: '/ˈaɪðə weɪ, aɪ stʊd ɒn ðə striːt fɔː ə ˈməʊmənt, ˈsmaɪlɪŋ æt nəʊ wʌn, ɡlæd ðæt ˈsʌmθɪŋ səʊ smɔːl həd rɪˈmembəd miː bæk/',
            cn: '无论哪种说法,我都在街上站了片刻——对着空气微笑,庆幸有这么微小的东西,反过来记得我。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Mia and her mother sit by the window, sorting through old family photographs.',
        cn: 'Mia 和妈妈坐在窗边,翻看一些旧家庭照片。',
      },
      lines: [
        { speaker: 'Mom', en: "I cannot remember which year this was. Was it before or after we moved?", ipa: '/aɪ ˈkænɒt rɪˈmembə wɪtʃ jɪə ðɪs wɒz. wɒz ɪt bɪˈfɔːr ɔːr ˈɑːftə wiː muːvd/', cn: '我记不清这是哪一年了。是搬家之前还是之后?' },
        { speaker: 'Mia', en: "It does not really matter, does it? Look at your face there — that is the year you were happy in a quiet way.", ipa: '/ɪt dʌz nɒt ˈrɪəli ˈmætə, dʌz ɪt? lʊk æt jɔː feɪs ðeə — ðæt ɪz ðə jɪə juː wɜː ˈhæpi ɪn ə ˈkwaɪət weɪ/', cn: '其实没那么重要,对吧?看你那时的脸——那是你以一种安静的方式开心着的一年。' },
        { speaker: 'Mom', en: "How do you know?", ipa: '/haʊ duː juː nəʊ/', cn: '你怎么知道?' },
        { speaker: 'Mia', en: "Memory leaves marks on faces. You cannot fake the feeling that ran under it.", ipa: '/ˈmeməri liːvz mɑːks ɒn ˈfeɪsɪz. juː ˈkænɒt feɪk ðə ˈfiːlɪŋ ðæt ræn ˈʌndə ɪt/', cn: '记忆会在脸上留下痕迹。你伪装不了底下流过的那种感受。' },
        { speaker: 'Mom', en: "When did my daughter become the philosopher of the family?", ipa: '/wen dɪd maɪ ˈdɔːtə bɪˈkʌm ðə fɪˈlɒsəfə əv ðə ˈfæmɪli/', cn: '我女儿什么时候变成家里的哲学家了?' },
        { speaker: 'Mia', en: "Some afternoon you do not remember. That is exactly the point.", ipa: '/sʌm ˌɑːftəˈnuːn juː duː nɒt rɪˈmembə. ðæt ɪz ɪɡˈzæktli ðə pɔɪnt/', cn: '在你不记得的某个下午——这正是问题的关键。' },
      ],
    },
    questions: [
      {
        q: { en: 'According to the narrator, how does the calendar of memory rank moments?', ipa: '/əˈkɔːdɪŋ tuː ðə ˈnæreɪtə, haʊ dʌz ðə ˈkælɪndə əv ˈmeməri ræŋk ˈməʊmənts/', cn: '叙述者认为,记忆的日历是按什么排序的?' },
        a: { en: "It ranks them by emotional weight, not by date.", ipa: '/ɪt ræŋks ðem baɪ ɪˈməʊʃənl̩ weɪt, nɒt baɪ deɪt/', cn: '按情感的分量,而不是日期。' },
      },
      {
        q: { en: 'What does the narrator now thank her memory for?', ipa: '/wɒt dʌz ðə ˈnæreɪtə naʊ θæŋk hɜː ˈmeməri fɔː/', cn: '叙述者现在为何感谢自己的记忆?' },
        a: { en: "For keeping the parts that mattered to her without asking her permission.", ipa: '/fɔː ˈkiːpɪŋ ðə pɑːts ðæt ˈmætəd tuː hɜː wɪˈðaʊt ˈɑːskɪŋ hɜː pəˈmɪʃən/', cn: '感谢它替自己留住了重要的部分,从未征求她的许可。' },
      },
      {
        q: { en: 'Why does smell have a special role in memory, according to the companion piece?', ipa: '/waɪ dʌz smel həv ə ˈspeʃəl rəʊl ɪn ˈmeməri, əˈkɔːdɪŋ tuː ðə kəmˈpænjən piːs/', cn: '配篇为什么说气味在记忆中有特殊作用?' },
        a: { en: "Because it seems to have a private door into older memory, more direct than sight or sound.", ipa: '/bɪˈkɒz ɪt siːmz tuː həv ə ˈpraɪvət dɔːr ˈɪntuː ˈəʊldə ˈmeməri, mɔː dɪˈrekt ðæn saɪt ɔː saʊnd/', cn: '因为它似乎有一扇通往更深记忆的私门,比视觉与听觉都更直接。' },
      },
      {
        q: { en: 'In the dialogue, why does Mia say her mother cannot fake her expression?', ipa: '/ɪn ðə ˈdaɪəlɒɡ, waɪ dʌz ˈmɪə seɪ hɜː ˈmʌðə ˈkænɒt feɪk hɜːr ɪkˈspreʃən/', cn: '在对话中,Mia 为何说妈妈无法伪装那个表情?' },
        a: { en: "Because real feeling leaves marks on faces, and that mark cannot be faked.", ipa: '/bɪˈkɒz rɪəl ˈfiːlɪŋ liːvz mɑːks ɒn ˈfeɪsɪz, ænd ðæt mɑːk ˈkænɒt biː feɪkt/', cn: '因为真实感受会在脸上留下痕迹,而那种痕迹无法伪造。' },
      },
    ],
    vocabulary: [
      { text: 'recollection', ipa: '/ˌrekəˈlekʃən/', syllables: ['rec', 'ol', 'lec', 'tion'], pos: 'noun', meaning: '回忆;回想起的事', cefr: 'B2' },
      { text: 'fade', ipa: '/feɪd/', syllables: ['fade'], pos: 'verb', meaning: '褪色;减弱', cefr: 'B1' },
      { text: 'anchor', ipa: '/ˈæŋkə/', syllables: ['an', 'chor'], pos: 'verb', meaning: '把...固定下来;锚定', cefr: 'B2' },
      { text: 'calendar', ipa: '/ˈkælɪndə/', syllables: ['cal', 'en', 'dar'], pos: 'noun', meaning: '日历', cefr: 'A2' },
      { text: 'sharpness', ipa: '/ˈʃɑːpnəs/', syllables: ['sharp', 'ness'], pos: 'noun', meaning: '锐利;清晰', cefr: 'B2' },
      { text: 'soften', ipa: '/ˈsɒfən/', syllables: ['sof', 'ten'], pos: 'verb', meaning: '软化;变柔', cefr: 'B2' },
      { text: 'rank', ipa: '/ræŋk/', syllables: ['rank'], pos: 'verb', meaning: '排序;分等级', cefr: 'B2' },
      { text: 'weight', ipa: '/weɪt/', syllables: ['weight'], pos: 'noun', meaning: '分量;重要性', cefr: 'B1' },
      { text: 'underneath', ipa: '/ˌʌndəˈniːθ/', syllables: ['un', 'der', 'neath'], pos: 'preposition', meaning: '在...下面', cefr: 'B1' },
      { text: 'outlast', ipa: '/ˌaʊtˈlɑːst/', syllables: ['out', 'last'], pos: 'verb', meaning: '比...更持久', cefr: 'B2' },
      { text: 'scold', ipa: '/skəʊld/', syllables: ['scold'], pos: 'verb', meaning: '责备;训斥', cefr: 'B2' },
      { text: 'permission', ipa: '/pəˈmɪʃən/', syllables: ['per', 'mis', 'sion'], pos: 'noun', meaning: '许可;允许', cefr: 'B1' },
      { text: 'honest', ipa: '/ˈɒnɪst/', syllables: ['hon', 'est'], pos: 'adjective', meaning: '诚实的', cefr: 'A2' },
      { text: 'bakery', ipa: '/ˈbeɪkəri/', syllables: ['bak', 'er', 'y'], pos: 'noun', meaning: '面包店', cefr: 'A2' },
      { text: 'olfactory', ipa: '/ɒlˈfæktəri/', syllables: ['ol', 'fac', 'to', 'ry'], pos: 'adjective', meaning: '嗅觉的', cefr: 'B2' },
      { text: 'recognise', ipa: '/ˈrekəɡnaɪz/', syllables: ['rec', 'og', 'nise'], pos: 'verb', meaning: '认出;识别', cefr: 'B1' },
      { text: 'soul', ipa: '/səʊl/', syllables: ['soul'], pos: 'noun', meaning: '灵魂', cefr: 'B1' },
      { text: 'philosopher', ipa: '/fɪˈlɒsəfə/', syllables: ['phi', 'los', 'o', 'pher'], pos: 'noun', meaning: '哲学家', cefr: 'B2' },
      { text: 'mark', ipa: '/mɑːk/', syllables: ['mark'], pos: 'noun', meaning: '痕迹;标记', cefr: 'A2' },
      { text: 'fake', ipa: '/feɪk/', syllables: ['fake'], pos: 'verb', meaning: '伪造;假装', cefr: 'B2' },
      { text: 'ordinary', ipa: '/ˈɔːdɪnəri/', syllables: ['or', 'di', 'na', 'ry'], pos: 'adjective', meaning: '平常的;普通的', cefr: 'B1' },
      { text: 'outweigh', ipa: '/ˌaʊtˈweɪ/', syllables: ['out', 'weigh'], pos: 'verb', meaning: '比...更重要', cefr: 'B2' },
      { text: 'slip', ipa: '/slɪp/', syllables: ['slip'], pos: 'verb', meaning: '滑落;退化', cefr: 'B1' },
      { text: 'in vivid detail', ipa: '/ɪn ˈvɪvɪd ˈdiːteɪl/', pos: 'phrase', meaning: '生动具体地;细致入微地', cefr: 'B2' },
      { text: 'without warning', ipa: '/wɪˈðaʊt ˈwɔːnɪŋ/', pos: 'phrase', meaning: '毫无预兆地', cefr: 'B2' },
      { text: 'in the end', ipa: '/ɪn ði end/', pos: 'phrase', meaning: '最终;到头来', cefr: 'B1' },
      { text: 'leave marks on', ipa: '/liːv mɑːks ɒn/', pos: 'phrase', meaning: '在...上留下痕迹', cefr: 'B2' },
    ],
    grammar: [
      {
        pattern: 'Abstract Noun + that/which/whose-clause',
        name: '抽象名词后接关系从句',
        explain: '在 B2 写作中,常以抽象名词(memory, silence, courage 等)作为主语或宾语,后接关系从句加以限定或描述。这种结构能让句子从「具体动作」进入「概念思辨」,适合反思性散文。注意:限定性 / 非限定性的逗号差别,whose 用于人或物的所属。',
        examples: [
          { en: 'Memory keeps a calendar that does not match the one on the wall.', cn: '记忆有一本日历,它与墙上那本并不重合。' },
          { en: 'There are recollections that fade slowly, and others that arrive sharp.', cn: '有些回忆缓慢褪色,另一些则锐利地抵达。' },
          { en: 'My grandmother, whose memory has begun to slip, recalls a winter from sixty years ago.', cn: '祖母的记忆已开始滑动,却能记起六十年前的某个冬天。' },
        ],
      },
      {
        pattern: 'in which + clause',
        name: '"in which" 引导的关系从句(替代 where / when)',
        explain: '"in which" 用作介词+关系代词,在书面语中代替 where(地点) / when(时间) / on which 等。它常出现在抽象语境中:in which something happened / in which everything looked perfect。比 where 更正式,语义更精准。',
        examples: [
          { en: 'A boring afternoon in which something quietly broke.', cn: '某个无聊但悄悄碎掉了什么的下午。' },
          { en: 'A holiday in which everything looked perfect.', cn: '一个看起来一切都完美的假期。' },
        ],
      },
      {
        pattern: 'It is X that / It is X who (cleft sentence)',
        name: '强调句(分裂句)',
        explain: '用 "It is/was ... that/who ..." 把句中的某一成分提到强调位置,常见于反思与议论。被强调的可以是名词、状语,甚至完整的从句。读起来更具节奏感与正式感。',
        examples: [
          { en: 'It is, in the end, a stranger calendar than the one I write in.', cn: '说到底,这是一本比我手写那本更陌生的日历。' },
          { en: 'It was the feeling underneath, not the event itself, that anchored the memory.', cn: '正是底下流动的感受,而非事件本身,把记忆固定下来。' },
        ],
      },
      {
        pattern: 'used to + V vs. would + V (past habit)',
        name: '"used to" 与 "would" 表过去习惯的区别',
        explain: '"used to" 表过去发生过、现在已不再的状态或习惯,可接动作动词与状态动词;"would" 仅用于过去重复的动作,不能接状态动词(不能说 *I would be a child*)。"used to" 强调对比 now 与 then,"would" 强调画面与重现。',
        examples: [
          { en: 'I used to find that strange.', cn: '我从前觉得奇怪。' },
          { en: 'My grandmother would bake every Sunday morning.', cn: '祖母从前每个周日早晨都会烤面包。' },
        ],
      },
      {
        pattern: 'something/nothing/anything + V-ing/relative clause',
        name: '不定代词的后置修饰',
        explain: '不定代词(something / nothing / anything / someone)后可由现在分词、过去分词或关系从句修饰,使描写更紧凑灵活,常用于文学化表达。',
        examples: [
          { en: 'Something so small had remembered me back.', cn: '一个如此微小的东西,反过来记得我。' },
          { en: 'Anything left unsaid begins to weigh more.', cn: '任何被留下未说出口的话,会变得越来越沉。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 46 — The Promise of Tomorrow
  // ========================================================
  {
    id: 46,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'The Promise of Tomorrow',
      cn: '明天的承诺',
      slug: 'the-promise-of-tomorrow',
    },
    goals: [
      '能用 future perfect 与 future continuous 描述对未来的设想',
      '能区分「to-do 式」与「to-become 式」的未来表述',
      '能写一段关于「明年的自己」的展望文字',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Promise of Tomorrow', cn: '明天的承诺' },
        sentences: [
          {
            en: 'By this time next year, I will have finished a stage of school I have spent half a decade preparing for.',
            ipa: '/baɪ ðɪs taɪm nekst jɪə, aɪ wɪl həv ˈfɪnɪʃt ə steɪdʒ əv skuːl aɪ həv spent hɑːf ə ˈdekeɪd prɪˈpeərɪŋ fɔː/',
            cn: '到明年此时,我将完成一段我花了半个十年来准备的学业。',
          },
          {
            en: 'And by then, I imagine, I will be carrying questions I do not yet know how to ask.',
            ipa: '/ænd baɪ ðen, aɪ ɪˈmædʒɪn, aɪ wɪl biː ˈkæriɪŋ ˈkwestʃənz aɪ duː nɒt jet nəʊ haʊ tuː ɑːsk/',
            cn: '到那时,我猜,我也会带着一些此刻还不知如何提问的问题。',
          },
          {
            en: 'The future, when I was younger, looked like a single shining door at the end of a long hallway.',
            ipa: '/ðə ˈfjuːtʃə, wen aɪ wɒz ˈjʌŋɡə, lʊkt laɪk ə ˈsɪŋɡl̩ ˈʃaɪnɪŋ dɔː æt ði end əv ə lɒŋ ˈhɔːlweɪ/',
            cn: '小的时候,我把未来想成长长走廊尽头的一扇闪亮的门。',
          },
          {
            en: 'Now it looks more like a series of small doorways, each opening only after the previous one closes.',
            ipa: '/naʊ ɪt lʊks mɔː laɪk ə ˈsɪəriːz əv smɔːl ˈdɔːweɪz, iːtʃ ˈəʊpənɪŋ ˈəʊnli ˈɑːftə ðə ˈpriːviəs wʌn ˈkləʊzɪz/',
            cn: '现在它在我眼里更像一连串小小的门——每一扇,都要在前一扇关上之后,才会打开。',
          },
          {
            en: 'I will probably be revising notes at midnight more times than I would like to admit, while telling myself this is the last cycle.',
            ipa: '/aɪ wɪl ˈprɒbəbli biː rɪˈvaɪzɪŋ nəʊts æt ˈmɪdnaɪt mɔː taɪmz ðæn aɪ wʊd laɪk tuː ədˈmɪt, waɪl ˈtelɪŋ maɪˈself ðɪs ɪz ðə lɑːst ˈsaɪkl̩/',
            cn: '我大概会在半夜复习笔记,次数多过自己愿意承认的;而每一次,我都在告诉自己:这是最后一轮。',
          },
          {
            en: 'And yet, somewhere between the late nights, I will have accumulated a different kind of strength — the kind that does not come from talent but from showing up.',
            ipa: '/ænd jet, ˈsʌmweə bɪˈtwiːn ðə leɪt naɪts, aɪ wɪl həv əˈkjuːmjʊleɪtɪd ə ˈdɪfrənt kaɪnd əv streŋθ — ðə kaɪnd ðæt dʌz nɒt kʌm frɒm ˈtælənt bʌt frɒm ˈʃəʊɪŋ ʌp/',
            cn: '可是在那些深夜之间,我也会积累起另一种力量——不是来自天赋,而是来自「人到了」。',
          },
          {
            en: "Tomorrow, in that sense, is not a single day; it is the patient stacking of today and today and today.",
            ipa: '/təˈmɒrəʊ, ɪn ðæt sens, ɪz nɒt ə ˈsɪŋɡl̩ deɪ; ɪt ɪz ðə ˈpeɪʃənt ˈstækɪŋ əv təˈdeɪ ænd təˈdeɪ ænd təˈdeɪ/',
            cn: '从这个意义上说,明天不是某一天;它是今天与今天与今天的耐心叠加。',
          },
          {
            en: 'I am not promising my future self brilliance; I am promising her presence, attention, and a willingness to keep walking when the door is harder to find.',
            ipa: '/aɪ æm nɒt ˈprɒmɪsɪŋ maɪ ˈfjuːtʃə self ˈbrɪliəns; aɪ æm ˈprɒmɪsɪŋ hɜː ˈprezəns, əˈtenʃən, ænd ə ˈwɪlɪŋnəs tuː kiːp ˈwɔːkɪŋ wen ðə dɔːr ɪz ˈhɑːdə tuː faɪnd/',
            cn: '我不会向未来的自己许诺才华;我向她许诺的是:在场、专注,以及在门更难找时仍愿意继续走的耐心。',
          },
          {
            en: 'That, I think, is the only kind of promise about tomorrow that today can actually keep.',
            ipa: '/ðæt, aɪ θɪŋk, ɪz ði ˈəʊnli kaɪnd əv ˈprɒmɪs əˈbaʊt təˈmɒrəʊ ðæt təˈdeɪ kæn ˈæktʃʊəli kiːp/',
            cn: '我想,这是「今天」唯一真正能为「明天」守住的承诺。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Letter to Next Year', cn: '给明年的一封信' },
        sentences: [
          {
            en: 'Dear next year — I do not know your weather yet, but I am trying to prepare clothes for several kinds.',
            ipa: '/dɪə nekst jɪə — aɪ duː nɒt nəʊ jɔː ˈweðə jet, bʌt aɪ æm ˈtraɪɪŋ tuː prɪˈpeə kləʊðz fɔː ˈsevərəl kaɪndz/',
            cn: '亲爱的明年——我还不知道你的天气,但我正在为几种气候准备衣服。',
          },
          {
            en: 'I will probably arrive a little tired, with notes I have not finished and dreams I have only half-named.',
            ipa: '/aɪ wɪl ˈprɒbəbli əˈraɪv ə ˈlɪtl̩ ˈtaɪəd, wɪð nəʊts aɪ həv nɒt ˈfɪnɪʃt ænd driːmz aɪ həv ˈəʊnli hɑːf-neɪmd/',
            cn: '我大概会带着一点疲惫到达——笔记没写完,梦想也只起了一半的名字。',
          },
          {
            en: 'Please be patient with me on the days I forget who I said I would become.',
            ipa: '/pliːz biː ˈpeɪʃənt wɪð miː ɒn ðə deɪz aɪ fəˈɡet huː aɪ sed aɪ wʊd bɪˈkʌm/',
            cn: '在我忘了「我曾说要变成谁」的日子里,请对我多一些耐心。',
          },
          {
            en: 'I will try, in return, not to measure your worth by exam scores alone; you will be more than that, even if I forget.',
            ipa: '/aɪ wɪl traɪ, ɪn rɪˈtɜːn, nɒt tuː ˈmeʒə jɔː wɜːθ baɪ ɪɡˈzæm skɔːz əˈləʊn; juː wɪl biː mɔː ðæn ðæt, ˈiːvən ɪf aɪ fəˈɡet/',
            cn: '作为回报,我会努力不只用考分来衡量你的价值——你会大于那些数字,即便我曾经忘记。',
          },
          {
            en: 'If, by next spring, I am still here, still curious, still asking questions — that, by itself, will count as keeping a promise.',
            ipa: '/ɪf, baɪ nekst sprɪŋ, aɪ æm stɪl hɪə, stɪl ˈkjʊəriəs, stɪl ˈɑːskɪŋ ˈkwestʃənz — ðæt, baɪ ɪtˈself, wɪl kaʊnt æz ˈkiːpɪŋ ə ˈprɒmɪs/',
            cn: '如果到明年春天,我仍在这里、仍好奇、仍在提问——这本身,就算守住了一份承诺。',
          },
          {
            en: 'I will see you when I see you. Until then, I am building you, slowly, one ordinary day at a time.',
            ipa: '/aɪ wɪl siː juː wen aɪ siː juː. ənˈtɪl ðen, aɪ æm ˈbɪldɪŋ juː, ˈsləʊli, wʌn ˈɔːdɪnəri deɪ æt ə taɪm/',
            cn: '到见面时再见吧。在此之前,我正在慢慢地一天一天地把你建起来。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Mia and her friend Sophie talk on the way home about what next year might bring.',
        cn: 'Mia 和好友 Sophie 在回家的路上,谈起明年可能会带来什么。',
      },
      lines: [
        { speaker: 'Sophie', en: "Where do you think you will be this time next year?", ipa: '/weə duː juː θɪŋk juː wɪl biː ðɪs taɪm nekst jɪə/', cn: '你觉得明年这个时候,你会在哪里?' },
        { speaker: 'Mia', en: "Probably still studying, but hopefully studying things I have actually chosen.", ipa: '/ˈprɒbəbli stɪl ˈstʌdiɪŋ, bʌt ˈhəʊpfʊli ˈstʌdiɪŋ θɪŋz aɪ həv ˈæktʃʊəli ˈtʃəʊzən/', cn: '应该还在学习,只是希望那些是我自己选的东西。' },
        { speaker: 'Sophie', en: "Do you think we will have changed by then?", ipa: '/duː juː θɪŋk wiː wɪl həv tʃeɪndʒd baɪ ðen/', cn: '你觉得到那时,我们会变了吗?' },
        { speaker: 'Mia', en: "We will have changed in ways we cannot guess yet. That is the part I keep trying to make peace with.", ipa: '/wiː wɪl həv tʃeɪndʒd ɪn weɪz wiː ˈkænɒt ɡes jet. ðæt ɪz ðə pɑːt aɪ kiːp ˈtraɪɪŋ tuː meɪk piːs wɪð/', cn: '我们会以我们现在猜不到的方式变。这正是我一直试着接受的部分。' },
        { speaker: 'Sophie', en: "It scares me a little.", ipa: '/ɪt skeəz miː ə ˈlɪtl̩/', cn: '这让我有点害怕。' },
        { speaker: 'Mia', en: "Me too. But I would rather change toward something than stay the same out of fear.", ipa: '/miː tuː. bʌt aɪ wʊd ˈrɑːðə tʃeɪndʒ təˈwɔːdz ˈsʌmθɪŋ ðæn steɪ ðə seɪm aʊt əv fɪə/', cn: '我也是。但我宁可朝着某个方向去变,也不愿因为害怕就保持不变。' },
      ],
    },
    questions: [
      {
        q: { en: 'How does the narrator describe her current view of the future?', ipa: '/haʊ dʌz ðə ˈnæreɪtə dɪˈskraɪb hɜː ˈkʌrənt vjuː əv ðə ˈfjuːtʃə/', cn: '叙述者如何描述她现在对未来的看法?' },
        a: { en: "Not as one shining door at the end of a hallway, but as a series of small doors that open one after another.", ipa: '/nɒt æz wʌn ˈʃaɪnɪŋ dɔːr æt ði end əv ə ˈhɔːlweɪ, bʌt æz ə ˈsɪəriːz əv smɔːl dɔːz ðæt ˈəʊpən wʌn ˈɑːftər əˈnʌðə/', cn: '不再像走廊尽头的一扇大门,而是一连串小门,逐一打开。' },
      },
      {
        q: { en: 'What kind of strength does the narrator believe she will accumulate?', ipa: '/wɒt kaɪnd əv streŋθ dʌz ðə ˈnæreɪtə bɪˈliːv ʃiː wɪl əˈkjuːmjʊleɪt/', cn: '叙述者相信她会积累哪种力量?' },
        a: { en: "Strength that comes from showing up consistently, not from talent.", ipa: '/streŋθ ðæt kʌmz frɒm ˈʃəʊɪŋ ʌp kənˈsɪstəntli, nɒt frɒm ˈtælənt/', cn: '一种来自「持续到场」而非天赋的力量。' },
      },
      {
        q: { en: 'In the letter, what counts as keeping a promise?', ipa: '/ɪn ðə ˈletə, wɒt kaʊnts æz ˈkiːpɪŋ ə ˈprɒmɪs/', cn: '在信中,什么算是守住一份承诺?' },
        a: { en: "Still being here, still curious, and still asking questions by next spring.", ipa: '/stɪl ˈbiːɪŋ hɪə, stɪl ˈkjʊəriəs, ænd stɪl ˈɑːskɪŋ ˈkwestʃənz baɪ nekst sprɪŋ/', cn: '到明年春天仍在场、仍保持好奇、仍在提问。' },
      },
      {
        q: { en: 'Identify a sentence using the future perfect and a sentence using the future continuous.', ipa: '/aɪˈdentɪfaɪ ə ˈsentəns ˈjuːzɪŋ ðə ˈfjuːtʃə ˈpɜːfɪkt ænd ə ˈsentəns ˈjuːzɪŋ ðə ˈfjuːtʃə kənˈtɪnjuəs/', cn: '找出一句使用 future perfect 的句子和一句使用 future continuous 的句子。' },
        a: { en: 'Future perfect: "By this time next year, I will have finished a stage of school." Future continuous: "I will probably be revising notes at midnight."', ipa: '/ˈfjuːtʃə ˈpɜːfɪkt: baɪ ðɪs taɪm nekst jɪə, aɪ wɪl həv ˈfɪnɪʃt ə steɪdʒ əv skuːl. ˈfjuːtʃə kənˈtɪnjuəs: aɪ wɪl ˈprɒbəbli biː rɪˈvaɪzɪŋ nəʊts æt ˈmɪdnaɪt/', cn: 'future perfect:「By this time next year, I will have finished...」;future continuous:「I will probably be revising notes at midnight.」' },
      },
    ],
    vocabulary: [
      { text: 'resolve', ipa: '/rɪˈzɒlv/', syllables: ['re', 'solve'], pos: 'noun', meaning: '决心', cefr: 'B2' },
      { text: 'accumulate', ipa: '/əˈkjuːmjʊleɪt/', syllables: ['ac', 'cu', 'mu', 'late'], pos: 'verb', meaning: '积累', cefr: 'B2' },
      { text: 'prospect', ipa: '/ˈprɒspekt/', syllables: ['pros', 'pect'], pos: 'noun', meaning: '前景;前途', cefr: 'B2' },
      { text: 'hallway', ipa: '/ˈhɔːlweɪ/', syllables: ['hall', 'way'], pos: 'noun', meaning: '走廊', cefr: 'B1' },
      { text: 'doorway', ipa: '/ˈdɔːweɪ/', syllables: ['door', 'way'], pos: 'noun', meaning: '门口;门道', cefr: 'B1' },
      { text: 'previous', ipa: '/ˈpriːviəs/', syllables: ['pre', 'vi', 'ous'], pos: 'adjective', meaning: '先前的', cefr: 'B1' },
      { text: 'cycle', ipa: '/ˈsaɪkl̩/', syllables: ['cy', 'cle'], pos: 'noun', meaning: '周期;循环', cefr: 'B1' },
      { text: 'talent', ipa: '/ˈtælənt/', syllables: ['tal', 'ent'], pos: 'noun', meaning: '天赋', cefr: 'B1' },
      { text: 'patient', ipa: '/ˈpeɪʃənt/', syllables: ['pa', 'tient'], pos: 'adjective', meaning: '耐心的', cefr: 'B1' },
      { text: 'stack', ipa: '/stæk/', syllables: ['stack'], pos: 'verb', meaning: '叠加;堆放', cefr: 'B2' },
      { text: 'brilliance', ipa: '/ˈbrɪliəns/', syllables: ['bril', 'liance'], pos: 'noun', meaning: '才华;辉煌', cefr: 'B2' },
      { text: 'presence', ipa: '/ˈprezəns/', syllables: ['pres', 'ence'], pos: 'noun', meaning: '在场;存在', cefr: 'B2' },
      { text: 'willingness', ipa: '/ˈwɪlɪŋnəs/', syllables: ['will', 'ing', 'ness'], pos: 'noun', meaning: '愿意;意愿', cefr: 'B2' },
      { text: 'midnight', ipa: '/ˈmɪdnaɪt/', syllables: ['mid', 'night'], pos: 'noun', meaning: '午夜', cefr: 'A2' },
      { text: 'revise', ipa: '/rɪˈvaɪz/', syllables: ['re', 'vise'], pos: 'verb', meaning: '复习;修订', cefr: 'B1' },
      { text: 'stage', ipa: '/steɪdʒ/', syllables: ['stage'], pos: 'noun', meaning: '阶段', cefr: 'B1' },
      { text: 'decade', ipa: '/ˈdekeɪd/', syllables: ['de', 'cade'], pos: 'noun', meaning: '十年', cefr: 'B1' },
      { text: 'curious', ipa: '/ˈkjʊəriəs/', syllables: ['cu', 'ri', 'ous'], pos: 'adjective', meaning: '好奇的', cefr: 'B1' },
      { text: 'guess', ipa: '/ɡes/', syllables: ['guess'], pos: 'verb', meaning: '猜测', cefr: 'A2' },
      { text: 'scare', ipa: '/skeə/', syllables: ['scare'], pos: 'verb', meaning: '使害怕', cefr: 'B1' },
      { text: 'shine', ipa: '/ʃaɪn/', syllables: ['shine'], pos: 'verb', meaning: '发光', cefr: 'A2' },
      { text: 'show up', ipa: '/ʃəʊ ʌp/', pos: 'phrase', meaning: '出现;到场', cefr: 'B1' },
      { text: 'count as', ipa: '/kaʊnt æz/', pos: 'phrase', meaning: '算作;视为', cefr: 'B2' },
      { text: 'in return', ipa: '/ɪn rɪˈtɜːn/', pos: 'phrase', meaning: '作为回报', cefr: 'B1' },
      { text: 'one ... at a time', ipa: '/wʌn ... æt ə taɪm/', pos: 'phrase', meaning: '一次一个地', cefr: 'B1' },
      { text: 'build up', ipa: '/bɪld ʌp/', pos: 'phrase', meaning: '逐渐建立起', cefr: 'B1' },
    ],
    grammar: [
      {
        pattern: 'By + future time, S + will have + V-ed (future perfect)',
        name: '将来完成时',
        explain: '"will have + 过去分词" 用于谈论某个未来时点之前已完成的动作或状态。常与 "by + 时间" 或 "by the time + clause" 搭配。语义上,它把「未来」与「完成」叠合,构造一种回望式的预期。',
        examples: [
          { en: 'By this time next year, I will have finished a stage of school.', cn: '到明年此时,我将完成一段学业。' },
          { en: 'We will have changed in ways we cannot guess yet.', cn: '到时候,我们会以现在猜不到的方式变。' },
        ],
      },
      {
        pattern: 'S + will be + V-ing (future continuous)',
        name: '将来进行时',
        explain: '"will be + V-ing" 用来描述未来某时正在进行的动作或将来的常态、画面感。它强调动作的持续性,与 "will + V"(单一事件)区分。常用于猜测未来的日常场景。',
        examples: [
          { en: 'I will probably be revising notes at midnight.', cn: '我大概会在半夜复习笔记。' },
          { en: 'This time tomorrow, she will be flying over the ocean.', cn: '明天此时,她会正飞越海洋。' },
        ],
      },
      {
        pattern: 'would rather + V (bare) + than + V',
        name: '"would rather...than..." 比较选择',
        explain: '表示「宁可...也不愿...」。两个动作均用动词原形,主语单一。比 "prefer to..." 更直接,语气主观,常用于表达个人意愿。',
        examples: [
          { en: 'I would rather change toward something than stay the same out of fear.', cn: '我宁可朝某个方向去变,也不愿因为害怕就保持不变。' },
          { en: 'She would rather walk than wait for the bus.', cn: '她宁可走路,也不愿等公车。' },
        ],
      },
      {
        pattern: 'somewhere between A and B',
        name: '"在 A 与 B 之间的某处" 介词短语',
        explain: '常用于隐喻或抽象表达,描述位置、感受或时间不在两端中的任何一端,而处于其间的某点。语气含蓄,适合反思性写作。',
        examples: [
          { en: 'Somewhere between the late nights, I will have accumulated strength.', cn: '在那些深夜之间的某处,我会积累起力量。' },
          { en: 'Her answer fell somewhere between honesty and politeness.', cn: '她的回答介于诚实与礼貌之间。' },
        ],
      },
      {
        pattern: 'until then / by then (anaphoric time reference)',
        name: '"until then / by then" 回指时间',
        explain: '"by then" 指「到那时为止」,常与 future perfect 搭配;"until then" 指「直到那时为止」,常用于持续动作。两者前文都需要先出现一个时间点;在反思性写作中能让句子之间形成时间链。',
        examples: [
          { en: 'Until then, I am building you, slowly.', cn: '在此之前,我正在慢慢把你建起来。' },
          { en: 'And by then, I will be carrying questions I do not yet know how to ask.', cn: '到那时,我会带着此刻还不知如何提问的问题。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 47 — Quiet Courage
  // ========================================================
  {
    id: 47,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'Quiet Courage',
      cn: '安静的勇气',
      slug: 'quiet-courage',
    },
    goals: [
      '能区分「响亮的勇气」与「安静的勇气」在语义和语境上的差别',
      '能用让步连词与细微对比写出有层次的论述',
      '能写一段以日常人物为题、表现内在勇气的段落',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Quiet Courage', cn: '安静的勇气' },
        sentences: [
          {
            en: 'Most stories about courage are loud — battles, speeches, applauded victories.',
            ipa: '/məʊst ˈstɔːriz əˈbaʊt ˈkʌrɪdʒ ɑː laʊd — ˈbætl̩z, ˈspiːtʃɪz, əˈplɔːdɪd ˈvɪktəriz/',
            cn: '关于勇气的故事,大多是响亮的——战役、演讲、被掌声拥抱的胜利。',
          },
          {
            en: 'Yet the courage I admire most has, in nearly every case, refused to be loud.',
            ipa: '/jet ðə ˈkʌrɪdʒ aɪ ədˈmaɪə məʊst hæz, ɪn ˈnɪəli ˈevri keɪs, rɪˈfjuːzd tuː biː laʊd/',
            cn: '然而,我最敬佩的那种勇气,几乎在每一个例子里,都拒绝高声。',
          },
          {
            en: 'It belongs to the classmate who quietly says, "I am not sure that is fair," when everyone else is laughing.',
            ipa: '/ɪt bɪˈlɒŋz tuː ðə ˈklɑːsmeɪt huː ˈkwaɪətli sez, aɪ æm nɒt ʃʊə ðæt ɪz feə, wen ˈevriwʌn els ɪz ˈlɑːfɪŋ/',
            cn: '它属于那位在所有人都在笑的时候,轻声说出「我不太觉得这是公平的」的同学。',
          },
          {
            en: 'It belongs to the parent who keeps showing up at hospital corridors without making the patient feel watched.',
            ipa: '/ɪt bɪˈlɒŋz tuː ðə ˈpeərənt huː kiːps ˈʃəʊɪŋ ʌp æt ˈhɒspɪtl̩ ˌkɒrɪˈdɔːz wɪˈðaʊt ˈmeɪkɪŋ ðə ˈpeɪʃənt fiːl wɒtʃt/',
            cn: '它属于那位反复出现在医院走廊、却不让病人感到被「盯着」的父母。',
          },
          {
            en: 'It belongs, also, to the small daily refusals: refusing to gossip, refusing to inflate a story, refusing to silence yourself when something matters.',
            ipa: '/ɪt bɪˈlɒŋz, ˈɔːlsəʊ, tuː ðə smɔːl ˈdeɪli rɪˈfjuːzəlz: rɪˈfjuːzɪŋ tuː ˈɡɒsɪp, rɪˈfjuːzɪŋ tuː ɪnˈfleɪt ə ˈstɔːri, rɪˈfjuːzɪŋ tuː ˈsaɪləns jɔːˈself wen ˈsʌmθɪŋ ˈmætəz/',
            cn: '它也属于那些日常的小拒绝:拒绝八卦,拒绝把故事说大,拒绝在重要的事情前让自己失声。',
          },
          {
            en: 'Quiet courage does not seek witnesses; in fact, it often performs better when no one is looking.',
            ipa: '/ˈkwaɪət ˈkʌrɪdʒ dʌz nɒt siːk ˈwɪtnəsɪz; ɪn fækt, ɪt ˈɒf(ə)n pəˈfɔːmz ˈbetə wen nəʊ wʌn ɪz ˈlʊkɪŋ/',
            cn: '安静的勇气并不寻找观众;事实上,它往往在没人看的时候完成得更好。',
          },
          {
            en: 'Although it earns no medals, it sustains the small architecture of our lives — the trust, the steadiness, the ordinary good behaviour we count on without naming it.',
            ipa: '/ɔːlˈðəʊ ɪt ɜːnz nəʊ ˈmedəlz, ɪt səsˈteɪnz ðə smɔːl ˈɑːkɪtektʃə əv ˈaʊə laɪvz — ðə trʌst, ðə ˈstedɪnəs, ði ˈɔːdɪnəri ɡʊd bɪˈheɪvjə wiː kaʊnt ɒn wɪˈðaʊt ˈneɪmɪŋ ɪt/',
            cn: '虽然它得不到任何勋章,它却支撑着我们生活的细微建筑——我们口中没有命名却日日依靠的信任、稳定和体面。',
          },
          {
            en: 'I have grown to suspect that loud courage, while real, is rarer than the quiet kind precisely because it is harder to mistake; quiet courage we miss every day, and only notice when it is, suddenly, no longer there.',
            ipa: '/aɪ həv ɡrəʊn tuː səˈspekt ðæt laʊd ˈkʌrɪdʒ, waɪl rɪəl, ɪz ˈreərə ðæn ðə ˈkwaɪət kaɪnd prɪˈsaɪsli bɪˈkɒz ɪt ɪz ˈhɑːdə tuː mɪˈsteɪk; ˈkwaɪət ˈkʌrɪdʒ wiː mɪs ˈevri deɪ, ænd ˈəʊnli ˈnəʊtɪs wen ɪt ɪz, ˈsʌdənli, nəʊ ˈlɒŋɡə ðeə/',
            cn: '我渐渐怀疑:响亮的勇气虽然真实,却比安静的勇气更稀有——恰因为响亮的不易看错;安静的我们每日都漏看,直到它忽然不在,我们才察觉。',
          },
          {
            en: 'In a world that rewards visibility, choosing to do the right thing without an audience may be the most modern form of bravery there is.',
            ipa: '/ɪn ə wɜːld ðæt rɪˈwɔːdz ˌvɪzəˈbɪləti, ˈtʃuːzɪŋ tuː duː ðə raɪt θɪŋ wɪˈðaʊt ən ˈɔːdiəns meɪ biː ðə məʊst ˈmɒdən fɔːm əv ˈbreɪvəri ðeə ɪz/',
            cn: '在一个奖励可见度的世界里,选择没有观众也去做对的事,也许就是当下最现代的一种勇敢。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'The Cleaner Who Said No', cn: '说「不」的那位清洁工' },
        sentences: [
          {
            en: 'The cleaner at our school is a woman in her late fifties; she speaks softly and never wastes a sentence.',
            ipa: '/ðə ˈkliːnə æt ˈaʊə skuːl ɪz ə ˈwʊmən ɪn hɜː leɪt ˈfɪftiz; ʃiː spiːks ˈsɒftli ænd ˈnevə ˈweɪsts ə ˈsentəns/',
            cn: '我们学校的清洁工是一位五十多岁的阿姨——她说话轻,从不浪费句子。',
          },
          {
            en: 'Last year a student tried to bribe her into hiding a broken window, and she refused, calmly, without raising her voice.',
            ipa: '/lɑːst jɪə ə ˈstjuːdənt traɪd tuː braɪb hɜːr ˈɪntuː ˈhaɪdɪŋ ə ˈbrəʊkən ˈwɪndəʊ, ænd ʃiː rɪˈfjuːzd, ˈkɑːmli, wɪˈðaʊt ˈreɪzɪŋ hɜː vɔɪs/',
            cn: '去年有一位学生想给她钱,让她替他瞒下一扇被打破的窗,她平静地拒绝了——没有抬高过声音。',
          },
          {
            en: 'She did not lecture him, nor did she make a scene.',
            ipa: '/ʃiː dɪd nɒt ˈlektʃə hɪm, nɔː dɪd ʃiː meɪk ə siːn/',
            cn: '她既没说教,也没把场面闹大。',
          },
          {
            en: 'She simply said, "If I keep this hidden, I will not be able to look at you the same way," and walked on with her cart.',
            ipa: '/ʃiː ˈsɪmpli sed, ɪf aɪ kiːp ðɪs ˈhɪdən, aɪ wɪl nɒt biː ˈeɪbl̩ tuː lʊk æt juː ðə seɪm weɪ, ænd wɔːkt ɒn wɪð hɜː kɑːt/',
            cn: '她只说了一句:「如果我替你瞒下这件事,我以后就没法用同样的眼光看你了」,然后推着她的清洁车走开。',
          },
          {
            en: 'I watched the student stand still for a full minute, more affected by her quiet refusal than by any teacher\'s scolding.',
            ipa: '/aɪ wɒtʃt ðə ˈstjuːdənt stænd stɪl fɔː ə fʊl ˈmɪnɪt, mɔːr əˈfektɪd baɪ hɜː ˈkwaɪət rɪˈfjuːzəl ðæn baɪ ˈeni ˈtiːtʃəz ˈskəʊldɪŋ/',
            cn: '我看着那位同学愣站了整整一分钟——他被她安静的拒绝触动得,比任何老师的训斥都更深。',
          },
          {
            en: 'I have not forgotten that scene, partly because nobody else seemed to remember it the next morning.',
            ipa: '/aɪ həv nɒt fəˈɡɒtən ðæt siːn, ˈpɑːtli bɪˈkɒz ˈnəʊbədi els siːmd tuː rɪˈmembər ɪt ðə nekst ˈmɔːnɪŋ/',
            cn: '我没有忘掉那一幕——一部分原因是,第二天早上似乎没有别人还记得这件事。',
          },
          {
            en: 'Some courage works that way: it leaves no headline, only a slow change in how someone walks home that night.',
            ipa: '/sʌm ˈkʌrɪdʒ wɜːks ðæt weɪ: ɪt liːvz nəʊ ˈhedlaɪn, ˈəʊnli ə sləʊ tʃeɪndʒ ɪn haʊ ˈsʌmwʌn wɔːks həʊm ðæt naɪt/',
            cn: '有些勇气就是这样工作的:它不留下头条,只让某个人那晚走回家的方式悄悄发生了改变。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Mia and her teacher Ms. Carter discuss what counts as bravery in everyday life.',
        cn: 'Mia 与 Carter 老师讨论日常生活中什么才算「勇敢」。',
      },
      lines: [
        { speaker: 'Ms. Carter', en: "What do you think bravery looks like at your age, Mia?", ipa: '/wɒt duː juː θɪŋk ˈbreɪvəri lʊks laɪk æt jɔːr eɪdʒ, ˈmɪə/', cn: '在你这个年纪,你觉得勇敢长什么样,Mia?' },
        { speaker: 'Mia', en: "Often it is just saying one honest sentence when everyone is waiting for you to say something easier.", ipa: '/ˈɒf(ə)n ɪt ɪz dʒʌst ˈseɪɪŋ wʌn ˈɒnɪst ˈsentəns wen ˈevriwʌn ɪz ˈweɪtɪŋ fɔː juː tuː seɪ ˈsʌmθɪŋ ˈiːziə/', cn: '它常常只是,在所有人都等你说更容易的话时,说出一句诚实的话。' },
        { speaker: 'Ms. Carter', en: "Although that does not feel dramatic, it is one of the hardest things humans do.", ipa: '/ɔːlˈðəʊ ðæt dʌz nɒt fiːl drəˈmætɪk, ɪt ɪz wʌn əv ðə ˈhɑːdɪst θɪŋz ˈhjuːmənz duː/', cn: '虽然它一点也不戏剧化,却是人类最难做到的事之一。' },
        { speaker: 'Mia', en: "Yes — and the cost is invisible, which makes it easier to skip.", ipa: '/jes — ænd ðə kɒst ɪz ɪnˈvɪzəbl̩, wɪtʃ ˈmeɪks ɪt ˈiːziə tuː skɪp/', cn: '是的——而它的代价是看不见的,所以才更容易被跳过。' },
        { speaker: 'Ms. Carter', en: "If only schools graded that kind of courage too.", ipa: '/ɪf ˈəʊnli skuːlz ˈɡreɪdɪd ðæt kaɪnd əv ˈkʌrɪdʒ tuː/', cn: '要是学校也能给这种勇气打分就好了。' },
        { speaker: 'Mia', en: "Maybe the absence of a grade is exactly what makes it count.", ipa: '/ˈmeɪbi ði ˈæbsəns əv ə ɡreɪd ɪz ɪɡˈzæktli wɒt ˈmeɪks ɪt kaʊnt/', cn: '也许「没有分数」这件事,恰好让它真正算数。' },
      ],
    },
    questions: [
      {
        q: { en: 'According to the narrator, why is quiet courage rarer than loud courage?', ipa: '/əˈkɔːdɪŋ tuː ðə ˈnæreɪtə, waɪ ɪz ˈkwaɪət ˈkʌrɪdʒ ˈreərə ðæn laʊd ˈkʌrɪdʒ/', cn: '叙述者为什么认为「安静的勇气」比「响亮的勇气」更稀有?' },
        a: { en: "Because loud courage is easier to recognise, while quiet courage often goes unnoticed until it disappears.", ipa: '/bɪˈkɒz laʊd ˈkʌrɪdʒ ɪz ˈiːziə tuː ˈrekəɡnaɪz, waɪl ˈkwaɪət ˈkʌrɪdʒ ˈɒf(ə)n ɡəʊz ʌnˈnəʊtɪst ənˈtɪl ɪt ˌdɪsəˈpɪəz/', cn: '因为响亮的勇气更容易被认出,而安静的勇气常常被忽视,直到它消失才被察觉。' },
      },
      {
        q: { en: 'What did the cleaner refuse to do, and how did she refuse?', ipa: '/wɒt dɪd ðə ˈkliːnə rɪˈfjuːz tuː duː, ænd haʊ dɪd ʃiː rɪˈfjuːz/', cn: '那位清洁工拒绝了什么?她是如何拒绝的?' },
        a: { en: 'She refused to hide a broken window for a student who tried to bribe her, and she refused calmly without raising her voice or making a scene.', ipa: '/ʃiː rɪˈfjuːzd tuː haɪd ə ˈbrəʊkən ˈwɪndəʊ fɔː ə ˈstjuːdənt huː traɪd tuː braɪb hɜː, ænd ʃiː rɪˈfjuːzd ˈkɑːmli wɪˈðaʊt ˈreɪzɪŋ hɜː vɔɪs ɔː ˈmeɪkɪŋ ə siːn/', cn: '她拒绝替一位想贿赂她的学生瞒下一扇被打破的窗,语气平静,没有抬高声音,也没有把场面闹大。' },
      },
      {
        q: { en: 'In the dialogue, why does Mia say the absence of a grade may make courage "count"?', ipa: '/ɪn ðə ˈdaɪəlɒɡ, waɪ dʌz ˈmɪə seɪ ði ˈæbsəns əv ə ɡreɪd meɪ meɪk ˈkʌrɪdʒ kaʊnt/', cn: '在对话中,Mia 为何说「没有分数」反而让勇气「算数」?' },
        a: { en: "Because doing the right thing without external reward proves the courage is real, not done for show.", ipa: '/bɪˈkɒz ˈduːɪŋ ðə raɪt θɪŋ wɪˈðaʊt ɪkˈstɜːnl̩ rɪˈwɔːd pruːvz ðə ˈkʌrɪdʒ ɪz rɪəl, nɒt dʌn fɔː ʃəʊ/', cn: '因为在没有外部奖励时仍做对的事,证明这份勇气是真实的,不是为了表演。' },
      },
      {
        q: { en: 'How does the writer use concession (although / while) to shape the argument?', ipa: '/haʊ dʌz ðə ˈraɪtə juːz kənˈseʃən tuː ʃeɪp ði ˈɑːɡjʊmənt/', cn: '作者如何用让步连词构造论点?' },
        a: { en: 'She acknowledges that loud courage is real ("while real") and earns no medals ("although it earns no medals"), then balances it with the value of quiet courage.', ipa: '/ʃiː əkˈnɒlɪdʒɪz ðæt laʊd ˈkʌrɪdʒ ɪz rɪəl, ðen ˈbælənsɪz ɪt wɪð ðə ˈvæljuː əv ˈkwaɪət ˈkʌrɪdʒ/', cn: '她先承认响亮的勇气是真实的("while real"),也承认安静的勇气得不到勋章("although..."),再借此把价值倾向引向后者。' },
      },
    ],
    vocabulary: [
      { text: 'modesty', ipa: '/ˈmɒdɪsti/', syllables: ['mod', 'es', 'ty'], pos: 'noun', meaning: '谦逊;不张扬', cefr: 'B2' },
      { text: 'principle', ipa: '/ˈprɪnsəpl̩/', syllables: ['prin', 'ci', 'ple'], pos: 'noun', meaning: '原则', cefr: 'B2' },
      { text: 'applaud', ipa: '/əˈplɔːd/', syllables: ['ap', 'plaud'], pos: 'verb', meaning: '鼓掌;赞许', cefr: 'B2' },
      { text: 'corridor', ipa: '/ˈkɒrɪdɔː/', syllables: ['cor', 'ri', 'dor'], pos: 'noun', meaning: '走廊', cefr: 'B2' },
      { text: 'gossip', ipa: '/ˈɡɒsɪp/', syllables: ['gos', 'sip'], pos: 'verb', meaning: '说闲话;八卦', cefr: 'B2' },
      { text: 'inflate', ipa: '/ɪnˈfleɪt/', syllables: ['in', 'flate'], pos: 'verb', meaning: '夸大;充气', cefr: 'B2' },
      { text: 'silence', ipa: '/ˈsaɪləns/', syllables: ['si', 'lence'], pos: 'verb', meaning: '使沉默', cefr: 'B2' },
      { text: 'witness', ipa: '/ˈwɪtnəs/', syllables: ['wit', 'ness'], pos: 'noun', meaning: '目击者;见证人', cefr: 'B2' },
      { text: 'medal', ipa: '/ˈmedəl/', syllables: ['med', 'al'], pos: 'noun', meaning: '勋章;奖牌', cefr: 'B1' },
      { text: 'sustain', ipa: '/səsˈteɪn/', syllables: ['sus', 'tain'], pos: 'verb', meaning: '支撑;维持', cefr: 'B2' },
      { text: 'architecture', ipa: '/ˈɑːkɪtektʃə/', syllables: ['ar', 'chi', 'tec', 'ture'], pos: 'noun', meaning: '建筑;结构', cefr: 'B2' },
      { text: 'steadiness', ipa: '/ˈstedɪnəs/', syllables: ['stead', 'i', 'ness'], pos: 'noun', meaning: '稳定;稳重', cefr: 'B2' },
      { text: 'visibility', ipa: '/ˌvɪzəˈbɪləti/', syllables: ['vis', 'i', 'bil', 'i', 'ty'], pos: 'noun', meaning: '可见度;能见度', cefr: 'B2' },
      { text: 'audience', ipa: '/ˈɔːdiəns/', syllables: ['au', 'di', 'ence'], pos: 'noun', meaning: '观众;听众', cefr: 'B1' },
      { text: 'bravery', ipa: '/ˈbreɪvəri/', syllables: ['brav', 'er', 'y'], pos: 'noun', meaning: '勇敢', cefr: 'B1' },
      { text: 'bribe', ipa: '/braɪb/', syllables: ['bribe'], pos: 'verb', meaning: '贿赂', cefr: 'B2' },
      { text: 'lecture', ipa: '/ˈlektʃə/', syllables: ['lec', 'ture'], pos: 'verb', meaning: '说教;训诫', cefr: 'B2' },
      { text: 'scene', ipa: '/siːn/', syllables: ['scene'], pos: 'noun', meaning: '场面;场景', cefr: 'B1' },
      { text: 'cart', ipa: '/kɑːt/', syllables: ['cart'], pos: 'noun', meaning: '小推车', cefr: 'B1' },
      { text: 'affected', ipa: '/əˈfektɪd/', syllables: ['af', 'fect', 'ed'], pos: 'adjective', meaning: '受影响的;被触动的', cefr: 'B2' },
      { text: 'headline', ipa: '/ˈhedlaɪn/', syllables: ['head', 'line'], pos: 'noun', meaning: '头条;新闻标题', cefr: 'B2' },
      { text: 'dramatic', ipa: '/drəˈmætɪk/', syllables: ['dra', 'mat', 'ic'], pos: 'adjective', meaning: '戏剧性的;突出的', cefr: 'B2' },
      { text: 'invisible', ipa: '/ɪnˈvɪzəbl̩/', syllables: ['in', 'vis', 'i', 'ble'], pos: 'adjective', meaning: '看不见的', cefr: 'B2' },
      { text: 'count on', ipa: '/kaʊnt ɒn/', pos: 'phrase', meaning: '依靠;指望', cefr: 'B1' },
      { text: 'make a scene', ipa: '/meɪk ə siːn/', pos: 'phrase', meaning: '把场面闹大', cefr: 'B2' },
      { text: 'walk on', ipa: '/wɔːk ɒn/', pos: 'phrase', meaning: '继续走;走开', cefr: 'B1' },
      { text: 'in nearly every case', ipa: '/ɪn ˈnɪəli ˈevri keɪs/', pos: 'phrase', meaning: '几乎在每个例子里', cefr: 'B2' },
    ],
    grammar: [
      {
        pattern: 'Although / Even though / While + clause',
        name: '让步连词',
        explain: 'although / even though 引导让步从句,表「尽管...仍...」;while 也可以表让步,且常出现在书面语中,语气稍弱。注意:although 不能与 but 同句使用,中文「虽然...但是...」翻译成英文应只保留其中一个连词。',
        examples: [
          { en: 'Although it earns no medals, it sustains the small architecture of our lives.', cn: '虽然它得不到任何勋章,却支撑着我们生活的细微建筑。' },
          { en: 'While real, loud courage is rarer than the quiet kind.', cn: '响亮的勇气虽然真实,却比安静的勇气更稀有。' },
        ],
      },
      {
        pattern: 'Nor + auxiliary + S + V (negative inversion)',
        name: '否定倒装("nor" 引导)',
        explain: '在前一句已陈述否定的基础上,用 "nor" 接补充否定,要求主谓倒装(nor + 助动词 + 主语)。常出现在文学化或正式语体中,具有节奏感与并列效果。',
        examples: [
          { en: 'She did not lecture him, nor did she make a scene.', cn: '她既没说教,也没把场面闹大。' },
          { en: 'He never complained, nor did he ask for help.', cn: '他从未抱怨,也未曾求援。' },
        ],
      },
      {
        pattern: 'precisely because + clause',
        name: '"precisely because" 强化因果',
        explain: '"precisely because" 比 "because" 多了一层强调:正是因为...。它常用于反思性议论,把因果关系拉到「核心理由」的位置。语义上接近 "exactly because" / "for the very reason that"。',
        examples: [
          { en: 'It is rarer precisely because it is harder to mistake.', cn: '它更稀有,正是因为它更不容易被误认。' },
          { en: 'I admire her precisely because she does not seek attention.', cn: '我敬佩她,正因为她不寻求关注。' },
        ],
      },
      {
        pattern: 'in fact / indeed / actually (mid-sentence emphasis)',
        name: '中段强调副词',
        explain: '"in fact / indeed / actually" 常被嵌入句中,引出一种修正、补强或反差。这类副词使语气更接近成熟读者的论述声,适合 B2 写作。',
        examples: [
          { en: 'In fact, it often performs better when no one is looking.', cn: '事实上,在没人看的时候它完成得更好。' },
          { en: 'She is, in fact, the bravest person I know.', cn: '她其实是我认识的最勇敢的人。' },
        ],
      },
      {
        pattern: 'count on + N (idiom)',
        name: '"count on" 习语',
        explain: '"count on" 表示「依靠、指望」。可接名词或动名词,后者表示对某种行为或品质的依赖。常用于描述抽象关系,如信任、稳定、支持等。',
        examples: [
          { en: 'The ordinary good behaviour we count on without naming it.', cn: '我们口中没有命名却日日依靠的体面。' },
          { en: 'You can count on her to be honest.', cn: '你可以信赖她会说实话。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 48 — Words I Refuse to Say
  // ========================================================
  {
    id: 48,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'Words I Refuse to Say',
      cn: '我拒绝说的话',
      slug: 'words-i-refuse-to-say',
    },
    goals: [
      '能写一段以「我不说什么」为切入的反思性文字',
      '能用第一人称反身结构描述语言伦理选择',
      '能区分 "I cannot say" / "I will not say" / "I refuse to say" 的态度梯度',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Words I Refuse to Say', cn: '我拒绝说的话' },
        sentences: [
          {
            en: 'There are words I have decided I will not put into my own sentences, even when other people say them lightly.',
            ipa: '/ðeə ɑː wɜːdz aɪ həv dɪˈsaɪdɪd aɪ wɪl nɒt pʊt ˈɪntuː maɪ əʊn ˈsentənsɪz, ˈiːvən wen ˈʌðə ˈpiːpl̩ seɪ ðem ˈlaɪtli/',
            cn: '有一些词,我决定不把它们放进我自己的句子里——即便别人说得轻松。',
          },
          {
            en: '"Useless" is one of them — about a classmate, about a parent, about myself on a bad day.',
            ipa: '/ˈjuːsləs ɪz wʌn əv ðem — əˈbaʊt ə ˈklɑːsmeɪt, əˈbaʊt ə ˈpeərənt, əˈbaʊt maɪˈself ɒn ə bæd deɪ/',
            cn: '「Useless 没用」是其中之一——无论是用在同学、父母,还是状态不好的自己身上。',
          },
          {
            en: 'I have learned that the words I let into my mouth eventually settle into my head, and from there into how I look at the people I love.',
            ipa: '/aɪ həv lɜːnd ðæt ðə wɜːdz aɪ let ˈɪntuː maɪ maʊθ ɪˈventʃʊəli ˈsetl̩ ˈɪntuː maɪ hed, ænd frɒm ðeər ˈɪntuː haʊ aɪ lʊk æt ðə ˈpiːpl̩ aɪ lʌv/',
            cn: '我已学到:进入嘴里的词,最终会沉到脑子里;再从脑子里,落到我看待自己所爱之人的方式中。',
          },
          {
            en: 'I refuse to call a friend "boring" just because she does not entertain me one afternoon.',
            ipa: '/aɪ rɪˈfjuːz tuː kɔːl ə frend ˈbɔːrɪŋ dʒʌst bɪˈkɒz ʃiː dʌz nɒt ˌentəˈteɪn miː wʌn ˌɑːftəˈnuːn/',
            cn: '我拒绝把一位朋友称为「无聊的」,仅仅因为她在某个下午没把我逗乐。',
          },
          {
            en: 'I refuse to call myself "lazy" on the days my body is asking for rest in a language I have not yet learned to read.',
            ipa: '/aɪ rɪˈfjuːz tuː kɔːl maɪˈself ˈleɪzi ɒn ðə deɪz maɪ ˈbɒdi ɪz ˈɑːskɪŋ fɔː rest ɪn ə ˈlæŋɡwɪdʒ aɪ həv nɒt jet lɜːnd tuː riːd/',
            cn: '我也拒绝在「身体正以一种我还没学会读懂的语言要求休息」的日子,称自己为「懒」。',
          },
          {
            en: 'These refusals are quiet — no one notices them, and they will never appear on a report card.',
            ipa: '/ðiːz rɪˈfjuːzəlz ɑː ˈkwaɪət — nəʊ wʌn ˈnəʊtɪsɪz ðem, ænd ðeɪ wɪl ˈnevər əˈpɪər ɒn ə rɪˈpɔːt kɑːd/',
            cn: '这些拒绝是安静的——没人会注意到,它们永远不会出现在成绩单上。',
          },
          {
            en: 'But they are mine; they are how I keep my inner vocabulary honest, and they shape the way I will eventually treat strangers.',
            ipa: '/bʌt ðeɪ ɑː maɪn; ðeɪ ɑː haʊ aɪ kiːp maɪ ˈɪnə vəˈkæbjʊləri ˈɒnɪst, ænd ðeɪ ʃeɪp ðə weɪ aɪ wɪl ɪˈventʃʊəli triːt ˈstreɪndʒəz/',
            cn: '但它们是我的;它们是我让内心词汇保持诚实的方式,也终将塑造我将来如何对待陌生人。',
          },
          {
            en: 'I am not a saint — sometimes the wrong word slips out, and I notice it like a small wound — but I have started apologising to myself when it happens, instead of letting it pass.',
            ipa: '/aɪ æm nɒt ə seɪnt — ˈsʌmtaɪmz ðə rɒŋ wɜːd slɪps aʊt, ænd aɪ ˈnəʊtɪs ɪt laɪk ə smɔːl wuːnd — bʌt aɪ həv ˈstɑːtɪd əˈpɒlədʒaɪzɪŋ tuː maɪˈself wen ɪt ˈhæpənz, ɪnˈsted əv ˈletɪŋ ɪt pɑːs/',
            cn: '我不是圣人——有时错的词还是会脱口而出,我会像察觉一处小伤一样察觉它——但我已开始在那种时刻向自己道歉,而不是让它溜过去。',
          },
          {
            en: 'Language, after all, is not just communication; it is the climate inside the person speaking it.',
            ipa: '/ˈlæŋɡwɪdʒ, ˈɑːftə ɔːl, ɪz nɒt dʒʌst kəˌmjuːnɪˈkeɪʃən; ɪt ɪz ðə ˈklaɪmət ɪnˈsaɪd ðə ˈpɜːsən ˈspiːkɪŋ ɪt/',
            cn: '说到底,语言不只是沟通;它是说话者体内的气候。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'The Word I Reclaimed', cn: '我重新拿回来的那个词' },
        sentences: [
          {
            en: 'For years I avoided the word "soft" when describing myself, because I had heard it used as an insult.',
            ipa: '/fɔː jɪəz aɪ əˈvɔɪdɪd ðə wɜːd sɒft wen dɪˈskraɪbɪŋ maɪˈself, bɪˈkɒz aɪ həd hɜːd ɪt juːzd æz ən ˈɪnsʌlt/',
            cn: '有好几年,我避免用 "soft 柔软" 来形容自己,因为我曾听人把它当成一种贬抑。',
          },
          {
            en: 'I wanted to be called "sharp", "tough", "strong" — all the words that came with edges.',
            ipa: '/aɪ ˈwɒntɪd tuː biː kɔːld ʃɑːp, tʌf, strɒŋ — ɔːl ðə wɜːdz ðæt keɪm wɪð ˈedʒɪz/',
            cn: '我想被叫做 "sharp 锐利"、"tough 坚硬"、"strong 强壮"——所有自带棱角的词。',
          },
          {
            en: 'But over time, I noticed that my softness was the part of me that listened first and judged second.',
            ipa: '/bʌt ˈəʊvə taɪm, aɪ ˈnəʊtɪst ðæt maɪ ˈsɒftnəs wɒz ðə pɑːt əv miː ðæt ˈlɪsənd fɜːst ænd dʒʌdʒd ˈsekənd/',
            cn: '但渐渐地,我发现:我身上的柔软,是那个先听别人说话、后下判断的部分。',
          },
          {
            en: 'So I have, quietly, taken the word back into my own vocabulary.',
            ipa: '/səʊ aɪ həv, ˈkwaɪətli, ˈteɪkən ðə wɜːd bæk ˈɪntuː maɪ əʊn vəˈkæbjʊləri/',
            cn: '于是我,悄悄地,把这个词重新放回了我自己的词典里。',
          },
          {
            en: 'Now when someone says "you are too soft", I do not flinch; I think, "perhaps; and that is not a deficit."',
            ipa: '/naʊ wen ˈsʌmwʌn sez juː ɑː tuː sɒft, aɪ duː nɒt flɪntʃ; aɪ θɪŋk, pəˈhæps; ænd ðæt ɪz nɒt ə ˈdefɪsɪt/',
            cn: '现在,当有人说「你太柔软了」,我不再退缩;我心里想:「也许吧;那并不是一种亏损。」',
          },
          {
            en: 'There is a kind of strength in deciding which words you let define you, and which you give back.',
            ipa: '/ðeə ɪz ə kaɪnd əv streŋθ ɪn dɪˈsaɪdɪŋ wɪtʃ wɜːdz juː let dɪˈfaɪn juː, ænd wɪtʃ juː ɡɪv bæk/',
            cn: '在决定「哪些词允许定义你,哪些词被你交还出去」之中,本身就有一种力量。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Mia and her younger cousin Lily talk after Lily calls herself "stupid" for missing a question on a test.',
        cn: 'Mia 和小表妹 Lily 在 Lily 因为答错题目而骂自己"stupid"之后的对话。',
      },
      lines: [
        { speaker: 'Lily', en: "I am so stupid. I cannot believe I missed that question.", ipa: '/aɪ æm səʊ ˈstjuːpɪd. aɪ ˈkænɒt bɪˈliːv aɪ mɪst ðæt ˈkwestʃən/', cn: '我太笨了,我居然把那道题答错了。' },
        { speaker: 'Mia', en: "Wait — try saying it again, but without that word.", ipa: '/weɪt — traɪ ˈseɪɪŋ ɪt əˈɡen, bʌt wɪˈðaʊt ðæt wɜːd/', cn: '等等——再说一遍,但不要用那个词。' },
        { speaker: 'Lily', en: "I... missed that question, and I am annoyed.", ipa: '/aɪ... mɪst ðæt ˈkwestʃən, ænd aɪ æm əˈnɔɪd/', cn: '我...答错了那道题,我有点恼火。' },
        { speaker: 'Mia', en: "Hear how different that feels? One blames who you are. The other describes what happened.", ipa: '/hɪə haʊ ˈdɪfrənt ðæt fiːlz? wʌn bleɪmz huː juː ɑː. ði ˈʌðə dɪˈskraɪbz wɒt ˈhæpənd/', cn: '听到不同了吗?一种在怪「你是谁」,另一种只是在描述「发生了什么」。' },
        { speaker: 'Lily', en: "But it is just a word.", ipa: '/bʌt ɪt ɪz dʒʌst ə wɜːd/', cn: '可它就是一个词而已。' },
        { speaker: 'Mia', en: "If a word were really 'just a word', no one would have written poetry. Be careful what you let live inside your sentences about yourself.", ipa: '/ɪf ə wɜːd wɜː ˈrɪəli dʒʌst ə wɜːd, nəʊ wʌn wʊd həv ˈrɪtən ˈpəʊətri. biː ˈkeəfʊl wɒt juː let lɪv ɪnˈsaɪd jɔː ˈsentənsɪz əˈbaʊt jɔːˈself/', cn: '如果一个词真的「只是一个词」,就不会有人写诗了。要小心你允许什么样的词,住在你对自己的句子里。' },
      ],
    },
    questions: [
      {
        q: { en: 'Why does the narrator avoid using certain words about herself or others?', ipa: '/waɪ dʌz ðə ˈnæreɪtə əˈvɔɪd ˈjuːzɪŋ ˈsɜːtən wɜːdz əˈbaʊt hɜːˈself ɔːr ˈʌðəz/', cn: '叙述者为什么避免用某些词形容自己或他人?' },
        a: { en: "Because the words she uses settle into how she sees the people she loves and shapes how she will treat strangers.", ipa: '/bɪˈkɒz ðə wɜːdz ʃiː ˈjuːzɪz ˈsetl̩ ˈɪntuː haʊ ʃiː siːz ðə ˈpiːpl̩ ʃiː lʌvz ænd ʃeɪps haʊ ʃiː wɪl triːt ˈstreɪndʒəz/', cn: '因为她使用的词最终会沉入她看待所爱之人的方式,也塑造她对陌生人的态度。' },
      },
      {
        q: { en: 'How does the narrator now respond when she uses the wrong word about herself?', ipa: '/haʊ dʌz ðə ˈnæreɪtə naʊ rɪˈspɒnd wen ʃiː ˈjuːzɪz ðə rɒŋ wɜːd əˈbaʊt hɜːˈself/', cn: '当叙述者对自己说错了词,她现在如何回应?' },
        a: { en: "She apologises to herself instead of letting the word pass unnoticed.", ipa: '/ʃiː əˈpɒlədʒaɪzɪz tuː hɜːˈself ɪnˈsted əv ˈletɪŋ ðə wɜːd pɑːs ʌnˈnəʊtɪst/', cn: '她会向自己道歉,而不是让那个词无声地溜过。' },
      },
      {
        q: { en: 'In the companion piece, why did the narrator reclaim the word "soft"?', ipa: '/ɪn ðə kəmˈpænjən piːs, waɪ dɪd ðə ˈnæreɪtə rɪˈkleɪm ðə wɜːd sɒft/', cn: '配篇中,叙述者为何重新接纳「soft」这个词?' },
        a: { en: "Because she realised her softness was the part of her that listened before judging — a strength, not a flaw.", ipa: '/bɪˈkɒz ʃiː ˈrɪəlaɪzd hɜː ˈsɒftnəs wɒz ðə pɑːt əv hɜː ðæt ˈlɪsənd bɪˈfɔː ˈdʒʌdʒɪŋ — ə streŋθ, nɒt ə flɔː/', cn: '因为她意识到柔软是自己「先听后判断」的部分——是力量,而非缺陷。' },
      },
      {
        q: { en: 'In the dialogue, what is the difference between "I am stupid" and "I missed that question"?', ipa: '/ɪn ðə ˈdaɪəlɒɡ, wɒt ɪz ðə ˈdɪfrəns bɪˈtwiːn aɪ æm ˈstjuːpɪd ænd aɪ mɪst ðæt ˈkwestʃən/', cn: '在对话中,"I am stupid" 和 "I missed that question" 的差别在哪?' },
        a: { en: "The first blames who the speaker is; the second simply describes what happened.", ipa: '/ðə fɜːst bleɪmz huː ðə ˈspiːkər ɪz; ðə ˈsekənd ˈsɪmpli dɪˈskraɪbz wɒt ˈhæpənd/', cn: '前者在指责「你是谁」,后者只是在描述「发生了什么」。' },
      },
    ],
    vocabulary: [
      { text: 'self-respect', ipa: '/ˌselfrɪˈspekt/', syllables: ['self', 're', 'spect'], pos: 'noun', meaning: '自尊', cefr: 'B2' },
      { text: 'refuse', ipa: '/rɪˈfjuːz/', syllables: ['re', 'fuse'], pos: 'verb', meaning: '拒绝', cefr: 'B1' },
      { text: 'refusal', ipa: '/rɪˈfjuːzəl/', syllables: ['re', 'fus', 'al'], pos: 'noun', meaning: '拒绝(名词)', cefr: 'B2' },
      { text: 'useless', ipa: '/ˈjuːsləs/', syllables: ['use', 'less'], pos: 'adjective', meaning: '无用的', cefr: 'A2' },
      { text: 'inner', ipa: '/ˈɪnə/', syllables: ['in', 'ner'], pos: 'adjective', meaning: '内在的;内部的', cefr: 'B1' },
      { text: 'apologise', ipa: '/əˈpɒlədʒaɪz/', syllables: ['a', 'pol', 'o', 'gise'], pos: 'verb', meaning: '道歉', cefr: 'B1' },
      { text: 'wound', ipa: '/wuːnd/', syllables: ['wound'], pos: 'noun', meaning: '伤口', cefr: 'B1' },
      { text: 'climate', ipa: '/ˈklaɪmət/', syllables: ['cli', 'mate'], pos: 'noun', meaning: '气候;氛围', cefr: 'B1' },
      { text: 'reclaim', ipa: '/rɪˈkleɪm/', syllables: ['re', 'claim'], pos: 'verb', meaning: '收回;重新接纳', cefr: 'B2' },
      { text: 'softness', ipa: '/ˈsɒftnəs/', syllables: ['soft', 'ness'], pos: 'noun', meaning: '柔软;温柔', cefr: 'B2' },
      { text: 'flinch', ipa: '/flɪntʃ/', syllables: ['flinch'], pos: 'verb', meaning: '退缩;畏缩', cefr: 'B2' },
      { text: 'deficit', ipa: '/ˈdefɪsɪt/', syllables: ['def', 'i', 'cit'], pos: 'noun', meaning: '亏损;不足', cefr: 'B2' },
      { text: 'flaw', ipa: '/flɔː/', syllables: ['flaw'], pos: 'noun', meaning: '缺陷', cefr: 'B2' },
      { text: 'blame', ipa: '/bleɪm/', syllables: ['blame'], pos: 'verb', meaning: '指责;归咎', cefr: 'B1' },
      { text: 'annoyed', ipa: '/əˈnɔɪd/', syllables: ['an', 'noyed'], pos: 'adjective', meaning: '恼火的', cefr: 'B1' },
      { text: 'poetry', ipa: '/ˈpəʊətri/', syllables: ['po', 'et', 'ry'], pos: 'noun', meaning: '诗;诗歌', cefr: 'B1' },
      { text: 'saint', ipa: '/seɪnt/', syllables: ['saint'], pos: 'noun', meaning: '圣人', cefr: 'B2' },
      { text: 'insult', ipa: '/ˈɪnsʌlt/', syllables: ['in', 'sult'], pos: 'noun', meaning: '侮辱;贬抑', cefr: 'B2' },
      { text: 'judge', ipa: '/dʒʌdʒ/', syllables: ['judge'], pos: 'verb', meaning: '评判;判断', cefr: 'B1' },
      { text: 'tough', ipa: '/tʌf/', syllables: ['tough'], pos: 'adjective', meaning: '坚硬的;艰难的', cefr: 'B1' },
      { text: 'lazy', ipa: '/ˈleɪzi/', syllables: ['la', 'zy'], pos: 'adjective', meaning: '懒惰的', cefr: 'A2' },
      { text: 'boring', ipa: '/ˈbɔːrɪŋ/', syllables: ['bor', 'ing'], pos: 'adjective', meaning: '无聊的', cefr: 'A2' },
      { text: 'entertain', ipa: '/ˌentəˈteɪn/', syllables: ['en', 'ter', 'tain'], pos: 'verb', meaning: '娱乐;招待', cefr: 'B1' },
      { text: 'eventually', ipa: '/ɪˈventʃʊəli/', syllables: ['e', 'ven', 'tu', 'al', 'ly'], pos: 'adverb', meaning: '最终', cefr: 'B1' },
      { text: 'slip out', ipa: '/slɪp aʊt/', pos: 'phrase', meaning: '脱口而出', cefr: 'B2' },
      { text: 'let pass', ipa: '/let pɑːs/', pos: 'phrase', meaning: '让...过去;不计较', cefr: 'B2' },
      { text: 'give back', ipa: '/ɡɪv bæk/', pos: 'phrase', meaning: '归还;交还', cefr: 'A2' },
    ],
    grammar: [
      {
        pattern: 'I refuse to + V vs. I will not + V vs. I cannot + V',
        name: '拒绝的态度梯度',
        explain: '"I cannot say"(我说不出口——能力或情绪不允许)/ "I will not say"(我不会去说——决心)/ "I refuse to say"(我拒绝说——道德或原则)三者语气依次升高。"refuse" 暗含主动伦理选择,适合在反思性写作中表态。',
        examples: [
          { en: 'I refuse to call myself "lazy" on rest days.', cn: '在需要休息的日子里,我拒绝称自己为「懒」。' },
          { en: 'I will not say something I do not mean.', cn: '我不会说违心的话。' },
          { en: 'I cannot say it without feeling sick.', cn: '我说不出口,一说就难受。' },
        ],
      },
      {
        pattern: 'V + reflexive pronoun (myself / yourself)',
        name: '反身代词搭配',
        explain: '反身代词(myself, yourself, herself...)用于主语和宾语指同一对象的句子。在反思性写作中,它使句子产生「自我对自我」的张力,特别适合伦理与心理描写。注意:在 "I myself" 这类强调用法中,反身代词紧跟主语,起强调作用。',
        examples: [
          { en: 'I have started apologising to myself.', cn: '我开始向自己道歉。' },
          { en: 'I refuse to silence myself when something matters.', cn: '在重要的事情前,我拒绝让自己失声。' },
        ],
      },
      {
        pattern: 'which + clause (relative clause as object choice)',
        name: '"which" 引导的选择性关系从句',
        explain: '"which" 引导限定性关系从句,可表示「...的那一些」。在 "decide which words you let define you" 这种结构里,which 后接动词短语,表达对一组对象的筛选。语气抽象,适合议论。',
        examples: [
          { en: 'Decide which words you let define you, and which you give back.', cn: '决定哪些词允许定义你,哪些词被你交还出去。' },
          { en: 'I cannot remember which book she meant.', cn: '我记不得她指的是哪本书。' },
        ],
      },
      {
        pattern: 'as if / as though + past tense (subjunctive feel)',
        name: '"as if" 引导的虚拟比喻',
        explain: '在表达「就像...一样」时,as if / as though 后可接过去时(虚拟意味)或现在时(描述事实)。在文学写作里更常用过去时形式,营造一种距离感与隐喻氛围。',
        examples: [
          { en: 'I notice it like a small wound.', cn: '我察觉它,像察觉一处小伤。(用 like 的简化形式)' },
          { en: 'He looked at me as if he had seen a ghost.', cn: '他看着我,仿佛见了鬼。' },
        ],
      },
      {
        pattern: 'after all + main clause',
        name: '"after all" 表「毕竟」',
        explain: '"after all" 用于句首或句中,引出一个最终性的、归结性的解释或让步。它常出现在反思性收尾,强调「说到底/毕竟如此」的语气。注意:与 "in the end / in conclusion" 含义有重合,但 "after all" 更强调让步与归因。',
        examples: [
          { en: 'Language, after all, is not just communication.', cn: '说到底,语言不只是沟通。' },
          { en: 'She is, after all, only sixteen.', cn: '她毕竟才十六岁。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 49 — A Letter I Almost Sent
  // ========================================================
  {
    id: 49,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'A Letter I Almost Sent',
      cn: '差点寄出的信',
      slug: 'a-letter-i-almost-sent',
    },
    goals: [
      '能用反事实(counterfactual)叙述描述「未发生但几乎发生」的事件',
      '能在叙事中混合 past simple、past perfect、unreal conditional 三种时态',
      '能写一段以「克制」为主题的反思性短文',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'A Letter I Almost Sent', cn: '差点寄出的信' },
        sentences: [
          {
            en: 'Two springs ago, I wrote a letter that I never sent, and tonight I am thinking about it again.',
            ipa: '/tuː sprɪŋz əˈɡəʊ, aɪ rəʊt ə ˈletə ðæt aɪ ˈnevə sent, ænd təˈnaɪt aɪ æm ˈθɪŋkɪŋ əˈbaʊt ɪt əˈɡen/',
            cn: '两年前的春天,我写过一封从未寄出的信;今夜,我又想起了它。',
          },
          {
            en: 'It was addressed to a friend who had hurt me; I had spent four pages explaining, with care, exactly how.',
            ipa: '/ɪt wɒz əˈdrest tuː ə frend huː həd hɜːt miː; aɪ həd spent fɔː ˈpeɪdʒɪz ɪkˈspleɪnɪŋ, wɪð keə, ɪɡˈzæktli haʊ/',
            cn: '它写给一位曾伤害过我的朋友;我用了整整四页,一字一句、小心地解释她到底是怎么伤了我。',
          },
          {
            en: 'I had folded it into an envelope, written her address, and walked halfway to the post office before I stopped on a bridge and stood still.',
            ipa: '/aɪ həd ˈfəʊldɪd ɪt ˈɪntuː ən ˈenvələʊp, ˈrɪtən hɜːr əˈdres, ænd wɔːkt ˈhɑːfweɪ tuː ðə pəʊst ˈɒfɪs bɪˈfɔːr aɪ stɒpt ɒn ə brɪdʒ ænd stʊd stɪl/',
            cn: '我把信折好放进信封、写好她的地址,走到去邮局的半路;我在一座桥上停下,站住,不动了。',
          },
          {
            en: 'I read it again, leaning on the railing, and realised that what I had written was honest but not yet kind.',
            ipa: '/aɪ red ɪt əˈɡen, ˈliːnɪŋ ɒn ðə ˈreɪlɪŋ, ænd ˈrɪəlaɪzd ðæt wɒt aɪ həd ˈrɪtən wɒz ˈɒnɪst bʌt nɒt jet kaɪnd/',
            cn: '我倚着栏杆,把信又读了一遍,意识到我写下的东西虽然诚实,却还不够善意。',
          },
          {
            en: 'If I had sent it that afternoon, I would have been right; I would also have closed a door I did not yet want to close.',
            ipa: '/ɪf aɪ həd sent ɪt ðæt ˌɑːftəˈnuːn, aɪ wʊd həv biːn raɪt; aɪ wʊd ˈɔːlsəʊ həv kləʊzd ə dɔːr aɪ dɪd nɒt jet wɒnt tuː kləʊz/',
            cn: '如果那个下午我把它寄出去,我会是「对的」;但我也会关上一扇,我那时还不想关上的门。',
          },
          {
            en: 'I tore the letter slowly, walked home, and sat with the unsent words for a week before saying any of them aloud.',
            ipa: '/aɪ tɔː ðə ˈletə ˈsləʊli, wɔːkt həʊm, ænd sæt wɪð ði ˌʌnˈsent wɜːdz fɔː ə wiːk bɪˈfɔː ˈseɪɪŋ ˈeni əv ðem əˈlaʊd/',
            cn: '我慢慢地把那封信撕掉,走回家,然后与那些「没寄出去的词」相伴一周,才把它们里的一些大声说出来。',
          },
          {
            en: 'When I finally spoke to her, I said less than the letter had contained, and yet she heard more.',
            ipa: '/wen aɪ ˈfaɪnəli spəʊk tuː hɜː, aɪ sed les ðæn ðə ˈletə həd kənˈteɪnd, ænd jet ʃiː hɜːd mɔː/',
            cn: '当我最终找她说话时,我说出来的,比那封信里少;然而她听到的,比那封信里多。',
          },
          {
            en: 'I have learned, slowly, that restraint is not the same as silence; it is the patience of letting language ripen before it leaves the mouth.',
            ipa: '/aɪ həv lɜːnd, ˈsləʊli, ðæt rɪˈstreɪnt ɪz nɒt ðə seɪm æz ˈsaɪləns; ɪt ɪz ðə ˈpeɪʃəns əv ˈletɪŋ ˈlæŋɡwɪdʒ ˈraɪpən bɪˈfɔːr ɪt liːvz ðə maʊθ/',
            cn: '我慢慢地学到:克制,与沉默并不一样;它是让语言在离开嘴巴之前先成熟的耐心。',
          },
          {
            en: 'There are letters worth writing precisely so that they will not be sent — and there are days when the bridge, the railing, and the silence are themselves the answer.',
            ipa: '/ðeə ɑː ˈletəz wɜːθ ˈraɪtɪŋ prɪˈsaɪsli səʊ ðæt ðeɪ wɪl nɒt biː sent — ænd ðeə ɑː deɪz wen ðə brɪdʒ, ðə ˈreɪlɪŋ, ænd ðə ˈsaɪləns ɑː ðemˈselvz ði ˈɑːnsə/',
            cn: '有些信值得写——正是为了不被寄出;某些日子里,那座桥、那道栏杆、那份沉默,本身就是答案。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'The Folder Marked "Drafts"', cn: '名为「草稿」的文件夹' },
        sentences: [
          {
            en: 'In my email, there is a folder I have quietly named "drafts to no one".',
            ipa: '/ɪn maɪ ˈiːmeɪl, ðeə ɪz ə ˈfəʊldə aɪ həv ˈkwaɪətli neɪmd drɑːfts tuː nəʊ wʌn/',
            cn: '在我的邮箱里,有一个我悄悄起名为「写给没有人的草稿」的文件夹。',
          },
          {
            en: 'It contains messages I have written but never sent — to teachers, to former friends, to versions of myself I no longer am.',
            ipa: '/ɪt kənˈteɪnz ˈmesɪdʒɪz aɪ həv ˈrɪtən bʌt ˈnevə sent — tuː ˈtiːtʃəz, tuː ˈfɔːmə frendz, tuː ˈvɜːʒənz əv maɪˈself aɪ nəʊ ˈlɒŋɡər æm/',
            cn: '里面装着我写过却从未寄出的信——给老师、给以前的朋友、给我已不再是的某些版本的自己。',
          },
          {
            en: 'Writing them was useful; sending them, I suspect, would not have been.',
            ipa: '/ˈraɪtɪŋ ðem wɒz ˈjuːsfʊl; ˈsendɪŋ ðem, aɪ səˈspekt, wʊd nɒt həv biːn/',
            cn: '写下它们是有用的;寄出去,大概并不会是。',
          },
          {
            en: 'They acted as a kind of clearing house for the feelings my voice was not yet ready to carry.',
            ipa: '/ðeɪ ˈæktɪd æz ə kaɪnd əv ˈklɪərɪŋ haʊs fɔː ðə ˈfiːlɪŋz maɪ vɔɪs wɒz nɒt jet ˈredi tuː ˈkæri/',
            cn: '它们像一个清算所,替我整理了那些我的嗓音还没准备好承担的情绪。',
          },
          {
            en: 'Once a month I open the folder and read a few of them — not to grieve them, but to recognise the person who wrote each one.',
            ipa: '/wʌns ə mʌnθ aɪ ˈəʊpən ðə ˈfəʊldə ænd riːd ə fjuː əv ðem — nɒt tuː ɡriːv ðem, bʌt tuː ˈrekəɡnaɪz ðə ˈpɜːsən huː rəʊt iːtʃ wʌn/',
            cn: '每个月我会打开这个文件夹,挑几封读一读——不是为了哀悼它们,而是为了认出每一封背后的那个我。',
          },
          {
            en: 'Some of those drafts are letters I am glad I never sent; others are seeds of things I will, one day, finally say.',
            ipa: '/sʌm əv ðəʊz drɑːfts ɑː ˈletəz aɪ æm ɡlæd aɪ ˈnevə sent; ˈʌðəz ɑː siːdz əv θɪŋz aɪ wɪl, wʌn deɪ, ˈfaɪnəli seɪ/',
            cn: '其中一些草稿,是我庆幸自己没寄出的信;另一些,则是我有一天终会说出口的话的种子。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'Mia tells her father about the unsent letter, years later.',
        cn: '多年之后,Mia 把那封没寄出的信告诉爸爸。',
      },
      lines: [
        { speaker: 'Dad', en: "You wrote four pages and tore them up on a bridge? That sounds dramatic for a fifteen-year-old.", ipa: '/juː rəʊt fɔː ˈpeɪdʒɪz ænd tɔː ðem ʌp ɒn ə brɪdʒ? ðæt saʊndz drəˈmætɪk fɔː ə fɪfˈtiːn-jɪər-əʊld/', cn: '你写了四页,然后在一座桥上撕掉?这对一个十五岁的小孩来说挺戏剧化的。' },
        { speaker: 'Mia', en: "Maybe. But I think tearing it was the first time I really chose what kind of person I wanted to be in conflict.", ipa: '/ˈmeɪbi. bʌt aɪ θɪŋk ˈteərɪŋ ɪt wɒz ðə fɜːst taɪm aɪ ˈrɪəli tʃəʊz wɒt kaɪnd əv ˈpɜːsən aɪ ˈwɒntɪd tuː biː ɪn ˈkɒnflɪkt/', cn: '可能吧。但我觉得,撕掉它,是我第一次真正选择「在冲突里我想成为哪种人」。' },
        { speaker: 'Dad', en: "Did she ever know?", ipa: '/dɪd ʃiː ˈevə nəʊ/', cn: '她后来知道吗?' },
        { speaker: 'Mia', en: "No. And honestly, the version of me on that bridge knew her better than the version who would have sent it.", ipa: '/nəʊ. ænd ˈɒnɪstli, ðə ˈvɜːʒən əv miː ɒn ðæt brɪdʒ njuː hɜː ˈbetə ðæn ðə ˈvɜːʒən huː wʊd həv sent ɪt/', cn: '不知道。说实话,桥上的那个我,比寄出去那个版本的我,更了解她。' },
        { speaker: 'Dad', en: "Sometimes the kindest sentence is the one we keep folded.", ipa: '/ˈsʌmtaɪmz ðə ˈkaɪndɪst ˈsentəns ɪz ðə wʌn wiː kiːp ˈfəʊldɪd/', cn: '有时最温柔的一句话,是被我们折起来的那句。' },
        { speaker: 'Mia', en: "And sometimes the cruelest one too. The trick is telling them apart.", ipa: '/ænd ˈsʌmtaɪmz ðə ˈkruːəlɪst wʌn tuː. ðə trɪk ɪz ˈtelɪŋ ðem əˈpɑːt/', cn: '有时最残忍的也是。难处在于,把这两种区分开来。' },
      ],
    },
    questions: [
      {
        q: { en: 'Why did the narrator stop on the bridge instead of mailing the letter?', ipa: '/waɪ dɪd ðə ˈnæreɪtə stɒp ɒn ðə brɪdʒ ɪnˈsted əv ˈmeɪlɪŋ ðə ˈletə/', cn: '叙述者为什么在桥上停下,而不是把信寄出去?' },
        a: { en: "Because she realised the letter was honest but not yet kind, and sending it would have closed a door she did not want to close.", ipa: '/bɪˈkɒz ʃiː ˈrɪəlaɪzd ðə ˈletə wɒz ˈɒnɪst bʌt nɒt jet kaɪnd, ænd ˈsendɪŋ ɪt wʊd həv kləʊzd ə dɔː ʃiː dɪd nɒt wɒnt tuː kləʊz/', cn: '因为她意识到信虽诚实却还不够善意,寄出会关上一扇她当时还不想关的门。' },
      },
      {
        q: { en: 'How does the narrator define "restraint"?', ipa: '/haʊ dʌz ðə ˈnæreɪtə dɪˈfaɪn rɪˈstreɪnt/', cn: '叙述者如何定义「克制」?' },
        a: { en: "Not as silence, but as the patience of letting language ripen before it leaves the mouth.", ipa: '/nɒt æz ˈsaɪləns, bʌt æz ðə ˈpeɪʃəns əv ˈletɪŋ ˈlæŋɡwɪdʒ ˈraɪpən bɪˈfɔːr ɪt liːvz ðə maʊθ/', cn: '它不是沉默,而是让语言在离开嘴巴之前先成熟的耐心。' },
      },
      {
        q: { en: 'What purpose does the "drafts to no one" folder serve?', ipa: '/wɒt ˈpɜːpəs dʌz ðə drɑːfts tuː nəʊ wʌn ˈfəʊldə sɜːv/', cn: '「写给没有人的草稿」文件夹的作用是什么?' },
        a: { en: "It acts as a clearing house for feelings the writer is not yet ready to speak aloud.", ipa: '/ɪt ækts æz ə ˈklɪərɪŋ haʊs fɔː ˈfiːlɪŋz ðə ˈraɪtə ɪz nɒt jet ˈredi tuː spiːk əˈlaʊd/', cn: '它像一个情绪清算所,整理那些作者还没准备好大声说出的感受。' },
      },
      {
        q: { en: 'Identify the unreal past conditional sentence and explain its function in the essay.', ipa: '/aɪˈdentɪfaɪ ði ʌnˈrɪəl pɑːst kənˈdɪʃənl̩ ˈsentəns ænd ɪkˈspleɪn ɪts ˈfʌŋkʃən/', cn: '找出过去虚拟条件句,并说明其作用。' },
        a: { en: '"If I had sent it that afternoon, I would have been right; I would also have closed a door..." — it imagines an alternative past, weighing what was avoided.', ipa: '/ɪf aɪ həd sent ɪt ðæt ˌɑːftəˈnuːn, aɪ wʊd həv biːn raɪt — ɪt ɪˈmædʒɪnz ən ˌɔːlˈtɜːnətɪv pɑːst, ˈweɪɪŋ wɒt wɒz əˈvɔɪdɪd/', cn: '"If I had sent it... I would have..." 想象一种未发生的过去,衡量自己避开了什么。' },
      },
    ],
    vocabulary: [
      { text: 'hesitate', ipa: '/ˈhezɪteɪt/', syllables: ['hes', 'i', 'tate'], pos: 'verb', meaning: '犹豫', cefr: 'B2' },
      { text: 'restraint', ipa: '/rɪˈstreɪnt/', syllables: ['re', 'straint'], pos: 'noun', meaning: '克制;自我约束', cefr: 'B2' },
      { text: 'envelope', ipa: '/ˈenvələʊp/', syllables: ['en', 've', 'lope'], pos: 'noun', meaning: '信封', cefr: 'B1' },
      { text: 'address', ipa: '/əˈdres/', syllables: ['ad', 'dress'], pos: 'verb', meaning: '把...寄给;对...称呼', cefr: 'B1' },
      { text: 'fold', ipa: '/fəʊld/', syllables: ['fold'], pos: 'verb', meaning: '折叠', cefr: 'B1' },
      { text: 'railing', ipa: '/ˈreɪlɪŋ/', syllables: ['rail', 'ing'], pos: 'noun', meaning: '栏杆', cefr: 'B2' },
      { text: 'tear', ipa: '/teə/', syllables: ['tear'], pos: 'verb', meaning: '撕开', cefr: 'B1' },
      { text: 'unsent', ipa: '/ʌnˈsent/', syllables: ['un', 'sent'], pos: 'adjective', meaning: '未寄出的', cefr: 'B2' },
      { text: 'aloud', ipa: '/əˈlaʊd/', syllables: ['a', 'loud'], pos: 'adverb', meaning: '出声地', cefr: 'B1' },
      { text: 'ripen', ipa: '/ˈraɪpən/', syllables: ['rip', 'en'], pos: 'verb', meaning: '成熟', cefr: 'B2' },
      { text: 'patience', ipa: '/ˈpeɪʃəns/', syllables: ['pa', 'tience'], pos: 'noun', meaning: '耐心', cefr: 'B1' },
      { text: 'draft', ipa: '/drɑːft/', syllables: ['draft'], pos: 'noun', meaning: '草稿', cefr: 'B1' },
      { text: 'folder', ipa: '/ˈfəʊldə/', syllables: ['fold', 'er'], pos: 'noun', meaning: '文件夹', cefr: 'A2' },
      { text: 'former', ipa: '/ˈfɔːmə/', syllables: ['for', 'mer'], pos: 'adjective', meaning: '从前的;以前的', cefr: 'B1' },
      { text: 'grieve', ipa: '/ɡriːv/', syllables: ['grieve'], pos: 'verb', meaning: '悲悼;哀伤', cefr: 'B2' },
      { text: 'seed', ipa: '/siːd/', syllables: ['seed'], pos: 'noun', meaning: '种子;萌芽', cefr: 'A2' },
      { text: 'mail', ipa: '/meɪl/', syllables: ['mail'], pos: 'verb', meaning: '邮寄', cefr: 'A2' },
      { text: 'conflict', ipa: '/ˈkɒnflɪkt/', syllables: ['con', 'flict'], pos: 'noun', meaning: '冲突', cefr: 'B1' },
      { text: 'cruel', ipa: '/ˈkruːəl/', syllables: ['cru', 'el'], pos: 'adjective', meaning: '残忍的', cefr: 'B1' },
      { text: 'trick', ipa: '/trɪk/', syllables: ['trick'], pos: 'noun', meaning: '诀窍;小把戏', cefr: 'B1' },
      { text: 'clearing house', ipa: '/ˈklɪərɪŋ haʊs/', pos: 'phrase', meaning: '清算所;集散中心', cefr: 'B2' },
      { text: 'tell apart', ipa: '/tel əˈpɑːt/', pos: 'phrase', meaning: '区分;分辨', cefr: 'B2' },
      { text: 'halfway', ipa: '/ˈhɑːfweɪ/', syllables: ['half', 'way'], pos: 'adverb', meaning: '到半路;中途', cefr: 'B1' },
      { text: 'one day', ipa: '/wʌn deɪ/', pos: 'phrase', meaning: '某天;终有一天', cefr: 'A2' },
      { text: 'in conflict', ipa: '/ɪn ˈkɒnflɪkt/', pos: 'phrase', meaning: '在冲突中;意见不合', cefr: 'B2' },
      { text: 'glad', ipa: '/ɡlæd/', syllables: ['glad'], pos: 'adjective', meaning: '高兴的;庆幸的', cefr: 'A2' },
    ],
    grammar: [
      {
        pattern: 'Past Perfect: had + V-ed (within past narration)',
        name: '过去完成时(叙事中嵌入更早过去)',
        explain: '当叙述发生在过去,但需要进一步指向「比这更早的过去」时,用 "had + 过去分词"。它把时间分层,使叙事更立体。常与 "before / by then / already / when" 配合。',
        examples: [
          { en: 'I had folded it into an envelope, written her address, and walked halfway to the post office before I stopped.', cn: '我已经把信折好放进信封、写好地址,走到半路才停下。' },
          { en: 'By the time she called, I had already torn the letter.', cn: '她打来电话时,我已经把信撕掉了。' },
        ],
      },
      {
        pattern: 'Counterfactual narration (mixed conditional)',
        name: '反事实叙述(虚拟混合)',
        explain: '反事实叙述把「实际发生」的过去叙事与「未发生但本可发生」的虚拟假设并置,使读者感受作者在「真实」与「另一个版本的真实」之间的张力。常用结构:If + had V-ed, would have V-ed,或简化为 "Had + S + V-ed,..."。',
        examples: [
          { en: 'If I had sent it that afternoon, I would have been right.', cn: '如果那天下午我把它寄出去,我会是「对的」。' },
          { en: 'I would also have closed a door I did not yet want to close.', cn: '但我也会关上一扇,我那时还不想关上的门。' },
        ],
      },
      {
        pattern: 'so that + clause (purpose)',
        name: '"so that" 表目的',
        explain: '"so that" 引导目的状语从句,意为「为了...」,可与情态动词 will/would/can/could 搭配。在反思性写作中,常用于揭示一种「反向目的」:如「写信正是为了不寄出」。',
        examples: [
          { en: 'Letters worth writing precisely so that they will not be sent.', cn: '值得写的信,正是为了不被寄出。' },
          { en: 'I spoke slowly so that she could follow.', cn: '我慢慢说,以便她能跟上。' },
        ],
      },
      {
        pattern: '"the X who..." vs "an X who..." (definite vs indefinite reference)',
        name: '关系从句中先行词的定指与不定指',
        explain: '当先行词带 "the" 时,通常指特定唯一的对象;带 "a / an" 时,引出一个不定对象。这种差别决定了句子的语气是「特指」还是「举例」,在叙事写作中影响很大。',
        examples: [
          { en: 'The version of me on that bridge knew her better than the version who would have sent it.', cn: '桥上的那个我,比那个会寄出去的版本的我,更了解她。' },
          { en: 'A friend who had hurt me — not THE friend, but A friend.', cn: '一位曾伤害过我的朋友——不是「那位」,而是「一位」。' },
        ],
      },
      {
        pattern: 'X is not the same as Y',
        name: '"is not the same as" 区别表达',
        explain: '用以澄清两个常被混淆的概念之间的差别,常见于反思与议论文。后半句紧跟解释或重新定义,语气审慎。',
        examples: [
          { en: 'Restraint is not the same as silence.', cn: '克制,与沉默并不一样。' },
          { en: 'Being polite is not the same as being honest.', cn: '礼貌与诚实,并不是同一件事。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 50 — Becoming Fluent, Becoming Myself  (CAPSTONE)
  // ========================================================
  {
    id: 50,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'Becoming Fluent, Becoming Myself',
      cn: '流利与自我(收官)',
      slug: 'becoming-fluent-becoming-myself',
    },
    goals: [
      '完成 50 课的学习',
      '能写一篇 reflective essay,回顾自己在英语学习中的成长',
      '能区分自己英语口吻在不同语境下的转变',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Becoming Fluent, Becoming Myself', cn: '流利与自我' },
        sentences: [
          {
            en: 'When I started this course, I introduced myself in a single careful sentence: "I am Mia, and I am learning English."',
            ipa: '/wen aɪ ˈstɑːtɪd ðɪs kɔːs, aɪ ˌɪntrəˈdjuːst maɪˈself ɪn ə ˈsɪŋɡl̩ ˈkeəfʊl ˈsentəns: aɪ æm ˈmɪə, ænd aɪ æm ˈlɜːnɪŋ ˈɪŋɡlɪʃ/',
            cn: '当我开始这门课时,我用一句小心翼翼的句子介绍自己:「我是 Mia,正在学英语。」',
          },
          {
            en: 'A year later, the sentence has not changed; the person inside it has.',
            ipa: '/ə jɪə ˈleɪtə, ðə ˈsentəns həz nɒt tʃeɪndʒd; ðə ˈpɜːsən ɪnˈsaɪd ɪt hæz/',
            cn: '一年过去,那句话本身没变;但那句话里的人变了。',
          },
          {
            en: 'Back then I thought fluency meant speaking quickly, with a confident accent, never stumbling.',
            ipa: '/bæk ðen aɪ θɔːt ˈfluːənsi ment ˈspiːkɪŋ ˈkwɪkli, wɪð ə ˈkɒnfɪdənt ˈæksent, ˈnevə ˈstʌmblɪŋ/',
            cn: '那时,我以为「流利」意味着说得快、口音自信、从不卡顿。',
          },
          {
            en: 'I have come to suspect that fluency is something quieter — the moment when a language stops feeling like a costume and starts feeling like skin.',
            ipa: '/aɪ həv kʌm tuː səˈspekt ðæt ˈfluːənsi ɪz ˈsʌmθɪŋ ˈkwaɪətə — ðə ˈməʊmənt wen ə ˈlæŋɡwɪdʒ stɒps ˈfiːlɪŋ laɪk ə ˈkɒstjuːm ænd stɑːts ˈfiːlɪŋ laɪk skɪn/',
            cn: '现在我渐渐相信:流利是某种更安静的东西——是一门语言不再像戏服,而开始像皮肤的那一刻。',
          },
          {
            en: 'I still make mistakes; I still pause; I still reach for words that do not always arrive.',
            ipa: '/aɪ stɪl meɪk mɪˈsteɪks; aɪ stɪl pɔːz; aɪ stɪl riːtʃ fɔː wɜːdz ðæt duː nɒt ˈɔːlweɪz əˈraɪv/',
            cn: '我依然会犯错;依然会停顿;依然会去够那些不总是肯到来的词。',
          },
          {
            en: 'But my English voice now has its own temperament — slightly more direct than my Chinese voice, slightly more shy than my dialect voice — and I no longer mistake it for someone else\'s.',
            ipa: '/bʌt maɪ ˈɪŋɡlɪʃ vɔɪs naʊ hæz ɪts əʊn ˈtempərəmənt — ˈslaɪtli mɔː dɪˈrekt ðæn maɪ tʃaɪˈniːz vɔɪs, ˈslaɪtli mɔː ʃaɪ ðæn maɪ ˈdaɪəlekt vɔɪs — ænd aɪ nəʊ ˈlɒŋɡə mɪˈsteɪk ɪt fɔː ˈsʌmwʌn elsɪz/',
            cn: '但我的英语声音如今有了自己的脾气——比我的中文声音稍直接,比我的方言声音稍羞怯——我不再把它误认作别人的。',
          },
          {
            en: 'Through these fifty lessons, I learned how to write about a friend who had hurt me, a mountain I did not climb, a letter I almost sent, and a grandmother who carries three languages without naming any of them.',
            ipa: '/θruː ðiːz ˈfɪfti ˈlesənz, aɪ lɜːnd haʊ tuː raɪt əˈbaʊt ə frend huː həd hɜːt miː, ə ˈmaʊntɪn aɪ dɪd nɒt klaɪm, ə ˈletə aɪ ˈɔːlməʊst sent, ænd ə ˈɡrænmʌðə huː ˈkæriz θriː ˈlæŋɡwɪdʒɪz wɪˈðaʊt ˈneɪmɪŋ ˈeni əv ðem/',
            cn: '在这五十课中,我学会了如何写一位曾伤过我的朋友、一座我没去攀的山、一封差点寄出的信,以及一位身怀三种语言却从不命名其中任何一种的祖母。',
          },
          {
            en: 'I learned that grammar is not a cage but a set of small instruments — past perfect for layering memory, future perfect for measuring promises, conditionals for turning regret into a thinkable shape.',
            ipa: '/aɪ lɜːnd ðæt ˈɡræmə ɪz nɒt ə keɪdʒ bʌt ə set əv smɔːl ˈɪnstrəmənts — pɑːst ˈpɜːfɪkt fɔː ˈleɪərɪŋ ˈmeməri, ˈfjuːtʃə ˈpɜːfɪkt fɔː ˈmeʒərɪŋ ˈprɒmɪsɪz, kənˈdɪʃənl̩z fɔː ˈtɜːnɪŋ rɪˈɡret ˈɪntuː ə ˈθɪŋkəbl̩ ʃeɪp/',
            cn: '我学到:语法不是牢笼,而是一组小小的乐器——过去完成时把记忆分层,将来完成时丈量承诺,条件句把悔意调成一个可以被想清楚的形状。',
          },
          {
            en: 'I learned, more importantly, that a second language is not an addition to the self but a new room inside it, where some thoughts can finally find a window.',
            ipa: '/aɪ lɜːnd, mɔːr ɪmˈpɔːtəntli, ðæt ə ˈsekənd ˈlæŋɡwɪdʒ ɪz nɒt ən əˈdɪʃən tuː ðə self bʌt ə njuː ruːm ɪnˈsaɪd ɪt, weə sʌm θɔːts kæn ˈfaɪnəli faɪnd ə ˈwɪndəʊ/',
            cn: '更重要的是,我学到:第二语言并不是添给自我的一件外物,而是自我内部新开的一间屋子——在那里,某些想法终于找到了一扇窗。',
          },
          {
            en: 'There were nights I doubted whether the work was worth it; there were mornings when a single English sentence I had read changed the way I held my body for the rest of the day.',
            ipa: '/ðeə wɜː naɪts aɪ ˈdaʊtɪd ˈweðə ðə wɜːk wɒz wɜːθ ɪt; ðeə wɜː ˈmɔːnɪŋz wen ə ˈsɪŋɡl̩ ˈɪŋɡlɪʃ ˈsentəns aɪ həd red tʃeɪndʒd ðə weɪ aɪ held maɪ ˈbɒdi fɔː ðə rest əv ðə deɪ/',
            cn: '有些夜晚,我会怀疑这一切是否值得;也有些清晨,一句我读过的英文,改变了我那一整天身体的姿态。',
          },
          {
            en: 'I no longer believe that "becoming fluent" and "becoming myself" are two different projects.',
            ipa: '/aɪ nəʊ ˈlɒŋɡə bɪˈliːv ðæt bɪˈkʌmɪŋ ˈfluːənt ænd bɪˈkʌmɪŋ maɪˈself ɑː tuː ˈdɪfrənt ˈprɒdʒekts/',
            cn: '我不再相信「变得流利」与「成为自己」是两件不同的工程。',
          },
          {
            en: 'They are the same long, slow, mostly invisible work — the work of finding language honest enough to carry me, and of becoming a person worth carrying with that language.',
            ipa: '/ðeɪ ɑː ðə seɪm lɒŋ, sləʊ, ˈməʊstli ɪnˈvɪzəbl̩ wɜːk — ðə wɜːk əv ˈfaɪndɪŋ ˈlæŋɡwɪdʒ ˈɒnɪst ɪˈnʌf tuː ˈkæri miː, ænd əv bɪˈkʌmɪŋ ə ˈpɜːsən wɜːθ ˈkæriɪŋ wɪð ðæt ˈlæŋɡwɪdʒ/',
            cn: '它们是同一项漫长、缓慢、大半看不见的工作——一面是找到一种诚实到足以承载我的语言,一面是把自己活成一个值得被这种语言承载的人。',
          },
          {
            en: 'When I look back at the girl who introduced herself in one careful sentence, I do not feel proud, exactly; I feel grateful — that she did not stop at lesson eight, or twenty-five, or forty-two.',
            ipa: '/wen aɪ lʊk bæk æt ðə ɡɜːl huː ˌɪntrəˈdjuːst hɜːˈself ɪn wʌn ˈkeəfʊl ˈsentəns, aɪ duː nɒt fiːl praʊd, ɪɡˈzæktli; aɪ fiːl ˈɡreɪtfʊl — ðæt ʃiː dɪd nɒt stɒp æt ˈlesən eɪt, ɔː ˈtwenti-faɪv, ɔː ˈfɔːti-tuː/',
            cn: '当我回望那位用一句小心翼翼的句子介绍自己的女孩,我并不准确地觉得骄傲;我觉得感激——感激她没有在第八课、第二十五课、第四十二课停下。',
          },
          {
            en: 'And so, at the end of fifty lessons, I will introduce myself again — in the same careful sentence, in a much wider voice: "I am Mia, and I am, still, learning English."',
            ipa: '/ænd səʊ, æt ði end əv ˈfɪfti ˈlesənz, aɪ wɪl ˌɪntrəˈdjuːs maɪˈself əˈɡen — ɪn ðə seɪm ˈkeəfʊl ˈsentəns, ɪn ə mʌtʃ ˈwaɪdə vɔɪs: aɪ æm ˈmɪə, ænd aɪ æm, stɪl, ˈlɜːnɪŋ ˈɪŋɡlɪʃ/',
            cn: '于是,在五十课的尽头,我会再次介绍自己——用同一句小心翼翼的句子,用一种宽阔得多的嗓音:「我是 Mia,而我,仍在学英语。」',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'What Comes After Fifty', cn: '五十之后,接下去的事' },
        sentences: [
          {
            en: 'Lesson fifty is not a finish line; it is a doorway into a longer corridor.',
            ipa: '/ˈlesən ˈfɪfti ɪz nɒt ə ˈfɪnɪʃ laɪn; ɪt ɪz ə ˈdɔːweɪ ˈɪntuː ə ˈlɒŋɡə ˈkɒrɪdɔː/',
            cn: '第五十课不是终点线;它是一条更长走廊的入口。',
          },
          {
            en: 'Next year I will be in 高二, balancing maths against essays, science against the literature I love.',
            ipa: '/nekst jɪə aɪ wɪl biː ɪn ɡāo èr, ˈbælənsɪŋ mæθs əˈɡenst ˈeseɪz, ˈsaɪəns əˈɡenst ðə ˈlɪtərətʃə aɪ lʌv/',
            cn: '明年我将进入高二,在数学与作文之间、在理科与我所爱的文学之间寻找平衡。',
          },
          {
            en: 'Sometime over the next two years, I will sit an IELTS or a similar exam — not because the score will define me, but because the preparation will stretch me.',
            ipa: '/ˈsʌmtaɪm ˈəʊvə ðə nekst tuː jɪəz, aɪ wɪl sɪt ən ˈaɪelts ɔː ə ˈsɪmɪlər ɪɡˈzæm — nɒt bɪˈkɒz ðə skɔː wɪl dɪˈfaɪn miː, bʌt bɪˈkɒz ðə ˌprepəˈreɪʃən wɪl stretʃ miː/',
            cn: '在接下来的两年里,我会去考一次雅思或类似的考试——不是因为分数会定义我,而是因为备考会让我延展。',
          },
          {
            en: 'I will keep reading novels in English, slowly, with a pencil in my hand.',
            ipa: '/aɪ wɪl kiːp ˈriːdɪŋ ˈnɒvəlz ɪn ˈɪŋɡlɪʃ, ˈsləʊli, wɪð ə ˈpensɪl ɪn maɪ hænd/',
            cn: '我会继续慢慢地读英文小说,手里握一支铅笔。',
          },
          {
            en: 'I will keep writing, even when no one is reading; especially when no one is reading.',
            ipa: '/aɪ wɪl kiːp ˈraɪtɪŋ, ˈiːvən wen nəʊ wʌn ɪz ˈriːdɪŋ; ɪˈspeʃəli wen nəʊ wʌn ɪz ˈriːdɪŋ/',
            cn: '我会继续写下去,哪怕没人在读;尤其是在没人读的时候。',
          },
          {
            en: 'And one day, perhaps in a university classroom in another city, I hope to meet someone who reads what I have written and says, "I felt that, too."',
            ipa: '/ænd wʌn deɪ, pəˈhæps ɪn ə ˌjuːnɪˈvɜːsəti ˈklɑːsruːm ɪn əˈnʌðə ˈsɪti, aɪ həʊp tuː miːt ˈsʌmwʌn huː riːdz wɒt aɪ həv ˈrɪtən ænd sez, aɪ felt ðæt, tuː/',
            cn: '而有一天,也许在另一座城市的大学教室里,我希望遇见一个人,读到我写下的东西,然后对我说:「我也曾这样感受过。」',
          },
          {
            en: 'That, more than any score, would be the proof that the language has done what languages are for.',
            ipa: '/ðæt, mɔː ðæn ˈeni skɔː, wʊd biː ðə pruːf ðæt ðə ˈlæŋɡwɪdʒ həz dʌn wɒt ˈlæŋɡwɪdʒɪz ɑː fɔː/',
            cn: '那比任何一个分数都更能证明:这门语言已经做成了语言之所以为语言的事。',
          },
        ],
      },
    ],
    dialogue: {
      scene: {
        en: 'On the evening she finishes Lesson 50, Mia talks with her younger sister Lily about how her English has changed.',
        cn: '完成第五十课的那个傍晚,Mia 和小妹 Lily 聊起自己英文的变化。',
      },
      lines: [
        { speaker: 'Lily', en: "So you finished it. All fifty?", ipa: '/səʊ juː ˈfɪnɪʃt ɪt. ɔːl ˈfɪfti/', cn: '所以你做完了?五十课全部?' },
        { speaker: 'Mia', en: 'All fifty. Though "finished" is the wrong word — I just stopped at the place the book stopped.', ipa: '/ɔːl ˈfɪfti. ðəʊ ˈfɪnɪʃt ɪz ðə rɒŋ wɜːd — aɪ dʒʌst stɒpt æt ðə pleɪs ðə bʊk stɒpt/', cn: '五十全部。但「做完」并不是合适的词——我只是在课本停下的地方停下而已。' },
        { speaker: 'Lily', en: "Do you feel different?", ipa: '/duː juː fiːl ˈdɪfrənt/', cn: '你觉得自己变了吗?' },
        { speaker: 'Mia', en: "I feel less afraid of English. And, in a strange way, less afraid of myself in English. Those two things turned out to be the same thing.", ipa: '/aɪ fiːl les əˈfreɪd əv ˈɪŋɡlɪʃ. ænd, ɪn ə streɪndʒ weɪ, les əˈfreɪd əv maɪˈself ɪn ˈɪŋɡlɪʃ. ðəʊz tuː θɪŋz tɜːnd aʊt tuː biː ðə seɪm θɪŋ/', cn: '我对英语的害怕少了一些。而且,以一种奇怪的方式,我对「英语里的自己」也少怕了一些。后来发现,这两件事其实是同一件事。' },
        { speaker: 'Lily', en: "Will you teach me when I get older?", ipa: '/wɪl juː tiːtʃ miː wen aɪ ɡet ˈəʊldə/', cn: '我大一点的时候,你会教我吗?' },
        { speaker: 'Mia', en: "I will not exactly teach you. I will sit beside you and read with you, and we will figure out which sentences want to belong to you.", ipa: '/aɪ wɪl nɒt ɪɡˈzæktli tiːtʃ juː. aɪ wɪl sɪt bɪˈsaɪd juː ænd riːd wɪð juː, ænd wiː wɪl ˈfɪɡə aʊt wɪtʃ ˈsentənsɪz wɒnt tuː bɪˈlɒŋ tuː juː/', cn: '我不会真正「教」你。我会坐在你旁边,陪你一起读;然后我们一起弄清楚:哪些句子,愿意成为你的。' },
        { speaker: 'Lily', en: "That sounds nicer than a lesson.", ipa: '/ðæt saʊndz ˈnaɪsə ðæn ə ˈlesən/', cn: '那比一节课要好听多了。' },
      ],
    },
    questions: [
      {
        q: { en: 'How has the narrator\'s definition of "fluency" changed over the course?', ipa: '/haʊ həz ðə ˈnæreɪtəz ˌdefɪˈnɪʃən əv ˈfluːənsi tʃeɪndʒd ˈəʊvə ðə kɔːs/', cn: '一年下来,叙述者对「流利」的理解发生了怎样的变化?' },
        a: { en: "From speaking quickly with a confident accent to the moment when a language stops feeling like a costume and starts feeling like skin.", ipa: '/frɒm ˈspiːkɪŋ ˈkwɪkli wɪð ə ˈkɒnfɪdənt ˈæksent tuː ðə ˈməʊmənt wen ə ˈlæŋɡwɪdʒ stɒps ˈfiːlɪŋ laɪk ə ˈkɒstjuːm ænd stɑːts ˈfiːlɪŋ laɪk skɪn/', cn: '从「说得快、有自信口音」转变为「语言不再像戏服、开始像皮肤的那一刻」。' },
      },
      {
        q: { en: 'What metaphor does the narrator use to describe a second language inside the self?', ipa: '/wɒt ˈmetəfə dʌz ðə ˈnæreɪtə juːz tuː dɪˈskraɪb ə ˈsekənd ˈlæŋɡwɪdʒ ɪnˈsaɪd ðə self/', cn: '叙述者用什么比喻来描述「自我内部的第二语言」?' },
        a: { en: "She calls it a new room inside the self where some thoughts can finally find a window.", ipa: '/ʃiː kɔːlz ɪt ə njuː ruːm ɪnˈsaɪd ðə self weə sʌm θɔːts kæn ˈfaɪnəli faɪnd ə ˈwɪndəʊ/', cn: '把它形容为自我内部新开的一间屋子——某些想法终于在那里找到一扇窗。' },
      },
      {
        q: { en: 'Why does the narrator feel grateful rather than proud at the end of the course?', ipa: '/waɪ dʌz ðə ˈnæreɪtə fiːl ˈɡreɪtfʊl ˈrɑːðə ðæn praʊd æt ði end əv ðə kɔːs/', cn: '在课程结束时,叙述者为何感到「感激」而非「骄傲」?' },
        a: { en: "Because the past version of her could have stopped at many lessons but did not, and the persistence is what she values most.", ipa: '/bɪˈkɒz ðə pɑːst ˈvɜːʒən əv hɜː kʊd həv stɒpt æt ˈmeni ˈlesənz bʌt dɪd nɒt, ænd ðə pəˈsɪstəns ɪz wɒt ʃiː ˈvæljuːz məʊst/', cn: '因为过去那个版本的她本可以在许多课停下,却没有停;她最珍视的正是这份「未停下」。' },
      },
      {
        q: { en: 'In the dialogue, why does Mia say "finished" is the wrong word?', ipa: '/ɪn ðə ˈdaɪəlɒɡ, waɪ dʌz ˈmɪə seɪ ˈfɪnɪʃt ɪz ðə rɒŋ wɜːd/', cn: '对话中,Mia 为何说「做完」并不是合适的词?' },
        a: { en: "Because the book has fifty lessons, but learning English does not really end — she just stopped where the book stopped.", ipa: '/bɪˈkɒz ðə bʊk hæz ˈfɪfti ˈlesənz, bʌt ˈlɜːnɪŋ ˈɪŋɡlɪʃ dʌz nɒt ˈrɪəli end — ʃiː dʒʌst stɒpt weə ðə bʊk stɒpt/', cn: '因为书有五十课,但学英语并不会真正结束——她只是在书停下的地方停下而已。' },
        hint: '注意她对 "finished" 的修正。',
      },
      {
        q: { en: 'How does the closing sentence echo Lesson 1, and how is it different?', ipa: '/haʊ dʌz ðə ˈkləʊzɪŋ ˈsentəns ˈekəʊ ˈlesən wʌn, ænd haʊ ɪz ɪt ˈdɪfrənt/', cn: '收尾句如何呼应第一课?又有什么不同?' },
        a: { en: 'It uses the same self-introduction sentence ("I am Mia, and I am learning English") but adds the word "still", suggesting the journey continues, with a wider voice behind the same words.', ipa: '/ɪt ˈjuːzɪz ðə seɪm self-ˌɪntrəˈdʌkʃən ˈsentəns bʌt ædz ðə wɜːd stɪl, səˈdʒestɪŋ ðə ˈdʒɜːni kənˈtɪnjuːz, wɪð ə ˈwaɪdə vɔɪs bɪˈhaɪnd ðə seɪm wɜːdz/', cn: '收尾使用了第一课同一句自我介绍("I am Mia, and I am learning English"),但加上了 "still",暗示旅程仍在继续——同样的字句背后,是更宽阔的嗓音。' },
      },
    ],
    vocabulary: [
      { text: 'fluency', ipa: '/ˈfluːənsi/', syllables: ['flu', 'en', 'cy'], pos: 'noun', meaning: '流利度', cefr: 'B2' },
      { text: 'fluent', ipa: '/ˈfluːənt/', syllables: ['flu', 'ent'], pos: 'adjective', meaning: '流利的', cefr: 'B1' },
      { text: 'voice', ipa: '/vɔɪs/', syllables: ['voice'], pos: 'noun', meaning: '嗓音;表达风格', cefr: 'B1' },
      { text: 'costume', ipa: '/ˈkɒstjuːm/', syllables: ['cos', 'tume'], pos: 'noun', meaning: '戏服;装束', cefr: 'B1' },
      { text: 'skin', ipa: '/skɪn/', syllables: ['skin'], pos: 'noun', meaning: '皮肤', cefr: 'A2' },
      { text: 'stumble', ipa: '/ˈstʌmbl̩/', syllables: ['stum', 'ble'], pos: 'verb', meaning: '绊倒;说话卡顿', cefr: 'B2' },
      { text: 'accent', ipa: '/ˈæksent/', syllables: ['ac', 'cent'], pos: 'noun', meaning: '口音', cefr: 'B1' },
      { text: 'instrument', ipa: '/ˈɪnstrəmənt/', syllables: ['in', 'stru', 'ment'], pos: 'noun', meaning: '乐器;工具', cefr: 'B1' },
      { text: 'cage', ipa: '/keɪdʒ/', syllables: ['cage'], pos: 'noun', meaning: '笼子', cefr: 'B1' },
      { text: 'thinkable', ipa: '/ˈθɪŋkəbl̩/', syllables: ['think', 'a', 'ble'], pos: 'adjective', meaning: '可被想清楚的', cefr: 'B2' },
      { text: 'addition', ipa: '/əˈdɪʃən/', syllables: ['ad', 'di', 'tion'], pos: 'noun', meaning: '增添;添加', cefr: 'B1' },
      { text: 'window', ipa: '/ˈwɪndəʊ/', syllables: ['win', 'dow'], pos: 'noun', meaning: '窗户;通道', cefr: 'A1' },
      { text: 'doubt', ipa: '/daʊt/', syllables: ['doubt'], pos: 'verb', meaning: '怀疑', cefr: 'B1' },
      { text: 'invisible', ipa: '/ɪnˈvɪzəbl̩/', syllables: ['in', 'vis', 'i', 'ble'], pos: 'adjective', meaning: '看不见的', cefr: 'B2' },
      { text: 'grateful', ipa: '/ˈɡreɪtfʊl/', syllables: ['grate', 'ful'], pos: 'adjective', meaning: '感激的', cefr: 'B1' },
      { text: 'proud', ipa: '/praʊd/', syllables: ['proud'], pos: 'adjective', meaning: '骄傲的', cefr: 'A2' },
      { text: 'stretch', ipa: '/stretʃ/', syllables: ['stretch'], pos: 'verb', meaning: '伸展;延展(能力)', cefr: 'B1' },
      { text: 'pencil', ipa: '/ˈpensɪl/', syllables: ['pen', 'cil'], pos: 'noun', meaning: '铅笔', cefr: 'A1' },
      { text: 'novel', ipa: '/ˈnɒvəl/', syllables: ['nov', 'el'], pos: 'noun', meaning: '小说', cefr: 'B1' },
      { text: 'proof', ipa: '/pruːf/', syllables: ['proof'], pos: 'noun', meaning: '证明;证据', cefr: 'B1' },
      { text: 'literature', ipa: '/ˈlɪtərətʃə/', syllables: ['lit', 'er', 'a', 'ture'], pos: 'noun', meaning: '文学', cefr: 'B1' },
      { text: 'introduce', ipa: '/ˌɪntrəˈdjuːs/', syllables: ['in', 'tro', 'duce'], pos: 'verb', meaning: '介绍', cefr: 'A2' },
      { text: 'figure out', ipa: '/ˈfɪɡər aʊt/', pos: 'phrase', meaning: '弄清楚;搞明白', cefr: 'B1' },
      { text: 'sit an exam', ipa: '/sɪt ən ɪɡˈzæm/', pos: 'phrase', meaning: '参加考试(英式)', cefr: 'B2' },
      { text: 'finish line', ipa: '/ˈfɪnɪʃ laɪn/', pos: 'phrase', meaning: '终点线', cefr: 'B1' },
      { text: 'turn out to be', ipa: '/tɜːn aʊt tuː biː/', pos: 'phrase', meaning: '结果证明是', cefr: 'B1' },
      { text: 'reach for', ipa: '/riːtʃ fɔː/', pos: 'phrase', meaning: '伸手去够', cefr: 'B1' },
      { text: 'beside', ipa: '/bɪˈsaɪd/', syllables: ['be', 'side'], pos: 'preposition', meaning: '在...旁边', cefr: 'A2' },
      { text: 'project', ipa: '/ˈprɒdʒekt/', syllables: ['pro', 'ject'], pos: 'noun', meaning: '工程;项目', cefr: 'B1' },
    ],
    grammar: [
      {
        pattern: '总括 · what I now use naturally',
        name: '一年下来,我已自然内化的句法',
        explain: '走完五十课,你已能自然使用以下七种结构。它们已不只是「语法点」,而是表达自我的工具。继续阅读和写作时,把它们当作肌肉,而不是规则。',
        examples: [
          { en: '1) Past perfect for layered narration: "I had folded it... before I stopped on the bridge."', cn: '过去完成时,用以分层叙事:把过去再分出更早的过去。' },
          { en: '2) Future perfect / continuous for aspirations: "By next year, I will have finished... I will be carrying questions..."', cn: '将来完成时 / 将来进行时,用以谈论展望与未来的状态。' },
          { en: '3) Unreal past conditional for reflection: "If I had sent it, I would have been right."', cn: '过去虚拟条件句,用以反思未发生的选择。' },
          { en: '4) Relative clauses (defining and non-defining): "a friend who had hurt me", "my grandmother, whose memory has begun to slip,..."', cn: '限定与非限定关系从句,使描述更精细、有层次。' },
          { en: '5) Concession with although / while / nor: "Although it earns no medals,..."', cn: '让步从句与否定倒装,搭建有层次的论述。' },
          { en: '6) Cleft and emphasis: "It is the patient stacking of today and today and today."', cn: '强调句与分裂句,把核心意思推到台前。' },
          { en: '7) Metalinguistic reflection: "in English / in Chinese / in dialect"; "what I refuse to say"; "becoming fluent, becoming myself".', cn: '元语言式表达:用语言谈论语言、谈论自我。' },
        ],
      },
      {
        pattern: 'Reflective essay structure',
        name: '反思性散文的篇章节奏',
        explain: '反思性散文常采用「过去 → 现在 → 未来」的时态推移,以个体经验为锚,以一个核心隐喻贯穿全文。开头与结尾相互呼应(如本课首尾都用同一句自我介绍),使文章成为一个回环。',
        examples: [
          { en: 'Opening: a concrete moment in the past.', cn: '开头:一个具体的过去时刻。' },
          { en: 'Middle: insight expressed in present tense.', cn: '中段:以现在时表达的领悟。' },
          { en: 'Closing: a forward-looking sentence that echoes the opening.', cn: '结尾:面向未来、呼应开头的句子。' },
        ],
      },
      {
        pattern: 'no longer + V (negation of habit / belief)',
        name: '"no longer" 表否定持续',
        explain: '"no longer" 用于否定一个曾经成立、现在已不再成立的状态或习惯。位置常在助动词之后或主动词之前;比 "not... anymore" 更书面、更克制。',
        examples: [
          { en: 'I no longer mistake it for someone else\'s.', cn: '我不再把它误认作别人的。' },
          { en: 'She no longer believes the two are different projects.', cn: '她不再相信这两件事是不同的工程。' },
        ],
      },
      {
        pattern: 'X is not A but B (corrective parallelism)',
        name: '"不是 A 而是 B" 的修正式平行',
        explain: '通过先否定一种常见说法、再提出更准确的另一种,使语气具有审慎与论辩感。常用于反思与议论的关键点。',
        examples: [
          { en: 'A second language is not an addition to the self but a new room inside it.', cn: '第二语言不是添给自我的外物,而是自我内部新开的一间屋子。' },
          { en: 'Restraint is not silence but patience.', cn: '克制不是沉默,而是耐心。' },
        ],
      },
      {
        pattern: '"becoming X, becoming Y" (parallel gerund title structure)',
        name: '动名词并列的标题与主题句结构',
        explain: '将两个动名词以并列形式放在标题或主题句中,使读者把两个看似不同的过程理解为同一进程。本课标题 "Becoming Fluent, Becoming Myself" 正是这种结构,呼应了课程的总主题。',
        examples: [
          { en: 'Becoming fluent, becoming myself.', cn: '变得流利,成为自己。' },
          { en: 'Reading slowly, listening better.', cn: '慢一点读,好一点听。' },
        ],
      },
    ],
  },
];
