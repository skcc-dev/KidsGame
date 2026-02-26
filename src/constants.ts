import { Category, BlogPost, Puzzle, Game } from './types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'لماذا السماء زرقاء؟',
    excerpt: 'اكتشف السر وراء لون السماء الجميل في هذا المقال العلمي الممتع.',
    content: 'هل تساءلت يوماً لماذا نرى السماء باللون الأزرق؟ الأمر يتعلق بكيفية تشتت ضوء الشمس عند دخوله غلافنا الجوي. يتكون ضوء الشمس من جميع ألوان قوس قزح، ولكن اللون الأزرق يتشتت أكثر من غيره لأنه ينتقل في موجات أقصر وأصغر.',
    category: Category.SCIENCE,
    image: 'https://picsum.photos/seed/sky/800/600',
    date: '2024-03-20',
    readTime: '3 دقائق'
  },
  {
    id: '2',
    title: 'مغامرة الأرقام الضائعة',
    excerpt: 'ساعد بطلنا "رقمي" في العثور على الأرقام المفقودة في الغابة المسحورة.',
    content: 'كان يا ما كان، في غابة بعيدة، ضاعت الأرقام من 1 إلى 10. قرر رقمي أن يبحث عنها. وجد الرقم 1 يختبئ خلف شجرة تفاح، والرقم 2 يسبح في البحيرة مع البطات...',
    category: Category.MATH,
    image: 'https://picsum.photos/seed/math/800/600',
    date: '2024-03-19',
    readTime: '5 دقائق'
  },
  {
    id: '3',
    title: 'كيف تصنع طائرة ورقية؟',
    excerpt: 'خطوات بسيطة وسهلة لصنع طائرة ورقية تطير عالياً في السماء.',
    content: 'كل ما تحتاجه هو ورقة مربعة وبعض الخيال! اتبع هذه الخطوات: 1. اطوِ الورقة من المنتصف. 2. اثنِ الزوايا العلوية للداخل. 3. اربط خيطاً طويلاً في الأسفل.',
    category: Category.CREATIVE,
    image: 'https://picsum.photos/seed/craft/800/600',
    date: '2024-03-18',
    readTime: '4 دقائق'
  },
  {
    id: '4',
    title: 'رحلة إلى أعماق البحار',
    excerpt: 'شاهد فيديو مذهل عن الكائنات البحرية العجيبة.',
    content: 'المحيط مليء بالأسرار والكائنات الملونة. من الحيتان الضخمة إلى الشعاب المرجانية الصغيرة، كل شيء هناك يسبح في تناغم مذهل. هل تعلم أن الحوت الأزرق هو أكبر كائن على وجه الأرض؟ يمكنه أن ينمو ليصل طوله إلى 30 متراً!',
    category: Category.SCIENCE,
    image: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=800&q=80',
    videoUrl: 'https://www.youtube.com/embed/VJgJco9hex4?si=l0nNoUyUv2AQTPvI',
    date: '2024-03-21',
    readTime: 'فيديو'
  },
  {
    id: '6',
    title: 'تعلم الحروف العربية مع الحركات',
    excerpt: 'فيديو ممتع لتعليم الأطفال الحروف العربية بطريقة سهلة.',
    content: 'هيا نتعلم الحروف العربية الجميلة! في هذا الفيديو، سنتعرف على طريقة نطق الحروف مع الفتحة والضمة والكسرة. تذكر أن تكرر خلف المعلم لتتعلم بسرعة.',
    category: Category.STORIES,
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
    videoUrl: 'https://www.youtube.com/embed/XAhAFnlonQU?si=xvJyrH0K61ECO3v0',
    date: '2024-03-23',
    readTime: 'فيديو'
  },
  {
    id: '7',
    title: 'مغامرة الأرقام من 1 إلى 10',
    excerpt: 'تعلم العد باللغة العربية مع الأناشيد الممتعة.',
    content: 'الأرقام هي أصدقاؤنا! سنتعلم اليوم كيف نعد من واحد إلى عشرة. كم تفاحة ترى في الشجرة؟ هيا نعدها معاً: واحد، اثنان، ثلاثة...',
    category: Category.MATH,
    image: 'https://i.pinimg.com/736x/04/da/79/04da79601cfb2b87028df6a823a7e836.jpg',
    videoUrl: 'https://www.youtube.com/embed/eZmQ-SnSD8Y?si=EY0IekNfNKDf4wjz',
    date: '2024-03-24',
    readTime: 'فيديو'
  },
  {
    id: '8',
    title: 'أصوات الحيوانات للأطفال',
    excerpt: 'هل تعرف كيف يصدر الأسد صوته؟ اكتشف أصوات الحيوانات في هذا الفيديو.',
    content: 'المزرعة مليئة بالأصوات! البقرة تقول مووو، والخروف يقول مااا. هيا نتعرف على أصوات حيوانات الغابة والمزرعة في هذا الفيديو التفاعلي.',
    category: Category.SCIENCE,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    videoUrl: 'https://www.youtube.com/embed/3szXczJkM5g?si=BhbfHdjiKAwImqZP',
    date: '2024-03-25',
    readTime: 'فيديو'
  },
  {
    id: '5',
    title: 'قصة الأرنب والسلحفاة',
    excerpt: 'القصة الكلاسيكية الشهيرة عن الصبر والمثابرة.',
    content: 'تحدى الأرنب السريع السلحفاة البطيئة في سباق. نام الأرنب في منتصف الطريق ظناً منه أنه سيفوز بسهولة، لكن السلحفاة استمرت في المشي حتى وصلت للنهاية.',
    category: Category.STORIES,
    image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&q=80',
    date: '2024-03-22',
    readTime: '6 دقائق'
  }
];

