// Simple wrappers around localStorage for quizzes and results
const QUIZZES_KEY = 'qm_quizzes_v1'
const RESULTS_KEY = 'qm_results_v1'

export function loadQuizzes() {
  try {
    const raw = localStorage.getItem(QUIZZES_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    console.error('Failed to load quizzes', e)
    return []
  }
}

export function saveQuizzes(quizzes) {
  try {
    localStorage.setItem(QUIZZES_KEY, JSON.stringify(quizzes))
  } catch (e) {
    console.error('Failed to save quizzes', e)
    throw e
  }
}

export function saveResult(result) {
  try {
    const list = loadResults()
    list.push(result)
    localStorage.setItem(RESULTS_KEY, JSON.stringify(list))
    return result
  } catch (e) {
    console.error('Failed to save result', e)
    throw e
  }
}

export function loadResults() {
  try {
    const raw = localStorage.getItem(RESULTS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    console.error('Failed to load results', e)
    return []
  }
}

export function saveResults(results) {
  try {
    localStorage.setItem(RESULTS_KEY, JSON.stringify(results))
  } catch (e) {
    console.error('Failed to save results', e)
    throw e
  }
}

export function updateQuiz(quizId, updatedQuiz) {
  try {
    const quizzes = loadQuizzes()
    const index = quizzes.findIndex(q => q.id === quizId)
    if (index === -1) {
      throw new Error('Quiz not found')
    }
    quizzes[index] = { ...quizzes[index], ...updatedQuiz, id: quizId }
    saveQuizzes(quizzes)
    return quizzes[index]
  } catch (e) {
    console.error('Failed to update quiz', e)
    throw e
  }
}

export function generateId(prefix = '') {
  return prefix + Math.random().toString(36).slice(2, 9)
}
