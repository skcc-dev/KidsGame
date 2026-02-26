import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home,
  BookOpen,
  Brain,
  Calculator,
  FlaskConical,
  Palette,
  Star,
  Trophy,
  Settings,
  Volume2,
  ArrowRight,
  ChevronLeft,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Menu,
  X,
  Gamepad2,
  PlayCircle
} from 'lucide-react';
import { Category, BlogPost, Puzzle, UserState, Game } from './types';
import { BLOG_POSTS, PUZZLES, CATEGORIES_CONFIG, GAMES } from './constants';

// --- Components ---

const Navbar = ({ userState, onNavigate, activeTab }: {
  userState: UserState,
  onNavigate: (tab: string) => void,
  activeTab: string
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b-4 border-black/5 px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
            <Star size={24} fill="currentColor" />
          </div>
          <span className="text-2xl font-black text-primary hidden sm:block">مغامرات المعرفة</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={() => onNavigate('home')}
            className={`font-bold text-lg hover:text-primary transition-colors ${activeTab === 'home' ? 'text-primary underline underline-offset-8' : 'text-gray-600'}`}
          >
            الرئيسية
          </button>
          <button
            onClick={() => onNavigate('categories')}
            className={`font-bold text-lg hover:text-primary transition-colors ${activeTab === 'categories' ? 'text-primary underline underline-offset-8' : 'text-gray-600'}`}
          >
            الأقسام
          </button>
          <button
            onClick={() => onNavigate('puzzles')}
            className={`font-bold text-lg hover:text-primary transition-colors ${activeTab === 'puzzles' ? 'text-primary underline underline-offset-8' : 'text-gray-600'}`}
          >
            الألغاز
          </button>
          <button
            onClick={() => onNavigate('games')}
            className={`font-bold text-lg hover:text-primary transition-colors ${activeTab === 'games' ? 'text-primary underline underline-offset-8' : 'text-gray-600'}`}
          >
            الألعاب
          </button>
          <button
            onClick={() => onNavigate('parents')}
            className={`font-bold text-lg hover:text-primary transition-colors ${activeTab === 'parents' ? 'text-primary underline underline-offset-8' : 'text-gray-600'}`}
          >
            للأهل
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-accent/30 px-4 py-2 rounded-full flex items-center gap-2 border-2 border-accent">
            <Trophy size={20} className="text-fun-orange" />
            <span className="font-black text-fun-orange">{userState.points}</span>
          </div>
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t-2 border-black/5 mt-3 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-4">
              <button onClick={() => { onNavigate('home'); setIsOpen(false); }} className="text-right font-bold py-2">الرئيسية</button>
              <button onClick={() => { onNavigate('categories'); setIsOpen(false); }} className="text-right font-bold py-2">الأقسام</button>
              <button onClick={() => { onNavigate('puzzles'); setIsOpen(false); }} className="text-right font-bold py-2">الألغاز</button>
              <button onClick={() => { onNavigate('games'); setIsOpen(false); }} className="text-right font-bold py-2">الألعاب</button>
              <button onClick={() => { onNavigate('parents'); setIsOpen(false); }} className="text-right font-bold py-2">للأهل</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onStart, onWatchVideo }: { onStart: () => void, onWatchVideo: () => void }) => (
  <section className="relative overflow-hidden py-12 md:py-24 px-4">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="text-right"
      >
        <span className="inline-block bg-accent/50 text-fun-orange px-4 py-1 rounded-full font-bold mb-4">
          مرحباً بك في عالم المغامرة! 🚀
        </span>
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-tight mb-6">
          تعلم، العب، <br />
          <span className="text-primary">واكتشف العالم!</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          انضم إلينا في رحلة ممتعة مليئة بالقصص، الألغاز، والألعاب التعليمية. هل أنت مستعد لتصبح بطلاً في المعرفة؟
        </p>
        <div className="flex flex-wrap gap-4">
          <button onClick={onStart} className="btn-playful bg-primary text-white">
            ابدأ المغامرة الآن <Gamepad2 />
          </button>
          <button onClick={onWatchVideo} className="btn-playful bg-white text-gray-700 border-2 border-gray-100">
            شاهد فيديو <Volume2 />
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <img
          src="https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=800&q=80"
          alt="Kids Learning"
          className="rounded-[3rem] shadow-2xl border-8 border-white relative z-10 animate-float"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </div>
  </section>
);

