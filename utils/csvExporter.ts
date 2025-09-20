
import type { QuestionResult } from '../types';

export const exportResultsToCsv = (results: QuestionResult[], filename: string) => {
  const headers = ['Question Number', 'Student Answer', 'Correct Answer', 'Result'];
  const rows = results.map(row => [
    row.questionNumber,
    row.studentAnswer || 'Unanswered',
    row.correctAnswer,
    row.isCorrect ? 'Correct' : 'Incorrect'
  ]);

  let csvContent = "data:text/csv;charset=utf-8," 
    + [headers, ...rows].map(e => e.join(",")).join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);

  link.click();
  document.body.removeChild(link);
};