export const PUZZLES: Puzzle[] = [
  {
    id: 'p1',
    question: 'ما هو الحيوان الذي يلقب بملك الغابة؟',
    options: ['الفيل', 'الأسد', 'النمر', 'الزرافة'],
    correctAnswer: 'الأسد',
    hint: 'لديه شعر كثيف حول رقبته!',
    type: 'multiple-choice'
  },
  {
    id: 'p2',
    question: 'كم عدد ألوان قوس قزح؟',
    options: ['5', '6', '7', '8'],
    correctAnswer: '7',
    hint: 'فكر في ألوان الطيف!',
    type: 'multiple-choice'
  },
  {
    id: 'p3',
    question: 'ما هو الشيء الذي له أسنان ولا يعض؟',
    options: ['الكلب', 'المشط', 'التمساح', 'المنشار'],
    correctAnswer: 'المشط',
    hint: 'نستخدمه كل صباح لتصفيف شعرنا.',
    type: 'multiple-choice'
  },
  {
    id: 'p4',
    question: 'أنا طويل في الصباح وقصير في الظهر، من أنا؟',
    options: ['الظل', 'الشجر', 'البيت', 'الجبل'],
    correctAnswer: 'الظل',
    hint: 'أرافقك دائماً عندما تكون الشمس ساطعة.',
    type: 'multiple-choice'
  },
  {
    id: 'p5',
    question: 'ما هو الكوكب الذي نعيش عليه؟',
    options: ['المريخ', 'الأرض', 'المشتري', 'الزهرة'],
    correctAnswer: 'الأرض',
    hint: 'يسمى الكوكب الأزرق.',
    type: 'multiple-choice'
  },
  {
    id: 'p6',
    question: 'شيء نأكله في الصباح ونشربه في المساء، ما هو؟',
    options: ['الخبز', 'الحليب', 'البيض', 'التفاح'],
    correctAnswer: 'الحليب',
    hint: 'مفيد جداً للعظام والأسنان.',
    type: 'multiple-choice'
  },
  {
    id: 'p7',
    question: 'ما هو أسرع حيوان بري في العالم؟',
    options: ['الأسد', 'النمر', 'الفهد', 'الحصان'],
    correctAnswer: 'الفهد',
    hint: 'لديه بقع سوداء على جسمه وسريع جداً.',
    type: 'multiple-choice'
  },
  {
    id: 'p8',
    question: 'كم عدد أيام الأسبوع؟',
    options: ['5', '6', '7', '8'],
    correctAnswer: '7',
    hint: 'يبدأ بيوم السبت وينتهي بالجمعة.',
    type: 'multiple-choice'
  },
  {
    id: 'p9',
    question: 'ما هو الشيء الذي يكسو جسم السمكة؟',
    options: ['الريش', 'الفرو', 'القشور', 'الجلد'],
    correctAnswer: 'القشور',
    hint: 'تساعدها على الحركة في الماء.',
    type: 'multiple-choice'
  },
  {
    id: 'p10',
    question: 'أين يعيش الجمل؟',
    options: ['الغابة', 'البحر', 'الصحراء', 'القطب الشمالي'],
    correctAnswer: 'الصحراء',
    hint: 'يتحمل العطش والجوع لفترات طويلة.',
    type: 'multiple-choice'
  },
  {
    id: 'p11',
    question: 'ما هو لون الموز عندما ينضج؟',
    options: ['أحمر', 'أزرق', 'أصفر', 'أخضر'],
    correctAnswer: 'أصفر',
    hint: 'لون مشرق مثل الشمس.',
    type: 'multiple-choice'
  },
  {
    id: 'p12',
    question: 'ما هو الشيء الذي نراه في الليل ولا نراه في النهار؟',
    options: ['الشمس', 'القمر', 'السحب', 'الأشجار'],
    correctAnswer: 'القمر',
    hint: 'يضيء لنا السماء المظلمة.',
    type: 'multiple-choice'
  },
  {
    id: 'p13',
    question: 'كم عدد أضلاع المثلث؟',
    options: ['2', '3', '4', '5'],
    correctAnswer: '3',
    hint: 'له ثلاث زوايا وثلاثة أضلاع.',
    type: 'multiple-choice'
  },
  {
    id: 'p14',
    question: 'ما هو الطائر الذي لا يطير؟',
    options: ['العصفور', 'النعامة', 'الصقر', 'الحمام'],
    correctAnswer: 'النعامة',
    hint: 'لها أرجل طويلة وسريعة جداً في الجري.',
    type: 'multiple-choice'
  },
  {
    id: 'p15',
    question: 'ما هو العضو المسؤول عن حاسة الشم؟',
    options: ['العين', 'الأذن', 'الأنف', 'اللسان'],
    correctAnswer: 'الأنف',
    hint: 'نستخدمه لشم الروائح الجميلة.',
    type: 'multiple-choice'
  },
  {
    id: 'p16',
    question: 'ما هو الشيء الذي له أربع أرجل ولا يمشي؟',
    options: ['الكلب', 'القطة', 'الكرسي', 'الفيل'],
    correctAnswer: 'الكرسي',
    hint: 'نجلس عليه لنرتاح.',
    type: 'multiple-choice'
  },
  {
    id: 'p17',
    question: 'ما هو لون الغراب؟',
    options: ['أبيض', 'أسود', 'رمادي', 'بني'],
    correctAnswer: 'أسود',
    hint: 'لون الليل المظلم.',
    type: 'multiple-choice'
  },
  {
    id: 'p18',
    question: 'ما هو الفاكهة التي تسمى بملك الفواكه؟',
    options: ['التفاح', 'العنب', 'المانجو', 'البطيخ'],
    correctAnswer: 'المانجو',
    hint: 'طعمها لذيذ ولونها أصفر أو برتقالي.',
    type: 'multiple-choice'
  },
  {
    id: 'p19',
    question: 'ما هو الشيء الذي يطير بدون أجنحة ويبكي بدون عيون؟',
    options: ['الطائرة', 'السحاب', 'العصفور', 'الفراشة'],
    correctAnswer: 'السحاب',
    hint: 'يمطر عندما يمتلئ بالماء.',
    type: 'multiple-choice'
  },
  {
    id: 'p20',
    question: 'ما هو الحيوان الذي يصدر صوت "صهيل"؟',
    options: ['الكلب', 'القطة', 'الحصان', 'البقرة'],
    correctAnswer: 'الحصان',
    hint: 'حيوان قوي وسريع نركب على ظهره.',
    type: 'multiple-choice'
  }
];