const CategoryGrid = ({ onSelectCategory }: { onSelectCategory: (c: Category) => void }) => (
  <section className="py-16 px-4 bg-white/50">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black mb-4">ماذا تريد أن تكتشف اليوم؟</h2>
        <p className="text-gray-500 text-lg">اختر قسماً وابدأ مغامرتك</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {CATEGORIES_CONFIG.map((cat) => (
          <motion.div
            key={cat.id}
            whileHover={{ y: -10 }}
            onClick={() => onSelectCategory(cat.id)}
            className={`card-playful cursor-pointer text-center group`}
          >
            <div className={`w-20 h-20 ${cat.color} rounded-2xl mx-auto mb-4 flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform`}>
              {cat.icon}
            </div>
            <h3 className="font-bold text-lg">{cat.name}</h3>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const PuzzleGame: React.FC<{ puzzle: Puzzle, onComplete: (success: boolean) => void }> = ({ puzzle, onComplete }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState<'success' | 'error' | null>(null);
  const [showHint, setShowHint] = useState(false);

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    window.speechSynthesis.speak(utterance);
  };

  const handleCheck = () => {
    if (selectedOption === puzzle.correctAnswer) {
      setShowFeedback('success');
      speak('رائع! إجابة صحيحة');
      // We don't auto-complete anymore, we show a button
    } else {
      setShowFeedback('error');
      speak('أوه! حاول مرة أخرى');
      setTimeout(() => {
        setShowFeedback(null);
        setSelectedOption(null);
      }, 1500);
    }
  };

  return (
    <div className="max-w-2xl mx-auto card-playful relative overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <span className="bg-fun-purple/10 text-fun-purple px-4 py-1 rounded-full font-bold">لغز ذكاء 🧠</span>
        <button onClick={() => setShowHint(!showHint)} className="text-gray-400 hover:text-fun-orange transition-colors">
          <Lightbulb size={24} />
        </button>
      </div>

      <h2 className="text-2xl font-black mb-8 text-center">{puzzle.question}</h2>

      {showHint && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-accent/20 p-4 rounded-xl mb-6 text-center text-fun-orange font-bold">
          تلميح: {puzzle.hint}
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-4 mb-8">
        {puzzle.options.map((option) => (
          <button
            key={option}
            onClick={() => setSelectedOption(option)}
            className={`p-4 rounded-2xl font-bold text-lg border-4 transition-all ${selectedOption === option
              ? 'border-primary bg-primary/5 text-primary'
              : 'border-gray-100 hover:border-primary/30'
              }`}
          >
            {option}
          </button>
        ))}
      </div>

      <button
        disabled={!selectedOption || showFeedback === 'success'}
        onClick={handleCheck}
        className={`w-full btn-playful ${selectedOption && showFeedback !== 'success' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
      >
        تحقق من الإجابة
      </button>

      <AnimatePresence>
        {showFeedback === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 bg-fun-green/10 rounded-2xl border-2 border-fun-green text-center"
          >
            <CheckCircle2 size={48} className="text-fun-green mx-auto mb-4" />
            <h3 className="text-2xl font-black text-fun-green mb-4">أحسنت! الإجابة صحيحة</h3>
            <button
              onClick={() => onComplete(true)}
              className="btn-playful bg-fun-green text-white mx-auto"
            >
              العودة للألغاز <ArrowRight className="rotate-180" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFeedback === 'error' && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm"
          >
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl text-center">
              <XCircle size={100} className="text-primary mx-auto mb-6" />
              <h3 className="text-4xl font-black text-primary mb-2">أوه! حاول مرة أخرى</h3>
              <p className="text-xl text-gray-500">لا تستسلم، أنت ذكي!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const BlogSection = ({ posts, onReadMore }: { posts: BlogPost[], onReadMore: (p: BlogPost) => void }) => (
  <section className="py-16 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div className="text-right">
          <h2 className="text-4xl font-black mb-4">مقالات وقصص ممتعة</h2>
          <p className="text-gray-500 text-lg">اقرأ وتعلم أشياء جديدة كل يوم</p>
        </div>
        <button className="hidden sm:flex items-center gap-2 font-bold text-primary hover:underline">
          عرض الكل <ChevronLeft size={20} />
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {posts.map((post) => (
          <motion.div
            key={post.id}
            whileHover={{ y: -10 }}
            className="card-playful overflow-hidden group"
          >
            <div className="relative h-48 -mx-6 -mt-6 mb-6 overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {post.videoUrl && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                  <PlayCircle size={64} className="text-white drop-shadow-lg" />
                </div>
              )}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                {post.readTime}
              </div>
            </div>
            <h3 className="text-xl font-black mb-3">{post.title}</h3>
            <p className="text-gray-600 mb-6 line-clamp-2">{post.excerpt}</p>
            <button
              onClick={() => onReadMore(post)}
              className="flex items-center gap-2 font-bold text-primary group-hover:gap-4 transition-all"
            >
              اقرأ المزيد <ChevronLeft size={20} />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ParentsSection = () => (
  <section className="py-16 px-4 bg-secondary/5">
    <div className="max-w-4xl mx-auto card-playful border-secondary">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-white text-3xl">
          👨‍👩‍👧
        </div>
        <div>
          <h2 className="text-3xl font-black">قسم أولياء الأمور</h2>
          <p className="text-gray-500">نصائح وأدوات لمتابعة رحلة طفلك التعليمية</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <CheckCircle2 className="text-fun-green" /> بيئة آمنة 100%
          </h3>
          <p className="text-gray-600">نحن نضمن عدم جمع أي بيانات شخصية عن طفلك. المحتوى مراقب ومناسب لجميع الأعمار.</p>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Trophy className="text-fun-orange" /> نظام التحفيز
          </h3>
          <p className="text-gray-600">نستخدم نظام النقاط والأوسمة لتشجيع الطفل على الاستمرار في التعلم وحل الألغاز.</p>
        </div>
      </div>

      <div className="mt-12 p-6 bg-white rounded-2xl border-2 border-dashed border-secondary/30">
        <h3 className="font-bold mb-4">نصيحة اليوم للأهل:</h3>
        <p className="italic text-gray-700">"خصص 15 دقيقة يومياً لمناقشة ما تعلمه طفلك اليوم على المنصة، هذا يعزز ثقته بنفسه ويثبت المعلومة."</p>
      </div>
    </div>
  </section>
);

const GamesSection = ({ games, onPlay }: { games: Game[], onPlay: (game: Game) => void }) => (
  <section className="py-16 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black mb-4">ألعاب تعليمية ممتعة 🎮</h2>
        <p className="text-gray-500 text-lg">العب وتعلم في نفس الوقت!</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {games.map((game) => (
          <motion.div
            key={game.id}
            whileHover={{ y: -10 }}
            className="card-playful group cursor-pointer"
            onClick={() => onPlay(game)}
          >
            <div className="relative h-48 -mx-6 -mt-6 mb-6 overflow-hidden">
              <img
                src={game.thumbnail}
                alt={game.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                <Gamepad2 size={64} className="text-white" />
              </div>
            </div>
            <h3 className="text-xl font-black mb-2">{game.title}</h3>
            <p className="text-gray-600 mb-6">{game.description}</p>
            <button className="btn-playful bg-secondary text-white w-full">
              العب الآن
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [userState, setUserState] = useState<UserState>({
    points: 120,
    badges: ['مستكشف مبتدئ'],
    completedPuzzles: []
  });

  const handlePuzzleComplete = (success: boolean) => {
    if (success) {
      setUserState(prev => ({
        ...prev,
        points: prev.points + 10
      }));
      if (activeTab === 'home') {
        setActiveTab('puzzles');
      }
    }
  };

  const renderContent = () => {
    if (selectedPost) {
      return (
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto py-12 px-4"
        >
          <button
            onClick={() => setSelectedPost(null)}
            className="flex items-center gap-2 text-primary font-bold mb-8 hover:gap-4 transition-all"
          >
            <ArrowRight /> العودة للمقالات
          </button>
          <img
            src={selectedPost.image}
            alt={selectedPost.title}
            className="w-full h-[400px] object-cover rounded-[3rem] mb-12 shadow-xl"
            referrerPolicy="no-referrer"
          />
          {selectedPost.videoUrl && (
            <div className="mb-12 rounded-[3rem] overflow-hidden shadow-2xl aspect-video bg-black">
              <iframe
                width="100%"
                height="100%"
                src={selectedPost.videoUrl}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          )}
          <h1 className="text-5xl font-black mb-6 leading-tight">{selectedPost.title}</h1>
          <div className="flex items-center gap-6 mb-12 text-gray-500 font-bold">
            <span className="flex items-center gap-2"><BookOpen size={20} /> {selectedPost.category}</span>
            <button
              onClick={() => {
                const utterance = new SpeechSynthesisUtterance(selectedPost.content);
                utterance.lang = 'ar-SA';
                window.speechSynthesis.speak(utterance);
              }}
              className="flex items-center gap-2 text-primary hover:scale-105 transition-transform"
            >
              <Volume2 size={20} /> استمع للمقال
            </button>
          </div>
          <div className="prose prose-xl max-w-none text-gray-700 leading-loose font-serif">
            {selectedPost.content}
          </div>
        </motion.article>
      );
    }

    if (selectedGame) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-6xl mx-auto py-12 px-4"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black">{selectedGame.title}</h2>
            <button
              onClick={() => setSelectedGame(null)}
              className="btn-playful bg-gray-100 text-gray-700 flex items-center gap-2"
            >
              <ArrowRight /> العودة للألعاب
            </button>
          </div>
          <div className="bg-black rounded-[3rem] overflow-hidden shadow-2xl aspect-video relative">
            <iframe
              src={selectedGame.url}
              className="w-full h-full border-0"
              title={selectedGame.title}
              allow="autoplay; fullscreen"
              allowFullScreen
            ></iframe>
          </div>
          <div className="mt-8 p-6 bg-white rounded-2xl shadow-sm border-2 border-gray-100">
            <p className="text-xl text-gray-600 font-bold">{selectedGame.description}</p>
          </div>
        </motion.div>
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <>
            <Hero
              onStart={() => setActiveTab('categories')}
              onWatchVideo={() => {
                const videoPost = BLOG_POSTS.find(p => p.videoUrl);
                if (videoPost) setSelectedPost(videoPost);
              }}
            />
            <CategoryGrid onSelectCategory={(catId) => {
              if (catId === Category.PUZZLES) setActiveTab('puzzles');
              else if (catId === Category.MATH) setActiveTab('puzzles'); // Or a specific math section if added
              else if (catId === Category.STORIES) {
                // Scroll to blog section
                const blogSection = document.getElementById('blog-section');
                blogSection?.scrollIntoView({ behavior: 'smooth' });
              }
              else setActiveTab('categories');
            }} />
            <div className="py-16 bg-accent/5">
              <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-black">لغز اليوم السريع</h2>
                </div>
                <PuzzleGame puzzle={PUZZLES[0]} onComplete={handlePuzzleComplete} />
              </div>
            </div>
            <div id="blog-section">
              <BlogSection posts={BLOG_POSTS} onReadMore={(p) => setSelectedPost(p)} />
            </div>
          </>
        );
      case 'categories':
        return <CategoryGrid onSelectCategory={(catId) => {
          if (catId === Category.PUZZLES) setActiveTab('puzzles');
          else if (catId === Category.STORIES) {
            setActiveTab('home');
            setTimeout(() => {
              document.getElementById('blog-section')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }
          // Handle other categories as needed
        }} />;
      case 'puzzles':
        return (
          <div className="py-16 px-4">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-4xl font-black text-center mb-12">تحديات الأذكياء 🧠</h2>
              <div className="grid md:grid-cols-2 gap-12">
                {PUZZLES.map(p => (
                  <PuzzleGame key={p.id} puzzle={p} onComplete={handlePuzzleComplete} />
                ))}
              </div>
            </div>
          </div>
        );
      case 'parents':
        return <ParentsSection />;
      case 'games':
        return <GamesSection games={GAMES} onPlay={(game) => setSelectedGame(game)} />;
      default:
        return (
          <Hero
            onStart={() => setActiveTab('categories')}
            onWatchVideo={() => {
              const videoPost = BLOG_POSTS.find(p => p.videoUrl);
              if (videoPost) setSelectedPost(videoPost);
            }}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar
        userState={userState}
        onNavigate={(tab) => {
          setActiveTab(tab);
          setSelectedPost(null);
          setSelectedGame(null);
        }}
        activeTab={activeTab}
      />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (selectedPost?.id || '')}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-gray-900 text-white py-12 px-4 mt-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                <Star size={24} fill="currentColor" />
              </div>
              <span className="text-2xl font-black">مغامرات المعرفة</span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              منصة تعليمية آمنة وممتعة تهدف إلى تنمية مهارات الأطفال وإثارة فضولهم العلمي من خلال محتوى تفاعلي عالي الجودة.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-4 text-gray-400">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-primary transition-colors">الرئيسية</button></li>
              <li><button onClick={() => setActiveTab('categories')} className="hover:text-primary transition-colors">الأقسام</button></li>
              <li><button onClick={() => setActiveTab('puzzles')} className="hover:text-primary transition-colors">الألغاز</button></li>
              <li><button onClick={() => setActiveTab('games')} className="hover:text-primary transition-colors">الألعاب</button></li>
              <li><button onClick={() => setActiveTab('parents')} className="hover:text-primary transition-colors">للأهل</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6">تواصل معنا</h4>
            <p className="text-gray-400 mb-4">هل لديك اقتراح أو سؤال؟</p>
            <button className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl font-bold transition-all w-full">
              أرسل رسالة ✉️
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/10 mt-12 pt-8 text-center text-gray-500">
          <p>© 2024 مغامرات المعرفة. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
