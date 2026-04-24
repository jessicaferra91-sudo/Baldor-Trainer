export function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

export function getScoreLabel(percentage) {
  if (percentage >= 90) return "Excelente";
  if (percentage >= 75) return "Buen avance";
  if (percentage >= 55) return "Necesitas reforzar temas";
  return "Requiere más práctica";
}

export function analyzeAnswers(answers) {
  const total = answers.length;
  const correct = answers.filter((answer) => answer.isCorrect).length;
  const wrong = total - correct;
  const percentage = total ? Math.round((correct / total) * 100) : 0;
  const byTopic = {};
  const bySubtopic = {};
  const bySkill = {};

  answers.forEach((answer) => {
    const topicKey = `${answer.question.materia} / ${answer.question.tema}`;
    const subtopicName = answer.question.subtema || answer.question.referencia?.tema || answer.question.tema;
    const subtopicKey = `${answer.question.materia} / ${answer.question.tema} / ${subtopicName}`;
    const skillKey = answer.question.habilidad;
    byTopic[topicKey] ||= { total: 0, correct: 0, wrong: 0, materia: answer.question.materia, tema: answer.question.tema };
    bySubtopic[subtopicKey] ||= {
      total: 0,
      correct: 0,
      wrong: 0,
      materia: answer.question.materia,
      tema: answer.question.tema,
      subtema: subtopicName
    };
    bySkill[skillKey] ||= { total: 0, correct: 0, wrong: 0 };
    byTopic[topicKey].total += 1;
    bySubtopic[subtopicKey].total += 1;
    bySkill[skillKey].total += 1;
    if (answer.isCorrect) {
      byTopic[topicKey].correct += 1;
      bySubtopic[subtopicKey].correct += 1;
      bySkill[skillKey].correct += 1;
    } else {
      byTopic[topicKey].wrong += 1;
      bySubtopic[subtopicKey].wrong += 1;
      bySkill[skillKey].wrong += 1;
    }
  });

  const topicRows = Object.entries(byTopic).map(([name, data]) => ({
    name,
    ...data,
    percentage: Math.round((data.correct / data.total) * 100)
  }));

  const subtopicRows = Object.entries(bySubtopic).map(([name, data]) => ({
    name,
    ...data,
    percentage: Math.round((data.correct / data.total) * 100)
  }));

  const skillRows = Object.entries(bySkill).map(([name, data]) => ({
    name,
    ...data,
    percentage: Math.round((data.correct / data.total) * 100)
  }));

  const weakTopics = topicRows
    .filter((topic) => topic.wrong > 0 && topic.percentage < 75)
    .sort((a, b) => b.wrong - a.wrong || a.percentage - b.percentage);

  const weakSkills = skillRows
    .filter((skill) => skill.wrong > 0 && skill.percentage < 80)
    .sort((a, b) => b.wrong - a.wrong || a.percentage - b.percentage);

  const weakSubtopics = subtopicRows
    .filter((subtopic) => subtopic.wrong > 0 && subtopic.percentage < 80)
    .sort((a, b) => b.wrong - a.wrong || a.percentage - b.percentage);

  return {
    total,
    correct,
    wrong,
    percentage,
    label: getScoreLabel(percentage),
    byTopic: topicRows,
    bySubtopic: subtopicRows,
    bySkill: skillRows,
    weakTopics,
    weakSubtopics,
    weakSkills,
    recommendations: buildRecommendations(weakTopics, weakSubtopics, weakSkills)
  };
}

function buildRecommendations(weakTopics, weakSubtopics, weakSkills) {
  if (!weakTopics.length && !weakSubtopics.length && !weakSkills.length) {
    return ["Mantén el ritmo con ejercicios mixtos y sube la dificultad gradualmente."];
  }

  const recommendations = [];
  if (weakTopics.length) {
    recommendations.push(`Necesitas reforzar: ${weakTopics.slice(0, 3).map((topic) => topic.tema).join(", ")}.`);
  }
  if (weakSubtopics.length) {
    recommendations.push(`Subtemas a trabajar primero: ${weakSubtopics.slice(0, 3).map((subtopic) => subtopic.subtema).join(", ")}.`);
  }
  if (weakSkills.length) {
    recommendations.push(`Habilidades débiles detectadas: ${weakSkills.slice(0, 3).map((skill) => skill.name).join(", ")}.`);
  }
  recommendations.push("Estudia primero el procedimiento resuelto y luego repite preguntas similares sin ver la explicación.");
  return recommendations;
}

export function aggregateHistory(history) {
  const sessions = history.length;
  const totalQuestions = history.reduce((sum, session) => sum + session.analysis.total, 0);
  const totalCorrect = history.reduce((sum, session) => sum + session.analysis.correct, 0);
  const totalWrong = history.reduce((sum, session) => sum + session.analysis.wrong, 0);
  const percentage = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const best = history.reduce((max, session) => Math.max(max, session.analysis.percentage), 0);
  const avgTime = history.length
    ? Math.round(history.reduce((sum, session) => sum + (session.elapsedSeconds || 0), 0) / history.length)
    : 0;

  const allAnswers = history.flatMap((session) => session.answers || []);
  const analysis = analyzeAnswers(allAnswers);

  return {
    sessions,
    totalQuestions,
    totalCorrect,
    totalWrong,
    percentage,
    best,
    avgTime,
    byTopic: analysis.byTopic,
    bySubtopic: analysis.bySubtopic,
    weakTopics: analysis.weakTopics,
    weakSubtopics: analysis.weakSubtopics,
    weakSkills: analysis.weakSkills
  };
}

export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}