export const GAMES: Game[] = [
  {
    id: 'g1',
    title: 'مطابقة الحروف العربية',
    description: 'لعبة ممتعة لتمييز الحروف والاشكال والارقام',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=80',
    url: 'https://learningapps.org/watch?app=13486643'
  },
  {
    id: 'g2',
    title: 'تحدي الأرقام العربية',
    description: 'تعلم الأرقام العربية من 0 إلى 10 من خلال لعبة المطابقة التفاعلية.',
    thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&q=80',
    url: 'https://wordwall.net/embed/0bdc8c04372541c1888f57965adfcc8a'
  },
  {
    id: 'g3',
    title: 'عالم الأشكال الهندسية',
    description: 'اكتشف الأشكال الهندسية المختلفة وميز بينها في هذه اللعبة التعليمية.',
    thumbnail: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80',
    url: 'https://learningapps.org/watch?app=17498388'
  },
  {
    id: 'g4',
    title: 'حيوانات الغابة العربية',
    description: 'ترف على الحيوانات البالغة والصغيرة وتصنيفها من خلال الصور.',
    thumbnail: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=400&q=80',
    url: 'https://learningapps.org/watch?app=39305005'
  },
  {
    id: 'g5',
    title: 'مسابقة الألوان الممتعة',
    description: 'اختبر معرفتك بالألوان من خلال مسابقة تفاعلية سريعة ومشوقة.',
    thumbnail: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80',
    url: 'https://learningapps.org/watch?app=22000813'
  },
  {
    id: 'g6',
    title: 'رحلة الطعام الصحي',
    description: 'تعلم التمييز بين الطعام الصحي وغير الصحي في هذه اللعبة المفيدة.',
    thumbnail: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=400&q=80',
    url: 'https://learningapps.org/watch?app=11832876'
  },
  {
    id: 'g7',
    title: 'نشاط إبداعي: مطابقة المهن',
    description: 'تعرف على المهن المختلفة وأدواتها من خلال هذا النشاط الممتع.',
    thumbnail: 'https://mrsasmaa.com/wp-content/uploads/2023/01/%D8%A8%D8%B7%D8%A7%D9%82%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D9%87%D9%86-7-150x150.jpg',
    url: 'https://learningapps.org/watch?app=3137015'
  },
  {
    id: 'g8',
    title: 'تحدي ترتيب الكلمات',
    description: 'نشاط تفاعلي لترتيب الكلمات وتكوين جملة صحيحة باللغة العربية.',
    thumbnail: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&q=80',
    url: 'https://learningapps.org/watch?app=18244917'
  }
];

export const CATEGORIES_CONFIG = [
  { id: Category.PUZZLES, name: 'ألغاز وذكاء', icon: '🧠', color: 'bg-fun-purple' },
  // { id: Category.MATH, name: 'مغامرات الحساب', icon: '🔢', color: 'bg-fun-orange' },
  { id: Category.STORIES, name: 'قصص وحكايات', icon: '📖', color: 'bg-primary' },
  { id: Category.SCIENCE, name: 'علوم بسيطة', icon: '🔬', color: 'bg-secondary' },
  { id: Category.CREATIVE, name: 'أنشطة إبداعية', icon: '🎨', color: 'bg-fun-green' },
];
