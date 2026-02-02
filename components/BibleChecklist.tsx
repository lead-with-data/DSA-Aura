
import React from 'react';
import { BIBLE_CHECKLIST } from '../constants';
import { Check, ShieldCheck } from 'lucide-react';

interface BibleChecklistProps {
  completedItems: string[];
  onToggleItem: (item: string) => void;
}

export const BibleChecklist: React.FC<BibleChecklistProps> = ({ completedItems, onToggleItem }) => {
  const progress = (completedItems.length / BIBLE_CHECKLIST.length) * 100;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-amber-500" />
          The Pattern Bible
        </h2>
        <span className="text-xs font-mono text-amber-500">
          {completedItems.length} / {BIBLE_CHECKLIST.length} Mastered
        </span>
      </div>

      <div className="w-full bg-zinc-800 h-1 rounded-full mb-6">
        <div 
          className="bg-amber-500 h-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
        {BIBLE_CHECKLIST.map((item) => {
          const isDone = completedItems.includes(item);
          return (
            <button
              key={item}
              onClick={() => onToggleItem(item)}
              className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all ${
                isDone 
                  ? 'bg-zinc-800/50 text-zinc-400' 
                  : 'bg-zinc-950 hover:bg-zinc-800 text-zinc-300'
              }`}
            >
              <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                isDone ? 'bg-amber-500 border-amber-500' : 'border-zinc-700'
              }`}>
                {isDone && <Check className="w-3 h-3 text-zinc-900 stroke-[3px]" />}
              </div>
              <span className="text-xs font-medium leading-tight">{item}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-zinc-800 italic text-[11px] text-zinc-500 text-center">
        "Mastery is the ability to reconstruct the solution under pressure."
      </div>
    </div>
  );
};
