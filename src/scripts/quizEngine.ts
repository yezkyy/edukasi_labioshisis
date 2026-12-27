import type { OptionKey, QuizQuestion } from '../data/questions';

export interface QuizResultSummary {
  totalScore: number;
  maxScore: number;
  percentage: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
}

export function getMaxScore(questions: QuizQuestion[]): number {
  return questions.reduce((sum, q) => sum + q.points, 0);
}

export function calculateQuizResult(
  questions: QuizQuestion[],
  confirmedAnswers: Record<string, OptionKey>
): QuizResultSummary {
  let totalScore = 0;
  let correctCount = 0;
  let wrongCount = 0;
  const maxScore = getMaxScore(questions);

  for (const q of questions) {
    const selected = confirmedAnswers[q.id];
    if (selected === q.correctKey) {
      totalScore += q.points;
      correctCount += 1;
    } else {
      wrongCount += 1;
    }
  }

  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  return {
    totalScore,
    maxScore,
    percentage,
    correctCount,
    wrongCount,
    totalQuestions: questions.length,
  };
}
