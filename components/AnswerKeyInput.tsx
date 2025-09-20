
import React from 'react';

interface AnswerKeyInputProps {
  value: string;
  onChange: (value: string) => void;
}

const AnswerKeyInput: React.FC<AnswerKeyInputProps> = ({ value, onChange }) => {
  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const upperCaseValue = event.target.value.toUpperCase().replace(/[^A-D]/g, '');
    if (upperCaseValue.length <= 100) {
      onChange(upperCaseValue);
    }
  };

  const charCountColor = value.length === 100 ? 'text-green-600' : 'text-slate-500';

  return (
    <div className="flex flex-col">
      <label htmlFor="answer-key" className="text-lg font-semibold text-slate-700 mb-2">2. Enter Answer Key</label>
      <div className="relative">
        <textarea
          id="answer-key"
          value={value}
          onChange={handleChange}
          rows={6}
          maxLength={100}
          placeholder="Enter the 100 correct answers as a single string, e.g., ABCDABCD..."
          className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow duration-200 resize-none font-mono text-sm"
        />
        <div className={`absolute bottom-2 right-3 text-xs font-semibold ${charCountColor}`}>
          {value.length} / 100
        </div>
      </div>
      <p className="text-xs text-slate-500 mt-1">Only characters A, B, C, D are allowed. Must be exactly 100 characters to enable evaluation.</p>
    </div>
  );
};

export default AnswerKeyInput;
