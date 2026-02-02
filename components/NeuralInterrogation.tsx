import React, { useState } from 'react';
import { MCQ } from '../types';
import { CheckCircle2, XCircle, AlertCircle, ArrowRight, ShieldAlert } from 'lucide-react';

interface NeuralInterrogationProps {
    questions: MCQ[];
    onComplete: () => void;
    onScoreUpdate?: (questionId: string, isCorrect: boolean) => void;
}

export const NeuralInterrogation: React.FC<NeuralInterrogationProps> = ({ questions, onComplete, onScoreUpdate }) => {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [score, setScore] = useState(0);

    const currentQuestion = questions[currentIdx];
    const isCorrect = selectedOption === currentQuestion.correctAnswerIndex;

    const handleSubmit = () => {
        setIsSubmitted(true);
        if (isCorrect) setScore(prev => prev + 1);
        if (onScoreUpdate && currentQuestion.id) {
            onScoreUpdate(currentQuestion.id, isCorrect);
        }
    };

    const handleNext = () => {
        if (currentIdx < questions.length - 1) {
            setCurrentIdx(prev => prev + 1);
            setSelectedOption(null);
            setIsSubmitted(false);
        } else {
            onComplete();
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                        <ShieldAlert className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Phase 4: Neural Interrogation</h4>
                        <p className="text-xs font-bold text-slate-900">Step {currentIdx + 1} of {questions.length}</p>
                    </div>
                </div>
                <div className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase">
                    Mastery: {Math.round((score / questions.length) * 100)}%
                </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-[2.5rem] p-10 space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                    <AlertCircle className="w-32 h-32" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 leading-tight relative z-10">
                    {currentQuestion.question}
                </h3>

                <div className="grid grid-cols-1 gap-4 relative z-10">
                    {currentQuestion.options.map((option, idx) => {
                        let stateStyle = "bg-white border-slate-200 hover:border-indigo-300";
                        if (isSubmitted) {
                            if (idx === currentQuestion.correctAnswerIndex) stateStyle = "bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500";
                            else if (idx === selectedOption) stateStyle = "bg-rose-50 border-rose-500 ring-1 ring-rose-500 opacity-60";
                            else stateStyle = "bg-white border-slate-100 opacity-40";
                        } else if (selectedOption === idx) {
                            stateStyle = "bg-indigo-50 border-indigo-500 ring-1 ring-indigo-500";
                        }

                        return (
                            <button
                                key={idx}
                                disabled={isSubmitted}
                                onClick={() => setSelectedOption(idx)}
                                className={`p-6 rounded-3xl border-2 text-left transition-all flex items-center justify-between group ${stateStyle}`}
                            >
                                <span className={`text-sm font-bold ${selectedOption === idx || (isSubmitted && idx === currentQuestion.correctAnswerIndex) ? 'text-slate-900' : 'text-slate-500'}`}>
                                    {option}
                                </span>
                                {isSubmitted && idx === currentQuestion.correctAnswerIndex && (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                                )}
                                {isSubmitted && idx === selectedOption && idx !== currentQuestion.correctAnswerIndex && (
                                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                                )}
                            </button>
                        );
                    })}
                </div>

                {isSubmitted && (
                    <div className="p-6 bg-slate-900 rounded-3xl space-y-3 animate-in fade-in zoom-in-95 duration-300">
                        <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Aura Intelligence Report</p>
                        <p className="text-xs text-indigo-100/80 leading-relaxed font-bold">
                            {currentQuestion.explanation}
                        </p>
                    </div>
                )}

                <div className="flex justify-end pt-4">
                    {!isSubmitted ? (
                        <button
                            disabled={selectedOption === null}
                            onClick={handleSubmit}
                            className="px-10 py-4 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-slate-900/20"
                        >
                            Analyze Selection
                        </button>
                    ) : (
                        <button
                            onClick={handleNext}
                            className="flex items-center gap-3 px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-indigo-600/20"
                        >
                            {currentIdx < questions.length - 1 ? "Next Interrogation" : "Conclude Neural Phase"} <ArrowRight className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
