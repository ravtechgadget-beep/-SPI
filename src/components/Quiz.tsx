import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, HelpCircle } from 'lucide-react';
import { Question } from '../types';

interface QuizProps {
  questions: Question[];
  onComplete?: (score: number) => void;
}

export const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = questions[currentIndex];

  const handleOptionSelect = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore(s => s + 1);
    }
    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setShowResults(true);
      onComplete?.(score + (selectedOption === currentQuestion.correctIndex ? 1 : 0));
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setShowResults(false);
  };

  if (showResults) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="flex flex-col items-center p-8 bg-white rounded-2xl border border-zinc-200 shadow-xl max-w-md w-full mx-auto">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${percentage >= 70 ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
          {percentage >= 70 ? <CheckCircle2 className="w-10 h-10" /> : <HelpCircle className="w-10 h-10" />}
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 mb-2">Quiz Complete!</h2>
        <p className="text-zinc-500 mb-8 text-center">You scored {score} out of {questions.length} ({percentage}%)</p>
        
        <div className="w-full bg-zinc-100 h-3 rounded-full overflow-hidden mb-8">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            className={`h-full ${percentage >= 70 ? 'bg-emerald-500' : 'bg-rose-500'}`}
          />
        </div>

        <button 
          onClick={resetQuiz}
          className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
        >
          <RotateCcw className="w-5 h-5" />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-500 mb-1">Question {currentIndex + 1} of {questions.length}</span>
          <div className="flex gap-1">
            {questions.map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-8 bg-indigo-500' : i < currentIndex ? 'w-4 bg-emerald-400' : 'w-4 bg-zinc-200'}`} 
              />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm"
        >
          <h3 className="text-xl font-bold text-zinc-900 mb-8 leading-tight">{currentQuestion.question}</h3>
          
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isCorrect = index === currentQuestion.correctIndex;
              const isSelected = index === selectedOption;
              
              let stateClasses = "border-zinc-200 hover:border-indigo-300 hover:bg-indigo-50/30";
              if (isSubmitted) {
                if (isCorrect) stateClasses = "border-emerald-500 bg-emerald-50 text-emerald-700";
                else if (isSelected) stateClasses = "border-rose-500 bg-rose-50 text-rose-700";
                else stateClasses = "border-zinc-100 opacity-50";
              } else if (isSelected) {
                stateClasses = "border-indigo-500 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-500/20";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleOptionSelect(index)}
                  disabled={isSubmitted}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between group ${stateClasses}`}
                >
                  <span className="font-medium">{option}</span>
                  {isSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                  {isSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-500" />}
                </button>
              );
            })}
          </div>

          {isSubmitted && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-4 bg-zinc-50 rounded-xl border border-zinc-100"
            >
              <p className="text-sm text-zinc-600 leading-relaxed">
                <span className="font-bold text-zinc-900 uppercase text-[10px] tracking-widest block mb-1">Explanation</span>
                {currentQuestion.explanation}
              </p>
            </motion.div>
          )}

          <div className="mt-8 flex justify-end">
            {!isSubmitted ? (
              <button
                onClick={handleSubmit}
                disabled={selectedOption === null}
                className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-zinc-900 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-800 transition-colors"
              >
                {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
