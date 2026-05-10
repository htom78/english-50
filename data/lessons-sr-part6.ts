// ============================================================
// lessons-sr-part6.ts
// English 50 · Track SR · Lesson 36-42 (C3 tail + C4 head)
// ============================================================

import type { Lesson } from './types';

export const lessonsSrPart6: Lesson[] = [

  // ========================================================
  // Lesson 36 — What School Doesn't Teach
  // ========================================================
  {
    id: 36,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: "What School Doesn't Teach",
      cn: '学校教不到的东西',
      slug: 'what-school-doesnt-teach',
    },
    goals: [
      '能用 hypothetical "would" 谈论假设课程与缺失内容',
      '能区分 curriculum / syllabus / life skill 的语义层次',
      '能写一段 200 词议论文,论述教育空缺',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: "What School Doesn't Teach", cn: '学校教不到的东西' },
        sentences: [
          {
            en: 'Every student who has sat through a long school year would probably agree that the curriculum is generous with facts but stingy with life skills.',
            ipa: '/ˈevri ˈstjuːdənt huː həz sæt θruː ə lɒŋ skuːl jɪə wʊd ˈprɒbəbli əˈɡriː ðət ðə kəˈrɪkjʊləm ɪz ˈdʒenərəs wɪð fækts bʌt ˈstɪndʒi wɪð laɪf skɪlz/',
            cn: '凡是熬过漫长学年的学生大概都会同意:课程在事实上很慷慨,在生活技能上却很吝啬。',
          },
          {
            en: 'We learn the dates of distant wars, yet few of us would know how to read a rental contract without panicking.',
            ipa: '/wiː lɜːn ðə deɪts əv ˈdɪstənt wɔːz jet fjuː əv ʌs wʊd nəʊ haʊ tə riːd ə ˈrentl ˈkɒntrækt wɪˈðaʊt ˈpænɪkɪŋ/',
            cn: '我们学得到遥远战争的年份,却很少有人能在不慌乱的情况下读懂一份租房合同。',
          },
          {
            en: 'If schools added a single weekly hour on practical living, it would not displace literature or science; it would simply give them context.',
            ipa: '/ɪf skuːlz ˈædɪd ə ˈsɪŋɡl ˈwiːkli ˈaʊə ɒn ˈpræktɪkl ˈlɪvɪŋ ɪt wʊd nɒt dɪsˈpleɪs ˈlɪtrətʃə ɔː ˈsaɪəns ɪt wʊd ˈsɪmpli ɡɪv ðəm ˈkɒntekst/',
            cn: '如果学校每周加一小时关于实际生活的内容,并不会挤掉文学或科学,只会给它们一个语境。',
          },
          {
            en: 'Imagine a class where students would draft a budget, compare interest rates, and learn what taxes actually fund.',
            ipa: '/ɪˈmædʒɪn ə klɑːs weə ˈstjuːdənts wʊd drɑːft ə ˈbʌdʒɪt kəmˈpeə ˈɪntrəst reɪts ənd lɜːn wɒt ˈtæksɪz ˈæktʃʊəli fʌnd/',
            cn: '设想一节课,学生在其中起草预算、比较利率、并理解税收究竟用在哪里。',
          },
          {
            en: 'Such lessons would not feel academic, but they would protect graduates from decisions made out of pure ignorance.',
            ipa: '/sʌtʃ ˈlesnz wʊd nɒt fiːl ˌækəˈdemɪk bʌt ðeɪ wʊd prəˈtekt ˈɡrædʒuəts frəm dɪˈsɪʒnz meɪd aʊt əv pjʊə ˈɪɡnərəns/',
            cn: '这样的课不会显得学术,但能保护毕业生免于因纯粹的无知而做出的选择。',
          },
          {
            en: 'Moreover, the gap is not only financial; emotional literacy is equally absent.',
            ipa: '/mɔːˈrəʊvə ðə ɡæp ɪz nɒt ˈəʊnli faɪˈnænʃəl ɪˈməʊʃənl ˈlɪtərəsi ɪz ˈiːkwəli ˈæbsənt/',
            cn: '而且,这种空缺不仅是财务上的;情感素养同样缺席。',
          },
          {
            en: 'A teenager who could name three Shakespeare plays might still struggle to name what they feel after a friendship ends.',
            ipa: '/ə ˈtiːneɪdʒə huː kʊd neɪm θriː ˈʃeɪkspɪə pleɪz maɪt stɪl ˈstrʌɡl tə neɪm wɒt ðeɪ fiːl ˈɑːftə ə ˈfrendʃɪp endz/',
            cn: '一个能说出三部莎士比亚剧名的少年,在友情结束后却可能说不出自己的感受。',
          },
          {
            en: 'However, defenders of the current system argue that homes, not classrooms, should teach these things.',
            ipa: '/haʊˈevə dɪˈfendəz əv ðə ˈkʌrənt ˈsɪstəm ˈɑːɡjuː ðət həʊmz nɒt ˈklɑːsruːmz ʃʊd tiːtʃ ðiːz θɪŋz/',
            cn: '然而,现行体制的捍卫者会说:这些应当由家庭而非课堂来教。',
          },
          {
            en: 'Yet not every household has the time, patience, or expertise to fill that gap.',
            ipa: '/jet nɒt ˈevri ˈhaʊshəʊld həz ðə taɪm ˈpeɪʃəns ɔːr ˌekspɜːˈtiːz tə fɪl ðæt ɡæp/',
            cn: '可并非每个家庭都有时间、耐心或能力去填补这个空白。',
          },
          {
            en: 'In contrast, a public curriculum would reach every student equally, regardless of their parents\' background.',
            ipa: '/ɪn ˈkɒntrɑːst ə ˈpʌblɪk kəˈrɪkjʊləm wʊd riːtʃ ˈevri ˈstjuːdənt ˈiːkwəli rɪˈɡɑːdləs əv ðeə ˈpeərənts ˈbækɡraʊnd/',
            cn: '相反,公立课程能够平等地触及每一个学生,不论家庭背景。',
          },
          {
            en: 'Perhaps the truest measure of education is not what we remember on the exam, but what we can do on the morning after graduation.',
            ipa: '/pəˈhæps ðə ˈtruːɪst ˈmeʒə əv ˌedʒʊˈkeɪʃn ɪz nɒt wɒt wiː rɪˈmembə ɒn ði ɪɡˈzæm bʌt wɒt wiː kæn duː ɒn ðə ˈmɔːnɪŋ ˈɑːftə ˌɡrædʒuˈeɪʃn/',
            cn: '也许衡量教育最真实的标准,不是我们在考试时记住了什么,而是毕业后第二天早晨我们能做什么。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Note from a Recent Graduate', cn: '一位刚毕业学生的便条' },
        sentences: [
          {
            en: 'Three months after graduation, I realised the formula for a quadratic equation would not pay my electricity bill.',
            ipa: '/θriː mʌnθs ˈɑːftə ˌɡrædʒuˈeɪʃn aɪ ˈrɪəlaɪzd ðə ˈfɔːmjʊlə fɔːr ə kwɒˈdrætɪk ɪˈkweɪʒn wʊd nɒt peɪ maɪ ɪˌlekˈtrɪsəti bɪl/',
            cn: '毕业三个月后,我意识到一元二次方程的公式付不了我的电费。',
          },
          {
            en: 'I had to teach myself how to file taxes through a video that paused every three minutes for advertising.',
            ipa: '/aɪ hæd tə tiːtʃ maɪˈself haʊ tə faɪl ˈtæksɪz θruː ə ˈvɪdiəʊ ðæt pɔːzd ˈevri θriː ˈmɪnɪts fər ˈædvətaɪzɪŋ/',
            cn: '我得靠一段每三分钟就暂停插广告的视频自学报税。',
          },
          {
            en: 'It would have been kinder if a teacher had walked me through the form once.',
            ipa: '/ɪt wʊd həv biːn ˈkaɪndə ɪf ə ˈtiːtʃə hæd wɔːkt miː θruː ðə fɔːm wʌns/',
            cn: '如果有位老师当时带我走过一次表格,就温柔得多了。',
          },
          {
            en: 'I do not blame my school; the curriculum was crowded, and time is finite.',
            ipa: '/aɪ duː nɒt bleɪm maɪ skuːl ðə kəˈrɪkjʊləm wəz ˈkraʊdɪd ənd taɪm ɪz ˈfaɪnaɪt/',
            cn: '我不怪学校:课程紧、时间有限。',
          },
          {
            en: 'Still, an honest hour on adult life would have saved me weeks of confusion.',
            ipa: '/stɪl ən ˈɒnɪst ˈaʊə ɒn ˈædʌlt laɪf wʊd həv seɪvd miː wiːks əv kənˈfjuːʒn/',
            cn: '可一节诚实地讲讲成年生活的课,本可以替我省下数周困惑。',
          },
          {
            en: 'Now I share what I learn with younger cousins, hoping they would not start as blind as I did.',
            ipa: '/naʊ aɪ ʃeə wɒt aɪ lɜːn wɪð ˈjʌŋɡə ˈkʌznz ˈhəʊpɪŋ ðeɪ wʊd nɒt stɑːt əz blaɪnd əz aɪ dɪd/',
            cn: '现在我把学到的东西分享给年幼的表弟妹,希望他们起步时不会像我那样懵。',
          },
          {
            en: 'Education, in the end, is what we pass forward when no one is grading us.',
            ipa: '/ˌedʒʊˈkeɪʃn ɪn ði end ɪz wɒt wiː pɑːs ˈfɔːwəd wen nəʊ wʌn ɪz ˈɡreɪdɪŋ ʌs/',
            cn: '说到底,教育就是没有人打分时我们仍愿往下传递的东西。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Sophie and Alex compare what they wish school had taught.', cn: 'Sophie 和 Alex 比较他们希望学校教过的内容。' },
      lines: [
        {
          speaker: 'Sophie',
          en: 'If our school added one optional class, what would you pick?',
          ipa: '/ɪf ˈaʊə skuːl ˈædɪd wʌn ˈɒpʃənl klɑːs wɒt wʊd juː pɪk/',
          cn: '如果学校加一节选修课,你会选什么?',
        },
        {
          speaker: 'Alex',
          en: 'Personal finance, easily. I would pay attention every minute.',
          ipa: '/ˈpɜːsənl ˈfaɪnæns ˈiːzɪli aɪ wʊd peɪ əˈtenʃn ˈevri ˈmɪnɪt/',
          cn: '当然是个人理财,我每一分钟都会认真听。',
        },
        {
          speaker: 'Sophie',
          en: 'I would choose conflict resolution. We argue about everything but never learn how.',
          ipa: '/aɪ wʊd tʃuːz ˈkɒnflɪkt ˌrezəˈluːʃn wiː ˈɑːɡjuː əˈbaʊt ˈevriθɪŋ bʌt ˈnevə lɜːn haʊ/',
          cn: '我会选冲突解决。我们什么都吵,却没人教过怎么吵。',
        },
        {
          speaker: 'Alex',
          en: 'That is a real gap. Most adults still cannot disagree without sulking.',
          ipa: '/ðæt ɪz ə rɪəl ɡæp məʊst ˈædʌlts stɪl ˈkænɒt ˌdɪsəˈɡriː wɪˈðaʊt ˈsʌlkɪŋ/',
          cn: '这是个真实的空缺。大多数成年人至今争执起来不会不闷气。',
        },
        {
          speaker: 'Sophie',
          en: 'Maybe one day a school would treat life skills as seriously as algebra.',
          ipa: '/ˈmeɪbi wʌn deɪ ə skuːl wʊd triːt laɪf skɪlz əz ˈsɪərɪəsli əz ˈældʒɪbrə/',
          cn: '也许有一天某所学校会像对待代数一样认真对待生活技能。',
        },
        {
          speaker: 'Alex',
          en: 'Until then, we just have to teach each other in the corridors.',
          ipa: '/ʌnˈtɪl ðen wiː dʒʌst hæv tə tiːtʃ iːtʃ ˈʌðər ɪn ðə ˈkɒrɪdɔːz/',
          cn: '在那之前,我们只能在走廊里互相教。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'According to the main article, what is the curriculum "stingy with"?', ipa: '/əˈkɔːdɪŋ tə ðə meɪn ˈɑːtɪkl wɒt ɪz ðə kəˈrɪkjʊləm ˈstɪndʒi wɪð/', cn: '根据主篇,课程在哪方面"吝啬"?' },
        a: { en: 'It is stingy with practical life skills.', ipa: '/ɪt ɪz ˈstɪndʒi wɪð ˈpræktɪkl laɪf skɪlz/', cn: '它在实用生活技能上很吝啬。' },
      },
      {
        q: { en: 'Why does the author say homes cannot fully replace school here?', ipa: '/waɪ dʌz ði ˈɔːθə seɪ həʊmz ˈkænɒt ˈfʊli rɪˈpleɪs skuːl hɪə/', cn: '作者为何说家庭无法完全替代学校?' },
        a: { en: 'Because not every household has the time, patience, or expertise to fill the gap.', ipa: '/bɪˈkɒz nɒt ˈevri ˈhaʊshəʊld həz ðə taɪm ˈpeɪʃəns ɔːr ˌekspɜːˈtiːz tə fɪl ðə ɡæp/', cn: '因为并非每个家庭都有时间、耐心或专业能力填补这个空白。' },
        hint: '注意 in contrast 那段',
      },
      {
        q: { en: 'What does the graduate in the companion piece teach her cousins?', ipa: '/wɒt dʌz ðə ˈɡrædʒuət ɪn ðə kəmˈpænjən piːs tiːtʃ hə ˈkʌznz/', cn: '配篇里的毕业生在教表弟妹什么?' },
        a: { en: 'She shares the practical lessons she has learned since graduating.', ipa: '/ʃiː ʃeəz ðə ˈpræktɪkl ˈlesnz ʃiː həz lɜːnd sɪns ˌɡrædʒuˈeɪtɪŋ/', cn: '她把毕业后学到的实用知识分享给他们。' },
      },
      {
        q: { en: 'In the dialogue, what does Sophie pick and why?', ipa: '/ɪn ðə ˈdaɪəlɒɡ wɒt dʌz ˈsəʊfi pɪk ənd waɪ/', cn: '对话中 Sophie 选了什么?为什么?' },
        a: { en: 'Conflict resolution, because people argue often but are never taught how.', ipa: '/ˈkɒnflɪkt ˌrezəˈluːʃn bɪˈkɒz ˈpiːpl ˈɑːɡjuː ˈɒfn bʌt ɑː ˈnevə tɔːt haʊ/', cn: '冲突解决,因为人们常争执却没人教过怎么处理。' },
      },
      {
        q: { en: 'What is the main idea of the closing sentence in the article?', ipa: '/wɒt ɪz ðə meɪn aɪˈdɪə əv ðə ˈkləʊzɪŋ ˈsentəns ɪn ði ˈɑːtɪkl/', cn: '主篇结尾句的中心思想是什么?' },
        a: { en: 'Real education is measured by what we can do after school, not by exam recall.', ipa: '/rɪəl ˌedʒʊˈkeɪʃn ɪz ˈmeʒəd baɪ wɒt wiː kæn duː ˈɑːftə skuːl nɒt baɪ ɪɡˈzæm rɪˈkɔːl/', cn: '真正的教育以离校后的能力衡量,而非考试记忆。' },
      },
    ],
    vocabulary: [
      { text: 'curriculum', ipa: '/kəˈrɪkjʊləm/', syllables: ['cur','ric','u','lum'], pos: 'noun', meaning: '课程体系', cefr: 'B2', example: 'The curriculum was crowded.' },
      { text: 'stingy', ipa: '/ˈstɪndʒi/', syllables: ['stin','gy'], pos: 'adjective', meaning: '吝啬的', cefr: 'B2' },
      { text: 'rental contract', ipa: '/ˈrentl ˈkɒntrækt/', pos: 'phrase', meaning: '租房合同', cefr: 'B2' },
      { text: 'displace', ipa: '/dɪsˈpleɪs/', syllables: ['dis','place'], pos: 'verb', meaning: '取代;挤掉', cefr: 'B2' },
      { text: 'budget', ipa: '/ˈbʌdʒɪt/', syllables: ['bud','get'], pos: 'noun', meaning: '预算', cefr: 'B1' },
      { text: 'interest rate', ipa: '/ˈɪntrəst reɪt/', pos: 'phrase', meaning: '利率', cefr: 'B2' },
      { text: 'fund', ipa: '/fʌnd/', pos: 'verb', meaning: '资助;拨款', cefr: 'B2' },
      { text: 'graduate', ipa: '/ˈɡrædʒuət/', syllables: ['grad','u','ate'], pos: 'noun', meaning: '毕业生', cefr: 'B1' },
      { text: 'ignorance', ipa: '/ˈɪɡnərəns/', syllables: ['ig','no','rance'], pos: 'noun', meaning: '无知', cefr: 'B2' },
      { text: 'gap', ipa: '/ɡæp/', pos: 'noun', meaning: '差距;空白', cefr: 'B1' },
      { text: 'literacy', ipa: '/ˈlɪtərəsi/', syllables: ['lit','er','a','cy'], pos: 'noun', meaning: '素养;识读能力', cefr: 'B2' },
      { text: 'absent', ipa: '/ˈæbsənt/', syllables: ['ab','sent'], pos: 'adjective', meaning: '缺席的', cefr: 'B1' },
      { text: 'struggle', ipa: '/ˈstrʌɡl/', syllables: ['strug','gle'], pos: 'verb', meaning: '挣扎;吃力', cefr: 'B1' },
      { text: 'defender', ipa: '/dɪˈfendə/', syllables: ['de','fend','er'], pos: 'noun', meaning: '辩护者', cefr: 'B2' },
      { text: 'household', ipa: '/ˈhaʊshəʊld/', syllables: ['house','hold'], pos: 'noun', meaning: '家庭', cefr: 'B1' },
      { text: 'expertise', ipa: '/ˌekspɜːˈtiːz/', syllables: ['ex','per','tise'], pos: 'noun', meaning: '专业能力', cefr: 'B2' },
      { text: 'regardless of', ipa: '/rɪˈɡɑːdləs əv/', pos: 'phrase', meaning: '不论;不管', cefr: 'B2' },
      { text: 'measure', ipa: '/ˈmeʒə/', syllables: ['meas','ure'], pos: 'noun', meaning: '衡量标准', cefr: 'B1' },
      { text: 'recall', ipa: '/rɪˈkɔːl/', syllables: ['re','call'], pos: 'noun', meaning: '回忆;记起', cefr: 'B2' },
      { text: 'electricity bill', ipa: '/ɪˌlekˈtrɪsəti bɪl/', pos: 'phrase', meaning: '电费账单', cefr: 'B1' },
      { text: 'file taxes', ipa: '/faɪl ˈtæksɪz/', pos: 'phrase', meaning: '报税', cefr: 'B2' },
      { text: 'crowded', ipa: '/ˈkraʊdɪd/', syllables: ['crowd','ed'], pos: 'adjective', meaning: '拥挤的;塞满的', cefr: 'B1' },
      { text: 'finite', ipa: '/ˈfaɪnaɪt/', syllables: ['fi','nite'], pos: 'adjective', meaning: '有限的', cefr: 'B2' },
      { text: 'pass forward', ipa: '/pɑːs ˈfɔːwəd/', pos: 'phrase', meaning: '传递下去', cefr: 'B2' },
      { text: 'optional', ipa: '/ˈɒpʃənl/', syllables: ['op','tion','al'], pos: 'adjective', meaning: '可选的', cefr: 'B1' },
      { text: 'sulk', ipa: '/sʌlk/', pos: 'verb', meaning: '生闷气', cefr: 'B2' },
      { text: 'algebra', ipa: '/ˈældʒɪbrə/', syllables: ['al','ge','bra'], pos: 'noun', meaning: '代数', cefr: 'B1' },
    ],
    grammar: [
      {
        pattern: 'S + would + V (hypothetical, non-conditional)',
        name: '假设性 would(无 if 也成立)',
        explain: '本课重点是不依赖完整 if 句的"假设性 would"。当上下文已隐含一个假设语境(如"想象一下""如果加这门课"),后面的句子可以直接用 would + V 描述假想结果,例如 It would not displace literature。它不是过去时,而是把当前事实拉到一个未发生的平行世界。与 will 的区别:will 表对真实未来的预测,would 表对假想或不确定情境的推断。注意被动也照常:would be taught / would be saved。',
        examples: [
          { en: 'A weekly hour on practical living would not displace literature.', cn: '每周一小时讲生活实用,不会挤掉文学。' },
          { en: 'Such lessons would protect graduates from blind decisions.', cn: '这样的课会保护毕业生免于盲目决定。' },
          { en: 'I would pay attention every minute.', cn: '我会每分钟都认真听。' },
        ],
      },
      {
        pattern: 'If + past simple, S + would + V',
        name: '第二条件句(回顾)',
        explain: '与本课主线呼应:If schools added... it would... 是典型的第二条件句,描述当下不太可能或假想的情境。注意 if 从句用过去时,主句用 would,但这并不指过去时间。',
        examples: [
          { en: 'If schools added one hour of life skills, it would help everyone.', cn: '如果学校加一小时生活技能课,会让所有人受益。' },
          { en: 'If our class voted today, finance would win.', cn: '如果今天班里投票,理财课会赢。' },
        ],
      },
      {
        pattern: 'would have + p.p.',
        name: '过去未实现的假想',
        explain: '把 would 推到过去:谈一件本可发生但没发生的事。本课配篇 It would have been kinder if a teacher had walked me through 即典型用法。形式:would have + 过去分词。常和 if + had + p.p. 搭配,称作第三条件句。',
        examples: [
          { en: 'An honest hour on adult life would have saved me weeks.', cn: '一节诚实的成年生活课本可以省下我几周。' },
          { en: 'I would have understood sooner if someone had explained it.', cn: '要是有人解释过,我本该更早明白。' },
        ],
      },
      {
        pattern: 'Imagine / Suppose + clause',
        name: '设想引导句',
        explain: 'Imagine / Suppose 后接完整句子,用来打开假想语境,经常和 would 配合。书面议论常用,口语也很常见。',
        examples: [
          { en: 'Imagine a class where students would draft a budget.', cn: '设想一节课,学生在其中起草预算。' },
          { en: 'Suppose we had one extra hour a week — what would change?', cn: '假设一周多出一小时——什么会改变?' },
        ],
      },
      {
        pattern: 'regardless of + N',
        name: '不论;不管',
        explain: '后接名词短语,表示某个条件不影响结果。语义介于 no matter what 与 despite 之间,语气中性正式。',
        examples: [
          { en: 'A public curriculum reaches every student regardless of background.', cn: '公立课程不论背景都能触及每个学生。' },
          { en: 'She speaks plainly, regardless of who is listening.', cn: '她说话直接,不论谁在听。' },
        ],
      },
      {
        pattern: 'However, + clause',
        name: '转折连接词(句首)',
        explain: '议论文常用句首转折,后跟逗号。比 but 更书面。注意不能和 but 同时出现。',
        examples: [
          { en: 'However, defenders argue homes should teach these things.', cn: '然而,捍卫者认为这些应由家庭来教。' },
          { en: 'However, the gap is wider than people admit.', cn: '然而,这种差距比人们承认的更大。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 37 — A Quiet Revolution
  // ========================================================
  {
    id: 37,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'A Quiet Revolution',
      cn: '安静的变革',
      slug: 'a-quiet-revolution',
    },
    goals: [
      '能用 it is said that / he is believed to 等 report verb 的被动结构',
      '能区分 reform / revolution / shift 的语气强度',
      '能写一段中性客观的趋势描述,不让主观情绪主导',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'A Quiet Revolution', cn: '安静的变革' },
        sentences: [
          {
            en: 'It is often said that revolutions come with noise — banners, slogans, broken glass.',
            ipa: '/ɪt ɪz ˈɒfn sed ðət ˌrevəˈluːʃnz kʌm wɪð nɔɪz ˈbænəz ˈsləʊɡənz ˈbrəʊkən ɡlɑːs/',
            cn: '人们常说,变革总伴随着喧嚣——旗帜、口号、碎玻璃。',
          },
          {
            en: 'Yet the changes that have most reshaped how we live are believed to have arrived almost silently.',
            ipa: '/jet ðə ˈtʃeɪndʒɪz ðət həv məʊst riːˈʃeɪpt haʊ wiː lɪv ɑː bɪˈliːvd tə həv əˈraɪvd ˈɔːlməʊst ˈsaɪləntli/',
            cn: '可那些最深刻改变了我们生活方式的变化,据信几乎是悄无声息地到来的。',
          },
          {
            en: 'Take the smartphone: it is reported to have done in fifteen years what no public movement could have achieved in fifty.',
            ipa: '/teɪk ðə ˈsmɑːtfəʊn ɪt ɪz rɪˈpɔːtɪd tə həv dʌn ɪn fɪfˈtiːn jɪəz wɒt nəʊ ˈpʌblɪk ˈmuːvmənt kʊd həv əˈtʃiːvd ɪn ˈfɪfti/',
            cn: '以智能手机为例:据报道,它在十五年里完成了任何公共运动五十年都难以达成的事。',
          },
          {
            en: 'Habits were rewritten without a single rally.',
            ipa: '/ˈhæbɪts wɜː riːˈrɪtn wɪˈðaʊt ə ˈsɪŋɡl ˈræli/',
            cn: '习惯被改写,却没有一场集会。',
          },
          {
            en: 'The same is thought to be true of remote work, which spread under the radar for years before any policy embraced it.',
            ipa: '/ðə seɪm ɪz θɔːt tə biː truː əv rɪˈməʊt wɜːk wɪtʃ spred ˈʌndə ðə ˈreɪdɑː fə jɪəz bɪˈfɔːr ˈeni ˈpɒləsi ɪmˈbreɪst ɪt/',
            cn: '远程办公也被认为如此:在任何政策接纳它之前,它已悄悄蔓延多年。',
          },
          {
            en: 'Such shifts are described as "quiet" not because they lack force, but because their force is gradual.',
            ipa: '/sʌtʃ ʃɪfts ɑː dɪˈskraɪbd əz ˈkwaɪət nɒt bɪˈkɒz ðeɪ læk fɔːs bʌt bɪˈkɒz ðeə fɔːs ɪz ˈɡrædʒuəl/',
            cn: '这样的变化被称作"安静",并非因为它们缺乏力量,而是因为它们的力量是渐进的。',
          },
          {
            en: 'A noisy revolution announces itself; a quiet one is only recognised in hindsight.',
            ipa: '/ə ˈnɔɪzi ˌrevəˈluːʃn əˈnaʊnsɪz ɪtˈself ə ˈkwaɪət wʌn ɪz ˈəʊnli ˈrekəɡnaɪzd ɪn ˈhaɪndsaɪt/',
            cn: '喧闹的革命会自我宣告;安静的革命只能事后被认出。',
          },
          {
            en: 'It is widely accepted that small habit changes, repeated daily by millions, can reshape an economy faster than legislation.',
            ipa: '/ɪt ɪz ˈwaɪdli əkˈseptɪd ðət smɔːl ˈhæbɪt ˈtʃeɪndʒɪz rɪˈpiːtɪd ˈdeɪli baɪ ˈmɪljənz kæn riːˈʃeɪp ən ɪˈkɒnəmi ˈfɑːstə ðæn ˌledʒɪˈsleɪʃn/',
            cn: '人们普遍认同:被数百万人日复一日重复的小小习惯改变,改造经济的速度可能比立法更快。',
          },
          {
            en: 'Moreover, such changes are rarely opposed because they rarely look like changes at all.',
            ipa: '/mɔːˈrəʊvə sʌtʃ ˈtʃeɪndʒɪz ɑː ˈreəli əˈpəʊzd bɪˈkɒz ðeɪ ˈreəli lʊk laɪk ˈtʃeɪndʒɪz ət ɔːl/',
            cn: '此外,这类变化很少遭到反对,因为它们看上去几乎不像变化。',
          },
          {
            en: 'However, the quietness can also be dangerous: harms accumulate before anyone calls them by their name.',
            ipa: '/haʊˈevə ðə ˈkwaɪətnəs kæn ˈɔːlsəʊ biː ˈdeɪndʒərəs hɑːmz əˈkjuːmjəleɪt bɪˈfɔːr ˈeniwʌn kɔːlz ðəm baɪ ðeə neɪm/',
            cn: '然而,安静也可能危险:伤害在任何人为其命名之前就已经累积。',
          },
          {
            en: 'Perhaps the lesson is not to wait for slogans before noticing where the world is moving.',
            ipa: '/pəˈhæps ðə ˈlesn ɪz nɒt tə weɪt fə ˈsləʊɡənz bɪˈfɔː ˈnəʊtɪsɪŋ weə ðə wɜːld ɪz ˈmuːvɪŋ/',
            cn: '也许真正的教训是:别等到口号出现,才去察觉世界正流向何处。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'How a Tiny Gadget Rewrote Mornings', cn: '一个小玩意儿如何改写了清晨' },
        sentences: [
          {
            en: 'A decade ago, a household of four would gather around the radio at breakfast.',
            ipa: '/ə ˈdekeɪd əˈɡəʊ ə ˈhaʊshəʊld əv fɔː wʊd ˈɡæðər əˈraʊnd ðə ˈreɪdiəʊ ət ˈbrekfəst/',
            cn: '十年前,一家四口会在早餐时围着收音机。',
          },
          {
            en: 'Now each member is reported to consume different headlines on different screens at the same table.',
            ipa: '/naʊ iːtʃ ˈmembər ɪz rɪˈpɔːtɪd tə kənˈsjuːm ˈdɪfrənt ˈhedlaɪnz ɒn ˈdɪfrənt skriːnz ət ðə seɪm ˈteɪbl/',
            cn: '如今,据报道,每位成员在同一张桌上,看不同屏幕上的不同新闻头条。',
          },
          {
            en: 'No reform announced this; it was simply embraced.',
            ipa: '/nəʊ rɪˈfɔːm əˈnaʊnst ðɪs ɪt wəz ˈsɪmpli ɪmˈbreɪst/',
            cn: '没有任何改革宣布此事;它只是被默默接纳。',
          },
          {
            en: 'Sociologists are said to be still tracing what the family table has become.',
            ipa: '/ˌsəʊsiˈɒlədʒɪsts ɑː sed tə biː stɪl ˈtreɪsɪŋ wɒt ðə ˈfæmɪli ˈteɪbl həz bɪˈkʌm/',
            cn: '据说社会学家仍在追溯家庭餐桌如何被重塑。',
          },
          {
            en: 'Some grandparents complain about the silence; others have made peace with it.',
            ipa: '/sʌm ˈɡrænpeərənts kəmˈpleɪn əˈbaʊt ðə ˈsaɪləns ˈʌðəz həv meɪd piːs wɪð ɪt/',
            cn: '一些祖辈抱怨这种沉默;另一些人则与之和解。',
          },
          {
            en: 'The shift is small enough to miss and large enough to matter.',
            ipa: '/ðə ʃɪft ɪz smɔːl ɪˈnʌf tə mɪs ənd lɑːdʒ ɪˈnʌf tə ˈmætə/',
            cn: '这种转变小得容易忽略,又大得不可忽视。',
          },
          {
            en: 'A quiet revolution, perfectly disguised as ordinary breakfast.',
            ipa: '/ə ˈkwaɪət ˌrevəˈluːʃn ˈpɜːfɪktli dɪsˈɡaɪzd əz ˈɔːdnri ˈbrekfəst/',
            cn: '一场静默的革命,被完美伪装成一顿普通早餐。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Ms. Carter and Jamie discuss the article in class.', cn: 'Ms. Carter 和 Jamie 在课上讨论文章。' },
      lines: [
        {
          speaker: 'Ms. Carter',
          en: 'Why do you think the author calls it a "quiet" revolution?',
          ipa: '/waɪ duː juː θɪŋk ði ˈɔːθə kɔːlz ɪt ə ˈkwaɪət ˌrevəˈluːʃn/',
          cn: '你为什么觉得作者称它为"安静的"革命?',
        },
        {
          speaker: 'Jamie',
          en: 'Because no one announced it. Habits just shifted, and one day everything looked different.',
          ipa: '/bɪˈkɒz nəʊ wʌn əˈnaʊnst ɪt ˈhæbɪts dʒʌst ʃɪftɪd ənd wʌn deɪ ˈevriθɪŋ lʊkt ˈdɪfrənt/',
          cn: '因为没人宣告。习惯悄悄变了,某天一切就不同了。',
        },
        {
          speaker: 'Ms. Carter',
          en: 'It is also said that quiet changes attract less resistance. Do you agree?',
          ipa: '/ɪt ɪz ˈɔːlsəʊ sed ðət ˈkwaɪət ˈtʃeɪndʒɪz əˈtrækt les rɪˈzɪstəns duː juː əˈɡriː/',
          cn: '也有人说,安静的变化引起的阻力更小。你同意吗?',
        },
        {
          speaker: 'Jamie',
          en: 'Mostly. People resist what they see, but they rarely resist what they have already accepted.',
          ipa: '/ˈməʊstli ˈpiːpl rɪˈzɪst wɒt ðeɪ siː bʌt ðeɪ ˈreəli rɪˈzɪst wɒt ðeɪ həv ɔːlˈredi əkˈseptɪd/',
          cn: '基本同意。人们抵抗看得见的东西,却很少抵抗已经接受的东西。',
        },
        {
          speaker: 'Ms. Carter',
          en: 'So what should a careful citizen do, then?',
          ipa: '/səʊ wɒt ʃʊd ə ˈkeəfʊl ˈsɪtɪzn duː ðen/',
          cn: '那么,一个谨慎的公民该做什么?',
        },
        {
          speaker: 'Jamie',
          en: 'Notice early. Name the change before the change names us.',
          ipa: '/ˈnəʊtɪs ˈɜːli neɪm ðə tʃeɪndʒ bɪˈfɔː ðə tʃeɪndʒ neɪmz ʌs/',
          cn: '尽早留意。在变化命名我们之前,给变化命名。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'According to the main article, what makes a revolution "quiet"?', ipa: '/əˈkɔːdɪŋ tə ðə meɪn ˈɑːtɪkl wɒt meɪks ə ˌrevəˈluːʃn ˈkwaɪət/', cn: '根据主篇,什么让一场变革成为"安静的"?' },
        a: { en: 'The fact that its force is gradual rather than absent.', ipa: '/ðə fækt ðət ɪts fɔːs ɪz ˈɡrædʒuəl ˈrɑːðə ðæn ˈæbsənt/', cn: '它的力量是渐进的,而非缺失的。' },
      },
      {
        q: { en: 'Why does the author warn that quietness can be dangerous?', ipa: '/waɪ dʌz ði ˈɔːθə wɔːn ðət ˈkwaɪətnəs kæn biː ˈdeɪndʒərəs/', cn: '作者为什么警告"安静"可能危险?' },
        a: { en: 'Because harms can accumulate before anyone names them.', ipa: '/bɪˈkɒz hɑːmz kæn əˈkjuːmjəleɪt bɪˈfɔːr ˈeniwʌn neɪmz ðəm/', cn: '因为伤害可能在被命名之前已经累积。' },
      },
      {
        q: { en: 'In the companion piece, what replaced the family radio?', ipa: '/ɪn ðə kəmˈpænjən piːs wɒt rɪˈpleɪst ðə ˈfæmɪli ˈreɪdiəʊ/', cn: '配篇中,什么取代了家庭收音机?' },
        a: { en: 'Individual screens at the breakfast table.', ipa: '/ˌɪndɪˈvɪdʒuəl skriːnz ət ðə ˈbrekfəst ˈteɪbl/', cn: '每个人在餐桌前的个人屏幕。' },
      },
      {
        q: { en: 'What does Jamie advise a careful citizen to do?', ipa: '/wɒt dʌz ˈdʒeɪmi ədˈvaɪz ə ˈkeəfʊl ˈsɪtɪzn tə duː/', cn: 'Jamie 建议谨慎的公民做什么?' },
        a: { en: 'To notice and name changes early, before they shape us unnoticed.', ipa: '/tə ˈnəʊtɪs ənd neɪm ˈtʃeɪndʒɪz ˈɜːli bɪˈfɔː ðeɪ ʃeɪp ʌs ʌnˈnəʊtɪst/', cn: '在变化悄悄塑造我们之前,尽早留意并为之命名。' },
      },
    ],
    vocabulary: [
      { text: 'revolution', ipa: '/ˌrevəˈluːʃn/', syllables: ['rev','o','lu','tion'], pos: 'noun', meaning: '革命;剧变', cefr: 'B2' },
      { text: 'banner', ipa: '/ˈbænə/', syllables: ['ban','ner'], pos: 'noun', meaning: '横幅;标语旗', cefr: 'B2' },
      { text: 'slogan', ipa: '/ˈsləʊɡən/', syllables: ['slo','gan'], pos: 'noun', meaning: '口号', cefr: 'B2' },
      { text: 'reshape', ipa: '/riːˈʃeɪp/', syllables: ['re','shape'], pos: 'verb', meaning: '重塑', cefr: 'B2' },
      { text: 'silently', ipa: '/ˈsaɪləntli/', syllables: ['si','lent','ly'], pos: 'adverb', meaning: '悄无声息地', cefr: 'B1' },
      { text: 'rally', ipa: '/ˈræli/', syllables: ['ral','ly'], pos: 'noun', meaning: '集会', cefr: 'B2' },
      { text: 'remote work', ipa: '/rɪˈməʊt wɜːk/', pos: 'phrase', meaning: '远程办公', cefr: 'B2' },
      { text: 'spread', ipa: '/spred/', pos: 'verb', meaning: '传播;蔓延', cefr: 'B1' },
      { text: 'under the radar', ipa: '/ˈʌndə ðə ˈreɪdɑː/', pos: 'phrase', meaning: '不被察觉;低调地', cefr: 'B2' },
      { text: 'embrace', ipa: '/ɪmˈbreɪs/', syllables: ['em','brace'], pos: 'verb', meaning: '接纳;欣然接受', cefr: 'B2' },
      { text: 'gradual', ipa: '/ˈɡrædʒuəl/', syllables: ['grad','u','al'], pos: 'adjective', meaning: '渐进的', cefr: 'B2' },
      { text: 'hindsight', ipa: '/ˈhaɪndsaɪt/', syllables: ['hind','sight'], pos: 'noun', meaning: '事后诸葛;后见之明', cefr: 'B2' },
      { text: 'legislation', ipa: '/ˌledʒɪˈsleɪʃn/', syllables: ['leg','is','la','tion'], pos: 'noun', meaning: '立法', cefr: 'B2' },
      { text: 'oppose', ipa: '/əˈpəʊz/', syllables: ['op','pose'], pos: 'verb', meaning: '反对', cefr: 'B2' },
      { text: 'accumulate', ipa: '/əˈkjuːmjəleɪt/', syllables: ['ac','cu','mu','late'], pos: 'verb', meaning: '累积', cefr: 'B2' },
      { text: 'consume', ipa: '/kənˈsjuːm/', syllables: ['con','sume'], pos: 'verb', meaning: '消费;摄取(信息)', cefr: 'B2' },
      { text: 'headline', ipa: '/ˈhedlaɪn/', syllables: ['head','line'], pos: 'noun', meaning: '新闻头条', cefr: 'B1' },
      { text: 'reform', ipa: '/rɪˈfɔːm/', syllables: ['re','form'], pos: 'noun', meaning: '改革', cefr: 'B2' },
      { text: 'sociologist', ipa: '/ˌsəʊsiˈɒlədʒɪst/', syllables: ['so','ci','ol','o','gist'], pos: 'noun', meaning: '社会学家', cefr: 'B2' },
      { text: 'trace', ipa: '/treɪs/', pos: 'verb', meaning: '追溯;追踪', cefr: 'B2' },
      { text: 'make peace with', ipa: '/meɪk piːs wɪð/', pos: 'phrase', meaning: '与...和解', cefr: 'B2' },
      { text: 'disguise', ipa: '/dɪsˈɡaɪz/', syllables: ['dis','guise'], pos: 'verb', meaning: '伪装', cefr: 'B2' },
      { text: 'attract', ipa: '/əˈtrækt/', syllables: ['at','tract'], pos: 'verb', meaning: '吸引;引来', cefr: 'B1' },
      { text: 'resistance', ipa: '/rɪˈzɪstəns/', syllables: ['re','sist','ance'], pos: 'noun', meaning: '抵抗;阻力', cefr: 'B2' },
      { text: 'citizen', ipa: '/ˈsɪtɪzn/', syllables: ['cit','i','zen'], pos: 'noun', meaning: '公民', cefr: 'B1' },
      { text: 'shift', ipa: '/ʃɪft/', pos: 'noun', meaning: '转变;转移', cefr: 'B2' },
    ],
    grammar: [
      {
        pattern: 'It is said / believed / reported / thought + that-clause',
        name: '报道动词的被动(it 句型)',
        explain: '本课主线。当我们要表达"据说/据信/据报道",但不想或无法点出主语时,用形式主语 it 加被动:It is said that the smartphone reshaped habits. 句型固定:It + is/was + p.p. + that + 完整子句。常用动词:say, believe, report, think, claim, expect, accept。',
        examples: [
          { en: 'It is widely accepted that small habits matter.', cn: '人们普遍接受小习惯的重要性。' },
          { en: 'It is said that the change came silently.', cn: '据说这种变化悄无声息地到来。' },
        ],
      },
      {
        pattern: 'S + is said / believed / reported + to + V / to have V-ed',
        name: '报道动词的被动(主语提前)',
        explain: '另一种风格:把原本作 that 从句主语的部分提前,直接当主句主语。形式:N + is/was + p.p. + to (have) V。指现在或一般情况用 to V;指过去事件用 to have done。比 it is said that 更紧凑、书面感更强。',
        examples: [
          { en: 'The smartphone is reported to have done in fifteen years what movements could not.', cn: '据报道,智能手机在十五年里做到了运动做不到的事。' },
          { en: 'Sociologists are said to be still tracing the change.', cn: '据说社会学家仍在追溯这种变化。' },
        ],
      },
      {
        pattern: 'S + are described / known / regarded as + N/adj',
        name: '被描述/视为',
        explain: '另一组常用被动报道结构:describe / regard / know / see... as。注意必须有 as,后跟名词或形容词。',
        examples: [
          { en: 'Such shifts are described as quiet.', cn: '这样的变化被描述为安静的。' },
          { en: 'Remote work is now regarded as normal.', cn: '远程办公现在被视为常态。' },
        ],
      },
      {
        pattern: 'small enough to miss / large enough to matter',
        name: 'enough to 的对照修辞',
        explain: '把两个对仗的 adj + enough to V 并列,可制造文学化的张力。本课配篇 small enough to miss and large enough to matter 是典型用法。',
        examples: [
          { en: 'It is quiet enough to ignore and strong enough to last.', cn: '它静得让人忽略,又强得能够持久。' },
          { en: 'The change is slow enough to deny and fast enough to surprise us.', cn: '这变化慢得让人否认,又快得让人吃惊。' },
        ],
      },
      {
        pattern: 'before + clause (timing in narrative)',
        name: 'before 引导时间从句',
        explain: '在议论或叙述中,before + 子句可强调"在某事发生之前已...":harms accumulate before anyone names them. 时态上,主句常用一般现在/过去,从句对应。',
        examples: [
          { en: 'Habits change before policies catch up.', cn: '习惯先变,政策才跟上。' },
          { en: 'The trend spread before anyone gave it a name.', cn: '趋势在被命名之前就已蔓延。' },
        ],
      },
      {
        pattern: 'However, + clause',
        name: '句首转折(回顾)',
        explain: '本课继续巩固句首 however 用法,与 but 形成更书面的对比。',
        examples: [
          { en: 'However, the quietness can be dangerous.', cn: '然而,这种安静也可能危险。' },
          { en: 'However, no policy embraced it at first.', cn: '然而,起初没有政策接纳它。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 38 — The Truth We Avoid
  // ========================================================
  {
    id: 38,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'The Truth We Avoid',
      cn: '我们回避的真相',
      slug: 'the-truth-we-avoid',
    },
    goals: [
      '能用 not only... but also / never have I... 等倒装句加强语气',
      '能区分 deny / avoid / dismiss 的语义层次',
      '能写一段反思性段落,坦白个人或群体的回避行为',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Truth We Avoid', cn: '我们回避的真相' },
        sentences: [
          {
            en: 'Rarely do we sit still long enough to face the things we already know.',
            ipa: '/ˈreəli duː wiː sɪt stɪl lɒŋ ɪˈnʌf tə feɪs ðə θɪŋz wiː ɔːlˈredi nəʊ/',
            cn: '我们很少能安静地坐足够久,去面对那些自己其实早已知道的事。',
          },
          {
            en: 'Not only is denial comfortable, but it is also socially polite.',
            ipa: '/nɒt ˈəʊnli ɪz dɪˈnaɪəl ˈkʌmftəbl bʌt ɪt ɪz ˈɔːlsəʊ ˈsəʊʃəli pəˈlaɪt/',
            cn: '否认不仅令人舒适,而且在社交上是礼貌的。',
          },
          {
            en: 'No one wants to be the friend who reminds the room of an inconvenient fact.',
            ipa: '/nəʊ wʌn wɒnts tə biː ðə frend huː rɪˈmaɪndz ðə ruːm əv ən ˌɪnkənˈviːniənt fækt/',
            cn: '没人想成为那个在饭桌上提醒大家某个不便事实的人。',
          },
          {
            en: 'So we change the subject, fill the silence, and call the avoidance "kindness".',
            ipa: '/səʊ wiː tʃeɪndʒ ðə ˈsʌbdʒɪkt fɪl ðə ˈsaɪləns ənd kɔːl ði əˈvɔɪdəns ˈkaɪndnəs/',
            cn: '于是我们换话题、填空白,并把这种回避叫作"体贴"。',
          },
          {
            en: 'Yet truth has a quiet patience: it does not go away because we do not look at it.',
            ipa: '/jet truːθ həz ə ˈkwaɪət ˈpeɪʃəns ɪt dʌz nɒt ɡəʊ əˈweɪ bɪˈkɒz wiː duː nɒt lʊk ət ɪt/',
            cn: '可真相有一种安静的耐心:它不会因为我们不看它就走开。',
          },
          {
            en: 'Only when consequences arrive at the door do we admit what we long suspected.',
            ipa: '/ˈəʊnli wen ˈkɒnsɪkwənsɪz əˈraɪv ət ðə dɔː duː wiː ədˈmɪt wɒt wiː lɒŋ səˈspektɪd/',
            cn: '只有当后果敲门时,我们才承认那个我们早就怀疑的真相。',
          },
          {
            en: 'In families, in workplaces, even in our own private journals, the same pattern repeats.',
            ipa: '/ɪn ˈfæmɪliz ɪn ˈwɜːkpleɪsɪz ˈiːvn ɪn ˈaʊər əʊn ˈpraɪvət ˈdʒɜːnlz ðə seɪm ˈpætən rɪˈpiːts/',
            cn: '在家庭里、在职场里、甚至在自己的私人日记里,同样的模式不断重复。',
          },
          {
            en: 'We protect each other from honesty, then complain that no one is honest with us.',
            ipa: '/wiː prəˈtekt iːtʃ ˈʌðə frəm ˈɒnɪsti ðen kəmˈpleɪn ðət nəʊ wʌn ɪz ˈɒnɪst wɪð ʌs/',
            cn: '我们彼此保护着不被诚实戳到,然后又抱怨没人对我们诚实。',
          },
          {
            en: 'Not until pain becomes unbearable do most people consent to look directly at the truth.',
            ipa: '/nɒt ʌnˈtɪl peɪn bɪˈkʌmz ʌnˈbeərəbl duː məʊst ˈpiːpl kənˈsent tə lʊk dɪˈrektli ət ðə truːθ/',
            cn: '直到痛苦变得无法忍受,大多数人才肯直视真相。',
          },
          {
            en: 'However, those who learn to confront earlier tend to suffer less in the long run.',
            ipa: '/haʊˈevə ðəʊz huː lɜːn tə kənˈfrʌnt ˈɜːliə tend tə ˈsʌfə les ɪn ðə lɒŋ rʌn/',
            cn: '然而,学会更早面对的人,长远来看反而受苦更少。',
          },
          {
            en: 'The bravest sentence in any honest conversation is often the simplest: "I have been avoiding this."',
            ipa: '/ðə ˈbreɪvɪst ˈsentəns ɪn ˈeni ˈɒnɪst ˌkɒnvəˈseɪʃn ɪz ˈɒfn ðə ˈsɪmplɪst aɪ həv biːn əˈvɔɪdɪŋ ðɪs/',
            cn: '在任何一次真诚对话里,最勇敢的句子往往是最简单的那句:"这件事我一直在回避。"',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Letter I Almost Did Not Read', cn: '一封我差点没读的信' },
        sentences: [
          {
            en: 'For three weeks an envelope sat on my desk, and never had a small object weighed so much.',
            ipa: '/fə θriː wiːks ən ˈenvələʊp sæt ɒn maɪ desk ənd ˈnevə hæd ə smɔːl ˈɒbdʒɪkt weɪd səʊ mʌtʃ/',
            cn: '一封信在我桌上放了三周——从没有一个小东西显得这么沉。',
          },
          {
            en: 'I knew what it would say, which was precisely why I would not open it.',
            ipa: '/aɪ njuː wɒt ɪt wʊd seɪ wɪtʃ wəz prɪˈsaɪsli waɪ aɪ wʊd nɒt ˈəʊpən ɪt/',
            cn: '我知道它会说什么——而这正是我不肯打开它的原因。',
          },
          {
            en: 'Avoidance felt like rest, but it was actually the heaviest kind of work.',
            ipa: '/əˈvɔɪdəns felt laɪk rest bʌt ɪt wəz ˈæktʃʊəli ðə ˈheviɪst kaɪnd əv wɜːk/',
            cn: '回避看起来像休息,实际上是最沉重的一种劳动。',
          },
          {
            en: 'Only after I tore it open did the room finally feel light again.',
            ipa: '/ˈəʊnli ˈɑːftər aɪ tɔːr ɪt ˈəʊpən dɪd ðə ruːm ˈfaɪnəli fiːl laɪt əˈɡen/',
            cn: '只有撕开信封之后,房间才重新变得轻盈。',
          },
          {
            en: 'The news inside was hard, but not as hard as the silence had been.',
            ipa: '/ðə njuːz ɪnˈsaɪd wəz hɑːd bʌt nɒt əz hɑːd əz ðə ˈsaɪləns hæd biːn/',
            cn: '里头的消息确实难受,却没有那段沉默难受。',
          },
          {
            en: 'I learned that confronting a truth is not the worst moment of a story; postponing it is.',
            ipa: '/aɪ lɜːnd ðət kənˈfrʌntɪŋ ə truːθ ɪz nɒt ðə wɜːst ˈməʊmənt əv ə ˈstɔːri ˌpəʊsˈpəʊnɪŋ ɪt ɪz/',
            cn: '我明白了:面对真相不是故事里最坏的时刻,拖延才是。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Two friends, Sophie and Mia, after a difficult family dinner.', cn: '一次别扭的家庭晚餐之后,Sophie 与 Mia。' },
      lines: [
        {
          speaker: 'Sophie',
          en: 'Did you notice nobody mentioned the elephant in the room tonight?',
          ipa: '/dɪd juː ˈnəʊtɪs ˈnəʊbədi ˈmenʃnd ði ˈelɪfənt ɪn ðə ruːm təˈnaɪt/',
          cn: '你注意到了吗?今晚没人提那个谁都看见的问题。',
        },
        {
          speaker: 'Mia',
          en: 'I noticed. Never have I sat through a longer dinner.',
          ipa: '/aɪ ˈnəʊtɪst ˈnevə hæv aɪ sæt θruː ə ˈlɒŋɡə ˈdɪnə/',
          cn: '我注意到了。我从没坐过这么漫长的一顿饭。',
        },
        {
          speaker: 'Sophie',
          en: 'Avoidance is exhausting. It pretends to be peace.',
          ipa: '/əˈvɔɪdəns ɪz ɪɡˈzɔːstɪŋ ɪt prɪˈtendz tə biː piːs/',
          cn: '回避其实很累,它假装是和平。',
        },
        {
          speaker: 'Mia',
          en: 'Only by saying it directly do we let the room breathe again.',
          ipa: '/ˈəʊnli baɪ ˈseɪɪŋ ɪt dɪˈrektli duː wiː let ðə ruːm briːð əˈɡen/',
          cn: '只有直接说出来,屋里才能再呼吸。',
        },
        {
          speaker: 'Sophie',
          en: 'Should we be the ones to start the conversation next time?',
          ipa: '/ʃʊd wiː biː ðə wʌnz tə stɑːt ðə ˌkɒnvəˈseɪʃn nekst taɪm/',
          cn: '下次该由我们来起这个话题吗?',
        },
        {
          speaker: 'Mia',
          en: 'Yes. Gently, but really. Not only for them, but for us.',
          ipa: '/jes ˈdʒentli bʌt ˈrɪəli nɒt ˈəʊnli fə ðem bʌt fər ʌs/',
          cn: '嗯。要温和但真实。不只是为了他们,也为了我们。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'Why does the author say denial is "socially polite"?', ipa: '/waɪ dʌz ði ˈɔːθə seɪ dɪˈnaɪəl ɪz ˈsəʊʃəli pəˈlaɪt/', cn: '作者为何说否认是"社交上礼貌的"?' },
        a: { en: 'Because raising inconvenient truths is treated as rude in social settings.', ipa: '/bɪˈkɒz ˈreɪzɪŋ ˌɪnkənˈviːniənt truːðz ɪz ˈtriːtɪd əz ruːd ɪn ˈsəʊʃəl ˈsetɪŋz/', cn: '因为在社交场合提起不便事实会被视为不礼貌。' },
      },
      {
        q: { en: 'According to the article, when do most people finally face the truth?', ipa: '/əˈkɔːdɪŋ tə ði ˈɑːtɪkl wen duː məʊst ˈpiːpl ˈfaɪnəli feɪs ðə truːθ/', cn: '根据主篇,大多数人何时才肯面对真相?' },
        a: { en: 'Only when consequences arrive or pain becomes unbearable.', ipa: '/ˈəʊnli wen ˈkɒnsɪkwənsɪz əˈraɪv ɔː peɪn bɪˈkʌmz ʌnˈbeərəbl/', cn: '只有当后果到来或痛苦无法忍受时。' },
      },
      {
        q: { en: 'In the companion piece, what did the writer learn from the envelope?', ipa: '/ɪn ðə kəmˈpænjən piːs wɒt dɪd ðə ˈraɪtə lɜːn frəm ði ˈenvələʊp/', cn: '配篇里作者从信封学到了什么?' },
        a: { en: 'That postponing the truth hurts more than facing it.', ipa: '/ðət ˌpəʊsˈpəʊnɪŋ ðə truːθ hɜːts mɔː ðæn ˈfeɪsɪŋ ɪt/', cn: '拖延真相比直面真相更痛苦。' },
      },
      {
        q: { en: 'What does Mia mean by "Avoidance pretends to be peace"?', ipa: '/wɒt dʌz ˈmiːə miːn baɪ əˈvɔɪdəns prɪˈtendz tə biː piːs/', cn: 'Mia 说"回避假装是和平"是什么意思?' },
        a: { en: 'Silence may look calm, but inside it is heavy and tiring.', ipa: '/ˈsaɪləns meɪ lʊk kɑːm bʌt ɪnˈsaɪd ɪt ɪz ˈhevi ənd ˈtaɪərɪŋ/', cn: '沉默看似平和,内里却沉重又疲惫。' },
      },
      {
        q: { en: 'What is the brave sentence the author recommends?', ipa: '/wɒt ɪz ðə breɪv ˈsentəns ði ˈɔːθə ˌrekəˈmendz/', cn: '作者推荐的那句"勇敢的话"是什么?' },
        a: { en: '"I have been avoiding this."', ipa: '/aɪ həv biːn əˈvɔɪdɪŋ ðɪs/', cn: '"这件事我一直在回避。"' },
      },
    ],
    vocabulary: [
      { text: 'denial', ipa: '/dɪˈnaɪəl/', syllables: ['de','ni','al'], pos: 'noun', meaning: '否认;否定', cefr: 'B2' },
      { text: 'inconvenient', ipa: '/ˌɪnkənˈviːniənt/', syllables: ['in','con','ven','ient'], pos: 'adjective', meaning: '不方便的;不便提及的', cefr: 'B2' },
      { text: 'avoidance', ipa: '/əˈvɔɪdəns/', syllables: ['a','void','ance'], pos: 'noun', meaning: '回避', cefr: 'B2' },
      { text: 'patience', ipa: '/ˈpeɪʃəns/', syllables: ['pa','tience'], pos: 'noun', meaning: '耐心', cefr: 'B1' },
      { text: 'consequence', ipa: '/ˈkɒnsɪkwəns/', syllables: ['con','se','quence'], pos: 'noun', meaning: '后果', cefr: 'B2' },
      { text: 'suspect', ipa: '/səˈspekt/', syllables: ['sus','pect'], pos: 'verb', meaning: '怀疑;猜想', cefr: 'B2' },
      { text: 'private', ipa: '/ˈpraɪvət/', syllables: ['pri','vate'], pos: 'adjective', meaning: '私人的', cefr: 'B1' },
      { text: 'journal', ipa: '/ˈdʒɜːnl/', syllables: ['jour','nal'], pos: 'noun', meaning: '日志;期刊', cefr: 'B2' },
      { text: 'unbearable', ipa: '/ʌnˈbeərəbl/', syllables: ['un','bear','a','ble'], pos: 'adjective', meaning: '无法忍受的', cefr: 'B2' },
      { text: 'consent', ipa: '/kənˈsent/', syllables: ['con','sent'], pos: 'verb', meaning: '同意', cefr: 'B2' },
      { text: 'directly', ipa: '/dɪˈrektli/', syllables: ['di','rect','ly'], pos: 'adverb', meaning: '直接地', cefr: 'B1' },
      { text: 'confront', ipa: '/kənˈfrʌnt/', syllables: ['con','front'], pos: 'verb', meaning: '直面', cefr: 'B2' },
      { text: 'in the long run', ipa: '/ɪn ðə lɒŋ rʌn/', pos: 'phrase', meaning: '从长远看', cefr: 'B2' },
      { text: 'envelope', ipa: '/ˈenvələʊp/', syllables: ['en','ve','lope'], pos: 'noun', meaning: '信封', cefr: 'B1' },
      { text: 'postpone', ipa: '/ˌpəʊsˈpəʊn/', syllables: ['post','pone'], pos: 'verb', meaning: '推迟', cefr: 'B2' },
      { text: 'tear open', ipa: '/teər ˈəʊpən/', pos: 'phrase', meaning: '撕开', cefr: 'B1' },
      { text: 'exhausting', ipa: '/ɪɡˈzɔːstɪŋ/', syllables: ['ex','haust','ing'], pos: 'adjective', meaning: '让人筋疲力尽的', cefr: 'B2' },
      { text: 'pretend', ipa: '/prɪˈtend/', syllables: ['pre','tend'], pos: 'verb', meaning: '假装', cefr: 'B1' },
      { text: 'gently', ipa: '/ˈdʒentli/', syllables: ['gent','ly'], pos: 'adverb', meaning: '温柔地', cefr: 'B1' },
      { text: 'elephant in the room', ipa: '/ˈelɪfənt ɪn ðə ruːm/', pos: 'phrase', meaning: '众人皆知却避而不谈的事', cefr: 'B2' },
      { text: 'breathe', ipa: '/briːð/', pos: 'verb', meaning: '呼吸', cefr: 'B1' },
      { text: 'admit', ipa: '/ədˈmɪt/', syllables: ['ad','mit'], pos: 'verb', meaning: '承认', cefr: 'B1' },
      { text: 'protect', ipa: '/prəˈtekt/', syllables: ['pro','tect'], pos: 'verb', meaning: '保护', cefr: 'B1' },
      { text: 'honesty', ipa: '/ˈɒnɪsti/', syllables: ['hon','es','ty'], pos: 'noun', meaning: '诚实', cefr: 'B1' },
      { text: 'pattern', ipa: '/ˈpætən/', syllables: ['pat','tern'], pos: 'noun', meaning: '模式', cefr: 'B1' },
      { text: 'workplace', ipa: '/ˈwɜːkpleɪs/', syllables: ['work','place'], pos: 'noun', meaning: '职场;工作场所', cefr: 'B1' },
    ],
    grammar: [
      {
        pattern: 'Rarely / Seldom + auxiliary + S + V',
        name: '否定副词置首倒装',
        explain: '当 rarely / seldom / hardly / never 等否定/半否定副词放句首,主谓必须倒装(借助助动词)。Rarely do we sit still. = We rarely sit still. 倒装让语气更书面、更强调。注意助动词:一般现在用 do/does,过去用 did,完成体用 have/has/had。',
        examples: [
          { en: 'Rarely do we admit what we already know.', cn: '我们很少承认自己其实早就知道的事。' },
          { en: 'Seldom does silence solve a real problem.', cn: '沉默极少能解决真正的问题。' },
        ],
      },
      {
        pattern: 'Not only + aux + S + V, but (S) also + V',
        name: 'not only 倒装',
        explain: 'Not only 放句首要倒装。后半句 but also 一般不倒装。语气强调"不止...还..."。',
        examples: [
          { en: 'Not only is denial comfortable, but it is also polite.', cn: '否认不仅舒适,而且礼貌。' },
          { en: 'Not only did she refuse, but she also explained why.', cn: '她不仅拒绝,还解释了原因。' },
        ],
      },
      {
        pattern: 'Only when / Only after / Not until + clause + aux + S + V',
        name: 'only / not until 倒装',
        explain: 'Only when / Only after / Not until 放句首,主句倒装。强调"直到...才..."。',
        examples: [
          { en: 'Only when consequences arrive do we admit the truth.', cn: '只有当后果到来,我们才承认真相。' },
          { en: 'Not until pain became unbearable did he speak.', cn: '直到痛苦无法忍受,他才开口。' },
        ],
      },
      {
        pattern: 'Never have I + p.p.',
        name: 'never 倒装(完成体)',
        explain: 'Never 置首,后跟完成体倒装。常用于强烈感叹或评价。',
        examples: [
          { en: 'Never have I sat through a longer dinner.', cn: '我从没坐过这么久的一顿饭。' },
          { en: 'Never had a small object weighed so much.', cn: '从没有一个小东西显得这么沉。' },
        ],
      },
      {
        pattern: 'It is + adj + that-clause / wh-clause',
        name: '强调式 it 句',
        explain: '用形式主语 it 把后面长句的核心提前评估。常见模板:It is true / clear / surprising that... 本课可与报道动词被动呼应。',
        examples: [
          { en: 'It is clear that avoidance has a cost.', cn: '显而易见,回避是有代价的。' },
          { en: 'It is surprising how often we choose silence.', cn: '我们多么常选择沉默,挺让人吃惊的。' },
        ],
      },
      {
        pattern: 'tend to + V',
        name: '倾向于;往往',
        explain: '中性陈述某群体的概率倾向,比 always 弱、比 sometimes 强。议论文常用。',
        examples: [
          { en: 'Those who confront earlier tend to suffer less.', cn: '更早面对的人往往受苦更少。' },
          { en: 'Avoidant readers tend to skim the hardest pages.', cn: '回避型读者往往略过最难的几页。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 39 — The Sound of Silence
  // ========================================================
  {
    id: 39,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'The Sound of Silence',
      cn: '沉默的声音',
      slug: 'the-sound-of-silence',
    },
    goals: [
      '能读懂带隐喻的短篇散文,识别 silence 在不同段落里的不同象征',
      '能用感官描写(visual / auditory / tactile)写一段抒情段落',
      '能区分 absence / presence / void 的细微差异',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Sound of Silence', cn: '沉默的声音' },
        sentences: [
          {
            en: 'Silence is not the absence of sound; it is a sound with the volume turned inward.',
            ipa: '/ˈsaɪləns ɪz nɒt ði ˈæbsəns əv saʊnd ɪt ɪz ə saʊnd wɪð ðə ˈvɒljuːm tɜːnd ˈɪnwəd/',
            cn: '沉默不是声音的缺席;它是音量朝内拧小的一种声音。',
          },
          {
            en: 'When the kettle stops whistling and the street outside finally exhales, a different music begins.',
            ipa: '/wen ðə ˈketl stɒps ˈwɪslɪŋ ənd ðə striːt aʊtˈsaɪd ˈfaɪnəli eksˈheɪlz ə ˈdɪfrənt ˈmjuːzɪk bɪˈɡɪnz/',
            cn: '当水壶不再啸叫、外面的街道终于呼出最后一口气,另一种音乐就开始了。',
          },
          {
            en: 'You can hear the fridge breathing, the wood floor settling, the small clocks of the body keeping time.',
            ipa: '/juː kæn hɪə ðə frɪdʒ ˈbriːðɪŋ ðə wʊd flɔː ˈsetlɪŋ ðə smɔːl klɒks əv ðə ˈbɒdi ˈkiːpɪŋ taɪm/',
            cn: '你能听见冰箱在呼吸、木地板在沉降、身体里那些小时钟在数着拍子。',
          },
          {
            en: 'In a noisy city, silence is a country one travels to, not a place where one lives.',
            ipa: '/ɪn ə ˈnɔɪzi ˈsɪti ˈsaɪləns ɪz ə ˈkʌntri wʌn ˈtrævlz tuː nɒt ə pleɪs weə wʌn lɪvz/',
            cn: '在喧嚣的城市里,沉默是一个要远行才能抵达的国度,而不是日常居所。',
          },
          {
            en: 'Some people pack it in headphones and carry it through the subway like a fragile gift.',
            ipa: '/sʌm ˈpiːpl pæk ɪt ɪn ˈhedfəʊnz ənd ˈkæri ɪt θruː ðə ˈsʌbweɪ laɪk ə ˈfrædʒaɪl ɡɪft/',
            cn: '有些人把它装进耳机里,像捧着一份易碎的礼物穿过地铁。',
          },
          {
            en: 'Others fear it; for them, silence is a room with the lights off where their thoughts grow louder.',
            ipa: '/ˈʌðəz fɪər ɪt fə ðem ˈsaɪləns ɪz ə ruːm wɪð ðə laɪts ɒf weə ðeə θɔːts ɡrəʊ ˈlaʊdə/',
            cn: '另一些人害怕它;对他们而言,沉默是一间关了灯的房间,里面的思绪反而更响。',
          },
          {
            en: 'Yet the same silence, given long enough, can become a kind of company.',
            ipa: '/jet ðə seɪm ˈsaɪləns ˈɡɪvn lɒŋ ɪˈnʌf kæn bɪˈkʌm ə kaɪnd əv ˈkʌmpəni/',
            cn: '可同样的沉默,只要给它足够的时间,也能变成一种陪伴。',
          },
          {
            en: 'It listens without answering, which is precisely what most listening should be.',
            ipa: '/ɪt ˈlɪsnz wɪˈðaʊt ˈɑːnsərɪŋ wɪtʃ ɪz prɪˈsaɪsli wɒt məʊst ˈlɪsnɪŋ ʃʊd biː/',
            cn: '它聆听而不回答,而这恰恰是大多数聆听本该有的样子。',
          },
          {
            en: 'In long marriages, in old friendships, silence stops being awkward and becomes a shared roof.',
            ipa: '/ɪn lɒŋ ˈmærɪdʒɪz ɪn əʊld ˈfrendʃɪps ˈsaɪləns stɒps ˈbiːɪŋ ˈɔːkwəd ənd bɪˈkʌmz ə ʃeəd ruːf/',
            cn: '在长久的婚姻里、在年深的友谊里,沉默不再尴尬,而是变成一片共撑的屋顶。',
          },
          {
            en: 'Two people sitting quietly are not less close; very often, they are most themselves.',
            ipa: '/tuː ˈpiːpl ˈsɪtɪŋ ˈkwaɪətli ɑː nɒt les kləʊs ˈveri ˈɒfn ðeɪ ɑː məʊst ðəmˈselvz/',
            cn: '两个人静静坐着并不代表疏远;往往,他们正最像自己。',
          },
          {
            en: 'Listen, then, to whatever silence your day still permits.',
            ipa: '/ˈlɪsn ðen tə wɒtˈevə ˈsaɪləns jɔː deɪ stɪl pəˈmɪts/',
            cn: '所以,去听一听吧——你的一天里仍允许的那一点沉默。',
          },
          {
            en: 'It will tell you what the noise has been hiding.',
            ipa: '/ɪt wɪl tel juː wɒt ðə nɔɪz həz biːn ˈhaɪdɪŋ/',
            cn: '它会告诉你,喧嚣一直在替你藏着什么。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Train Window at Dawn', cn: '黎明时分的车窗' },
        sentences: [
          {
            en: 'The 5:42 train from the coast carries half-asleep strangers and a thick, polite quiet.',
            ipa: '/ðə faɪv fɔːti tuː treɪn frəm ðə kəʊst ˈkæriz hɑːf əˈsliːp ˈstreɪndʒəz ənd ə θɪk pəˈlaɪt ˈkwaɪət/',
            cn: '5:42 从海边出发的列车,载着半睡的陌生人,载着一种厚而礼貌的安静。',
          },
          {
            en: 'No one speaks; everyone is somehow understood.',
            ipa: '/nəʊ wʌn spiːks ˈevriwʌn ɪz ˈsʌmhaʊ ˌʌndəˈstʊd/',
            cn: '没人说话;每个人却都奇怪地被理解。',
          },
          {
            en: 'Outside, fields slide past in pale grey, like an unfinished sketch.',
            ipa: '/aʊtˈsaɪd fiːldz slaɪd pɑːst ɪn peɪl ɡreɪ laɪk ən ʌnˈfɪnɪʃt sketʃ/',
            cn: '车外,田野以浅灰色缓缓滑过,像一幅还没画完的素描。',
          },
          {
            en: 'A child traces breath on the window and erases it, again and again.',
            ipa: '/ə tʃaɪld ˈtreɪsɪz breθ ɒn ðə ˈwɪndəʊ ənd ɪˈreɪsɪz ɪt əˈɡen ənd əˈɡen/',
            cn: '一个孩子在窗上呵出哈气,又一次次擦掉。',
          },
          {
            en: 'Silence here is not empty; it is full of small, kind agreements.',
            ipa: '/ˈsaɪləns hɪər ɪz nɒt ˈempti ɪt ɪz fʊl əv smɔːl kaɪnd əˈɡriːmənts/',
            cn: '此处的沉默并非空荡;它装满了一些小小的、善意的默契。',
          },
          {
            en: 'When the announcement finally breaks the air, no one feels relieved.',
            ipa: '/wen ði əˈnaʊnsmənt ˈfaɪnəli breɪks ði eə nəʊ wʌn fiːlz rɪˈliːvd/',
            cn: '广播终于划破空气时,没人觉得松了一口气。',
          },
          {
            en: 'Some shared roofs are made not of wood, but of a willingness to say nothing yet.',
            ipa: '/sʌm ʃeəd ruːfs ɑː meɪd nɒt əv wʊd bʌt əv ə ˈwɪlɪŋnəs tə seɪ ˈnʌθɪŋ jet/',
            cn: '有些共撑的屋顶,不是用木头搭的,而是用"暂时还不开口"的意愿搭起来的。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Two old friends, Mia and Alex, on a long walk after a hard week.', cn: '艰难一周后,老友 Mia 和 Alex 长长散步。' },
      lines: [
        {
          speaker: 'Mia',
          en: 'I do not feel like talking. Is that all right?',
          ipa: '/aɪ duː nɒt fiːl laɪk ˈtɔːkɪŋ ɪz ðæt ɔːl raɪt/',
          cn: '我不太想说话。可以吗?',
        },
        {
          speaker: 'Alex',
          en: 'Of course. Some walks are better at half-volume.',
          ipa: '/əv kɔːs sʌm wɔːks ɑː ˈbetər ət hɑːf ˈvɒljuːm/',
          cn: '当然。有些散步,在半音量里更舒服。',
        },
        {
          speaker: 'Mia',
          en: 'Funny how silence between us never feels like distance.',
          ipa: '/ˈfʌni haʊ ˈsaɪləns bɪˈtwiːn ʌs ˈnevə fiːlz laɪk ˈdɪstəns/',
          cn: '奇怪,我们之间的沉默,从来都不像距离。',
        },
        {
          speaker: 'Alex',
          en: 'It feels more like a roof. We are still under it.',
          ipa: '/ɪt fiːlz mɔː laɪk ə ruːf wiː ɑː stɪl ˈʌndər ɪt/',
          cn: '更像一片屋顶。我们都还在它下面。',
        },
        {
          speaker: 'Mia',
          en: 'When I am with people I do not know well, silence is loud.',
          ipa: '/wen aɪ æm wɪð ˈpiːpl aɪ duː nɒt nəʊ wel ˈsaɪləns ɪz laʊd/',
          cn: '和不熟的人在一起时,沉默会很吵。',
        },
        {
          speaker: 'Alex',
          en: 'Yes. With strangers, silence asks questions. With friends, it answers them.',
          ipa: '/jes wɪð ˈstreɪndʒəz ˈsaɪləns ɑːsks ˈkwestʃənz wɪð frendz ɪt ˈɑːnsəz ðəm/',
          cn: '是啊。和陌生人在一起时,沉默在提问;和朋友在一起时,它在回答。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'Which metaphor does the article use for silence in a noisy city?', ipa: '/wɪtʃ ˈmetəfɔː dʌz ði ˈɑːtɪkl juːz fə ˈsaɪləns ɪn ə ˈnɔɪzi ˈsɪti/', cn: '主篇用什么比喻形容喧嚣城市里的沉默?' },
        a: { en: 'A country one travels to rather than lives in.', ipa: '/ə ˈkʌntri wʌn ˈtrævlz tuː ˈrɑːðə ðæn lɪvz ɪn/', cn: '一个要远行才能抵达、而非居住的国度。' },
      },
      {
        q: { en: 'Why does silence frighten some people, according to the text?', ipa: '/waɪ dʌz ˈsaɪləns ˈfraɪtn sʌm ˈpiːpl əˈkɔːdɪŋ tə ðə tekst/', cn: '根据文中,沉默为何让一些人害怕?' },
        a: { en: 'In silence, their inner thoughts grow louder.', ipa: '/ɪn ˈsaɪləns ðeər ˈɪnə θɔːts ɡrəʊ ˈlaʊdə/', cn: '在沉默里,他们的内在思绪变得更响。' },
      },
      {
        q: { en: 'In the companion piece, what is the silence on the train like?', ipa: '/ɪn ðə kəmˈpænjən piːs wɒt ɪz ðə ˈsaɪləns ɒn ðə treɪn laɪk/', cn: '配篇里列车上的沉默是怎样的?' },
        a: { en: 'Thick, polite, and full of small kind agreements.', ipa: '/θɪk pəˈlaɪt ənd fʊl əv smɔːl kaɪnd əˈɡriːmənts/', cn: '厚而礼貌,充满小小的善意默契。' },
      },
      {
        q: { en: 'How does Alex contrast silence with strangers and silence with friends?', ipa: '/haʊ dʌz ˈæleks ˈkɒntrɑːst ˈsaɪləns wɪð ˈstreɪndʒəz ənd ˈsaɪləns wɪð frendz/', cn: 'Alex 如何对比与陌生人和与朋友间的沉默?' },
        a: { en: 'With strangers, silence asks questions; with friends, it answers them.', ipa: '/wɪð ˈstreɪndʒəz ˈsaɪləns ɑːsks ˈkwestʃənz wɪð frendz ɪt ˈɑːnsəz ðəm/', cn: '与陌生人在一起时,沉默在提问;与朋友在一起时,它在回答。' },
      },
    ],
    vocabulary: [
      { text: 'silence', ipa: '/ˈsaɪləns/', syllables: ['si','lence'], pos: 'noun', meaning: '沉默;寂静', cefr: 'B1' },
      { text: 'absence', ipa: '/ˈæbsəns/', syllables: ['ab','sence'], pos: 'noun', meaning: '缺席;不存在', cefr: 'B2' },
      { text: 'presence', ipa: '/ˈprezns/', syllables: ['pres','ence'], pos: 'noun', meaning: '存在;在场', cefr: 'B2' },
      { text: 'inward', ipa: '/ˈɪnwəd/', syllables: ['in','ward'], pos: 'adverb', meaning: '向内地', cefr: 'B2' },
      { text: 'kettle', ipa: '/ˈketl/', syllables: ['ket','tle'], pos: 'noun', meaning: '水壶', cefr: 'B1' },
      { text: 'whistle', ipa: '/ˈwɪsl/', syllables: ['whis','tle'], pos: 'verb', meaning: '吹哨;发出尖鸣声', cefr: 'B2' },
      { text: 'exhale', ipa: '/eksˈheɪl/', syllables: ['ex','hale'], pos: 'verb', meaning: '呼出气', cefr: 'B2' },
      { text: 'fridge', ipa: '/frɪdʒ/', pos: 'noun', meaning: '冰箱(口语)', cefr: 'B1' },
      { text: 'settle', ipa: '/ˈsetl/', syllables: ['set','tle'], pos: 'verb', meaning: '安顿;沉降', cefr: 'B1' },
      { text: 'fragile', ipa: '/ˈfrædʒaɪl/', syllables: ['frag','ile'], pos: 'adjective', meaning: '易碎的;脆弱的', cefr: 'B2' },
      { text: 'company', ipa: '/ˈkʌmpəni/', syllables: ['com','pa','ny'], pos: 'noun', meaning: '陪伴;同伴', cefr: 'B1' },
      { text: 'awkward', ipa: '/ˈɔːkwəd/', syllables: ['awk','ward'], pos: 'adjective', meaning: '尴尬的', cefr: 'B2' },
      { text: 'shared', ipa: '/ʃeəd/', pos: 'adjective', meaning: '共同的', cefr: 'B1' },
      { text: 'roof', ipa: '/ruːf/', pos: 'noun', meaning: '屋顶', cefr: 'A2' },
      { text: 'permit', ipa: '/pəˈmɪt/', syllables: ['per','mit'], pos: 'verb', meaning: '允许', cefr: 'B2' },
      { text: 'dawn', ipa: '/dɔːn/', pos: 'noun', meaning: '黎明', cefr: 'B2' },
      { text: 'half-asleep', ipa: '/hɑːf əˈsliːp/', pos: 'adjective', meaning: '半睡半醒的', cefr: 'B1' },
      { text: 'sketch', ipa: '/sketʃ/', pos: 'noun', meaning: '素描;草图', cefr: 'B2' },
      { text: 'erase', ipa: '/ɪˈreɪz/', syllables: ['e','rase'], pos: 'verb', meaning: '擦除', cefr: 'B1' },
      { text: 'agreement', ipa: '/əˈɡriːmənt/', syllables: ['a','gree','ment'], pos: 'noun', meaning: '一致;默契', cefr: 'B1' },
      { text: 'announcement', ipa: '/əˈnaʊnsmənt/', syllables: ['an','nounce','ment'], pos: 'noun', meaning: '播报;公告', cefr: 'B1' },
      { text: 'relieved', ipa: '/rɪˈliːvd/', syllables: ['re','lieved'], pos: 'adjective', meaning: '松了一口气的', cefr: 'B2' },
      { text: 'willingness', ipa: '/ˈwɪlɪŋnəs/', syllables: ['will','ing','ness'], pos: 'noun', meaning: '愿意;意愿', cefr: 'B2' },
      { text: 'half-volume', ipa: '/hɑːf ˈvɒljuːm/', pos: 'phrase', meaning: '半音量;半声地', cefr: 'B2' },
      { text: 'distance', ipa: '/ˈdɪstəns/', syllables: ['dis','tance'], pos: 'noun', meaning: '距离;疏远', cefr: 'B1' },
      { text: 'frighten', ipa: '/ˈfraɪtn/', syllables: ['fright','en'], pos: 'verb', meaning: '使害怕', cefr: 'B1' },
    ],
    grammar: [
      {
        pattern: 'A is not B; A is C (corrective definition)',
        name: '更正式定义句:不是...而是...',
        explain: '隐喻散文常见结构。先否定一个常被误解的等式,再给出新的定义。语气温和却有力。',
        examples: [
          { en: 'Silence is not the absence of sound; it is a sound turned inward.', cn: '沉默不是声音的缺席,而是朝内拧的一种声音。' },
          { en: 'Bravery is not the absence of fear; it is action despite fear.', cn: '勇敢不是无所畏惧,而是带着害怕去做。' },
        ],
      },
      {
        pattern: 'noun + with + N + V-ed (descriptive postmodifier)',
        name: '后置介词短语修饰名词',
        explain: '名词后加 with 短语,补全细节。例如 a sound with the volume turned inward。常见于文学描写。',
        examples: [
          { en: 'A room with the lights off and the curtains drawn.', cn: '一间灯关着、窗帘拉上的房间。' },
          { en: 'A page with the corner folded down.', cn: '一页折着角的纸。' },
        ],
      },
      {
        pattern: 'V-ing as parallel description',
        name: '现在分词并列描写',
        explain: '把多个 V-ing 并列,营造同时发生的感觉。You can hear the fridge breathing, the floor settling, the small clocks keeping time. 听感更连贯。',
        examples: [
          { en: 'You hear the wind moving, the leaves turning, the kettle waking.', cn: '你听见风在动、叶在翻、水壶在醒。' },
        ],
      },
      {
        pattern: 'metaphor: A is B',
        name: '隐喻句式',
        explain: '直接把一物等同于另一物,无 like / as。Silence is a country one travels to。比喻把抽象具象化。',
        examples: [
          { en: 'Memory is a house with too many rooms.', cn: '记忆是一座房间过多的房子。' },
          { en: 'Silence is a shared roof.', cn: '沉默是一片共撑的屋顶。' },
        ],
      },
      {
        pattern: 'simile: like + N',
        name: '明喻',
        explain: '用 like / as 标记明喻。本课例:like a fragile gift。比 metaphor 更柔和、更可读。',
        examples: [
          { en: 'Fields slide past like an unfinished sketch.', cn: '田野像一幅未完成的素描那样滑过。' },
          { en: 'He carried it like a fragile gift.', cn: '他把它捧着,像捧着易碎的礼物。' },
        ],
      },
      {
        pattern: 'parallel contrast: With X, Y does A. With Z, Y does B.',
        name: '对仗对比句',
        explain: '用结构平行的两句呈现对比,本课对话经典:With strangers, silence asks questions. With friends, it answers them.',
        examples: [
          { en: 'With noise, the mind escapes. With silence, the mind returns.', cn: '在噪声里,头脑逃走;在沉默里,头脑归来。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 40 — A Stranger in a Familiar Place
  // ========================================================
  {
    id: 40,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'A Stranger in a Familiar Place',
      cn: '熟悉地方的陌生感',
      slug: 'a-stranger-in-a-familiar-place',
    },
    goals: [
      '能在叙述中合理切换 past simple / past continuous / present simple',
      '能用 perception 类动词(seem / appear / feel like) 写心理观察',
      '能区分 unfamiliar / strange / foreign 的语义边界',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'A Stranger in a Familiar Place', cn: '熟悉地方的陌生感' },
        sentences: [
          {
            en: 'I returned to my hometown last winter, and the town did not exactly recognise me.',
            ipa: '/aɪ rɪˈtɜːnd tə maɪ ˈhəʊmtaʊn lɑːst ˈwɪntə ənd ðə taʊn dɪd nɒt ɪɡˈzæktli ˈrekəɡnaɪz miː/',
            cn: '去年冬天我回到故乡,而那座小镇并不完全认得我。',
          },
          {
            en: 'It is strange how a place can stay still and still feel different.',
            ipa: '/ɪt ɪz streɪndʒ haʊ ə pleɪs kæn steɪ stɪl ənd stɪl fiːl ˈdɪfrənt/',
            cn: '奇怪的是,一个地方可以一动不动,却仍然让人感觉不同。',
          },
          {
            en: 'The bakery on the corner was still baking the same bread, but the smell did not pull at me the way it used to.',
            ipa: '/ðə ˈbeɪkəri ɒn ðə ˈkɔːnə wəz stɪl ˈbeɪkɪŋ ðə seɪm bred bʌt ðə smel dɪd nɒt pʊl ət miː ðə weɪ ɪt juːst tuː/',
            cn: '街角面包店还在烤同样的面包,可那香味再也没有像从前那样揪住我。',
          },
          {
            en: 'I walked along streets I had memorised as a child, and I kept noticing details I had never seen.',
            ipa: '/aɪ wɔːkt əˈlɒŋ striːts aɪ hæd ˈmeməraɪzd əz ə tʃaɪld ənd aɪ kept ˈnəʊtɪsɪŋ ˈdiːteɪlz aɪ hæd ˈnevə siːn/',
            cn: '我走过自己童年就背下的街道,却不停发现一些从未注意过的细节。',
          },
          {
            en: 'A new café had taken over the old laundromat; an old building had quietly disappeared.',
            ipa: '/ə njuː ˈkæfeɪ hæd ˈteɪkn ˈəʊvə ði əʊld ˈlɔːndrəmæt ən əʊld ˈbɪldɪŋ hæd ˈkwaɪətli dɪsəˈpɪəd/',
            cn: '一家新咖啡馆顶替了旧洗衣店;一栋老楼悄无声息地消失了。',
          },
          {
            en: 'Yet what really made me feel like a stranger was not the changes, but my own reactions to them.',
            ipa: '/jet wɒt ˈrɪəli meɪd miː fiːl laɪk ə ˈstreɪndʒə wəz nɒt ðə ˈtʃeɪndʒɪz bʌt maɪ əʊn riˈækʃnz tuː ðəm/',
            cn: '可真正让我觉得自己是陌生人的,不是这些变化,而是我对它们的反应。',
          },
          {
            en: 'I noticed prices the way a tourist does; I judged the public bench the way a tired adult does.',
            ipa: '/aɪ ˈnəʊtɪst ˈpraɪsɪz ðə weɪ ə ˈtʊərɪst dʌz aɪ ˈdʒʌdʒd ðə ˈpʌblɪk bentʃ ðə weɪ ə ˈtaɪəd ˈædʌlt dʌz/',
            cn: '我用游客的眼光看价格;用疲惫成年人的眼光看公共长椅。',
          },
          {
            en: 'Familiarity, it seems, is not stored in the place; it is stored in the version of you who visits it.',
            ipa: '/fəˌmɪliˈærəti ɪt siːmz ɪz nɒt stɔːd ɪn ðə pleɪs ɪt ɪz stɔːd ɪn ðə ˈvɜːʒn əv juː huː ˈvɪzɪts ɪt/',
            cn: '看来,熟悉感并不储存在地点里;它储存在那个去探访它的"你"里。',
          },
          {
            en: 'When you change, the same street offers a different reading.',
            ipa: '/wen juː tʃeɪndʒ ðə seɪm striːt ˈɒfəz ə ˈdɪfrənt ˈriːdɪŋ/',
            cn: '当你变了,同一条街会给你不同的解读。',
          },
          {
            en: 'On the last evening, I sat on a bench facing the river and let the place be what it was now.',
            ipa: '/ɒn ðə lɑːst ˈiːvnɪŋ aɪ sæt ɒn ə bentʃ ˈfeɪsɪŋ ðə ˈrɪvər ənd let ðə pleɪs biː wɒt ɪt wəz naʊ/',
            cn: '最后一晚,我坐在面对河的长椅上,让那地方成为它如今的样子。',
          },
          {
            en: 'I am still its child, but I no longer expect it to be exactly what I remember.',
            ipa: '/aɪ æm stɪl ɪts tʃaɪld bʌt aɪ nəʊ ˈlɒŋɡər ɪkˈspekt ɪt tə biː ɪɡˈzæktli wɒt aɪ rɪˈmembə/',
            cn: '我仍然是它的孩子,只是我不再期望它和我记忆里的一模一样。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'The Photograph That Did Not Match', cn: '对不上的那张老照片' },
        sentences: [
          {
            en: 'Last week, I dug out a photograph from a holiday I had taken twelve years ago.',
            ipa: '/lɑːst wiːk aɪ dʌɡ aʊt ə ˈfəʊtəɡrɑːf frəm ə ˈhɒlədeɪ aɪ hæd ˈteɪkn twelv jɪəz əˈɡəʊ/',
            cn: '上周,我翻出了一张十二年前度假时拍的照片。',
          },
          {
            en: 'The square in the picture was full of pigeons; the square today is full of scooters.',
            ipa: '/ðə skweə ɪn ðə ˈpɪktʃə wəz fʊl əv ˈpɪdʒɪnz ðə skweə təˈdeɪ ɪz fʊl əv ˈskuːtəz/',
            cn: '照片里的广场满是鸽子,如今的广场满是电动滑板车。',
          },
          {
            en: 'I was the same person, technically, but the eyes that took the photo no longer match the ones reading it.',
            ipa: '/aɪ wəz ðə seɪm ˈpɜːsən ˈteknɪkli bʌt ði aɪz ðət tʊk ðə ˈfəʊtəʊ nəʊ ˈlɒŋɡə mætʃ ðə wʌnz ˈriːdɪŋ ɪt/',
            cn: '严格说来我是同一个人,但当年按下快门的那双眼睛,和如今看照片的这双,已经对不上了。',
          },
          {
            en: 'Memory likes to pretend it is a recording; it is actually a translation.',
            ipa: '/ˈmemri laɪks tə prɪˈtend ɪt ɪz ə rɪˈkɔːdɪŋ ɪt ɪz ˈæktʃʊəli ə trænsˈleɪʃn/',
            cn: '记忆喜欢假装自己是一段录像,其实它是一次翻译。',
          },
          {
            en: 'I held the photograph for a while and let two versions of the same square sit beside each other.',
            ipa: '/aɪ held ðə ˈfəʊtəɡrɑːf fər ə waɪl ənd let tuː ˈvɜːʒnz əv ðə seɪm skweə sɪt bɪˈsaɪd iːtʃ ˈʌðə/',
            cn: '我把照片在手里举了一会儿,让同一个广场的两个版本并肩坐着。',
          },
          {
            en: 'Neither was wrong; both were just younger and older versions of the truth.',
            ipa: '/ˈnaɪðə wəz rɒŋ bəʊθ wə dʒʌst ˈjʌŋɡər ənd ˈəʊldə ˈvɜːʒnz əv ðə truːθ/',
            cn: '哪个都没错;它们只是真相年轻一点和年长一点的版本。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'Sophie tells Mia about visiting her grandmother\'s village.', cn: 'Sophie 跟 Mia 讲她回奶奶村子的经历。' },
      lines: [
        {
          speaker: 'Sophie',
          en: 'It looked smaller than I remembered. Did the village shrink, or did I grow?',
          ipa: '/ɪt lʊkt ˈsmɔːlə ðæn aɪ rɪˈmembəd dɪd ðə ˈvɪlɪdʒ ʃrɪŋk ɔː dɪd aɪ ɡrəʊ/',
          cn: '它比我记忆里小。是村子缩了,还是我长大了?',
        },
        {
          speaker: 'Mia',
          en: 'Both, probably. Familiar places shrink the moment we measure them as adults.',
          ipa: '/bəʊθ ˈprɒbəbli fəˌmɪliə ˈpleɪsɪz ʃrɪŋk ðə ˈməʊmənt wiː ˈmeʒə ðəm əz ˈædʌlts/',
          cn: '可能两者都有。熟悉的地方在我们用成年人的尺子量它们的那一刻就缩了。',
        },
        {
          speaker: 'Sophie',
          en: 'I felt like a guest in my own childhood.',
          ipa: '/aɪ felt laɪk ə ɡest ɪn maɪ əʊn ˈtʃaɪldhʊd/',
          cn: '我感觉自己像是在自己童年里做客。',
        },
        {
          speaker: 'Mia',
          en: 'That is not loss; that is distance. Distance lets you see the whole shape.',
          ipa: '/ðæt ɪz nɒt lɒs ðæt ɪz ˈdɪstəns ˈdɪstəns lets juː siː ðə həʊl ʃeɪp/',
          cn: '那不是丢失,是距离。距离让你看见整个轮廓。',
        },
        {
          speaker: 'Sophie',
          en: 'Will it ever feel fully like home again?',
          ipa: '/wɪl ɪt ˈevə fiːl ˈfʊli laɪk həʊm əˈɡen/',
          cn: '它还会再次完全像家吗?',
        },
        {
          speaker: 'Mia',
          en: 'Maybe not the same way. But a softer way, perhaps.',
          ipa: '/ˈmeɪbi nɒt ðə seɪm weɪ bʌt ə ˈsɒftə weɪ pəˈhæps/',
          cn: '也许不会以原来的方式。但也许是另一种更柔软的方式。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'According to the article, where is familiarity stored?', ipa: '/əˈkɔːdɪŋ tə ði ˈɑːtɪkl weər ɪz fəˌmɪliˈærəti stɔːd/', cn: '主篇认为熟悉感储存在哪里?' },
        a: { en: 'Not in the place itself, but in the version of you who visits it.', ipa: '/nɒt ɪn ðə pleɪs ɪtˈself bʌt ɪn ðə ˈvɜːʒn əv juː huː ˈvɪzɪts ɪt/', cn: '不在地方本身,而在那个去探访它的"你"里。' },
      },
      {
        q: { en: 'What changed about the bakery on the corner?', ipa: '/wɒt tʃeɪndʒd əˈbaʊt ðə ˈbeɪkəri ɒn ðə ˈkɔːnə/', cn: '街角面包店发生了什么变化?' },
        a: { en: 'It still bakes the same bread, but the smell no longer affects the narrator the same way.', ipa: '/ɪt stɪl beɪks ðə seɪm bred bʌt ðə smel nəʊ ˈlɒŋɡə əˈfekts ðə nəˈreɪtə ðə seɪm weɪ/', cn: '它还在烤同样的面包,但香味不再像从前那样打动叙述者。' },
      },
      {
        q: { en: 'In the companion piece, why does the photo no longer match?', ipa: '/ɪn ðə kəmˈpænjən piːs waɪ dʌz ðə ˈfəʊtəʊ nəʊ ˈlɒŋɡə mætʃ/', cn: '配篇里照片为何"对不上"了?' },
        a: { en: 'The eyes reading the photo today are not the same as the eyes that took it.', ipa: '/ði aɪz ˈriːdɪŋ ðə ˈfəʊtəʊ təˈdeɪ ɑː nɒt ðə seɪm əz ði aɪz ðət tʊk ɪt/', cn: '如今看照片的眼睛和当初拍照的眼睛已经不同。' },
      },
      {
        q: { en: 'What does Mia mean by "That is not loss; that is distance"?', ipa: '/wɒt dʌz ˈmiːə miːn baɪ ðæt ɪz nɒt lɒs ðæt ɪz ˈdɪstəns/', cn: 'Mia 说"那不是丢失,是距离"是什么意思?' },
        a: { en: 'Some perspective shift only feels like loss; it actually gives a fuller view.', ipa: '/sʌm pəˈspektɪv ʃɪft ˈəʊnli fiːlz laɪk lɒs ɪt ˈæktʃʊəli ɡɪvz ə ˈfʊlə vjuː/', cn: '某种视角转变只是感觉像丢失,实际上提供了更完整的视野。' },
      },
      {
        q: { en: 'What is the article\'s main idea about returning to a familiar place?', ipa: '/wɒt ɪz ði ˈɑːtɪklz meɪn aɪˈdɪə əˈbaʊt rɪˈtɜːnɪŋ tə ə fəˌmɪliə pleɪs/', cn: '主篇关于"重返故地"的中心意思是什么?' },
        a: { en: 'You change more than the place does, and acceptance is the gentler reading.', ipa: '/juː tʃeɪndʒ mɔː ðæn ðə pleɪs dʌz ənd əkˈseptəns ɪz ðə ˈdʒentlə ˈriːdɪŋ/', cn: '改变的更多是你而不是地方,接纳是更温柔的解读方式。' },
      },
    ],
    vocabulary: [
      { text: 'unfamiliar', ipa: '/ˌʌnfəˈmɪliə/', syllables: ['un','fa','mil','iar'], pos: 'adjective', meaning: '陌生的;不熟悉的', cefr: 'B2' },
      { text: 'perception', ipa: '/pəˈsepʃn/', syllables: ['per','cep','tion'], pos: 'noun', meaning: '感知;看法', cefr: 'B2' },
      { text: 'displacement', ipa: '/dɪsˈpleɪsmənt/', syllables: ['dis','place','ment'], pos: 'noun', meaning: '错位感;离场感', cefr: 'B2' },
      { text: 'recognise', ipa: '/ˈrekəɡnaɪz/', syllables: ['rec','og','nise'], pos: 'verb', meaning: '认出', cefr: 'B1' },
      { text: 'bakery', ipa: '/ˈbeɪkəri/', syllables: ['ba','ke','ry'], pos: 'noun', meaning: '面包店', cefr: 'A2' },
      { text: 'memorise', ipa: '/ˈmeməraɪz/', syllables: ['mem','o','rise'], pos: 'verb', meaning: '记住;熟记', cefr: 'B2' },
      { text: 'detail', ipa: '/ˈdiːteɪl/', syllables: ['de','tail'], pos: 'noun', meaning: '细节', cefr: 'B1' },
      { text: 'laundromat', ipa: '/ˈlɔːndrəmæt/', syllables: ['laun','dro','mat'], pos: 'noun', meaning: '自助洗衣店', cefr: 'B2' },
      { text: 'disappear', ipa: '/ˌdɪsəˈpɪə/', syllables: ['dis','ap','pear'], pos: 'verb', meaning: '消失', cefr: 'B1' },
      { text: 'reaction', ipa: '/riˈækʃn/', syllables: ['re','ac','tion'], pos: 'noun', meaning: '反应', cefr: 'B1' },
      { text: 'judge', ipa: '/dʒʌdʒ/', pos: 'verb', meaning: '评判', cefr: 'B1' },
      { text: 'bench', ipa: '/bentʃ/', pos: 'noun', meaning: '长椅', cefr: 'A2' },
      { text: 'familiarity', ipa: '/fəˌmɪliˈærəti/', syllables: ['fa','mil','i','ar','i','ty'], pos: 'noun', meaning: '熟悉感', cefr: 'B2' },
      { text: 'version', ipa: '/ˈvɜːʒn/', syllables: ['ver','sion'], pos: 'noun', meaning: '版本', cefr: 'B1' },
      { text: 'photograph', ipa: '/ˈfəʊtəɡrɑːf/', syllables: ['pho','to','graph'], pos: 'noun', meaning: '照片', cefr: 'A2' },
      { text: 'square', ipa: '/skweə/', pos: 'noun', meaning: '广场', cefr: 'A2' },
      { text: 'pigeon', ipa: '/ˈpɪdʒɪn/', syllables: ['pi','geon'], pos: 'noun', meaning: '鸽子', cefr: 'B1' },
      { text: 'scooter', ipa: '/ˈskuːtə/', syllables: ['scoot','er'], pos: 'noun', meaning: '滑板车;电动车', cefr: 'B1' },
      { text: 'translation', ipa: '/trænsˈleɪʃn/', syllables: ['trans','la','tion'], pos: 'noun', meaning: '翻译;转译', cefr: 'B1' },
      { text: 'recording', ipa: '/rɪˈkɔːdɪŋ/', syllables: ['re','cord','ing'], pos: 'noun', meaning: '录像;录音', cefr: 'B1' },
      { text: 'shrink', ipa: '/ʃrɪŋk/', pos: 'verb', meaning: '收缩;变小', cefr: 'B2' },
      { text: 'measure', ipa: '/ˈmeʒə/', syllables: ['meas','ure'], pos: 'verb', meaning: '测量', cefr: 'B1' },
      { text: 'guest', ipa: '/ɡest/', pos: 'noun', meaning: '客人', cefr: 'A2' },
      { text: 'childhood', ipa: '/ˈtʃaɪldhʊd/', syllables: ['child','hood'], pos: 'noun', meaning: '童年', cefr: 'B1' },
      { text: 'softer', ipa: '/ˈsɒftə/', pos: 'adjective', meaning: '更柔软的', cefr: 'B1' },
      { text: 'shape', ipa: '/ʃeɪp/', pos: 'noun', meaning: '形状;轮廓', cefr: 'A2' },
      { text: 'acceptance', ipa: '/əkˈseptəns/', syllables: ['ac','cept','ance'], pos: 'noun', meaning: '接纳', cefr: 'B2' },
    ],
    grammar: [
      {
        pattern: 'past simple → past perfect (within narrative)',
        name: '叙事中过去时与过去完成时切换',
        explain: '主线事件用一般过去时(I returned, I walked),回顾更早发生的旧动作时切到过去完成时(I had memorised, I had never seen)。这是英语叙事的标准时态层级,让"过去之前的过去"清晰可辨。',
        examples: [
          { en: 'I walked along streets I had memorised as a child.', cn: '我走在我童年就熟记的街上。' },
          { en: 'A new café had taken over the old laundromat.', cn: '一家新咖啡馆顶替了旧洗衣店。' },
        ],
      },
      {
        pattern: 'past simple ↔ present simple (truth aside)',
        name: '叙述中插入一句"现在仍如此"的现在时',
        explain: '在过去叙述中,作者偶尔切到一般现在时,表达"这是一条普遍真理或现在仍然成立"。例:Familiarity, it seems, is not stored in the place. 这种切换让段落从故事升到反思。',
        examples: [
          { en: 'I returned, and the town did not recognise me. It is strange how a place can stay still.', cn: '我回去了,小镇并不认得我。奇怪的是,一个地方可以静止不动。' },
        ],
      },
      {
        pattern: 'feel like + N / feel like + V-ing',
        name: 'feel like 的两种用法',
        explain: 'feel like + 名词 = 觉得自己像...:I felt like a guest. feel like + V-ing = 想要做...:I do not feel like talking. 不要混淆。',
        examples: [
          { en: 'I felt like a stranger in my own street.', cn: '在自己街上,我像个陌生人。' },
          { en: 'I do not feel like explaining today.', cn: '我今天不想解释。' },
        ],
      },
      {
        pattern: 'the way + S + V',
        name: 'the way 引导方式状语',
        explain: 'the way 后接完整子句,功能等同于 as / in the way that,表"以...的方式"。比 as 更口语自然。',
        examples: [
          { en: 'I noticed prices the way a tourist does.', cn: '我用游客那样的方式打量价格。' },
          { en: 'It did not pull at me the way it used to.', cn: '它再也没有以从前那种方式揪住我。' },
        ],
      },
      {
        pattern: 'no longer + V / not... any longer',
        name: 'no longer 表"不再"',
        explain: 'no longer 放在动词前,书面;not... any longer 放句尾,口语。两者意思相同。',
        examples: [
          { en: 'I no longer expect it to be exactly what I remember.', cn: '我不再期望它和我记忆里一模一样。' },
          { en: 'They are not friends any longer.', cn: '他们已经不是朋友了。' },
        ],
      },
      {
        pattern: 'let + O + V / let + O + be + N',
        name: 'let 的允让结构',
        explain: 'let 后跟宾语 + 不带 to 的动词原形,表示"允许/任由..."。本课:let the place be what it was now.',
        examples: [
          { en: 'I let two versions sit beside each other.', cn: '我让两个版本并肩坐着。' },
          { en: 'Let the silence speak first.', cn: '让沉默先开口。' },
        ],
      },
      {
        pattern: 'It seems / it appears + that-clause',
        name: '观察性插入语',
        explain: '插入 it seems 或 it appears,削弱断言强度,显得更慎重。位置灵活。',
        examples: [
          { en: 'Familiarity, it seems, is not stored in the place.', cn: '看来,熟悉感不储存在地点里。' },
          { en: 'It appears that memory translates rather than records.', cn: '似乎记忆是在翻译而非录像。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 41 — The Last Bookshop in Town
  // ========================================================
  {
    id: 41,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'The Last Bookshop in Town',
      cn: '镇上最后的书店',
      slug: 'the-last-bookshop-in-town',
    },
    goals: [
      '能用 although / even though / despite + provided that 等让步与条件混合句',
      '能写一段保存性叙事(将熟悉事物的消失写得克制而不伤感)',
      '能区分 dwindling / fading / shrinking 的细微情绪',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'The Last Bookshop in Town', cn: '镇上最后的书店' },
        sentences: [
          {
            en: 'Although larger chains have long left our town, one stubborn bookshop still keeps its lights on every evening.',
            ipa: '/ɔːlˈðəʊ ˈlɑːdʒə tʃeɪnz həv lɒŋ left ˈaʊə taʊn wʌn ˈstʌbən ˈbʊkʃɒp stɪl kiːps ɪts laɪts ɒn ˈevri ˈiːvnɪŋ/',
            cn: '虽然大型连锁早已离开我们镇,一家固执的书店仍在每个傍晚把灯亮着。',
          },
          {
            en: 'Even though the customer count is dwindling, Mr. Lin opens at nine and closes only when the last reader looks up from a page.',
            ipa: '/ˈiːvn ðəʊ ðə ˈkʌstəmə kaʊnt ɪz ˈdwɪndlɪŋ ˈmɪstə lɪn ˈəʊpənz ət naɪn ənd ˈkləʊzɪz ˈəʊnli wen ðə lɑːst ˈriːdə lʊks ʌp frəm ə peɪdʒ/',
            cn: '尽管客流在持续减少,林先生九点开门,只在最后一位读者抬头合上书时才关门。',
          },
          {
            en: 'Provided that you ask politely, he will let you read for an hour without buying anything.',
            ipa: '/prəˈvaɪdɪd ðət juː ɑːsk pəˈlaɪtli hiː wɪl let juː riːd fər ən ˈaʊə wɪˈðaʊt ˈbaɪɪŋ ˈeniθɪŋ/',
            cn: '只要你客气地问一声,他就让你不买东西也能在店里读上一小时。',
          },
          {
            en: 'Despite the rise of e-readers, he insists that paper still teaches a different kind of patience.',
            ipa: '/dɪˈspaɪt ðə raɪz əv ˈiːriːdəz hiː ɪnˈsɪsts ðət ˈpeɪpə stɪl ˈtiːtʃɪz ə ˈdɪfrənt kaɪnd əv ˈpeɪʃəns/',
            cn: '尽管电子阅读器在崛起,他坚持说纸张仍在教一种不同的耐心。',
          },
          {
            en: '"On a screen," he tells me once, "your eyes hurry. On a page, they remember to slow down."',
            ipa: '/ɒn ə skriːn hiː telz miː wʌns jɔːr aɪz ˈhʌri ɒn ə peɪdʒ ðeɪ rɪˈmembə tə sləʊ daʊn/',
            cn: '"在屏幕上,"他有次对我说,"你的眼睛会赶时间。在书页上,它们才会记得放慢。"',
          },
          {
            en: 'The shop is small, the carpet is old, and the radiator hums like a tired cat.',
            ipa: '/ðə ʃɒp ɪz smɔːl ðə ˈkɑːpɪt ɪz əʊld ənd ðə ˈreɪdieɪtə hʌmz laɪk ə ˈtaɪəd kæt/',
            cn: '店面小、地毯旧、暖气片像一只疲倦的猫在哼着。',
          },
          {
            en: 'Even so, students choose this place over the bright cafés on the high street.',
            ipa: '/ˈiːvn səʊ ˈstjuːdənts tʃuːz ðɪs pleɪs ˈəʊvə ðə braɪt ˈkæfeɪz ɒn ðə haɪ striːt/',
            cn: '即便如此,学生们仍然挑这里,而不去高街上的亮堂咖啡馆。',
          },
          {
            en: 'They come because the silence here is curated — no music, no notifications, only the sound of pages.',
            ipa: '/ðeɪ kʌm bɪˈkɒz ðə ˈsaɪləns hɪər ɪz ˈkjʊəreɪtɪd nəʊ ˈmjuːzɪk nəʊ ˌnəʊtɪfɪˈkeɪʃnz ˈəʊnli ðə saʊnd əv ˈpeɪdʒɪz/',
            cn: '他们来是因为这里的安静是被精心策展过的——没有音乐、没有通知,只有翻页声。',
          },
          {
            en: 'Whether the bookshop will outlast another decade depends on far more than goodwill.',
            ipa: '/ˈweðə ðə ˈbʊkʃɒp wɪl ˌaʊtˈlɑːst əˈnʌðə ˈdekeɪd dɪˈpendz ɒn fɑː mɔː ðæn ˈɡʊdwɪl/',
            cn: '书店能否再撑过一个十年,远不止靠善意。',
          },
          {
            en: 'However, as long as one person finds a sentence here that travels home with them, the place is doing its quiet work.',
            ipa: '/haʊˈevər əz lɒŋ əz wʌn ˈpɜːsən faɪndz ə ˈsentəns hɪə ðət ˈtrævlz həʊm wɪð ðəm ðə pleɪs ɪz ˈduːɪŋ ɪts ˈkwaɪət wɜːk/',
            cn: '可只要还有一个人在这里找到一句愿意陪他回家的话,这地方就在做它安静的工作。',
          },
          {
            en: 'A town without a bookshop has more shelves but fewer doorways into other lives.',
            ipa: '/ə taʊn wɪˈðaʊt ə ˈbʊkʃɒp həz mɔː ʃelvz bʌt ˈfjuːə ˈdɔːweɪz ˈɪntə ˈʌðə laɪvz/',
            cn: '一个没有书店的小镇,有更多货架,却少了通往他人人生的门。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'Notes from Mr. Lin\'s Counter', cn: '林先生柜台上的便签' },
        sentences: [
          {
            en: 'I started this shop in 1998, when paper was still the obvious answer.',
            ipa: '/aɪ ˈstɑːtɪd ðɪs ʃɒp ɪn ˌnaɪnˈtiːn naɪnti eɪt wen ˈpeɪpə wəz stɪl ði ˈɒbviəs ˈɑːnsə/',
            cn: '我 1998 年开了这家店,那会儿纸张还是个理所当然的答案。',
          },
          {
            en: 'Despite changes I never expected, I have stayed open out of stubbornness and a little hope.',
            ipa: '/dɪˈspaɪt ˈtʃeɪndʒɪz aɪ ˈnevər ɪkˈspektɪd aɪ həv steɪd ˈəʊpən aʊt əv ˈstʌbənnəs ənd ə ˈlɪtl həʊp/',
            cn: '尽管经历了一些我从没料到的变化,我还是出于一点固执和一点希望开着门。',
          },
          {
            en: 'Some weeks, I sell three books; other weeks, thirty.',
            ipa: '/sʌm wiːks aɪ sel θriː bʊks ˈʌðə wiːks ˈθɜːti/',
            cn: '有几周,我卖三本书;另一些周,卖三十本。',
          },
          {
            en: 'Yet what keeps me here is not the till; it is the moment a customer says, "I would like to underline this sentence."',
            ipa: '/jet wɒt kiːps miː hɪər ɪz nɒt ðə tɪl ɪt ɪz ðə ˈməʊmənt ə ˈkʌstəmə sez aɪ wʊd laɪk tə ˌʌndəˈlaɪn ðɪs ˈsentəns/',
            cn: '让我留下来的不是收银机,而是顾客说一句:"我想把这一句划下来"的那一瞬。',
          },
          {
            en: 'Provided that this town still has readers like that, I will keep my lights on.',
            ipa: '/prəˈvaɪdɪd ðət ðɪs taʊn stɪl həz ˈriːdəz laɪk ðæt aɪ wɪl kiːp maɪ laɪts ɒn/',
            cn: '只要这镇上还有那样的读者,我就会一直亮着灯。',
          },
          {
            en: 'Even so, I am realistic: a small shop survives only because someone, somewhere, still cares.',
            ipa: '/ˈiːvn səʊ aɪ æm ˌrɪəˈlɪstɪk ə smɔːl ʃɒp səˈvaɪvz ˈəʊnli bɪˈkɒz ˈsʌmwʌn ˈsʌmweə stɪl keəz/',
            cn: '即便如此,我也务实:小店能活下来,只因某处某人还在乎。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'A teenage customer, Lily, asks Mr. Lin for help.', cn: '少年顾客 Lily 向林先生求助。' },
      lines: [
        {
          speaker: 'Lily',
          en: 'Hi, do you have anything by an author whose name I forgot?',
          ipa: '/haɪ duː juː hæv ˈeniθɪŋ baɪ ən ˈɔːθə huːz neɪm aɪ fəˈɡɒt/',
          cn: '你好,我忘了作者名字,你这儿有没有他的书?',
        },
        {
          speaker: 'Mr. Lin',
          en: 'Tell me what the cover looked like; sometimes covers remember better than names.',
          ipa: '/tel miː wɒt ðə ˈkʌvə lʊkt laɪk ˈsʌmtaɪmz ˈkʌvəz rɪˈmembə ˈbetə ðæn neɪmz/',
          cn: '跟我说说封面长什么样吧——有时候封面比名字更好记。',
        },
        {
          speaker: 'Lily',
          en: 'Even though I cannot describe it well, the colour was a kind of sad blue.',
          ipa: '/ˈiːvn ðəʊ aɪ ˈkænɒt dɪˈskraɪb ɪt wel ðə ˈkʌlə wəz ə kaɪnd əv sæd bluː/',
          cn: '虽然我说不太好,颜色是一种忧郁的蓝。',
        },
        {
          speaker: 'Mr. Lin',
          en: 'Provided that I have read it, I should be able to find it.',
          ipa: '/prəˈvaɪdɪd ðət aɪ həv red ɪt aɪ ʃʊd biː ˈeɪbl tə faɪnd ɪt/',
          cn: '只要我读过,我应该能找到它。',
        },
        {
          speaker: 'Lily',
          en: 'Despite my poor description, you found it last time too.',
          ipa: '/dɪˈspaɪt maɪ pʊə dɪˈskrɪpʃn juː faʊnd ɪt lɑːst taɪm tuː/',
          cn: '尽管我形容得很糟,上次你也找到了。',
        },
        {
          speaker: 'Mr. Lin',
          en: 'A bookshop is a memory that two people share: yours and mine.',
          ipa: '/ə ˈbʊkʃɒp ɪz ə ˈmemri ðət tuː ˈpiːpl ʃeə jɔːz ənd maɪn/',
          cn: '书店,是两个人共享的一段记忆:你的和我的。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'How does Mr. Lin describe the difference between screen and paper?', ipa: '/haʊ dʌz ˈmɪstə lɪn dɪˈskraɪb ðə ˈdɪfrəns bɪˈtwiːn skriːn ənd ˈpeɪpə/', cn: '林先生如何描述屏幕和纸张的区别?' },
        a: { en: 'Eyes hurry on screens; on paper, they remember to slow down.', ipa: '/aɪz ˈhʌri ɒn skriːnz ɒn ˈpeɪpə ðeɪ rɪˈmembə tə sləʊ daʊn/', cn: '眼睛在屏幕上赶时间;在纸张上才会记得放慢。' },
      },
      {
        q: { en: 'Why do students prefer the bookshop to bright cafés?', ipa: '/waɪ duː ˈstjuːdənts prɪˈfɜː ðə ˈbʊkʃɒp tə braɪt ˈkæfeɪz/', cn: '学生为何更愿来书店而不去亮堂咖啡馆?' },
        a: { en: 'Because the silence there is curated — no music, no notifications.', ipa: '/bɪˈkɒz ðə ˈsaɪləns ðeər ɪz ˈkjʊəreɪtɪd nəʊ ˈmjuːzɪk nəʊ ˌnəʊtɪfɪˈkeɪʃnz/', cn: '因为这里的安静被精心策展——没有音乐,没有通知。' },
      },
      {
        q: { en: 'In the companion piece, what keeps Mr. Lin going?', ipa: '/ɪn ðə kəmˈpænjən piːs wɒt kiːps ˈmɪstə lɪn ˈɡəʊɪŋ/', cn: '配篇里,什么让林先生坚持下去?' },
        a: { en: 'Moments when readers want to underline a sentence, not the till.', ipa: '/ˈməʊmənts wen ˈriːdəz wɒnt tə ˌʌndəˈlaɪn ə ˈsentəns nɒt ðə tɪl/', cn: '读者想划下一句话的瞬间,而不是收银机。' },
      },
      {
        q: { en: 'What metaphor does the article use for towns without bookshops?', ipa: '/wɒt ˈmetəfɔː dʌz ði ˈɑːtɪkl juːz fə taʊnz wɪˈðaʊt ˈbʊkʃɒps/', cn: '文中用什么比喻没有书店的小镇?' },
        a: { en: 'They have more shelves but fewer doorways into other lives.', ipa: '/ðeɪ hæv mɔː ʃelvz bʌt ˈfjuːə ˈdɔːweɪz ˈɪntə ˈʌðə laɪvz/', cn: '它们有更多货架,却少了通往他人人生的门。' },
      },
    ],
    vocabulary: [
      { text: 'shopkeeper', ipa: '/ˈʃɒpˌkiːpə/', syllables: ['shop','keep','er'], pos: 'noun', meaning: '店主', cefr: 'B1' },
      { text: 'dwindling', ipa: '/ˈdwɪndlɪŋ/', syllables: ['dwin','dling'], pos: 'adjective', meaning: '日渐减少的', cefr: 'B2' },
      { text: 'stubborn', ipa: '/ˈstʌbən/', syllables: ['stub','born'], pos: 'adjective', meaning: '固执的', cefr: 'B2' },
      { text: 'chain (store)', ipa: '/tʃeɪn/', pos: 'noun', meaning: '连锁店', cefr: 'B1' },
      { text: 'customer count', ipa: '/ˈkʌstəmə kaʊnt/', pos: 'phrase', meaning: '客流量', cefr: 'B2' },
      { text: 'e-reader', ipa: '/ˈiːriːdə/', syllables: ['e','read','er'], pos: 'noun', meaning: '电子阅读器', cefr: 'B2' },
      { text: 'insist', ipa: '/ɪnˈsɪst/', syllables: ['in','sist'], pos: 'verb', meaning: '坚持(主张)', cefr: 'B2' },
      { text: 'patience', ipa: '/ˈpeɪʃəns/', syllables: ['pa','tience'], pos: 'noun', meaning: '耐心', cefr: 'B1' },
      { text: 'carpet', ipa: '/ˈkɑːpɪt/', syllables: ['car','pet'], pos: 'noun', meaning: '地毯', cefr: 'A2' },
      { text: 'radiator', ipa: '/ˈreɪdieɪtə/', syllables: ['ra','di','a','tor'], pos: 'noun', meaning: '暖气片', cefr: 'B2' },
      { text: 'hum', ipa: '/hʌm/', pos: 'verb', meaning: '低鸣;发嗡声', cefr: 'B2' },
      { text: 'high street', ipa: '/haɪ striːt/', pos: 'phrase', meaning: '主商业街', cefr: 'B2' },
      { text: 'curate', ipa: '/ˈkjʊəreɪt/', syllables: ['cu','rate'], pos: 'verb', meaning: '策展;精心挑选', cefr: 'B2' },
      { text: 'notification', ipa: '/ˌnəʊtɪfɪˈkeɪʃn/', syllables: ['no','ti','fi','ca','tion'], pos: 'noun', meaning: '通知', cefr: 'B1' },
      { text: 'outlast', ipa: '/ˌaʊtˈlɑːst/', syllables: ['out','last'], pos: 'verb', meaning: '比...持续更久', cefr: 'B2' },
      { text: 'goodwill', ipa: '/ˈɡʊdwɪl/', syllables: ['good','will'], pos: 'noun', meaning: '善意', cefr: 'B2' },
      { text: 'doorway', ipa: '/ˈdɔːweɪ/', syllables: ['door','way'], pos: 'noun', meaning: '门口;通道', cefr: 'B1' },
      { text: 'shelf', ipa: '/ʃelf/', pos: 'noun', meaning: '货架(单)', cefr: 'A2' },
      { text: 'till', ipa: '/tɪl/', pos: 'noun', meaning: '收银机;收银抽屉', cefr: 'B2' },
      { text: 'underline', ipa: '/ˌʌndəˈlaɪn/', syllables: ['un','der','line'], pos: 'verb', meaning: '划下划线', cefr: 'B1' },
      { text: 'realistic', ipa: '/ˌrɪəˈlɪstɪk/', syllables: ['re','al','is','tic'], pos: 'adjective', meaning: '现实的;务实的', cefr: 'B2' },
      { text: 'survive', ipa: '/səˈvaɪv/', syllables: ['sur','vive'], pos: 'verb', meaning: '存活;幸存', cefr: 'B1' },
      { text: 'stubbornness', ipa: '/ˈstʌbənnəs/', syllables: ['stub','born','ness'], pos: 'noun', meaning: '固执', cefr: 'B2' },
      { text: 'cover', ipa: '/ˈkʌvə/', syllables: ['cov','er'], pos: 'noun', meaning: '封面', cefr: 'A2' },
      { text: 'describe', ipa: '/dɪˈskraɪb/', syllables: ['de','scribe'], pos: 'verb', meaning: '描述', cefr: 'B1' },
    ],
    grammar: [
      {
        pattern: 'Although / Even though + clause, main clause',
        name: '让步从句:虽然 / 即便',
        explain: 'Although 与 Even though 都引导让步从句,意思相近,后者语气更强。注意:不能与 but 同时用——中文里"虽然...但是"会被英语判错。',
        examples: [
          { en: 'Although chains have left, one bookshop remains.', cn: '虽然连锁离开,还有一家书店在。' },
          { en: 'Even though the count is dwindling, he opens daily.', cn: '即便客流减少,他每天开门。' },
        ],
      },
      {
        pattern: 'Despite / In spite of + N / V-ing',
        name: '介词性让步:尽管...',
        explain: 'Despite 和 In spite of 后只能跟名词或动名词,不跟完整句子。要跟句子时改用 although。',
        examples: [
          { en: 'Despite the rise of e-readers, paper has its place.', cn: '尽管电子阅读器在崛起,纸张仍有它的位置。' },
          { en: 'In spite of low sales, the shop stays open.', cn: '尽管销量低,店仍在开。' },
        ],
      },
      {
        pattern: 'Provided that / As long as + clause',
        name: '条件:只要',
        explain: '两者都表强条件"只要..."。Provided that 更书面;as long as 更通用。后接现在时,主句用现在或将来。',
        examples: [
          { en: 'Provided that you ask politely, you can read for free.', cn: '只要你客气地问,你就可以免费读。' },
          { en: 'As long as one reader cares, the work continues.', cn: '只要还有一个读者在乎,这工作就还在做。' },
        ],
      },
      {
        pattern: 'Even so / Nevertheless / Still',
        name: '让步连接副词',
        explain: 'Even so 表"即便如此",承认前述事实仍维持本句立场。和 nevertheless / still 同义,语气依次:still < even so < nevertheless。',
        examples: [
          { en: 'Even so, students choose this place.', cn: '即便如此,学生还是选这里。' },
          { en: 'Nevertheless, the shop persists.', cn: '尽管如此,这家店仍在坚持。' },
        ],
      },
      {
        pattern: 'Whether + clause + V (subject clause)',
        name: 'whether 引导主语从句',
        explain: 'Whether 引导从句作主语:Whether the shop will outlast another decade depends on... 注意 whether 不能换成 if(if 不可作主语从句首)。',
        examples: [
          { en: 'Whether it survives depends on more than goodwill.', cn: '它能否存续,远不止靠善意。' },
          { en: 'Whether you agree is up to you.', cn: '你是否同意,取决于你。' },
        ],
      },
      {
        pattern: 'mixed concession + condition',
        name: '让步与条件混合句',
        explain: '本课主线技能。先用 although / despite 让步承认困难,再用 provided that / as long as 提出维持条件。整段语气克制而有韧度。',
        examples: [
          { en: 'Although sales fall, provided that one reader cares, the shop stays open.', cn: '虽然销量在跌,只要还有一个读者在乎,书店就开着。' },
          { en: 'Despite the noise, as long as one corner is quiet, I can write.', cn: '尽管很吵,只要还有一个安静角落,我就能写。' },
        ],
      },
    ],
  },

  // ========================================================
  // Lesson 42 — Letters Found in an Attic
  // ========================================================
  {
    id: 42,
    track: 'sr',
    cefr: 'B2',
    title: {
      en: 'Letters Found in an Attic',
      cn: '阁楼里发现的信',
      slug: 'letters-found-in-an-attic',
    },
    goals: [
      '能在叙述中混合直接引语与间接引语,使节奏更自然',
      '能用 fragile / faded / brittle 等词描写老物件的质感',
      '能写一段以"发现"为支点的回忆叙事',
    ],
    articles: [
      {
        kind: 'main',
        title: { en: 'Letters Found in an Attic', cn: '阁楼里发现的信' },
        sentences: [
          {
            en: 'When my grandmother passed away last spring, my mother said we should empty the attic before selling the house.',
            ipa: '/wen maɪ ˈɡrænmʌðə pɑːst əˈweɪ lɑːst sprɪŋ maɪ ˈmʌðə sed wiː ʃʊd ˈempti ði ˈætɪk bɪˈfɔː ˈselɪŋ ðə haʊs/',
            cn: '去年春天奶奶去世后,妈妈说,卖房前我们得把阁楼清空。',
          },
          {
            en: 'I expected dust, broken chairs, and forgotten clothes; what I did not expect was a tin box labelled "1962—1968".',
            ipa: '/aɪ ɪkˈspektɪd dʌst ˈbrəʊkən tʃeəz ənd fəˈɡɒtn kləʊðz wɒt aɪ dɪd nɒt ɪkˈspekt wəz ə tɪn bɒks ˈleɪbld ˌnaɪnˈtiːn ˈsɪksti tuː ˌnaɪnˈtiːn ˈsɪksti eɪt/',
            cn: '我以为会看到灰、坏椅子、被遗忘的衣物;没想到的是一个写着"1962—1968"的铁皮盒。',
          },
          {
            en: 'Inside were forty letters, each so fragile that the paper sounded almost dry when I touched it.',
            ipa: '/ɪnˈsaɪd wɜː ˈfɔːti ˈletəz iːtʃ səʊ ˈfrædʒaɪl ðət ðə ˈpeɪpə ˈsaʊndɪd ˈɔːlməʊst draɪ wen aɪ tʌtʃt ɪt/',
            cn: '里面是四十封信,每一封都脆得我触碰时,纸张几乎在响。',
          },
          {
            en: 'My mother told me, "Grandma never mentioned them," and that one sentence changed how the attic felt around us.',
            ipa: '/maɪ ˈmʌðə təʊld miː ˈɡrænmɑː ˈnevə ˈmenʃnd ðəm ənd ðæt wʌn ˈsentəns tʃeɪndʒd haʊ ði ˈætɪk felt əˈraʊnd ʌs/',
            cn: '妈妈说:"奶奶从没提过这些信。"那一句改变了我们四周阁楼的气氛。',
          },
          {
            en: 'The earliest letter began plainly: My dear, I am writing because I cannot keep saying nothing.',
            ipa: '/ði ˈɜːliəst ˈletə bɪˈɡæn ˈpleɪnli maɪ dɪər aɪ æm ˈraɪtɪŋ bɪˈkɒz aɪ ˈkænɒt kiːp ˈseɪɪŋ ˈnʌθɪŋ/',
            cn: '最早一封信开头很朴素:亲爱的,我提笔,是因为我无法继续什么都不说。',
          },
          {
            en: 'I read aloud; my mother asked who the writer was, and I admitted that I did not know.',
            ipa: '/aɪ red əˈlaʊd maɪ ˈmʌðər ɑːskt huː ðə ˈraɪtə wəz ənd aɪ ədˈmɪtɪd ðət aɪ dɪd nɒt nəʊ/',
            cn: '我念出声,妈妈问写信的人是谁,我承认自己不知道。',
          },
          {
            en: 'The handwriting changed across the years: bold first, then careful, finally tired.',
            ipa: '/ðə ˈhændraɪtɪŋ tʃeɪndʒd əˈkrɒs ðə jɪəz bəʊld fɜːst ðen ˈkeəfʊl ˈfaɪnəli ˈtaɪəd/',
            cn: '笔迹随着年月变化:先是有力的、后来是小心的、最后是疲倦的。',
          },
          {
            en: '"Did she love him?" my mother asked, almost to herself.',
            ipa: '/dɪd ʃiː lʌv hɪm maɪ ˈmʌðər ɑːskt ˈɔːlməʊst tə həˈself/',
            cn: '"她爱他吗?"妈妈说,几乎是问自己。',
          },
          {
            en: 'I said I could not be certain, but the letters had been kept, and that itself meant something.',
            ipa: '/aɪ sed aɪ kʊd nɒt biː ˈsɜːtn bʌt ðə ˈletəz hæd biːn kept ənd ðæt ɪtˈself ment ˈsʌmθɪŋ/',
            cn: '我说我无法确定,但信被保存下来这件事本身,就意味着什么。',
          },
          {
            en: 'We did not read everything that afternoon; some pages we agreed to leave for another day.',
            ipa: '/wiː dɪd nɒt riːd ˈevriθɪŋ ðæt ˌɑːftəˈnuːn sʌm ˈpeɪdʒɪz wiː əˈɡriːd tə liːv fər əˈnʌðə deɪ/',
            cn: '那个下午我们没有全读完;有些信页我们同意留到下一次。',
          },
          {
            en: 'My mother said, quietly, that some discoveries deserve more than one sitting.',
            ipa: '/maɪ ˈmʌðə sed ˈkwaɪətli ðət sʌm dɪˈskʌvəriz dɪˈzɜːv mɔː ðæn wʌn ˈsɪtɪŋ/',
            cn: '妈妈轻声说,有些发现值得不止一次的坐下。',
          },
          {
            en: 'We climbed down the ladder, and the house felt larger than it had at breakfast.',
            ipa: '/wiː klaɪmd daʊn ðə ˈlædə ənd ðə haʊs felt ˈlɑːdʒə ðæn ɪt hæd ət ˈbrekfəst/',
            cn: '我们爬下梯子,屋子比早饭时显得更大了。',
          },
        ],
      },
      {
        kind: 'companion',
        title: { en: 'A Granddaughter\'s Note', cn: '孙女的便签' },
        sentences: [
          {
            en: 'I never knew my grandmother had a private life made of letters.',
            ipa: '/aɪ ˈnevə njuː maɪ ˈɡrænmʌðə hæd ə ˈpraɪvət laɪf meɪd əv ˈletəz/',
            cn: '我从不知道奶奶有一段由书信构成的私人生活。',
          },
          {
            en: 'She had told me she liked gardens; she had not told me she liked words too.',
            ipa: '/ʃiː hæd təʊld miː ʃiː laɪkt ˈɡɑːdnz ʃiː hæd nɒt təʊld miː ʃiː laɪkt wɜːdz tuː/',
            cn: '她告诉过我她喜欢花园;却没告诉我,她也喜欢字句。',
          },
          {
            en: 'In the box I found a habit she had hidden — perhaps even from herself.',
            ipa: '/ɪn ðə bɒks aɪ faʊnd ə ˈhæbɪt ʃiː hæd ˈhɪdn pəˈhæps ˈiːvn frəm həˈself/',
            cn: '我在那盒子里发现了一种她藏起来的习惯——也许连她自己都瞒过。',
          },
          {
            en: 'Each envelope opened like a small door into a year she would not narrate aloud.',
            ipa: '/iːtʃ ˈenvələʊp ˈəʊpənd laɪk ə smɔːl dɔːr ˈɪntə ə jɪə ʃiː wʊd nɒt nəˈreɪt əˈlaʊd/',
            cn: '每一只信封打开时,都像通向一个她从不肯当面讲述的年份的小门。',
          },
          {
            en: 'I will not publish them or hand them to a stranger; some discoveries belong to two people only.',
            ipa: '/aɪ wɪl nɒt ˈpʌblɪʃ ðəm ɔː hænd ðəm tə ə ˈstreɪndʒə sʌm dɪˈskʌvəriz bɪˈlɒŋ tə tuː ˈpiːpl ˈəʊnli/',
            cn: '我不会发表它们,也不会交给陌生人;有些发现只属于两个人。',
          },
          {
            en: 'I will keep the box, lighter than it looks, on the shelf above my desk.',
            ipa: '/aɪ wɪl kiːp ðə bɒks ˈlaɪtə ðæn ɪt lʊks ɒn ðə ʃelf əˈbʌv maɪ desk/',
            cn: '我会把这盒子留在书桌上方的架子上——它比看起来要轻。',
          },
        ],
      },
    ],
    dialogue: {
      scene: { en: 'In the attic, the narrator and her mother go through the letters.', cn: '在阁楼里,叙述者和母亲一起翻阅信件。' },
      lines: [
        {
          speaker: 'Mother',
          en: 'She kept these for over fifty years and never said a word.',
          ipa: '/ʃiː kept ðiːz fər ˈəʊvə ˈfɪfti jɪəz ənd ˈnevə sed ə wɜːd/',
          cn: '她保存了这些五十多年,却一个字都没提过。',
        },
        {
          speaker: 'Narrator',
          en: 'Maybe she did not know how to introduce them. Some things resist a sentence.',
          ipa: '/ˈmeɪbi ʃiː dɪd nɒt nəʊ haʊ tə ˌɪntrəˈdjuːs ðəm sʌm θɪŋz rɪˈzɪst ə ˈsentəns/',
          cn: '也许她不知道怎么把它们介绍出来。有些东西抗拒被一句话讲完。',
        },
        {
          speaker: 'Mother',
          en: 'Read me the first line again — slowly this time.',
          ipa: '/riːd miː ðə fɜːst laɪn əˈɡen ˈsləʊli ðɪs taɪm/',
          cn: '把第一句再念一遍——这次慢一点。',
        },
        {
          speaker: 'Narrator',
          en: 'My dear, I am writing because I cannot keep saying nothing.',
          ipa: '/maɪ dɪər aɪ æm ˈraɪtɪŋ bɪˈkɒz aɪ ˈkænɒt kiːp ˈseɪɪŋ ˈnʌθɪŋ/',
          cn: '亲爱的,我提笔,是因为我无法继续什么都不说。',
        },
        {
          speaker: 'Mother',
          en: 'Whoever wrote that was very young or very tired.',
          ipa: '/huːˈevə rəʊt ðæt wəz ˈveri jʌŋ ɔː ˈveri ˈtaɪəd/',
          cn: '不管写下那句的是谁,他要么很年轻,要么很疲惫。',
        },
        {
          speaker: 'Narrator',
          en: 'Let us read one more, then come back tomorrow. Some pages need a different daylight.',
          ipa: '/let ʌs riːd wʌn mɔː ðen kʌm bæk təˈmɒrəʊ sʌm ˈpeɪdʒɪz niːd ə ˈdɪfrənt ˈdeɪlaɪt/',
          cn: '我们再读一封就好,明天再来。有些信页需要另一种日光。',
        },
      ],
    },
    questions: [
      {
        q: { en: 'What did the narrator find in the attic that she had not expected?', ipa: '/wɒt dɪd ðə nəˈreɪtə faɪnd ɪn ði ˈætɪk ðæt ʃiː hæd nɒt ɪkˈspektɪd/', cn: '叙述者在阁楼里发现了什么意料之外的东西?' },
        a: { en: 'A tin box of forty fragile letters dated 1962-1968.', ipa: '/ə tɪn bɒks əv ˈfɔːti ˈfrædʒaɪl ˈletəz ˈdeɪtɪd ˌnaɪnˈtiːn ˈsɪksti tuː tə ˌnaɪnˈtiːn ˈsɪksti eɪt/', cn: '一个铁皮盒,装有四十封脆弱的信,日期为 1962-1968。' },
      },
      {
        q: { en: 'How did the handwriting in the letters change over the years?', ipa: '/haʊ dɪd ðə ˈhændraɪtɪŋ ɪn ðə ˈletəz tʃeɪndʒ ˈəʊvə ðə jɪəz/', cn: '信里的笔迹随时间如何变化?' },
        a: { en: 'From bold to careful, and finally to tired.', ipa: '/frəm bəʊld tə ˈkeəfʊl ənd ˈfaɪnəli tə ˈtaɪəd/', cn: '从有力,到小心,最后到疲倦。' },
      },
      {
        q: { en: 'Why did they decide not to read all the letters that afternoon?', ipa: '/waɪ dɪd ðeɪ dɪˈsaɪd nɒt tə riːd ɔːl ðə ˈletəz ðæt ˌɑːftəˈnuːn/', cn: '为什么她们决定不在那个下午读完所有信?' },
        a: { en: 'Because some discoveries deserve more than one sitting.', ipa: '/bɪˈkɒz sʌm dɪˈskʌvəriz dɪˈzɜːv mɔː ðæn wʌn ˈsɪtɪŋ/', cn: '因为有些发现值得不止一次的坐下。' },
      },
      {
        q: { en: 'In the companion piece, why does the granddaughter refuse to publish the letters?', ipa: '/ɪn ðə kəmˈpænjən piːs waɪ dʌz ðə ˈɡrændɔːtə rɪˈfjuːz tə ˈpʌblɪʃ ðə ˈletəz/', cn: '配篇里,孙女为何不愿发表这些信?' },
        a: { en: 'Because some discoveries belong to only two people.', ipa: '/bɪˈkɒz sʌm dɪˈskʌvəriz bɪˈlɒŋ tə ˈəʊnli tuː ˈpiːpl/', cn: '因为有些发现只属于两个人。' },
      },
      {
        q: { en: 'What does the closing image of the house feeling "larger" suggest?', ipa: '/wɒt dʌz ðə ˈkləʊzɪŋ ˈɪmɪdʒ əv ðə haʊs ˈfiːlɪŋ ˈlɑːdʒə səˈdʒest/', cn: '结尾"屋子显得更大"的意象暗示了什么?' },
        a: { en: 'The discovery has expanded their sense of who their grandmother was.', ipa: '/ðə dɪˈskʌvəri həz ɪkˈspændɪd ðeə sens əv huː ðeə ˈɡrænmʌðə wɒz/', cn: '这次发现拓宽了她们对奶奶这个人的认知。' },
      },
    ],
    vocabulary: [
      { text: 'attic', ipa: '/ˈætɪk/', syllables: ['at','tic'], pos: 'noun', meaning: '阁楼', cefr: 'B2' },
      { text: 'pass away', ipa: '/pɑːs əˈweɪ/', pos: 'phrase', meaning: '过世', cefr: 'B2' },
      { text: 'tin box', ipa: '/tɪn bɒks/', pos: 'phrase', meaning: '铁皮盒', cefr: 'B1' },
      { text: 'label', ipa: '/ˈleɪbl/', syllables: ['la','bel'], pos: 'verb', meaning: '贴标签;标注', cefr: 'B1' },
      { text: 'fragile', ipa: '/ˈfrædʒaɪl/', syllables: ['frag','ile'], pos: 'adjective', meaning: '脆弱的;易碎的', cefr: 'B2' },
      { text: 'brittle', ipa: '/ˈbrɪtl/', syllables: ['brit','tle'], pos: 'adjective', meaning: '易碎的;脆的', cefr: 'B2' },
      { text: 'faded', ipa: '/ˈfeɪdɪd/', syllables: ['fad','ed'], pos: 'adjective', meaning: '褪色的', cefr: 'B2' },
      { text: 'envelope', ipa: '/ˈenvələʊp/', syllables: ['en','ve','lope'], pos: 'noun', meaning: '信封', cefr: 'B1' },
      { text: 'handwriting', ipa: '/ˈhændraɪtɪŋ/', syllables: ['hand','writ','ing'], pos: 'noun', meaning: '笔迹', cefr: 'B1' },
      { text: 'aloud', ipa: '/əˈlaʊd/', syllables: ['a','loud'], pos: 'adverb', meaning: '出声地', cefr: 'B1' },
      { text: 'admit', ipa: '/ədˈmɪt/', syllables: ['ad','mit'], pos: 'verb', meaning: '承认', cefr: 'B1' },
      { text: 'discovery', ipa: '/dɪˈskʌvəri/', syllables: ['dis','cov','er','y'], pos: 'noun', meaning: '发现', cefr: 'B1' },
      { text: 'sitting', ipa: '/ˈsɪtɪŋ/', syllables: ['sit','ting'], pos: 'noun', meaning: '一坐;一次会面/阅读', cefr: 'B2' },
      { text: 'ladder', ipa: '/ˈlædə/', syllables: ['lad','der'], pos: 'noun', meaning: '梯子', cefr: 'B1' },
      { text: 'dust', ipa: '/dʌst/', pos: 'noun', meaning: '灰尘', cefr: 'B1' },
      { text: 'private', ipa: '/ˈpraɪvət/', pos: 'adjective', meaning: '私密的', cefr: 'B1' },
      { text: 'narrate', ipa: '/nəˈreɪt/', syllables: ['nar','rate'], pos: 'verb', meaning: '叙述', cefr: 'B2' },
      { text: 'publish', ipa: '/ˈpʌblɪʃ/', syllables: ['pub','lish'], pos: 'verb', meaning: '发表;出版', cefr: 'B1' },
      { text: 'belong to', ipa: '/bɪˈlɒŋ tuː/', pos: 'phrase', meaning: '属于', cefr: 'A2' },
      { text: 'introduce', ipa: '/ˌɪntrəˈdjuːs/', syllables: ['in','tro','duce'], pos: 'verb', meaning: '介绍', cefr: 'A2' },
      { text: 'resist', ipa: '/rɪˈzɪst/', syllables: ['re','sist'], pos: 'verb', meaning: '抗拒', cefr: 'B2' },
      { text: 'daylight', ipa: '/ˈdeɪlaɪt/', syllables: ['day','light'], pos: 'noun', meaning: '日光', cefr: 'B1' },
      { text: 'whoever', ipa: '/huːˈevə/', pos: 'pronoun', meaning: '不论谁', cefr: 'B2' },
      { text: 'tired', ipa: '/ˈtaɪəd/', pos: 'adjective', meaning: '疲倦的', cefr: 'A2' },
      { text: 'careful', ipa: '/ˈkeəfʊl/', syllables: ['care','ful'], pos: 'adjective', meaning: '小心的', cefr: 'A2' },
      { text: 'bold', ipa: '/bəʊld/', pos: 'adjective', meaning: '有力的;粗的', cefr: 'B2' },
      { text: 'mention', ipa: '/ˈmenʃn/', syllables: ['men','tion'], pos: 'verb', meaning: '提及', cefr: 'B1' },
    ],
    grammar: [
      {
        pattern: 'direct quotation: ", " + said / asked + S',
        name: '直接引语',
        explain: '把人物原话用引号包起,放在 said / asked 等动词前后。本课:"Did she love him?" my mother asked. 注意问号留在引号内,引语后逗号或句号视句末位置。',
        examples: [
          { en: '"Read me the first line again," she said.', cn: '"再念一次第一句,"她说。' },
          { en: '"Who wrote it?" she asked.', cn: '"谁写的?"她问。' },
        ],
      },
      {
        pattern: 'indirect speech: S + said / asked + (that / wh-) + clause',
        name: '间接引语',
        explain: '把原话改写成从句,常做时态后移:said + that + 过去时;asked + wh- + 陈述语序。本课配合直接引语交替使用,使叙事自然。',
        examples: [
          { en: 'My mother said we should empty the attic.', cn: '妈妈说我们该清空阁楼。' },
          { en: 'My mother asked who the writer was.', cn: '妈妈问写信的人是谁。' },
        ],
      },
      {
        pattern: 'mixed direct + indirect within one paragraph',
        name: '直接 / 间接引语混排',
        explain: '文学化叙事常一段中既给原话又给转述,以控制节奏。原话提供质感,转述提供推进。本课主篇示范这种切换。',
        examples: [
          { en: 'I read aloud; my mother asked who the writer was, and I admitted that I did not know.', cn: '我念出声,妈妈问写信人是谁,我承认我不知道。' },
        ],
      },
      {
        pattern: 'Inside / Above / Below + V + S (locative inversion)',
        name: '处所倒装',
        explain: 'Inside were forty letters. = Forty letters were inside. 把地点状语提前,主谓倒装,常用于书面叙事开篇,有镜头感。',
        examples: [
          { en: 'Inside were forty letters.', cn: '里面是四十封信。' },
          { en: 'On the shelf sat an old tin box.', cn: '架上立着一只旧铁皮盒。' },
        ],
      },
      {
        pattern: 'Whoever / Whatever + V (concessive subject)',
        name: 'whoever / whatever 引导名词从句',
        explain: 'Whoever wrote that was very young. Whoever / whatever 在从句中作主/宾,在主句中又作主语,身份双重。语气带概括或让步。',
        examples: [
          { en: 'Whoever kept the letters cared deeply.', cn: '不管谁保存了这些信,他都在乎得很。' },
          { en: 'Whatever she felt, she chose silence.', cn: '不论她当时怎么想,她选了沉默。' },
        ],
      },
      {
        pattern: 'so + adj + that-clause',
        name: 'so... that 结果状语',
        explain: '结构:so + 形容词 + that + 完整子句。表"...以至于..."。本课:so fragile that the paper sounded almost dry.',
        examples: [
          { en: 'The letters were so fragile that we whispered.', cn: '那些信脆得我们都不敢大声。' },
          { en: 'The handwriting was so faded that some words disappeared.', cn: '字迹褪得有些字都看不见了。' },
        ],
      },
      {
        pattern: 'agree to + V / agree that + clause',
        name: 'agree 的两种搭配',
        explain: 'agree to + 动词原形 = 同意做某事;agree that + 句子 = 一致认为。本课配篇 agreed to leave for another day。',
        examples: [
          { en: 'We agreed to leave some pages for another day.', cn: '我们同意把一些信留到下次。' },
          { en: 'We agreed that the box should stay in the family.', cn: '我们一致认为,这盒子该留在家里。' },
        ],
      },
    ],
  },

];
