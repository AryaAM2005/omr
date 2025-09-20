
import React, { useState, useCallback } from 'react';
import type { EvaluationResult } from './types';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import AnswerKeyInput from './components/AnswerKeyInput';
import ResultsDisplay from './components/ResultsDisplay';
import Loader from './components/Loader';
import { evaluateOmrSheet } from './services/geminiService';

const App: React.FC = () => {
  const [omrImage, setOmrImage] = useState<File | null>(null);
  const [omrImageUrl, setOmrImageUrl] = useState<string | null>(null);
  const [answerKey, setAnswerKey] = useState<string>('');
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (file: File | null) => {
    setOmrImage(file);
    setEvaluationResult(null); 
    setError(null);
    if (omrImageUrl) {
      URL.revokeObjectURL(omrImageUrl);
    }
    if (file) {
      setOmrImageUrl(URL.createObjectURL(file));
    } else {
      setOmrImageUrl(null);
    }
  };

  const handleAnswerKeyChange = (key: string) => {
    setAnswerKey(key);
    setEvaluationResult(null);
    setError(null);
  };
  
  const handleEvaluate = useCallback(async () => {
    if (!omrImage || !answerKey || answerKey.length !== 100) {
      setError('Please upload an OMR sheet image and provide a 100-character answer key.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setEvaluationResult(null);

    try {
      const result = await evaluateOmrSheet(omrImage, answerKey);
      setEvaluationResult(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during evaluation.');
    } finally {
      setIsLoading(false);
    }
  }, [omrImage, answerKey]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-slate-700 mb-6 text-center">OMR Evaluation Portal</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <FileUpload onFileChange={handleFileChange} imageUrl={omrImageUrl} />
            <AnswerKeyInput value={answerKey} onChange={handleAnswerKeyChange} />
          </div>

          <div className="text-center">
            <button
              onClick={handleEvaluate}
              disabled={isLoading || !omrImage || answerKey.length !== 100}
              className="w-full md:w-auto bg-blue-600 text-white font-bold py-3 px-10 rounded-lg shadow-md hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              {isLoading ? 'Evaluating...' : 'Evaluate OMR Sheet'}
            </button>
          </div>

          {error && <div className="mt-6 p-4 bg-red-100 text-red-700 border border-red-200 rounded-lg text-center">{error}</div>}
        </div>

        {isLoading && <Loader />}
        
        {evaluationResult && (
          <div className="mt-8">
            <ResultsDisplay result={evaluationResult} originalImage={omrImageUrl} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
