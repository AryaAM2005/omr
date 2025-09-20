
export interface SubjectScore {
  subject: string;
  score: number;
}

export interface QuestionResult {
  questionNumber: number;
  studentAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
}

export interface EvaluationResult {
  totalScore: number;
  subjectScores: SubjectScore[];
  detailedResults: QuestionResult[];
}
