
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { CharacterAvatar } from './components/CharacterAvatar';
import { QUESTION_BANK, LEVELS, NPCS } from './constants';
import { UserStats, Question, NPC } from './types';

const App: React.FC = () => {
  // --- Game State ---
  const [playerName, setPlayerName] = useState<string>('');
  const [isStarted, setIsStarted] = useState(false);
  const [currentLevelId, setCurrentLevelId] = useState(1);
  const [stats, setStats] = useState<UserStats>({
    xp: 0,
    level: 1,
    relics: [],
    streak: 0,
    highScore: 0,
    lastPlayed: new Date().toISOString(),
    mistakes: {}
  });
  
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [feedback, setFeedback] = useState<{ msg: string; type: 'success' | 'error' | 'none' }>({ msg: '', type: 'none' });
  const [interference, setInterference] = useState(false);
  const [showTeacher, setShowTeacher] = useState(false);
  const [isProjectorMode, setIsProjectorMode] = useState(false);
  const [fixInput, setFixInput] = useState('');
  
  // NPC Logic
  const currentLevel = LEVELS.find(l => l.id === currentLevelId) || LEVELS[0];
  const activeNPC = useMemo(() => {
    if (currentLevelId === 1) return NPCS.navigator;
    if (currentLevelId === 2) return NPCS.security;
    if (currentLevelId === 3) return NPCS.timekeeper;
    if (currentLevelId === 4) return NPCS.engineer;
    return NPCS.archivist;
  }, [currentLevelId]);

  // Load persistence
  useEffect(() => {
    const saved = localStorage.getItem('gb_my_ranger');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setStats(parsed);
        setPlayerName(parsed.playerName || '');
      } catch (e) {
        console.error("Failed to load save data.");
      }
    }
  }, []);

  const saveStats = (newStats: UserStats) => {
    setStats(newStats);
    localStorage.setItem('gb_my_ranger', JSON.stringify({ ...newStats, playerName }));
  };

  const startMission = () => {
    if (!playerName.trim()) return;
    setIsStarted(true);
    pickNextQuestion();
  };

  const pickNextQuestion = useCallback(() => {
    const filtered = QUESTION_BANK.filter(q => {
        if (currentLevelId === 5) return q.type === 'BOSS';
        if (currentLevelId === 1) return q.topic === 'articles';
        if (currentLevelId === 2) return q.topic === 'sva';
        if (currentLevelId === 3) return q.topic === 'tenses';
        if (currentLevelId === 4) return q.topic === 'modifiers' || q.topic === 'connectors';
        return true;
    });
    const rand = filtered[Math.floor(Math.random() * filtered.length)];
    setCurrentQuestion(rand);
    setFeedback({ msg: '', type: 'none' });
    setInterference(false);
    setFixInput('');
  }, [currentLevelId]);

  const handleAnswer = (userAns: string) => {
    if (!currentQuestion) return;
    
    const isCorrect = userAns.toLowerCase().trim() === currentQuestion.answer.toLowerCase().trim();
    
    if (isCorrect) {
      setFeedback({ msg: `Correct! ${currentQuestion.ruleCard}`, type: 'success' });
      setInterference(false);
      const newXP = stats.xp + (currentQuestion.type === 'BOSS' ? 50 : 20);
      const newStreak = stats.streak + 1;
      
      let nextLevel = stats.level;
      const reachedNext = LEVELS.find(l => l.id === stats.level + 1);
      if (reachedNext && newXP >= reachedNext.requiredXP) {
          nextLevel++;
          setCurrentLevelId(nextLevel);
      }

      saveStats({
        ...stats,
        xp: newXP,
        level: nextLevel,
        streak: newStreak,
        highScore: Math.max(stats.highScore, newXP)
      });
      
      setTimeout(pickNextQuestion, 2500);
    } else {
      setFeedback({ msg: `Wait! ${activeNPC.fail}`, type: 'error' });
      setInterference(true);
      const newMistakes = { ...stats.mistakes };
      newMistakes[currentQuestion.topic] = (newMistakes[currentQuestion.topic] || 0) + 1;
      
      saveStats({
        ...stats,
        streak: 0,
        mistakes: newMistakes
      });
    }
  };

  const resetGame = () => {
    if (confirm("Reset all progress?")) {
      localStorage.removeItem('gb_my_ranger');
      window.location.reload();
    }
  };

  const toggleProjector = () => {
    setIsProjectorMode(!isProjectorMode);
  };

  return (
    <div className={`flex flex-col gap-6 w-full max-w-5xl mx-auto p-4 transition-all ${isProjectorMode ? 'projector' : ''}`}>
      {/* Top Bar */}
      <header className="flex flex-wrap items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-xl flex items-center justify-center font-black text-lg">GB</div>
          <div>
            <h1 className="text-lg font-bold leading-none">Grammar Buddy MY</h1>
            <p className="text-xs text-[#b9c3ff]">Quest for the Relics — Form 1-3 ESL</p>
          </div>
        </div>
        
        <div className="flex gap-3 mt-2 sm:mt-0">
          {!isProjectorMode && (
             <div className="hidden sm:flex items-center px-4 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold gap-2">
                <span className="text-orange-400">🔥 Streak:</span> {stats.streak}
             </div>
          )}
          <button onClick={toggleProjector} className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all">
            {isProjectorMode ? '📽️ Normal Mode' : '📽️ Projector'}
          </button>
          <button onClick={() => setShowTeacher(!showTeacher)} className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all">
            🧑‍🏫 Teacher
          </button>
          <button onClick={resetGame} className="px-3 py-2 text-white/40 hover:text-white transition-all text-sm">↻ Reset</button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Main Mission Panel */}
        <main className="lg:col-span-8 space-y-4">
          <section className="bg-white/5 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="p-4 bg-black/20 border-b border-white/10 flex justify-between items-center">
                <div>
                    <h2 className="text-sm font-bold tracking-wider uppercase text-[#7cf2d3]">Current Mission</h2>
                    <p className="text-xs text-[#b9c3ff]">{currentLevel.name}: {currentLevel.description}</p>
                </div>
                <div className="flex gap-2">
                    <span className="px-2 py-1 bg-white/10 rounded-lg text-[10px] font-bold">LEVEL {currentLevelId}</span>
                </div>
            </div>

            <div className="p-6 min-h-[350px] relative flex flex-col justify-center">
               {!isStarted ? (
                 <div className="max-w-md mx-auto space-y-6 text-center">
                    <div className="p-4 bg-blue-500/10 border border-blue-400/20 rounded-2xl">
                        <p className="text-sm italic">"Ranger, we need your help. The Grammar Saboteur is causing glitches in our galactic logs. Are you ready?"</p>
                    </div>
                    <div className="space-y-2 text-left">
                        <label className="text-xs text-[#b9c3ff] ml-1">Ranger ID Name</label>
                        <input 
                          type="text" 
                          placeholder="Enter your name..." 
                          value={playerName}
                          onChange={(e) => setPlayerName(e.target.value)}
                          className="w-full bg-black/40 border border-white/10 rounded-xl p-3 focus:border-emerald-400 outline-none transition-all"
                        />
                    </div>
                    <button 
                      onClick={startMission}
                      disabled={!playerName.trim()}
                      className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-lg rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-50"
                    >
                        START MISSION
                    </button>
                 </div>
               ) : (
                 <div className="space-y-8">
                    {interference && (
                        <div className="absolute inset-0 bg-red-600/10 pointer-events-none flex items-center justify-center animate-pulse z-10">
                            <span className="text-red-400 font-black text-4xl tracking-widest opacity-30 select-none">⚠ SIGNAL INTERFERENCE ⚠</span>
                        </div>
                    )}
                    
                    <div className="text-center space-y-4 relative z-20">
                        <h3 className="text-xl md:text-2xl font-bold leading-relaxed">{currentQuestion?.prompt}</h3>
                        
                        {currentQuestion?.type === 'MCQ' || currentQuestion?.type === 'BOSS' ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
                                {currentQuestion.options?.map((opt, idx) => (
                                    <button 
                                      key={idx}
                                      onClick={() => handleAnswer(opt)}
                                      className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-left hover:border-emerald-400/50 transition-all font-medium"
                                    >
                                        <span className="text-emerald-400 mr-2 opacity-50">{idx + 1}.</span> {opt}
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4 mt-8 max-w-lg mx-auto">
                                <input 
                                  type="text"
                                  placeholder="Type the correct sentence..."
                                  value={fixInput}
                                  onChange={(e) => setFixInput(e.target.value)}
                                  onKeyDown={(e) => e.key === 'Enter' && handleAnswer(fixInput)}
                                  className="w-full bg-black/40 border border-white/10 rounded-xl p-4 focus:border-emerald-400 outline-none text-lg"
                                />
                                <button 
                                  onClick={() => handleAnswer(fixInput)}
                                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold shadow-lg transition-all"
                                >
                                    SUBMIT CALIBRATION
                                </button>
                            </div>
                        )}
                    </div>
                 </div>
               )}
            </div>

            {/* NPC HUD */}
            <div className="mt-auto p-4 border-t border-white/10 bg-black/40 flex gap-4 items-start">
                <CharacterAvatar color={activeNPC.color} />
                <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-baseline">
                        <span className="font-black text-[#7cf2d3] text-sm uppercase">{activeNPC.name}</span>
                        <span className="text-[10px] text-white/40 tracking-widest uppercase">{activeNPC.role}</span>
                    </div>
                    <p className={`text-sm leading-relaxed transition-all ${feedback.type === 'error' ? 'text-orange-300' : 'text-[#f3f6ff]'}`}>
                        {feedback.msg || (isStarted ? activeNPC.greet : "Welcome aboard, Ranger. Let's find those relics—one clean sentence at a time.")}
                    </p>
                    {interference && currentQuestion && (
                        <div className="mt-2 text-xs bg-red-400/10 text-red-300 p-2 rounded border border-red-400/20 italic">
                            💡 Tip: {currentQuestion.hint}
                        </div>
                    )}
                </div>
            </div>
          </section>
        </main>

        {/* Sidebar Panel */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-6">
            <h2 className="text-sm font-bold tracking-wider uppercase text-[#b9c3ff] border-b border-white/10 pb-2">Ranger Profile</h2>
            
            <div className="space-y-4">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl shadow-inner">
                        🚀
                    </div>
                    <div className="flex-1">
                        {!isProjectorMode && <p className="text-lg font-black truncate">{playerName || 'Cadet Ranger'}</p>}
                        <div className="flex justify-between items-center text-xs mt-1">
                            <span className="text-[#b9c3ff]">XP: {stats.xp}</span>
                            <span className="text-emerald-400 font-bold">RANK: {stats.level}</span>
                        </div>
                        <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
                            <div 
                              className="bg-emerald-400 h-full transition-all duration-500" 
                              style={{ width: `${(stats.xp % 100)}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-5 gap-2 pt-4">
                    {LEVELS.map((l, i) => (
                        <div 
                          key={i} 
                          className={`aspect-square flex items-center justify-center rounded-xl text-xl border-2 ${stats.level > i ? 'bg-emerald-400/20 border-emerald-400 text-emerald-300' : 'bg-white/5 border-white/5 text-white/10 opacity-50'}`}
                          title={l.relic}
                        >
                            {l.relicImage}
                        </div>
                    ))}
                </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-2xl p-4">
              <h3 className="text-xs font-bold text-indigo-300 uppercase mb-3">Recent Progress Log</h3>
              <div className="space-y-2">
                  <div className="flex justify-between text-xs p-2 bg-white/5 rounded-lg border border-white/5">
                      <span className="text-white/60">Best Streak</span>
                      <span className="font-bold text-orange-400">{stats.highScore > 0 ? 'Legendary' : 'Starting out'}</span>
                  </div>
                  <div className="flex justify-between text-xs p-2 bg-white/5 rounded-lg border border-white/5">
                      <span className="text-white/60">Correct Answers</span>
                      <span className="font-bold text-emerald-400">{(stats.xp / 20).toFixed(0)}</span>
                  </div>
              </div>
          </div>
        </aside>
      </div>

      {/* Teacher Mode Modal */}
      {showTeacher && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <div className="bg-[#121a33] border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl">
                <div className="p-4 bg-white/5 border-b border-white/10 flex justify-between items-center">
                    <h2 className="font-bold">🧑‍🏫 Instructor Dashboard</h2>
                    <button onClick={() => setShowTeacher(false)} className="text-white/50 hover:text-white">✕ Close</button>
                </div>
                <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
                    {!isProjectorMode && <p className="text-xs text-emerald-400 bg-emerald-400/10 p-2 rounded mb-4">Note: Default password is 'teach123' (Optional for demo)</p>}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-[#b9c3ff] uppercase tracking-widest">Crew Log (Analytics)</h3>
                            <div className="space-y-2">
                                {Object.entries(stats.mistakes).length > 0 ? Object.entries(stats.mistakes).map(([topic, count], i) => (
                                    <div key={i} className="flex justify-between text-xs p-3 bg-white/5 rounded-xl border border-white/5">
                                        <span className="capitalize">{topic} Struggles</span>
                                        <span className="text-red-400 font-bold">{count} errors</span>
                                    </div>
                                )) : <p className="text-xs text-white/40 italic">No errors logged yet. Excellent performance!</p>}
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-[#b9c3ff] uppercase tracking-widest">Mini-Lesson Focus</h3>
                            <div className="p-4 bg-blue-500/10 border border-blue-400/20 rounded-xl text-xs space-y-2">
                                <p className="font-bold text-blue-300">Target Weakness:</p>
                                <p>{Object.keys(stats.mistakes).length > 0 ? "Identify common pitfalls in " + Object.keys(stats.mistakes).join(", ") : "Focus on maintaining high streaks and precision."}</p>
                                <hr className="border-white/10 my-2" />
                                <button onClick={() => window.print()} className="w-full py-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition-all font-bold">Print Performance Report</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default App;
