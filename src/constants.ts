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
    image: 'https://images.unsplash.com/photo-1594608661623-aa0bd3a67d28?w=800&q=80',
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
  }
];

export const GAMES: Game[] = [
  {
    id: 'g1',
    title: 'مطابقة الحروف العربية',
    description: 'لعبة ممتعة لمطابقة الحروف العربية مع الكلمات والصور المناسبة.',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=80',
    url: 'https://wordwall.net/embed/0bdc8c04372541c1888f57965adfcc8a'
  },
  {
    id: 'g2',
    title: 'تحدي الأرقام العربية',
    description: 'تعلم الأرقام العربية من 0 إلى 10 من خلال لعبة المطابقة التفاعلية.',
    thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&q=80',
    url: 'https://wordwall.net/embed/resource/80112048'
  },
  {
    id: 'g3',
    title: 'عالم الأشكال الهندسية',
    description: 'اكتشف الأشكال الهندسية المختلفة وميز بينها في هذه اللعبة التعليمية.',
    thumbnail: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80',
    url: 'https://wordwall.net/embed/resource/1d0228ffd6754c9abaf97419f3cd5a2d'
  },
  {
    id: 'g4',
    title: 'حيوانات الغابة العربية',
    description: 'تعرف على أسماء حيوانات الغابة باللغة العربية في جو من المرح.',
    thumbnail: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=400&q=80',
    url: 'https://wordwall.net/embed/resource/329943705ce447f5bffcb2a20839afec'
  },
  {
    id: 'g5',
    title: 'مسابقة الألوان الممتعة',
    description: 'اختبر معرفتك بالألوان من خلال مسابقة تفاعلية سريعة ومشوقة.',
    thumbnail: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80',
    url: 'https://wordwall.net/embed/resource/8f5a8bc50f5d483d9e5fbfd39fc088a0'
  },
  {
    id: 'g6',
    title: 'رحلة الطعام الصحي',
    description: 'تعلم التمييز بين الطعام الصحي وغير الصحي في هذه اللعبة المفيدة.',
    thumbnail: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=400&q=80',
    url: 'https://wordwall.net/embed/resource/0abad26b8c7247088b967831f4348ee0'
  }
];

export const CATEGORIES_CONFIG = [
  { id: Category.PUZZLES, name: 'ألغاز وذكاء', icon: '🧠', color: 'bg-fun-purple' },
  { id: Category.MATH, name: 'مغامرات الحساب', icon: '🔢', color: 'bg-fun-orange' },
  { id: Category.STORIES, name: 'قصص وحكايات', icon: '📖', color: 'bg-primary' },
  { id: Category.SCIENCE, name: 'علوم بسيطة', icon: '🔬', color: 'bg-secondary' },
  { id: Category.CREATIVE, name: 'أنشطة إبداعية', icon: '🎨', color: 'bg-fun-green' },
];
