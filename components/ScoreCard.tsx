
import React from 'react';

interface ScoreCardProps {
  title: string;
  score: number;
  total: number;
  isPrimary?: boolean;
}

const ScoreCard: React.FC<ScoreCardProps> = ({ title, score, total, isPrimary = false }) => {
  const percentage = total > 0 ? (score / total) * 100 : 0;
  
  let bgColor = 'bg-white';
  let textColor = 'text-slate-800';
  let scoreColor = 'text-blue-600';

  if (isPrimary) {
    bgColor = 'bg-blue-600';
    textColor = 'text-white';
    scoreColor = 'text-white';
  }

  return (
    <div className={`${bgColor} ${textColor} p-4 rounded-lg shadow-md`}>
      <h4 className={`font-semibold ${isPrimary ? 'text-blue-100' : 'text-slate-500'}`}>{title}</h4>
      <div className="flex items-baseline space-x-2 mt-1">
        <p className={`text-4xl font-bold ${scoreColor}`}>{score}</p>
        <span className={`${isPrimary ? 'text-blue-200' : 'text-slate-400'}`}>/ {total}</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
        <div className={`h-2 rounded-full ${isPrimary ? 'bg-white' : 'bg-blue-500'}`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
};

export default ScoreCard;
