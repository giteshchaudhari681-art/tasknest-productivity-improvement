const TASK_COMPLETION_POINTS = 10;
const IMPORTANT_TASK_BONUS = 10;
const STREAK_DAY_BONUS = 5;

const toDayKey = (value) => {
  const date = new Date(value);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
};

const calculateConsistencyStreak = (tasks) => {
  const completedDays = [...new Set(
    tasks
      .filter((task) => task.completed && task.completedAt)
      .map((task) => toDayKey(task.completedAt))
  )].sort((a, b) => b - a);

  if (completedDays.length === 0) {
    return 0;
  }

  let streak = 1;

  for (let index = 1; index < completedDays.length; index += 1) {
    const previousDay = completedDays[index - 1];
    const currentDay = completedDays[index];
    const dayDifference = (previousDay - currentDay) / (1000 * 60 * 60 * 24);

    if (dayDifference === 1) {
      streak += 1;
      continue;
    }

    break;
  }

  return streak;
};

const calculateProductivitySummary = (tasks = []) => {
  const completedTasks = tasks.filter((task) => task.completed);
  const importantCompletedTasks = completedTasks.filter((task) => task.isImportant);
  const streak = calculateConsistencyStreak(tasks);

  const completedTaskPoints = completedTasks.length * TASK_COMPLETION_POINTS;
  const importantTaskBonus = importantCompletedTasks.length * IMPORTANT_TASK_BONUS;
  const consistencyBonus = streak * STREAK_DAY_BONUS;
  const value = completedTaskPoints + importantTaskBonus + consistencyBonus;

  return {
    value,
    totalTasks: tasks.length,
    completedTasks: completedTasks.length,
    importantCompletedTasks: importantCompletedTasks.length,
    streak,
    breakdown: {
      completedTaskPoints,
      importantTaskBonus,
      consistencyBonus,
    },
  };
};

module.exports = {
  calculateConsistencyStreak,
  calculateProductivitySummary,
};
