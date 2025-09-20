
import React from 'react';
import type { EvaluationResult, QuestionResult } from '../types';
import ScoreCard from './ScoreCard';
import { exportResultsToCsv } from '../utils/csvExporter';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XCircleIcon } from './icons/XCircleIcon';

interface ResultsDisplayProps {
  result: EvaluationResult;
  originalImage: string | null;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, originalImage }) => {
  const handleExport = () => {
    exportResultsToCsv(result.detailedResults, `omr-results-${new Date().toISOString()}.csv`);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-4 md:mb-0">Evaluation Results</h2>
        <button
          onClick={handleExport}
          className="bg-green-600 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-green-700 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-green-300"
        >
          Export to CSV
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side - Scores & Image */}
        <div className="lg:col-span-1 space-y-6">
          <ScoreCard title="Total Score" score={result.totalScore} total={100} isPrimary={true} />
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-700">Subject Scores</h3>
            {result.subjectScores.map((subjectScore, index) => (
              <ScoreCard key={index} title={subjectScore.subject} score={subjectScore.score} total={20} />
            ))}
          </div>
           {originalImage && (
            <div>
              <h3 className="text-xl font-semibold text-slate-700 mb-2">Uploaded OMR Sheet</h3>
              <img src={originalImage} alt="Original OMR Sheet" className="rounded-lg shadow-md border" />
            </div>
          )}
        </div>

        {/* Right Side - Detailed Breakdown */}
        <div className="lg:col-span-2">
          <h3 className="text-xl font-semibold text-slate-700 mb-4">Detailed Breakdown</h3>
          <div className="overflow-x-auto max-h-[800px] border rounded-lg">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50 sticky top-0">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Q#</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Student Answer</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Correct Answer</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Result</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {result.detailedResults.map((item: QuestionResult) => (
                  <tr key={item.questionNumber} className={!item.isCorrect ? 'bg-red-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.questionNumber}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{item.studentAnswer || 'Unanswered'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{item.correctAnswer}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {item.isCorrect ? (
                        <span className="flex items-center text-green-600">
                           <CheckCircleIcon className="w-5 h-5 mr-1" /> Correct
                        </span>
                      ) : (
                        <span className="flex items-center text-red-600">
                          <XCircleIcon className="w-5 h-5 mr-1" /> Incorrect
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
