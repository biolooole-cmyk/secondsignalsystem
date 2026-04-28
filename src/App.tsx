/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  BookOpen, 
  Gamepad2, 
  Trophy, 
  ChevronRight, 
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Zap,
  Menu,
  X,
  Target
} from 'lucide-react';
import { THEORY_MODULES, QUIZ_QUESTIONS, ACHIEVEMENTS } from './data/content';
import { ModuleType, UserStats } from './types';

// Components
const App = () => {
  const [activeTab, setActiveTab] = useState<ModuleType>('theory');
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState<UserStats>({
    xp: 0,
    level: 1,
    completedModules: [],
    achievements: ACHIEVEMENTS
  });

  const addXP = (amount: number) => {
    setStats(prev => {
      const newXP = prev.xp + amount;
      const newLevel = Math.floor(newXP / 500) + 1;
      return { ...prev, xp: newXP, level: newLevel };
    });
  };

  const completeModule = (id: string) => {
    if (!stats.completedModules.includes(id)) {
      setStats(prev => ({
        ...prev,
        completedModules: [...prev.completedModules, id]
      }));
      addXP(100);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex overflow-hidden selection:bg-indigo-100">
      {/* Navbar Mobile */}
      <div className="lg:hidden p-4 flex justify-between items-center border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">🧠</div>
          <span className="font-bold text-xl tracking-tight text-indigo-900">NeuroLearn</span>
        </div>
        <button onClick={() => setSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div className="flex w-full">
        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          lg:translate-x-0 lg:static lg:h-screen transition-transform duration-200 ease-in-out
          w-64 bg-white border-r border-slate-200 p-6 flex flex-col z-40
        `}>
          <div className="hidden lg:flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">🧠</div>
            <span className="font-bold text-xl tracking-tight text-indigo-900">NeuroLearn</span>
          </div>

          <nav className="space-y-2 flex-1">
            {[
              { id: 'theory', label: 'Теорія', icon: BookOpen, emoji: '📖' },
              { id: 'practice', label: 'Практика', icon: Target, emoji: '🧩' },
              { id: 'test', label: 'Тести', icon: CheckCircle2, emoji: '📝' },
              { id: 'game', label: 'Ігри', icon: Gamepad2, emoji: '🎮' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as ModuleType);
                  setSelectedLesson(null);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${activeTab === item.id 
                    ? 'bg-indigo-50 text-indigo-700 font-semibold' 
                    : 'text-slate-600 hover:bg-slate-100'}
                `}
              >
                <span className="text-lg">{item.emoji}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* Stats Bar */}
          <div className="mt-auto p-4 bg-slate-900 rounded-2xl text-white">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-slate-400 uppercase">Рівень {stats.level}</span>
              <span className="text-xs font-bold text-indigo-400">{stats.xp} XP</span>
            </div>
            <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-500 h-full transition-all duration-500" 
                style={{ width: `${(stats.xp % 500) / 5}%` }}
              />
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {/* Header */}
          <header className={`flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 ${selectedLesson ? 'hidden md:flex' : ''}`}>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Вища нервова діяльність</h1>
              <p className="text-slate-500">Сьогоднішня тема: { THEORY_MODULES.find(m => m.id === selectedLesson)?.title || 'Друга сигнальна система та мова' }</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-700 rounded-full font-bold text-sm border border-amber-200">
                🔥 5 днів поспіль
              </div>
              <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-indigo-400 to-purple-500"></div>
              </div>
            </div>
          </header>

          <AnimatePresence mode="wait">
            {!selectedLesson ? (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full"
              >
                {activeTab === 'theory' && <TheoryView onSelect={setSelectedLesson} completed={stats.completedModules} />}
                {activeTab === 'practice' && <PracticeView />}
                {activeTab === 'test' && <TestView onComplete={() => addXP(200)} />}
                {activeTab === 'game' && <GameView />}
              </motion.div>
            ) : (
              <motion.div
                key="lesson"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="max-w-4xl mx-auto"
              >
                <LessonDetail 
                  id={selectedLesson} 
                  onBack={() => setSelectedLesson(null)} 
                  onComplete={() => {
                    completeModule(selectedLesson);
                    setSelectedLesson(null);
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

// --- VIEWS ---

const TheoryView = ({ onSelect, completed }: { onSelect: (id: string) => void, completed: string[] }) => (
  <div className="grid grid-cols-12 grid-rows-6 gap-6 min-h-[600px]">
    {/* Hero Card: First available or featured module */}
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={() => onSelect(THEORY_MODULES[0].id)}
      className="col-span-12 lg:col-span-8 row-span-4 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden group cursor-pointer"
    >
      <div className="relative z-10">
        <span className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider">
          {completed.includes(THEORY_MODULES[0].id) ? 'Переглянуто' : 'Поточний урок'}
        </span>
        <h2 className="text-4xl font-bold mt-6 mb-4 leading-tight group-hover:text-indigo-600 transition-colors">{THEORY_MODULES[0].title}</h2>
        <p className="text-slate-600 max-w-md mb-8 text-lg leading-relaxed">
          {THEORY_MODULES[0].subtitle}
        </p>
        <button className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 group-hover:bg-indigo-700 transition-all">
          Продовжити вивчення
        </button>
      </div>
      <div className="absolute -right-10 -bottom-10 opacity-5 text-indigo-900 group-hover:opacity-10 transition-opacity">
        <Brain size={300} />
      </div>
    </motion.div>

    {/* Secondary Modules */}
    {THEORY_MODULES.slice(1).map((module, i) => (
      <motion.div
        key={module.id}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 * (i + 1) }}
        onClick={() => onSelect(module.id)}
        className="col-span-12 md:col-span-6 lg:col-span-4 row-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm group cursor-pointer hover:border-indigo-300 transition-all"
      >
        <div className="flex justify-between mb-4">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
            <BookOpen size={20} />
          </div>
          {completed.includes(module.id) && <span className="text-emerald-500">✓</span>}
        </div>
        <h3 className="font-bold text-xl mb-1 group-hover:text-indigo-600 transition-colors">{module.title}</h3>
        <p className="text-slate-500 text-sm line-clamp-2">{module.subtitle}</p>
      </motion.div>
    ))}

    {/* Quick Facts Strip */}
    <div className="col-span-12 row-span-1 bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="text-xl">💡</span>
        <span className="text-sm font-medium text-slate-600 truncate mr-4">
          Цікавий факт: Папуги імітують звуки, але не мають другої сигнальної системи.
        </span>
      </div>
      <button className="text-indigo-600 font-bold text-sm px-4 py-2 hover:bg-indigo-50 rounded-lg flex-shrink-0">Наступний факт</button>
    </div>
  </div>
);

const LessonDetail = ({ id, onBack, onComplete }: { id: string, onBack: () => void, onComplete: () => void }) => {
  const module = THEORY_MODULES.find(m => m.id === id)!;

  return (
    <div className="bg-white rounded-[3rem] p-6 lg:p-12 border border-slate-200 shadow-sm relative overflow-hidden">
      <button onClick={onBack} className="mb-8 flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors font-medium">
        <ArrowLeft size={18} />
        До списку уроків
      </button>

      <div className="max-w-2xl">
        <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block">
          Блок теорії
        </span>
        <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight text-slate-900">{module.title}</h2>
        
        <div className="space-y-8 text-slate-600 text-lg leading-relaxed">
          <p className="font-medium text-slate-900 text-xl">{module.content}</p>
          
          <div className="grid gap-4">
            {module.examples.map((ex, i) => (
              <div key={i} className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-indigo-600 flex-shrink-0"><Zap size={20} /></div>
                <p className="text-slate-800 font-medium">{ex}</p>
              </div>
            ))}
          </div>

          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex gap-4">
            <span className="text-2xl">💡</span>
            <p className="text-amber-900 italic">{module.tips[0]}</p>
          </div>
        </div>

        <button
          onClick={onComplete}
          className="mt-12 w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-[0.98]"
        >
          Я все розумію! (+100 XP)
        </button>
      </div>
    </div>
  );
};

const PracticeView = () => {
  const [activePractice, setActivePractice] = useState<'cases' | 'brain'>('cases');
  const [currentCase, setCurrentCase] = useState(0);
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);
  const [targetZone, setTargetZone] = useState<'broca' | 'wernicke' | null>(null);
  const [gameMessage, setGameMessage] = useState('Знайди центр Брока');

  const cases = [
    {
      title: 'Кейс: Діти-Мауглі',
      question: 'Чому діти, що виросли в ізоляції від людей, не можуть повноцінно заговорити після 12 років?',
      options: [
        'У них атрофовані голосові зв’язки',
        'Пропущено сенситивний період розвитку кори (ДСС)',
        'Вони звикли до мови тварин і не хочуть перевчатися',
        'Це генетична особливість таких дітей'
      ],
      correct: 1,
      explanation: 'Для розвитку другої сигнальної системи потрібен соціальний контакт у ранньому віці (до 7 років), коли мозок максимально пластичний.'
    },
    {
      title: 'Експеримент: Реакція на слова',
      question: 'Дослідник вимірює час виділення слини у людини при слові "лимон" та при вигляді реального лимона. Що є незалежною змінною?',
      options: [
        'Час виділення слини',
        'Тип подразника (слово або об’єкт)',
        'Кількість слини у мл',
        'Смак лимона'
      ],
      correct: 1,
      explanation: 'Незалежна змінна — це те, що вчений змінює самостійно (в даному разі — форму сигналу).'
    },
    {
      title: 'Кейс: Феномен папуги',
      question: 'Папуга каже "Дай яблуко" і отримує його. Чому це НЕ вважається другою сигнальною системою?',
      options: [
        'Бо у папуги немає язика',
        'Бо це простий умовний рефлекс (ПСС) без абстрактного мислення',
        'Папуги занадто малі для мислення',
        'Бо він не знає граматики'
      ],
      correct: 1,
      explanation: 'Папуга реагує на зв’язок "звук = їжа", але не розуміє слово як абстрактне поняття, що описує клас об’єктів.'
    }
  ];

  const handleCaseAnswer = (index: number) => {
    const isCorrect = index === cases[currentCase].correct;
    setFeedback({
      correct: isCorrect,
      message: isCorrect ? 'Правильно! ' + cases[currentCase].explanation : 'Не зовсім. Спробуй ще раз!'
    });
  };

  const nextCase = () => {
    setFeedback(null);
    setCurrentCase((prev) => (prev + 1) % cases.length);
  };

  const handleZoneClick = (zone: 'broca' | 'wernicke') => {
    const target = gameMessage.includes('Брока') ? 'broca' : 'wernicke';
    if (zone === target) {
      setGameMessage('Чудово! Тепер знайди центр Верніке');
    } else {
      setGameMessage('Спробуй ще раз. Центр Брока — лобна частка, Верніке — скронева.');
    }
  };

  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      <header className="col-span-12 flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold text-slate-900 leading-tight">Практика та Кейси</h2>
        <div className="flex bg-slate-200/50 p-1 rounded-xl">
          <button 
            onClick={() => setActivePractice('cases')}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${activePractice === 'cases' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Кейси
          </button>
          <button 
            onClick={() => setActivePractice('brain')}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${activePractice === 'brain' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Мапа
          </button>
        </div>
      </header>

      {activePractice === 'cases' ? (
        <div className="col-span-12 space-y-6">
          <motion.div 
            key={currentCase}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-8 rounded-3xl border shadow-sm relative overflow-hidden transition-all ${feedback?.correct ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-slate-200'}`}
          >
            <div className="flex justify-between items-start mb-6">
              <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider">Ситуація {currentCase + 1}</span>
              <button onClick={nextCase} className="text-indigo-600 font-bold text-sm hover:underline">Наступний кейс →</button>
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 mb-4">{cases[currentCase].title}</h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">{cases[currentCase].question}</p>
            
            <div className="grid gap-3">
              {cases[currentCase].options.map((opt, i) => (
                <button 
                  key={i} 
                  onClick={() => handleCaseAnswer(i)}
                  className={`text-left px-6 py-4 rounded-xl border-2 transition-all font-bold text-sm ${feedback?.correct && i === cases[currentCase].correct ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-100 hover:border-indigo-200 text-slate-700'}`}
                >
                  {opt}
                </button>
              ))}
            </div>

            {feedback && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                className={`mt-6 p-4 rounded-2xl font-medium ${feedback.correct ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}
              >
                {feedback.message}
              </motion.div>
            )}
          </motion.div>
        </div>
      ) : (
        <div className="col-span-12 bg-indigo-900 rounded-[3rem] p-8 lg:p-12 text-white border border-indigo-800 shadow-xl flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 w-full max-w-sm">
             <div className="relative aspect-square bg-indigo-800/50 rounded-full flex items-center justify-center p-8 border border-indigo-700 overflow-hidden">
                <div className="text-[140px] mb-8 select-none">🧠</div>
                {/* Broca - Frontal Lobe */}
                <motion.div 
                  onClick={() => handleZoneClick('broca')}
                  className="absolute top-[35%] left-[30%] w-10 h-10 bg-rose-400 rounded-full cursor-pointer shadow-lg shadow-rose-400/40 flex items-center justify-center border-2 border-white"
                  whileHover={{ scale: 1.2 }}
                >
                  <span className="text-[10px] font-bold">Б</span>
                </motion.div>
                {/* Wernicke - Temporal/Parietal */}
                <motion.div 
                  onClick={() => handleZoneClick('wernicke')}
                  className="absolute top-[48%] right-[32%] w-10 h-10 bg-emerald-400 rounded-full cursor-pointer shadow-lg shadow-emerald-400/40 flex items-center justify-center border-2 border-white"
                  whileHover={{ scale: 1.2 }}
                >
                  <span className="text-[10px] font-bold">В</span>
                </motion.div>
             </div>
             <div className="mt-6 p-4 bg-indigo-800/50 rounded-2xl border border-indigo-600 text-center">
                <p className="font-bold text-indigo-200 animate-pulse">{gameMessage}</p>
             </div>
          </div>
          <div className="flex-1 space-y-6">
            <h3 className="text-3xl font-bold mb-4 tracking-tight">Локалізація мови</h3>
            <p className="text-indigo-200 leading-relaxed font-medium mb-8">
              У більшості людей (правшів) центри мовлення розташовані в <b>лівій півкулі</b>. 
              Натисни на зони Б та В на мапі вище, щоб зрозуміти їх розташування.
            </p>
            <div className="p-5 bg-indigo-800/40 rounded-2xl border border-indigo-700">
              <h5 className="font-bold text-rose-300 mb-1 flex items-center gap-2">
                 <div className="w-2 h-2 bg-rose-400 rounded-full"></div>
                 Центр Брока (Лобна частка)
              </h5>
              <p className="text-sm text-indigo-100 font-medium">Керує <b>артикуляцією</b> та м'язами, які відповідають за вимову. Пошкодження викликає моторну афазію.</p>
            </div>
            <div className="p-5 bg-indigo-800/40 rounded-2xl border border-indigo-700">
              <h5 className="font-bold text-emerald-300 mb-1 flex items-center gap-2">
                 <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                 Центр Верніке (Скронева частка)
              </h5>
              <p className="text-sm text-indigo-100 font-medium">Відповідає за <b>розуміння</b> змісту слів. При пошкодженні людина чує звуки, але не розуміє сенс.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const TestView = ({ onComplete }: { onComplete: () => void }) => {
  const [level, setLevel] = useState<'easy' | 'medium' | 'hard' | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const filteredQuestions = level ? QUIZ_QUESTIONS.filter(q => q.level === level) : [];

  const handleNext = () => {
    if (selected === filteredQuestions[currentQ].correctAnswer) {
      setScore(score + 1);
    }
    
    if (currentQ < filteredQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
    } else {
      setFinished(true);
      onComplete();
    }
  };

  if (!level) {
    return (
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-slate-900">Обери рівень складності</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { id: 'easy', label: 'Початківець', color: 'bg-emerald-50 text-emerald-700 border-emerald-100', icon: '🌱' },
            { id: 'medium', label: 'Дослідник', color: 'bg-indigo-50 text-indigo-700 border-indigo-100', icon: '🔭' },
            { id: 'hard', label: 'Експерт', color: 'bg-rose-50 text-rose-700 border-rose-100', icon: '🧪' }
          ].map((l) => (
            <button 
              key={l.id}
              onClick={() => setLevel(l.id as any)}
              className={`flex flex-col p-8 ${l.color} border rounded-3xl transition-all hover:scale-[1.02] text-left group shadow-sm`}
            >
              <span className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{l.icon}</span>
              <h4 className="text-xl font-bold mb-2">{l.label}</h4>
              <p className="text-sm opacity-80 font-medium leading-relaxed">Перевір базові знання про сигнальні системи.</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="text-center py-20 bg-white rounded-[3rem] p-12 border border-slate-200">
        <h2 className="text-6xl mb-6">🎉</h2>
        <h3 className="text-4xl font-bold mb-4 text-slate-900">Тест завершено!</h3>
        <p className="text-2xl text-slate-500 mb-8">Рівень: {level.toUpperCase()} | Твій результат: <span className="text-indigo-600 font-bold">{score}/{filteredQuestions.length}</span></p>
        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => { setLevel(null); setFinished(false); setCurrentQ(0); setScore(0); setSelected(null); }}
            className="bg-slate-100 text-slate-900 px-10 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all border border-slate-200"
          >
            До рівнів
          </button>
          <button 
            onClick={() => { setFinished(false); setCurrentQ(0); setScore(0); setSelected(null); }}
            className="bg-indigo-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            Спробувати ще раз
          </button>
        </div>
      </div>
    );
  }

  const q = filteredQuestions[currentQ];

  if (!q) return <div className="text-slate-500 font-medium">Питань поки немає для цього рівня.</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-10 flex items-center justify-between">
        <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Питання {currentQ + 1} з {filteredQuestions.length}</span>
        <div className="w-1/2 h-2 bg-slate-200 overflow-hidden rounded-full ml-4">
          <div className="h-full bg-indigo-500 transition-all duration-300" style={{ width: `${((currentQ+1)/filteredQuestions.length)*100}%` }} />
        </div>
      </div>

      <h3 className="text-3xl font-bold mb-10 leading-tight text-slate-900">{q.text}</h3>

      <div className="grid gap-4 mb-12">
        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`
              w-full text-left px-8 py-5 rounded-2xl border-2 transition-all duration-200 text-lg font-bold
              ${selected === i ? 'border-indigo-600 bg-indigo-50 text-indigo-900' : 'border-slate-100 hover:border-indigo-200 bg-white text-slate-700 shadow-sm'}
            `}
          >
            {opt}
          </button>
        ))}
      </div>

      <button
        disabled={selected === null}
        onClick={handleNext}
        className={`
          w-full py-5 rounded-2xl font-bold text-xl transition-all shadow-lg
          ${selected === null ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200 active:scale-[0.99]'}
        `}
      >
        Продовжити
      </button>
    </div>
  );
};

const GameView = () => (
  <div className="bg-slate-900 rounded-[3rem] p-8 lg:p-16 text-white overflow-hidden relative min-h-[500px] flex flex-col justify-center items-center text-center border border-slate-800 shadow-2xl">
    <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600 opacity-20 rounded-full -mr-32 -mt-32 blur-[100px] animate-pulse"></div>
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 opacity-20 rounded-full -ml-32 -mb-32 blur-[100px]"></div>
    
    <div className="relative z-10 flex flex-col items-center">
      <div className="w-24 h-24 bg-indigo-500 rounded-3xl flex items-center justify-center text-5xl mb-8 shadow-2xl shadow-indigo-500/20 rotate-3">🎮</div>
      <h2 className="text-6xl font-bold mb-4 tracking-tighter">Швидкий Нейрон</h2>
      <p className="text-slate-400 text-xl max-w-md mb-10 leading-relaxed font-medium">Режим тренування мозку: випробовуй свою другу сигнальну систему на швидкість!</p>
      <button className="bg-indigo-600 text-white px-12 py-5 rounded-xl font-bold text-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/20 active:scale-95">
        Розпочати гру
      </button>
    </div>
  </div>
);

export default App;
