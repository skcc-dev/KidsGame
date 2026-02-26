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
    title: 'رحلة إلى أعماق المحيط',
    excerpt: 'شاهد فيديو مذهل عن الكائنات البحرية العجيبة.',
    content: 'المحيط مليء بالأسرار والكائنات الملونة. من الحيتان الضخمة إلى الشعاب المرجانية الصغيرة، كل شيء هناك يسبح في تناغم مذهل.',
    category: Category.SCIENCE,
    image: 'https://picsum.photos/seed/ocean/800/600',
    videoUrl: 'https://www.youtube.com/embed/v64KOxKVzvo',
    date: '2024-03-21',
    readTime: 'فيديو'
  },
  {
    id: '5',
    title: 'قصة الأرنب والسلحفاة',
    excerpt: 'القصة الكلاسيكية الشهيرة عن الصبر والمثابرة.',
    content: 'تحدى الأرنب السريع السلحفاة البطيئة في سباق. نام الأرنب في منتصف الطريق ظناً منه أنه سيفوز بسهولة، لكن السلحفاة استمرت في المشي حتى وصلت للنهاية.',
    category: Category.STORIES,
    image: 'https://picsum.photos/seed/rabbit/800/600',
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
    title: 'متاهة الحروف',
    description: 'ساعد الحرف "أ" في الوصول إلى التفاحة!',
    thumbnail: 'https://picsum.photos/seed/maze/400/300',
    url: '#'
  },
  {
    id: 'g2',
    title: 'تلوين الأشكال',
    description: 'لون المربع باللون الأحمر والدائرة بالأزرق.',
    thumbnail: 'https://picsum.photos/seed/color/400/300',
    url: '#'
  }
];

export const CATEGORIES_CONFIG = [
  { id: Category.PUZZLES, name: 'ألغاز وذكاء', icon: '🧠', color: 'bg-fun-purple' },
  { id: Category.MATH, name: 'مغامرات الحساب', icon: '🔢', color: 'bg-fun-orange' },
  { id: Category.STORIES, name: 'قصص وحكايات', icon: '📖', color: 'bg-primary' },
  { id: Category.SCIENCE, name: 'علوم بسيطة', icon: '🔬', color: 'bg-secondary' },
  { id: Category.CREATIVE, name: 'أنشطة إبداعية', icon: '🎨', color: 'bg-fun-green' },
];
