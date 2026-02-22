/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Briefcase, 
  Brain, 
  Coins, 
  Zap, 
  Clock, 
  AlertTriangle, 
  ShoppingBag, 
  ChevronRight, 
  Star,
  Coffee,
  BookOpen,
  Gamepad2,
  TrendingUp,
  Heart,
  CheckCircle2
} from 'lucide-react';
import { CareerType, CareerStage, GameState, Skill, Character } from './types';
import { CAREERS, INITIAL_STATE } from './constants';
import { SKILL_QUESTIONS, Question } from './questions';

// --- Sub-components ---

const ProgressBar = ({ value, max, color, label, icon: Icon }: { value: number, max: number, color: string, label: string, icon: any }) => (
  <div className="flex flex-col gap-1 w-full">
    <div className="flex justify-between items-center text-xs font-medium text-zinc-500 uppercase tracking-wider">
      <div className="flex items-center gap-1">
        <Icon size={14} />
        <span>{label}</span>
      </div>
      <span>{Math.round(value)} / {max}</span>
    </div>
    <div className="h-2 w-full bg-zinc-200 rounded-full overflow-hidden">
      <motion.div 
        className={`h-full ${color}`}
        initial={{ width: 0 }}
        animate={{ width: `${(value / max) * 100}%` }}
        transition={{ duration: 0.5 }}
      />
    </div>
  </div>
);

