/* ============================================================================
   مكتبة بي · Bee's Library  —  CONTENT FILE (كل الكلام اللي في التطبيق هنا)
   ----------------------------------------------------------------------------
   ده الملف الوحيد اللي محتاج تعدّل فيه الكلام.

   • كل نص مكتوب مرتين: ar (عربي) و en (إنجليزي). العربي هو الأصل.
   • لو سبت خانة فاضية "" في لغة، التطبيق بيوري ملاحظة ودّية بدل شاشة فاضية.
   • عشان تزوّد كتاب جديد: زوّد عنصر في آخر books بنفس الشكل.
   • عشان تزوّد حكاية في كتاب: زوّد عنصر في stories جوه الكتاب.
   • عشان تحط الفيديو النهائي: حط الملف باسم media/story.mp4 جوه فولدر التطبيق
     وشغّل:  node build.mjs   (بعد كده ارفع الفولدر زي ما هو).
   • الصور بتتغير من غير كود: حط الصورة في assets/ واكتب اسمها في cover أو pages.
   ========================================================================== */
window.CONTENT = {
  version: 1,

  /* ---------- كلام الواجهة / interface words ---------- */
  ui: {
    ar: {
      appName: 'مكتبة بي',
      tagline: 'حكايات صغيرة للصغيرين',
      chooseLanguage: 'اختار اللغة',
      chooseLanguageSub: 'الحكايات والألعاب هتكون باللغة اللي تختارها',
      langArName: 'العربية',
      langArSub: 'الحكاية والفيديو والأسئلة والألعاب هتكون بالعربي، وتقدر تغيّرها في أي وقت من الإعدادات.',
      langEnName: 'English',
      langEnSub: 'The story, the video, the quizzes and the activities will be in English. You can change this anytime in Settings.',
      settings: 'الإعدادات',
      language: 'اللغة',
      back: 'رجوع',
      libraryTitle: 'مكتبة بي',
      librarySub: 'اختار كتاب وابدأ الحكاية',
      openBook: 'افتح الكتاب',
      open: 'افتح',
      storiesOne: 'حكاية واحدة',
      storiesTwo: 'حكايتين',
      storiesMany: '{n} حكايات',
      moreBooks: 'كتب تانية جاية قريب',
      moreStories: 'حكايات تانية جاية قريب',
      tileColors: 'الصفحات الملونة',
      tileWatch: 'الفيديو والحكاية',
      tileActivities: 'ألعاب',
      tileQuiz: 'أسئلة',
      colorsHint: 'اسحب عشان تشوف الصفحة اللي بعدها',
      page: 'صفحة',
      watchNote: 'الفيديو لسه بيتعمل. دلوقتي تقدر تسمع الحكاية بصوت بي وتقراها معاها.',
      storyAudio: 'صوت الحكاية',
      videoSoon: 'الفيديو قريب',
      play: 'شغّل الحكاية',
      pause: 'وقّف',
      storyText: 'الحكاية',
      activitiesIntro: 'ألعاب صغيرة من غير كتابة',
      actParts: 'المس أجزاء بي',
      actPartsSub: 'دوّر على حاجة في جسم بي والمسها',
      actOrder: 'رتّب رحلة العسل',
      actOrderSub: 'من الزهرة لحد البرطمان',
      actOdd: 'اكتشف المختلف',
      actOddSub: 'فيه حاجة مش زي الباقي',
      promptPart: 'المس {part}',
      partWing: 'جناح بي',
      partAntennae: 'قرون الاستشعار',
      partPollen: 'سلة اللقاح',
      partEye: 'عين بي',
      correct: 'برافو! صح',
      tryAgain: 'قريب أوي... جرّب تاني',
      next: 'اللي بعده',
      promptOrder: 'المس الخطوة اللي بعدها',
      orderDone: 'تمام! دي رحلة العسل كاملة',
      promptOdd: 'المس الحاجة اللي مش زي الباقي',
      oddDone: 'شاطر! خلصت اللعبة',
      roundOf: '{i} من {n}',
      quizIntro: 'أسئلة صغيرة على الحكاية. مفيش درجات، جرّب براحتك.',
      quizDone: 'خلصنا الأسئلة!',
      quizAgain: 'نلعب تاني',
      answerWas: 'الإجابة الصح: {a}',
      noteMissing: 'المحتوى ده لسه مش جاهز باللغة دي.',
      aboutTitle: 'عن التطبيق',
      about1: 'مفيش إعلانات، مفيش حسابات، ومفيش جمع بيانات.',
      about2: 'شغال من غير نت بعد أول مرة تفتحه.',
      about3: 'زوّده على الشاشة الرئيسية عشان يفتح زي التطبيق.',
      chooseFrom: 'من هنا',
      unlockTitle: 'كود الكتاب',
      unlockHello: 'أهلاً! اكتب كود الكتاب اللي معاك',
      unlockHelloSub: 'الكود مكتوب جوه الكتاب أو على الكارت اللي جواه.',
      unlockForBook: 'اكتب كود {book}',
      codePlaceholder: 'مثال: BEE-2026',
      unlockBtn: 'افتح الكتاب',
      unlockError: 'الكود مش مظبوط. راجع الحروف والأرقام وجرّب تاني.',
      unlockOk: 'تمام! الكتاب اتفك',
      seeLibrary: 'شوف المكتبة الأول',
      locked: 'مقفول',
      lockedBookLine: 'اشتري الكتاب عشان يفتح',
      soon: 'قريب',
      comingSoonLine: 'الكتاب ده لسه بيتعمل',
      storyLockedTitle: 'الحكاية دي مقفولة',
      storyLockedSub: 'خلّص الحكاية اللي قبلها الأول عشان تفتح.',
      finishStory: 'خلصنا الحكاية',
      storyFinished: 'الحكاية دي خلصت',
      openBookLocked: 'افتح بالكود',
      qOne: 'سؤال واحد',
      qTwo: 'سؤالين',
      qMany: '{n} أسئلة',
      gOne: 'لعبة واحدة',
      gTwo: 'لعبتين',
      gMany: '{n} ألعاب',
      leftAll: 'فاضل {q} و{g}',
      leftQ: 'فاضل {q}',
      leftG: 'فاضلة {g}',
      allDone: 'خلصت كل حاجة في الحكاية',
      storyDoneChip: 'خلصت',
      quizHintMore: 'متقلقش، جرّب الباقي',
      storyProgress: 'خلصت {done} من {total}',
      pOne: 'صفحة واحدة',
      pTwo: 'صفحتين',
      pMany: '{n} صفحات',
      leftPOne: 'فاضلة {p}',
      leftP: 'فاضل {p}',
      leftGOne: 'فاضلة {g}',
      leftG: 'فاضل {g}',
      leftWatch: 'فاضل تسمع الحكاية',
    },
    en: {
      appName: "Bee's Library",
      tagline: 'Little stories for little ones',
      chooseLanguage: 'Choose your language',
      chooseLanguageSub: 'The stories and the activities will be in the language you pick',
      langArName: 'العربية',
      langArSub: 'الحكاية والفيديو والأسئلة والألعاب هتكون بالعربي، وتقدر تغيّرها في أي وقت من الإعدادات.',
      langEnName: 'English',
      langEnSub: 'The story, the video, the quizzes and the activities will be in English. You can change this anytime in Settings.',
      settings: 'Settings',
      language: 'Language',
      back: 'Back',
      libraryTitle: "Bee's Library",
      librarySub: 'Pick a book and start the story',
      openBook: 'Open the book',
      open: 'Open',
      storiesOne: '1 story',
      storiesTwo: '2 stories',
      storiesMany: '{n} stories',
      moreBooks: 'More books coming soon',
      moreStories: 'More stories coming soon',
      tileColors: 'Coloured pages',
      tileWatch: 'Video & story',
      tileActivities: 'Activities',
      tileQuiz: 'Quiz',
      colorsHint: 'Swipe for the next page',
      page: 'Page',
      watchNote: 'The video is still being made. For now you can listen to Bee telling the story and read along.',
      storyAudio: 'Story audio',
      videoSoon: 'Video soon',
      play: 'Play the story',
      pause: 'Pause',
      storyText: 'The story',
      activitiesIntro: 'Little games, no typing',
      actParts: "Find Bee's parts",
      actPartsSub: 'Look for a part of Bee and tap it',
      actOrder: 'Put the honey journey in order',
      actOrderSub: 'From the flower to the jar',
      actOdd: 'Find the odd one out',
      actOddSub: 'One of them is not like the others',
      promptPart: 'Tap the {part}',
      partWing: "Bee's wing",
      partAntennae: 'antennae',
      partPollen: 'pollen basket',
      partEye: "Bee's eye",
      correct: 'Yes! That is right',
      tryAgain: 'So close... try again',
      next: 'Next',
      promptOrder: 'Tap the step that comes next',
      orderDone: 'That is the whole honey journey',
      promptOdd: 'Tap the one that is not like the others',
      oddDone: 'Well done! You finished the game',
      roundOf: '{i} of {n}',
      quizIntro: 'A few little questions about the story. No scores, take your time.',
      quizDone: 'You finished the questions!',
      quizAgain: 'Play again',
      answerWas: 'The right answer is: {a}',
      noteMissing: 'This content is not ready in this language yet.',
      aboutTitle: 'About this app',
      about1: 'No ads, no accounts, no data collection.',
      about2: 'Works without a network after the first time it opens.',
      about3: 'Add it to the home screen so it opens like an app.',
      chooseFrom: 'Start here',
      unlockTitle: 'Book code',
      unlockHello: 'Hello! Type the code that came with your book',
      unlockHelloSub: 'The code is printed inside the book or on the card in it.',
      unlockForBook: 'Type the code for {book}',
      codePlaceholder: 'e.g. BEE-2026',
      unlockBtn: 'Unlock the book',
      unlockError: 'That code does not match. Check the letters and numbers and try again.',
      unlockOk: 'That is it! The book is open',
      seeLibrary: 'See the library first',
      locked: 'Locked',
      lockedBookLine: 'Buy the book to open it',
      soon: 'Soon',
      comingSoonLine: 'This book is still being made',
      storyLockedTitle: 'This story is locked',
      storyLockedSub: 'Finish the story before it first, and this one opens.',
      finishStory: 'We finished this story',
      storyFinished: 'Finished',
      openBookLocked: 'Unlock with a code',
      qOne: '1 question',
      qTwo: '2 questions',
      qMany: '{n} questions',
      gOne: '1 game',
      gTwo: '2 games',
      gMany: '{n} games',
      leftAll: '{q} and {g} left',
      leftQ: '{q} left',
      leftG: '{g} left',
      allDone: 'Everything in this story is finished',
      storyDoneChip: 'Finished',
      quizHintMore: 'No rush, try the other ones',
      storyProgress: '{done} of {total} done',
      pOne: '1 page',
      pTwo: '2 pages',
      pMany: '{n} pages',
      leftPOne: '{p} left',
      leftP: '{p} left',
      leftGOne: '{g} left',
      leftG: '{g} left',
      leftWatch: 'the story left',
    }
  },

  /* ---------- الكتب / books ---------- */
  books: [
    {
      id: 'bee',
      title: { ar: 'كتاب النحلة', en: 'The Bee Book' },
      subtitle: { ar: 'حكايات عن النحل والزهور', en: 'Stories about bees and flowers' },
      cover: 'assets/bee-scene-1-flying-color-1080x1920-3b876e07-sm.webp',
      stories: [
        {
          id: 'honey',
          title: { ar: 'بي والعسل', en: 'Bee and the Honey' },
          subtitle: { ar: 'بي النحلة بتحكيلنا إزاي بيتعمل العسل', en: 'Bee tells us how honey is made' },
          cover: 'assets/bee-scene-1-flying-color-1080x1920-3b876e07-sm.webp',
          audio: 'media/story.m4a',
          video: 'media/story.mp4',
          duration: { ar: '٣:١٧', en: '3:17' },

          /* الصفحات الملونة — نفس صفحات الكتاب بس بالألوان (مرجع للطفل) */
          pages: [
            {
              src: 'assets/bee-scene-1-flying-color-1080x1920-3b876e07.webp',
              caption: { ar: 'بي طايرة وسط الزهور، والخلية معلّقة على الفرع', en: 'Bee flying among the flowers, the hive hanging from the branch' }
            },
            {
              src: 'assets/bee-hillside-daisy-color-1080x1920-19d3063d.webp',
              caption: { ar: 'بي على التلّة بتشرب الرحيق من زهرة الأقحوان', en: 'Bee on the hillside, sipping nectar from a daisy' }
            },
            {
              src: 'assets/bee-hollyhock-color-1080x1920-3f84cbb0.webp',
              caption: { ar: 'بي على زهرة الخطمي الوردي، وحبوب اللقاح على رجلها', en: 'Bee on a pink hollyhock, with pollen on her leg' }
            },
            {
              src: 'assets/bee-scene-4-color-1080x1920-5f5b8494.webp',
              caption: { ar: 'جوه الخلية: عيون سداسية مليانة عسل، وبي بتقفل واحدة بالشمع', en: 'Inside the hive: hexagon cells full of honey, and Bee capping one with wax' }
            }
          ],

          /* الحكاية مقطّعة أجزاء صغيرة سهلة القراءة */
          chapters: [
            {
              heading: { ar: 'مين أنا؟', en: 'Who am I?' },
              text: {
                ar: 'هاي يا أصدقائي! أنا بي، نحلة صغيرة ونشيطة جدًا. النهارده جاية أحكيلكم عن السر اللي ورا أحلى وألذ حاجة بنحبها كلنا: العسسل! عمركم فكرتوا أنا وصحابي النحل بنعمل العسل إزاي؟ يلا تعالوا معايا في مغامرة صغيرة ونكتشف السر سوا.',
                en: "Hi my friends! I'm Bee, a little bee who never stops moving. Today I'm going to tell you the secret behind the sweetest thing we all love: hoooney! Have you ever wondered how bees make honey? Come with me on a little adventure and let's find out together."
              }
            },
            {
              heading: { ar: 'الصبح في الحدائق', en: 'Morning in the gardens' },
              text: {
                ar: 'أول حاجة، كل يوم الصبح لما الشمس بتطلع، بخرج أنا وصحابي من الخلية ونتجه للحدائق ندور على الزهور الجميلة. ولما ألاقي زهرة مليانة رحيق، بستخدم لساني الطويل عشان أجمع السائل الحلو اللي جواها، واللي اسمه الرحيق.',
                en: 'First thing, every morning when the sun comes up, my friends and I leave the hive and fly to the gardens to look for beautiful flowers. When I find a flower full of nectar, I use my long tongue to collect the sweet liquid inside it. That liquid is called nectar.'
              }
            },
            {
              heading: { ar: 'معدة العسل', en: 'The honey stomach' },
              text: {
                ar: 'الرحيق بخزنه في عضو خاص في جسمي اسمه معدة العسل، وده مش نفس المعدة اللي بهضم فيها الأكل! وعندي ليكم كمان معلومة مهمة: إحنا النحل مش بس بنصنع العسل، إحنا كمان بنساعد الزهور والنباتات إنها تتكاثر، لما ننقل حبوب اللقاح من زهرة للتانية. يعني إحنا بنساعد الطبيعة كلها!',
                en: "I keep the nectar in a special part of my body called the honey stomach, and it is not the same stomach I use to digest my food! One more important thing: we bees do not only make honey, we also help the flowers and plants make more of themselves, by carrying pollen from one flower to another. So we help all of nature!"
              }
            },
            {
              heading: { ar: 'رجوعنا للخلية', en: 'Back to the hive' },
              text: {
                ar: 'وبعد ما أجمع كمية كويسة، أطير بسرعة وأرجع بيتي: خلية النحل الجميلة! وهنا بيبدأ شغل الفريق. بسلم الرحيق لصاحباتي النحلات، ونساعد بعض علشان نحوله لعسل، وأجسامنا فيها إنزيمات طبيعية بتساعد على تغيير السكريات اللي في الرحيق.',
                en: 'When I have collected enough, I fly back home fast: our beautiful beehive! That is where the team work starts. I hand the nectar to my bee friends and we help each other turn it into honey. Our bodies have natural enzymes that help change the sugars in the nectar.'
              }
            },
            {
              heading: { ar: 'العيون السداسية وأجنحتنا', en: 'Hexagon cells and our wings' },
              text: {
                ar: 'بنحط الرحيق جوه عيون سداسية بنبنيها إحنا من شمع بيطلع من جسمنا. لكن لسه الرحيق مش عسل جاهز، لأن فيه مياه كتير! علشان كده أنا وصاحباتي بنحرك أجنحتنا بسرعة، والهوا بيساعد إن المياه تتبخر من الرحيق. ومع الوقت الرحيق بيبقى تقيل ولزج، ويتحول للعسل الذهبي الجميل.',
                en: 'We put the nectar inside hexagon cells that we build ourselves from wax that comes out of our bodies. But the nectar is not honey yet, because it still has a lot of water in it! So my friends and I fan our wings very fast, and the moving air helps the water evaporate out of the nectar. With time the nectar gets thick and sticky and turns into lovely golden honey.'
              }
            },
            {
              heading: { ar: 'الشمع والنحّال', en: 'The wax and the beekeeper' },
              text: {
                ar: 'ولما العسل يبقى جاهز، بنغطي العيون السداسية بطبقة رقيقة من الشمع علشان نحافظ عليه ونخزنه، ويكون عندنا أكل وطاقة في الأيام الباردة أو لما الزهور تكون قليلة. وبييجي صديقنا النحّال، اللي بيهتم بينا وبيرعى خلية النحل، وبيجمع العسل بحرص من العيون السداسية من غير ما يضرنا. بياخد جزء ويسيب لنا جزء ناكل منه في الشتاء.',
                en: 'When the honey is ready, we cover the hexagon cells with a thin layer of wax to keep it safe and store it, so we have food and energy for the cold days, or when there are only a few flowers. Then our friend the beekeeper comes. He looks after us and takes care of the hive, and he collects the honey carefully from the hexagon cells without hurting us. He takes some and leaves some for us to eat in winter.'
              }
            },
            {
              heading: { ar: 'من الخلية لبيوتكم', en: 'From the hive to your homes' },
              text: {
                ar: 'وبعدين النحّال بيحط العسل في أوعية مخصوصة، ويتعبّى في برطمانات نظيفة وجميلة، والبرطمانات تسافر وتوصل للمحلات، لحد ما توصل لبيوتكم! وهناك الأطفال والكبار يستمتعوا بطعم العسل الذهبي اللذيذ. ولما تشوفوا نحلة بتطير حوالين زهرة، متخافوش منها ومتأذوهاش، وسيبوها تكمل شغلها الجميل. باااي يا أصدقائي، أشوفكم في مغامرة جديدة مع بي!',
                en: 'Then the beekeeper puts the honey in special containers and fills clean, pretty jars, and the jars travel to the shops until they reach your homes! There children and grown-ups enjoy the tasty golden honey. And when you see a bee flying around a flower, do not be scared of her and do not hurt her, let her finish her lovely work. Bye bye my friends, see you in a new adventure with Bee!'
              }
            }
          ],

          /* لعبة ١: المس أجزاء بي — إحداثيات نسبية على صورة الغلاف */
          parts: {
            image: 'assets/bee-scene-1-flying-color-1080x1920-3b876e07.webp',
            spots: [
              { id: 'wing', key: 'partWing', x: 0.29, y: 0.49, r: 0.115 },
              { id: 'antennae', key: 'partAntennae', x: 0.553, y: 0.371, r: 0.072 },
              { id: 'eye', key: 'partEye', x: 0.497, y: 0.451, r: 0.058 },
              { id: 'pollen', key: 'partPollen', x: 0.435, y: 0.682, r: 0.055 },
              { id: 'pollen', key: 'partPollen', x: 0.560, y: 0.675, r: 0.055 }
            ]
          },

          /* لعبة ٢: رتّب رحلة العسل */
          order: [
            { ar: 'بي بتشرب الرحيق من الزهرة بلسانها', en: 'Bee sips the nectar from the flower with her tongue' },
            { ar: 'بتخزّن الرحيق في معدة العسل', en: 'She keeps the nectar in her honey stomach' },
            { ar: 'بتحط الرحيق في العيون السداسية', en: 'She puts the nectar into the hexagon cells' },
            { ar: 'بتضرب بأجنحتها عشان المياه تتبخر', en: 'She fans her wings so the water evaporates' },
            { ar: 'بتغطيه بطبقة رقيقة من الشمع', en: 'She covers it with a thin cap of wax' }
          ],

          /* لعبة ٣: اكتشف المختلف */
          odd: [
            { items: ['bee', 'bee', 'flower', 'bee'], answer: 2 },
            { items: ['hex', 'hex', 'hex', 'circle'], answer: 3 },
            { items: ['flower', 'flower', 'bee', 'flower'], answer: 2 }
          ],

          /* الأسئلة */
          quiz: [
            {
              q: { ar: 'من فين بي بتجيب الرحيق؟', en: 'Where does Bee get the nectar from?' },
              options: [
                { ar: 'من الزهور', en: 'From the flowers' },
                { ar: 'من الشمع', en: 'From the wax' },
                { ar: 'من المية', en: 'From the water' }
              ],
              answer: 0,
              explain: { ar: 'الرحيق سائل حلو جوه الزهور.', en: 'Nectar is the sweet liquid inside flowers.' }
            },
            {
              q: { ar: 'الرحيق بيتخزن فين جوه بي؟', en: 'Where does Bee keep the nectar?' },
              options: [
                { ar: 'في معدة العسل', en: 'In her honey stomach' },
                { ar: 'في الجناح', en: 'In her wing' },
                { ar: 'في اللسان', en: 'On her tongue' }
              ],
              answer: 0,
              explain: { ar: 'في معدة العسل، ودي مش المعدة اللي بتهضم الأكل.', en: 'In her honey stomach, which is not the stomach she digests food with.' }
            },
            {
              q: { ar: 'شكل العيون اللي بيتحط فيها الرحيق إيه؟', en: 'What shape are the cells the nectar goes into?' },
              options: [
                { ar: 'سداسية', en: 'Hexagons' },
                { ar: 'مدوّرة', en: 'Circles' },
                { ar: 'مربعة', en: 'Squares' }
              ],
              answer: 0,
              explain: { ar: 'النحل بيبني عيون سداسية من الشمع.', en: 'Bees build hexagon cells out of wax.' }
            },
            {
              q: { ar: 'ليه النحل بيحرّك أجنحته جوه الخلية؟', en: 'Why do the bees fan their wings inside the hive?' },
              options: [
                { ar: 'عشان المياه تتبخر من الرحيق', en: 'So the water evaporates from the nectar' },
                { ar: 'عشان ينام', en: 'So they can sleep' },
                { ar: 'عشان يغني', en: 'So they can sing' }
              ],
              answer: 0,
              explain: { ar: 'الهوا بيساعد المياه تتبخر، والرحيق يبقى عسل.', en: 'The moving air helps the water evaporate, and the nectar becomes honey.' }
            },
            {
              q: { ar: 'بنغطي العسل بطبقة من إيه؟', en: 'What do the bees cover the honey with?' },
              options: [
                { ar: 'الشمع', en: 'Wax' },
                { ar: 'الورق', en: 'Paper' },
                { ar: 'الرمل', en: 'Sand' }
              ],
              answer: 0,
              explain: { ar: 'طبقة رقيقة من الشمع بتحفظ العسل.', en: 'A thin layer of wax keeps the honey safe.' }
            },
            {
              q: { ar: 'النحل بيساعد الزهور إزاي؟', en: 'How do the bees help the flowers?' },
              options: [
                { ar: 'بينقل حبوب اللقاح من زهرة لزهرة', en: 'By carrying pollen from flower to flower' },
                { ar: 'بياكل الزهور', en: 'By eating the flowers' },
                { ar: 'بيقطع الزهور', en: 'By cutting the flowers' }
              ],
              answer: 0,
              explain: { ar: 'بننقل حبوب اللقاح، والزهور بتتكاثر.', en: 'They carry the pollen, and the flowers can make more of themselves.' }
            },
            {
              q: { ar: 'النحّال بيعمل إيه؟', en: 'What does the beekeeper do?' },
              options: [
                { ar: 'بياخد جزء من العسل ويسيب جزء', en: 'He takes some honey and leaves some' },
                { ar: 'بياخد العسل كله', en: 'He takes all the honey' },
                { ar: 'بيكسر الخلية', en: 'He breaks the hive' }
              ],
              answer: 0,
              explain: { ar: 'بياخد جزء ويسيب جزء للنحل ياكل منه في الشتاء.', en: 'He takes some and leaves some for the bees to eat in winter.' }
            }
          ]
        },

        /* حكاية تانية (فاضية دلوقتي) — عشان تشوف إن الحكاية اللي بعدها مقفولة
           لحد ما اللي قبلها تخلص. املاها بالصور والكلام لما تجهز.
           A second, empty story: it stays locked until the first one is finished.
           Fill in pages, chapters and quiz when it is ready. */
        {
          id: 'next',
          title: { ar: 'الحكاية الجاية', en: 'The next story' },
          subtitle: { ar: 'لسه بتتحضّر', en: 'Still being made' },
          cover: 'assets/bee-scene-4-color-1080x1920-5f5b8494-sm.webp',
          pages: [],
          chapters: [],
          quiz: []
        }
      ]
    }
  ]
};
