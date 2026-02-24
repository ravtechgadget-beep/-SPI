/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronRight, 
  Activity, 
  Zap, 
  Target, 
  Shield, 
  Settings, 
  BarChart3, 
  Layers, 
  Search,
  Menu,
  X,
  CheckCircle2
} from 'lucide-react';
import { courseContent } from './data/courseContent';
import { quizData } from './data/quizData';
import { VisualFactory } from './components/Visuals';
import { Quiz } from './components/Quiz';
import { Module, Topic } from './types';

export default function App() {
  const [view, setView] = useState<'dashboard' | 'study'>('dashboard');
  const [studySubView, setStudySubView] = useState<'learn' | 'quiz'>('learn');
  const [selectedModuleId, setSelectedModuleId] = useState(courseContent[0].id);
  const [selectedTopicId, setSelectedTopicId] = useState(courseContent[0].topics[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());
  const [quizScores, setQuizScores] = useState<Record<string, number>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const selectedModule = useMemo(() => 
    courseContent.find(m => m.id === selectedModuleId) || courseContent[0],
    [selectedModuleId]
  );

  const selectedTopic = useMemo(() => 
    selectedModule.topics.find(t => t.id === selectedTopicId) || selectedModule.topics[0],
    [selectedModule, selectedTopicId]
  );

  const toggleTopicCompletion = (id: string) => {
    setCompletedTopics(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const totalTopics = courseContent.reduce((acc, m) => acc + m.topics.length, 0);
  const progress = (completedTopics.size / totalTopics) * 100;

  const nextMilestone = useMemo(() => {
    const incompleteModule = courseContent.find(m => 
      m.topics.some(t => !completedTopics.has(t.id))
    );
    if (!incompleteModule) return null;
    const remainingCount = incompleteModule.topics.filter(t => !completedTopics.has(t.id)).length;
    return {
      module: incompleteModule,
      remaining: remainingCount
    };
  }, [completedTopics]);

  const moduleProgress = useMemo(() => {
    return courseContent.map(m => {
      const completedInModule = m.topics.filter(t => completedTopics.has(t.id)).length;
      return {
        id: m.id,
        title: m.title,
        progress: (completedInModule / m.topics.length) * 100,
        total: m.topics.length,
        completed: completedInModule
      };
    });
  }, [completedTopics]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-zinc-950 text-white border-b border-white/10">
        <div className="flex items-center gap-2">
          <Activity className="w-6 h-6 text-indigo-400" />
          <span className="font-serif italic font-bold text-xl tracking-tight">SPI Master</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <AnimatePresence mode="wait">
          {isSidebarOpen && (
            <motion.aside 
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className="fixed lg:relative z-40 w-80 h-full bg-zinc-950 text-zinc-400 border-r border-white/5 overflow-y-auto"
            >
              <div className="p-6 border-b border-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-6 h-6 text-indigo-500" />
                  <span className="font-serif italic font-bold text-2xl tracking-tight text-white">SPI Master</span>
                </div>
                
                <button 
                  onClick={() => setView('dashboard')}
                  className={`w-full mt-4 flex items-center gap-3 p-3 rounded-sm transition-all ${
                    view === 'dashboard' ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.3)]' : 'hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span className="font-bold uppercase tracking-widest text-[10px]">Student Dashboard</span>
                </button>
              </div>

              <nav className="p-2">
                <div className="px-4 mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600" />
                    <input 
                      type="text"
                      placeholder="Search topics..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-[10px] text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 transition-all"
                    />
                  </div>
                </div>

                <div className="px-4 py-4 text-[10px] uppercase tracking-widest font-bold text-zinc-600">Course Content</div>
                {courseContent.filter(m => 
                  m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                  m.topics.some(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()))
                ).map((module, idx) => {
                  const colors = ['border-indigo-500', 'border-emerald-500', 'border-rose-500', 'border-amber-500', 'border-sky-500', 'border-violet-500'];
                  const borderColor = colors[idx % colors.length];
                  const isActive = view === 'study' && selectedModuleId === module.id;
                  
                  return (
                    <div key={module.id} className="mb-1">
                      <button
                        onClick={() => {
                          setView('study');
                          setSelectedModuleId(module.id);
                          setSelectedTopicId(module.topics[0].id);
                        }}
                        className={`w-full text-left p-3 flex items-center justify-between group transition-all rounded-sm border-l-2 ${
                          isActive ? `bg-white/5 text-white ${borderColor}` : `hover:bg-white/5 hover:text-zinc-200 border-transparent`
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className={`text-[9px] uppercase tracking-widest font-bold mb-0.5 ${isActive ? 'text-indigo-400' : 'text-zinc-600'}`}>
                            {module.id.replace('module-', 'Module ')}
                          </span>
                          <span className="font-serif italic text-sm font-medium leading-tight">
                            {module.title.split(': ')[1]}
                          </span>
                        </div>
                        <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'rotate-90 text-indigo-400' : 'opacity-20'}`} />
                      </button>

                      {isActive && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          className="ml-4 border-l border-white/10 mt-1"
                        >
                          {module.topics.map((topic) => (
                            <button
                              key={topic.id}
                              onClick={() => setSelectedTopicId(topic.id)}
                              className={`w-full text-left py-2 px-4 text-xs font-mono flex items-center gap-2 transition-all ${
                                selectedTopicId === topic.id ? 'text-white font-bold' : 'text-zinc-500 hover:text-zinc-300'
                              }`}
                            >
                              <div className={`w-1.5 h-1.5 rounded-full transition-all ${completedTopics.has(topic.id) ? 'bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]' : 'bg-transparent border border-zinc-700'}`} />
                              {topic.title.split(': ')[1]}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-zinc-50 relative">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#141414 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          
          {view === 'dashboard' ? (
            <div className="max-w-6xl mx-auto p-6 lg:p-12 relative">
              <header className="mb-12 border-b border-zinc-200 pb-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase tracking-widest rounded">Academic Year 2026</span>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Student ID: SPI-8829</span>
                </div>
                <h1 className="font-serif italic text-5xl lg:text-7xl font-bold leading-none mb-4 text-zinc-900">
                  Student Dashboard
                </h1>
                <p className="text-xl text-zinc-500 max-w-2xl leading-relaxed">
                  Track your progress, review key metrics, and continue your journey to mastering ultrasound physics.
                </p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="p-8 bg-zinc-950 text-white rounded-xl shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-indigo-500/20 transition-all" />
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">Overall Completion</div>
                    <div className="px-2 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded text-[8px] font-bold uppercase tracking-widest text-indigo-400">
                      {progress >= 100 ? 'Master' : progress >= 70 ? 'Expert' : progress >= 30 ? 'Adept' : 'Novice'}
                    </div>
                  </div>
                  <div className="text-6xl font-serif italic mb-4 text-white">{progress.toFixed(0)}%</div>
                  <div className="h-2 bg-white/10 w-full rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="mt-6 font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                    {completedTopics.size} of {totalTopics} topics mastered
                  </div>
                </div>

                <div className="p-8 bg-white border border-zinc-200 rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-4">Study Streak</div>
                    <div className="text-6xl font-serif italic mb-2 text-zinc-900 flex items-baseline gap-2">
                      12 <Zap className="w-8 h-8 text-amber-500 fill-amber-500" />
                    </div>
                    <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Days in a row</div>
                  </div>
                  <div className="mt-6 flex gap-1.5">
                    {[1,1,1,1,1,1,1].map((_, i) => (
                      <div key={i} className={`flex-1 h-1.5 rounded-full ${i < 5 ? 'bg-amber-500' : 'bg-zinc-100'}`} />
                    ))}
                  </div>
                </div>

                <div className="p-8 bg-white border border-zinc-200 rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-4">Next Milestone</div>
                    {nextMilestone ? (
                      <>
                        <div className="text-xl font-serif italic mb-2 text-zinc-900">{nextMilestone.module.title.split(': ')[0]}: {nextMilestone.module.title.split(': ')[1]}</div>
                        <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">{nextMilestone.remaining} topics remaining</div>
                        <button 
                          onClick={() => {
                            setView('study');
                            setSelectedModuleId(nextMilestone.module.id);
                            const firstIncompleteTopic = nextMilestone.module.topics.find(t => !completedTopics.has(t.id));
                            if (firstIncompleteTopic) setSelectedTopicId(firstIncompleteTopic.id);
                          }}
                          className="mt-6 w-full py-3 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-[0.98]"
                        >
                          Continue Learning
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="text-xl font-serif italic mb-2 text-zinc-900">All Modules Mastered!</div>
                        <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">You are ready for the SPI exam.</div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                <section>
                  <div className="flex items-center gap-2 mb-8">
                    <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                      <Layers className="w-4 h-4 text-indigo-600" />
                    </div>
                    <h2 className="font-serif italic text-2xl font-bold text-zinc-900">Module Breakdown</h2>
                  </div>
                  <div className="space-y-4">
                    {moduleProgress.map((m, idx) => {
                      const colors = ['bg-indigo-500', 'bg-emerald-500', 'bg-rose-500', 'bg-amber-500', 'bg-sky-500', 'bg-violet-500'];
                      const barColor = colors[idx % colors.length];
                      const lightColor = barColor.replace('bg-', 'bg-').replace('500', '100');
                      const textColor = barColor.replace('bg-', 'text-');
                      
                      return (
                        <div key={m.id} className="p-5 bg-white border border-zinc-200 rounded-xl hover:border-indigo-300 transition-all group">
                          <div className="flex justify-between items-end mb-3">
                            <div className="flex flex-col">
                              <span className={`text-[9px] uppercase tracking-widest font-bold ${textColor}`}>{m.id.replace('module-', 'Module ')}</span>
                              <span className="font-serif italic font-medium text-zinc-800">{m.title.split(': ')[1]}</span>
                            </div>
                            <span className="font-mono text-xs font-bold text-zinc-400">{m.progress.toFixed(0)}%</span>
                          </div>
                          <div className={`h-1.5 ${lightColor} w-full rounded-full overflow-hidden`}>
                            <motion.div 
                              className={`h-full ${barColor} rounded-full`} 
                              initial={{ width: 0 }}
                              animate={{ width: `${m.progress}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <div className="space-y-12">
                  <section>
                    <div className="flex items-center gap-2 mb-8">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                        <Activity className="w-4 h-4 text-emerald-600" />
                      </div>
                      <h2 className="font-serif italic text-2xl font-bold text-zinc-900">Recent Activity</h2>
                    </div>
                    <div className="space-y-4 bg-white p-6 rounded-xl border border-zinc-200">
                      {[
                        { date: 'Today', action: 'Completed', topic: 'Doppler Principle', color: 'text-emerald-500 bg-emerald-50' },
                        { date: 'Yesterday', action: 'Reviewed', topic: 'Transducer Anatomy', color: 'text-indigo-500 bg-indigo-50' },
                        { date: '2 days ago', action: 'Completed', topic: 'Wave Parameters', color: 'text-emerald-500 bg-emerald-50' },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between py-4 border-b border-zinc-100 last:border-0">
                          <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-300">{item.date}</span>
                            <span className="font-mono text-sm text-zinc-700">{item.topic}</span>
                          </div>
                          <span className={`text-[9px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${item.color}`}>
                            {item.action}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="flex items-center gap-2 mb-8">
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                        <BarChart3 className="w-4 h-4 text-indigo-600" />
                      </div>
                      <h2 className="font-serif italic text-2xl font-bold text-zinc-900">Quiz Performance</h2>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {courseContent.map(module => {
                        const score = quizScores[module.id];
                        const total = quizData[module.id]?.length || 0;
                        if (total === 0) return null;
                        const percentage = Math.round((score / total) * 100) || 0;
                        
                        return (
                          <div key={module.id} className="p-4 bg-white border border-zinc-100 rounded-xl shadow-sm">
                            <div className="text-[9px] uppercase tracking-widest font-bold text-zinc-400 mb-2">{module.title.split(': ')[0]}</div>
                            <div className="flex items-end justify-between mb-2">
                              <div className="text-xl font-bold text-zinc-900">{score || 0}/{total}</div>
                              <div className={`text-[10px] font-bold ${percentage >= 70 ? 'text-emerald-500' : 'text-zinc-400'}`}>{percentage}%</div>
                            </div>
                            <div className="w-full bg-zinc-100 h-1 rounded-full overflow-hidden">
                              <div className={`h-full ${percentage >= 70 ? 'bg-emerald-500' : 'bg-indigo-500'}`} style={{ width: `${percentage}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-6xl mx-auto p-6 lg:p-12 relative">
              <header className="mb-12 border-b border-zinc-200 pb-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-2 py-1 bg-zinc-900 text-white text-[10px] font-mono uppercase tracking-widest rounded">
                    {selectedModule.id.replace('-', ' ')}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                    Topic {selectedTopic.id}
                  </span>
                </div>
                <h1 className="font-serif italic text-5xl lg:text-7xl font-bold leading-none mb-4 text-zinc-900">
                  {selectedTopic.title.split(': ')[1]}
                </h1>
                <div className="flex items-center gap-6 mt-8">
                  <button 
                    onClick={() => setStudySubView('learn')}
                    className={`pb-2 text-xs font-bold uppercase tracking-widest transition-all relative ${studySubView === 'learn' ? 'text-indigo-600' : 'text-zinc-400 hover:text-zinc-600'}`}
                  >
                    Learn
                    {studySubView === 'learn' && <motion.div layoutId="subview-tab" className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600" />}
                  </button>
                  {quizData[selectedModule.id] && (
                    <button 
                      onClick={() => setStudySubView('quiz')}
                      className={`pb-2 text-xs font-bold uppercase tracking-widest transition-all relative ${studySubView === 'quiz' ? 'text-indigo-600' : 'text-zinc-400 hover:text-zinc-600'}`}
                    >
                      Module Quiz
                      {studySubView === 'quiz' && <motion.div layoutId="subview-tab" className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600" />}
                    </button>
                  )}
                </div>
              </header>

              <AnimatePresence mode="wait">
                {studySubView === 'learn' ? (
                  <motion.div 
                    key="learn"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid lg:grid-cols-2 gap-16 items-start"
                  >
                    {/* Content Section */}
                    <section className="space-y-10">
                      <div className="prose prose-zinc max-w-none">
                        <div className="flex items-center gap-2 mb-8">
                          <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                            <BookOpen className="w-4 h-4 text-indigo-600" />
                          </div>
                          <h2 className="font-serif italic text-2xl font-bold text-zinc-900">Core Principles</h2>
                        </div>
                        <p className="text-lg leading-relaxed mb-8 text-zinc-600">
                          {selectedTopic.content}
                        </p>
                        
                        <div className="bg-white p-8 border border-zinc-200 rounded-2xl shadow-sm relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
                          <h3 className="text-[10px] uppercase tracking-widest font-bold mb-6 text-zinc-400">Key Takeaways</h3>
                          <ul className="space-y-4 font-mono text-sm">
                            {(selectedTopic.takeaways || [
                              'Understand the fundamental relationship between parameters.',
                              'Observe how changes in settings affect the physics of the beam.',
                              'Apply the 13µs rule for depth calculations.'
                            ]).map((takeaway, i) => (
                              <li key={i} className="flex gap-4 items-start">
                                <span className="text-indigo-500 font-bold">{(i + 1).toString().padStart(2, '0')}</span>
                                <span className="text-zinc-600 leading-relaxed">{takeaway}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <button 
                        onClick={() => toggleTopicCompletion(selectedTopic.id)}
                        className={`flex items-center justify-center gap-3 w-full py-5 rounded-xl border-2 transition-all font-bold uppercase tracking-widest text-xs ${
                          completedTopics.has(selectedTopic.id) 
                          ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-100' 
                          : 'bg-white text-zinc-900 border-zinc-200 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50'
                        }`}
                      >
                        <CheckCircle2 className={`w-5 h-5 ${completedTopics.has(selectedTopic.id) ? 'text-white' : 'text-zinc-300'}`} />
                        <span>
                          {completedTopics.has(selectedTopic.id) ? 'Topic Mastered' : 'Mark as Mastered'}
                        </span>
                      </button>
                    </section>

                    {/* Visual Section */}
                    <section className="sticky top-12">
                      <div className="flex items-center gap-2 mb-8">
                        <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                          <Zap className="w-4 h-4 text-amber-600" />
                        </div>
                        <h2 className="font-serif italic text-2xl font-bold text-zinc-900">Interactive Simulation</h2>
                      </div>
                      
                      <div className="relative group">
                        <div className="absolute -inset-4 bg-indigo-500/5 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
                        <div className="relative bg-white p-2 rounded-2xl shadow-xl border border-zinc-200">
                          <VisualFactory id={selectedTopic.visualId} />
                        </div>
                      </div>

                      <div className="mt-10 p-8 bg-zinc-950 text-white rounded-2xl shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                          <Shield className="w-16 h-16" />
                        </div>
                        <h3 className="text-[10px] uppercase tracking-widest font-bold mb-4 text-zinc-500">Exam Tip</h3>
                        <p className="font-serif italic text-base leading-relaxed text-zinc-300">
                          "{selectedTopic.examTip || 'On the SPI exam, remember that frequency and period are reciprocals. If you double the frequency, you halve the period. This relationship is fundamental to understanding resolution.'}"
                        </p>
                      </div>
                    </section>
                  </motion.div>
                ) : (
                  <motion.div
                    key="quiz"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="py-12"
                  >
                    <Quiz 
                      questions={quizData[selectedModule.id] || []} 
                      onComplete={(score) => {
                        setQuizScores(prev => ({
                          ...prev,
                          [selectedModule.id]: Math.max(prev[selectedModule.id] || 0, score)
                        }));
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Footer Navigation */}
          <footer className="mt-24 pt-12 border-t border-zinc-200 flex justify-between items-center px-6 lg:px-12 pb-12 bg-white">
            <div className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">
              SPI Master v1.2 // Physics & Instrumentation // Sonography Academy
            </div>
            <div className="flex gap-4">
              <button className="p-2.5 rounded-lg hover:bg-zinc-100 transition-colors text-zinc-400 hover:text-zinc-600">
                <Settings className="w-4 h-4" />
              </button>
              <button className="p-2.5 rounded-lg hover:bg-zinc-100 transition-colors text-zinc-400 hover:text-zinc-600">
                <Shield className="w-4 h-4" />
              </button>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