const StatCard = ({ label, value, icon: Icon, color }: { label: string, value: string | number, icon: any, color: string }) => (
  <div className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100 flex items-center gap-4">
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{label}</p>
      <p className="text-xl font-bold text-zinc-900">{value}</p>
    </div>
  </div>
);

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameState, setGameState] = useState<GameState>({
    character: null,
    career: null,
    stage: CareerStage.JUNIOR,
    ...INITIAL_STATE,
    skills: [],
  });
  const [view, setView] = useState<'creation' | 'career' | 'dashboard' | 'minigame' | 'shop' | 'result'>('creation');
  const [activeMiniGame, setActiveMiniGame] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState<{message: string, type: 'success' | 'error' | 'info'} | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<{question: Question, skillIndex: number} | null>(null);
  const [quizResult, setQuizResult] = useState<{isCorrect: boolean, explanation: string} | null>(null);

  // --- Helpers ---

  const notify = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setShowNotification({ message, type });
    setTimeout(() => setShowNotification(null), 3000);
  };

  const calculateIncome = () => {
    if (!gameState.career) return 0;
    const career = CAREERS[gameState.career];
    const avgSkill = gameState.skills.reduce((acc, s) => acc + s.level, 0) / (gameState.skills.length || 1);
    const skillBonus = 1 + (avgSkill / 10);
    const energyFactor = gameState.energy / 100;
    const stageMultiplier = gameState.stage === CareerStage.JUNIOR ? 1 : gameState.stage === CareerStage.MIDDLE ? 2.5 : 5;
    
    return Math.round(career.baseRate * skillBonus * gameState.discipline * energyFactor * stageMultiplier);
  };

  // --- Actions ---

  const handleCreateCharacter = (char: Character) => {
    setGameState(prev => ({ ...prev, character: char }));
    setView('career');
  };

  const handleSelectCareer = (careerType: CareerType) => {
    const career = CAREERS[careerType];
    const initialSkills: Skill[] = career.skills.map(s => ({
      id: s.toLowerCase().replace(/\s/g, '_'),
      name: s,
      level: 1,
      maxLevel: 10
    }));
    setGameState(prev => ({ 
      ...prev, 
      career: careerType, 
      skills: initialSkills,
      history: [...prev.history, `${careerType} yo'nalishi tanlandi.`]
    }));
    setView('dashboard');
    setGameStarted(true);
  };

  const handleWork = () => {
    if (gameState.energy < 20) {
      notify("Energiyangiz kam! Dam oling.", "error");
      return;
    }

    const income = calculateIncome();
    const stressGain = 15;
    const energyLoss = 25;

    setGameState(prev => ({
      ...prev,
      money: prev.money + income,
      energy: Math.max(0, prev.energy - energyLoss),
      stress: Math.min(100, prev.stress + stressGain),
      day: prev.day + 1,
      history: [...prev.history, `Ishladingiz: +$${income}`]
    }));

    notify(`Ish yakunlandi! +$${income}`, "success");

    // Check for promotion
    const avgSkill = gameState.skills.reduce((acc, s) => acc + s.level, 0) / gameState.skills.length;
    if (gameState.stage === CareerStage.JUNIOR && avgSkill >= 4) {
      setGameState(prev => ({ ...prev, stage: CareerStage.MIDDLE }));
      notify("Tabriklaymiz! Middle darajasiga ko'tarildingiz!", "success");
    } else if (gameState.stage === CareerStage.MIDDLE && avgSkill >= 8) {
      setGameState(prev => ({ ...prev, stage: CareerStage.SENIOR }));
      notify("Ajoyib! Senior darajasiga ko'tarildingiz!", "success");
    }
  };

  const handleRest = () => {
    setGameState(prev => ({
      ...prev,
      energy: Math.min(100, prev.energy + 40),
      stress: Math.max(0, prev.stress - 20),
      day: prev.day + 1,
      history: [...prev.history, "Dam oldingiz."]
    }));
    notify("Dam oldingiz. Energiya tiklandi.");
  };

  const handleStudy = () => {
    if (gameState.money < 50) {
      notify("Mablag' yetarli emas! ($50 kerak)", "error");
      return;
    }
    if (gameState.energy < 15) {
      notify("Energiyangiz kam!", "error");
      return;
    }

    // Pick a random skill to study
    const skillIndex = Math.floor(Math.random() * gameState.skills.length);
    const skill = gameState.skills[skillIndex];
    
    // Find questions for this skill
    const questions = SKILL_QUESTIONS[skill.id] || [];
    
    if (questions.length > 0) {
      const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
      setActiveQuiz({ question: randomQuestion, skillIndex });
    } else {
      // This part should ideally not be reached if all skills have questions
      notify(`Hozircha ${skill.name} bo'yicha savollar yo'q.`, "info");
    }
  };

  const handleQuizAnswer = (answerIndex: number) => {
    if (!activeQuiz) return;

    const isCorrect = answerIndex === activeQuiz.question.correctIndex;
    setQuizResult({ isCorrect, explanation: activeQuiz.question.explanation });

    if (isCorrect) {
      const updatedSkills = [...gameState.skills];
      const skillIndex = activeQuiz.skillIndex;
      if (updatedSkills[skillIndex].level < updatedSkills[skillIndex].maxLevel) {
        updatedSkills[skillIndex].level += 1;
      }
      setGameState(prev => ({
        ...prev,
        money: prev.money - 50,
        energy: prev.energy - 15,
        skills: updatedSkills,
        day: prev.day + 1,
        history: [...prev.history, `To'g'ri javob! ${updatedSkills[skillIndex].name} +1`]
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        money: prev.money - 50,
        energy: prev.energy - 15,
        day: prev.day + 1,
        history: [...prev.history, `Noto'g'ri javob. Skill oshmadi.`]
      }));
    }
  };

  const [showShop, setShowShop] = useState(false);
  const [activeEvent, setActiveEvent] = useState<{title: string, desc: string, options: {text: string, effect: () => void}[]} | null>(null);

  const SHOP_ITEMS = [
    { id: 'laptop', name: 'Yangi Noutbuk', price: 1200, icon: Gamepad2, desc: 'Ish samaradorligini oshiradi (Disiplina +0.2)', effect: () => setGameState(prev => ({ ...prev, discipline: prev.discipline + 0.2 })) },
    { id: 'course', name: 'Premium Kurs', price: 300, icon: BookOpen, desc: 'Barcha skillar +1', effect: () => setGameState(prev => ({ ...prev, skills: prev.skills.map(s => ({ ...s, level: Math.min(s.maxLevel, s.level + 1) })) })) },
    { id: 'vacation', name: 'Sayohat', price: 800, icon: Heart, desc: 'Stressni butunlay yo\'qotadi', effect: () => setGameState(prev => ({ ...prev, stress: 0, energy: 100 })) },
    { id: 'gym', name: 'Sport Zal', price: 150, icon: Zap, desc: 'Maksimal energiya tiklanishi yaxshilanadi', effect: () => setGameState(prev => ({ ...prev, energy: Math.min(100, prev.energy + 50) })) },
  ];

  const triggerRandomEvent = () => {
    const events = [
      {
        title: "Kutilmagan Imkoniyat",
        desc: "Sizga qo'shimcha loyiha taklif qilishdi. Bu ko'proq pul, lekin ko'proq stress degani.",
        options: [
          { 
            text: "Qabul qilish (+$200, +20 Stress)", 
            effect: () => setGameState(prev => ({ ...prev, money: prev.money + 200, stress: Math.min(100, prev.stress + 20), history: [...prev.history, "Qo'shimcha loyiha qabul qilindi."] }))
          },
          { 
            text: "Rad etish", 
            effect: () => setGameState(prev => ({ ...prev, history: [...prev.history, "Loyiha rad etildi."] }))
          }
        ]
      },
      {
        title: "Texnik Nosozlik",
        desc: "Kompyuteringiz buzilib qoldi. Uni tuzatish uchun pul kerak.",
        options: [
          { 
            text: "Tuzatish (-$100)", 
            effect: () => setGameState(prev => ({ ...prev, money: Math.max(0, prev.money - 100), history: [...prev.history, "Kompyuter tuzatildi."] }))
          },
          { 
            text: "Kutish (Keyingi kun ishlay olmaysiz)", 
            effect: () => setGameState(prev => ({ ...prev, energy: 0, history: [...prev.history, "Kompyuter tuzatilmadi."] }))
          }
        ]
      }
    ];

    if (Math.random() < 0.2) { // 20% chance
      const event = events[Math.floor(Math.random() * events.length)];
      setActiveEvent(event);
    }
  };

  const handleWorkWithEvent = () => {
    handleWork();
    triggerRandomEvent();
  };

  const buyItem = (item: typeof SHOP_ITEMS[0]) => {
    if (gameState.money < item.price) {
      notify("Mablag' yetarli emas!", "error");
      return;
    }
    item.effect();
    setGameState(prev => ({ 
      ...prev, 
      money: prev.money - item.price,
      inventory: [...prev.inventory, item.id],
      history: [...prev.history, `${item.name} sotib olindi.`]
    }));
    notify(`${item.name} sotib olindi!`, "success");
  };

  // --- Views ---

  if (view === 'creation') {
    return <CharacterCreator onComplete={handleCreateCharacter} />;
  }

  if (view === 'career') {
    return <CareerSelector onSelect={handleSelectCareer} />;
  }

  if (view === 'result') {
    return <FinalResult state={gameState} onRestart={() => window.location.reload()} />;
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans p-4 md:p-8">
      {/* Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full shadow-lg flex items-center gap-2 ${
              showNotification.type === 'success' ? 'bg-emerald-500 text-white' :
              showNotification.type === 'error' ? 'bg-rose-500 text-white' :
              'bg-zinc-800 text-white'
            }`}
          >
            {showNotification.type === 'success' && <CheckCircle2 size={18} />}
            {showNotification.type === 'error' && <AlertTriangle size={18} />}
            <span className="font-medium">{showNotification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar: Stats & Info */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-zinc-100 rounded-2xl flex items-center justify-center text-3xl">
                {gameState.character?.gender === 'male' ? '👦' : '👧'}
              </div>
              <div>
                <h2 className="text-xl font-bold">{gameState.character?.name}</h2>
                <p className="text-sm text-zinc-500 font-medium">{gameState.career} • {gameState.stage}</p>
              </div>
            </div>

            <div className="space-y-6">
              <ProgressBar 
                label="Energiya" 
                value={gameState.energy} 
                max={100} 
                color="bg-amber-400" 
                icon={Zap} 
              />
              <ProgressBar 
                label="Stress" 
                value={gameState.stress} 
                max={100} 
                color="bg-rose-400" 
                icon={AlertTriangle} 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <StatCard label="Mablag'" value={`$${gameState.money}`} icon={Coins} color="bg-emerald-50" />
            <StatCard label="Kun" value={gameState.day} icon={Clock} color="bg-blue-50" />
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Brain size={16} /> Skill Daraxti
            </h3>
            <div className="space-y-4">
              {gameState.skills.map(skill => (
                <div key={skill.id} className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{skill.name}</span>
                    <span>LVL {skill.level}</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-500" 
                      style={{ width: `${(skill.level / skill.maxLevel) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Action Center */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Briefcase size={120} />
            </div>
            
            <h1 className="text-3xl font-black mb-2 tracking-tight">Ish Joyi</h1>
            <p className="text-zinc-500 mb-8 max-w-md">
              Bugun qanday qaror qabul qilasiz? Har bir harakat kelajagingizga ta'sir qiladi.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ActionButton 
                title="Ishlash" 
                desc={`Daromad: ~$${calculateIncome()}`}
                icon={Briefcase}
                onClick={handleWorkWithEvent}
                color="bg-indigo-600"
                disabled={gameState.energy < 20}
              />
              <ActionButton 
                title="O'qish" 
                desc="Skill oshirish (-$50)"
                icon={BookOpen}
                onClick={handleStudy}
                color="bg-emerald-600"
                disabled={gameState.money < 50 || gameState.energy < 15}
              />
              <ActionButton 
                title="Dam Olish" 
                desc="Energiya tiklash"
                icon={Coffee}
                onClick={handleRest}
                color="bg-amber-500"
              />
            </div>
          </div>

          {/* History / Feed */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100 flex-1">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4">Faoliyat Tarixi</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              {gameState.history.slice().reverse().map((entry, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-zinc-600 border-l-2 border-zinc-100 pl-4 py-1">
                  <div className="w-2 h-2 rounded-full bg-zinc-300" />
                  {entry}
                </div>
              ))}
            </div>
          </div>

          {/* Finish Game Button */}
          <div className="flex gap-4">
            <button 
              onClick={() => setShowShop(true)}
              className="flex-1 py-4 bg-white border-2 border-zinc-100 text-zinc-900 rounded-2xl font-bold hover:bg-zinc-50 transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag size={20} /> Do'kon
            </button>
            {gameState.day >= 30 && (
              <button 
                onClick={() => setView('result')}
                className="flex-1 py-4 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
              >
                Simulyatsiyani Yakunlash <ChevronRight size={20} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Shop Modal */}
      <AnimatePresence>
        {showShop && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowShop(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[32px] p-8 max-w-2xl w-full relative z-10 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-black tracking-tight">Do'kon</h2>
                <div className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl font-bold flex items-center gap-2">
                  <Coins size={18} /> ${gameState.money}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SHOP_ITEMS.map(item => (
                  <button
                    key={item.id}
                    onClick={() => buyItem(item)}
                    disabled={gameState.money < item.price}
                    className="p-6 rounded-2xl border-2 border-zinc-100 hover:border-indigo-500 transition-all text-left flex flex-col gap-3 group disabled:opacity-50 disabled:hover:border-zinc-100"
                  >
                    <div className="w-10 h-10 bg-zinc-50 rounded-xl flex items-center justify-center text-zinc-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{item.name}</h4>
                      <p className="text-xs text-zinc-500 font-medium mb-4">{item.desc}</p>
                      <div className="text-indigo-600 font-black">${item.price}</div>
                    </div>
                  </button>
                ))}
              </div>

              <button 
                onClick={() => setShowShop(false)}
                className="w-full mt-8 py-4 bg-zinc-100 text-zinc-600 rounded-xl font-bold hover:bg-zinc-200 transition-colors"
              >
                Yopish
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Event Modal */}
      <AnimatePresence>
        {activeEvent && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[40px] p-10 max-w-lg w-full relative z-10 shadow-2xl text-center"
            >
              <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <AlertTriangle size={40} />
              </div>
              <h2 className="text-3xl font-black mb-4 tracking-tight">{activeEvent.title}</h2>
              <p className="text-zinc-500 mb-10 text-lg font-medium leading-relaxed">{activeEvent.desc}</p>
              
              <div className="space-y-3">
                {activeEvent.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      opt.effect();
                      setActiveEvent(null);
                    }}
                    className="w-full py-4 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-zinc-800 transition-all"
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quiz Modal */}
      <AnimatePresence>
        {activeQuiz && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-lg"
            />
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[40px] p-10 max-w-2xl w-full relative z-10 shadow-2xl"
            >
              {!quizResult ? (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                      <Brain size={32} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black tracking-tight">Bilim Sinovi</h2>
                      <p className="text-sm text-zinc-500 font-bold uppercase tracking-widest">Skill: {gameState.skills[activeQuiz.skillIndex].name}</p>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-8 leading-relaxed text-zinc-800">
                    {activeQuiz.question.text}
                  </h3>

                  <div className="grid grid-cols-1 gap-4">
                    {activeQuiz.question.options.map((option, i) => (
                      <button
                        key={i}
                        onClick={() => handleQuizAnswer(i)}
                        className="w-full p-6 text-left bg-zinc-50 border-2 border-zinc-100 rounded-2xl font-bold hover:border-indigo-500 hover:bg-indigo-50 transition-all group"
                      >
                        <span className="inline-flex w-8 h-8 items-center justify-center bg-white border border-zinc-200 rounded-lg mr-4 group-hover:border-indigo-200 group-hover:text-indigo-600 transition-colors">
                          {String.fromCharCode(65 + i)}
                        </span>
                        {option}
                      </button>
                    ))}
                  </div>
                  
                  <p className="mt-8 text-center text-xs text-zinc-400 font-bold uppercase tracking-widest">
                    To'g'ri javob skill darajasini oshiradi
                  </p>
                </>
              ) : (
                <div className="text-center">
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 ${quizResult.isCorrect ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                    {quizResult.isCorrect ? <CheckCircle2 size={48} /> : <AlertTriangle size={48} />}
                  </div>
                  <h2 className={`text-4xl font-black mb-4 tracking-tight ${quizResult.isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {quizResult.isCorrect ? "To'g'ri!" : "Noto'g'ri!"}
                  </h2>
                  <p className="text-lg text-zinc-600 font-medium mb-10 leading-relaxed">
                    {quizResult.explanation}
                  </p>
                  <button
                    onClick={() => {
                      setActiveQuiz(null);
                      setQuizResult(null);
                    }}
                    className="w-full py-5 bg-zinc-900 text-white rounded-2xl font-black text-xl hover:bg-zinc-800 transition-all shadow-lg"
                  >
                    Davom Etish
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Helper Components ---

function ActionButton({ title, desc, icon: Icon, onClick, color, disabled }: any) {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`p-6 rounded-2xl text-left transition-all group relative overflow-hidden ${
        disabled ? 'bg-zinc-100 opacity-50 cursor-not-allowed' : 'bg-white border border-zinc-200 hover:border-transparent hover:shadow-xl'
      }`}
    >
      {!disabled && (
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity ${color}`} />
      )}
      <div className="relative z-10">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
          disabled ? 'bg-zinc-200 text-zinc-400' : `bg-zinc-100 text-zinc-600 group-hover:bg-white/20 group-hover:text-white`
        }`}>
          <Icon size={24} />
        </div>
        <h4 className={`font-bold text-lg transition-colors ${disabled ? 'text-zinc-400' : 'text-zinc-900 group-hover:text-white'}`}>{title}</h4>
        <p className={`text-xs font-medium transition-colors ${disabled ? 'text-zinc-300' : 'text-zinc-500 group-hover:text-white/80'}`}>{desc}</p>
      </div>
    </button>
  );
}

function CharacterCreator({ onComplete }: { onComplete: (char: Character) => void }) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');

  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[40px] p-12 max-w-lg w-full shadow-2xl"
      >
        <h1 className="text-4xl font-black mb-2 tracking-tight text-center">O'zingizni Yarating</h1>
        <p className="text-zinc-500 text-center mb-12">Simulyatsiyani boshlash uchun personajingizni sozlang.</p>
        
        <div className="space-y-8">
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Ismingiz</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masalan: Aziz"
              className="w-full px-6 py-4 bg-zinc-50 border-2 border-zinc-100 rounded-2xl focus:border-indigo-500 outline-none transition-all font-medium text-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Jinsingiz</label>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setGender('male')}
                className={`py-4 rounded-2xl font-bold border-2 transition-all ${gender === 'male' ? 'bg-indigo-50 border-indigo-500 text-indigo-600' : 'bg-white border-zinc-100 text-zinc-400'}`}
              >
                O'g'il bola 👦
              </button>
              <button 
                onClick={() => setGender('female')}
                className={`py-4 rounded-2xl font-bold border-2 transition-all ${gender === 'female' ? 'bg-rose-50 border-rose-500 text-rose-600' : 'bg-white border-zinc-100 text-zinc-400'}`}
              >
                Qiz bola 👧
              </button>
            </div>
          </div>

          <button 
            disabled={!name}
            onClick={() => onComplete({ name, gender, appearance: { skinColor: 'fair', hairStyle: 'short', clothing: 'casual' } })}
            className="w-full py-5 bg-zinc-900 text-white rounded-2xl font-black text-xl hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
          >
            Davom Etish
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function CareerSelector({ onSelect }: { onSelect: (c: CareerType) => void }) {
  return (
    <div className="min-h-screen bg-zinc-50 p-8 md:p-16">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="text-5xl font-black mb-4 tracking-tight">Kasb Tanlang</h1>
          <p className="text-xl text-zinc-500 font-medium">Qaysi yo'nalish sizga ko'proq yoqadi?</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.values(CAREERS).map((career) => (
            <motion.button
              key={career.type}
              whileHover={{ y: -8 }}
              onClick={() => onSelect(career.type)}
              className="bg-white p-8 rounded-[32px] text-left border border-zinc-100 shadow-sm hover:shadow-2xl transition-all group"
            >
              <div className="w-16 h-16 bg-zinc-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Briefcase size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-2">{career.type}</h3>
              <p className="text-zinc-500 mb-6 font-medium leading-relaxed">{career.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {career.skills.map(s => (
                  <span key={s} className="px-3 py-1 bg-zinc-100 text-zinc-500 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {s}
                  </span>
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

function FinalResult({ state, onRestart }: { state: GameState, onRestart: () => void }) {
  const avgSkill = state.skills.reduce((acc, s) => acc + s.level, 0) / state.skills.length;
  
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full text-center"
      >
        <div className="mb-8 inline-flex p-6 bg-emerald-50 text-emerald-600 rounded-full">
          <Star size={48} />
        </div>
        <h1 className="text-5xl font-black mb-4 tracking-tight">Simulyatsiya Yakunlandi!</h1>
        <p className="text-xl text-zinc-500 mb-12">Sizning 30 kunlik karyera yo'lingiz natijalari.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 text-left">
          <div className="bg-zinc-50 p-8 rounded-3xl">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">Moliyaviy Holat</h4>
            <p className="text-4xl font-black text-emerald-600 mb-2">${state.money}</p>
            <p className="text-sm text-zinc-500 font-medium">Jami to'plangan mablag'</p>
          </div>
          <div className="bg-zinc-50 p-8 rounded-3xl">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">Professional Daraja</h4>
            <p className="text-4xl font-black text-indigo-600 mb-2">{state.stage}</p>
            <p className="text-sm text-zinc-500 font-medium">O'rtacha skill: {avgSkill.toFixed(1)} / 10</p>
          </div>
        </div>

        <div className="bg-zinc-900 text-white p-10 rounded-[40px] mb-12 text-left">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <TrendingUp /> Xulosa va Tavsiyalar
          </h3>
          <div className="space-y-4 text-zinc-400 font-medium">
            <p>• Sizning eng kuchli tomoningiz: <span className="text-white">{state.skills.sort((a,b) => b.level - a.level)[0].name}</span></p>
            <p>• Moliyaviy xulq: <span className="text-white">{state.money > 2000 ? "Tejamkor va samarali" : "Xarajatlarga e'tiborliroq bo'lish kerak"}</span></p>
            <p>• Karyera mosligi: <span className="text-white">{avgSkill > 7 ? "Ushbu kasb siz uchun juda mos!" : "Boshqa yo'nalishlarni ham sinab ko'rishingiz mumkin."}</span></p>
          </div>
        </div>

        <button 
          onClick={onRestart}
          className="px-12 py-5 bg-zinc-900 text-white rounded-2xl font-black text-xl hover:bg-zinc-800 transition-all shadow-xl"
        >
          Qaytadan Boshlash
        </button>
      </motion.div>
    </div>
  );
}
