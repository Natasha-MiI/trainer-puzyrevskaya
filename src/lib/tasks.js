export function getUniqueTopics(tasks = []) {
  return [...new Set(tasks.map((t) => t.topic).filter(Boolean))];
}

export function filterTasks(tasks = [], { subject = "", topic = "", level = "", query = "" } = {}) {
  const q = query.trim().toLowerCase();

  return tasks.filter((task) => {
    const taskSubject = task.subject || "informatics";
    const matchSubject = subject ? taskSubject === subject : true;
    const matchTopic = topic ? task.topic === topic : true;
    const matchLevel = level ? String(task.level) === String(level) : true;
    const matchQuery = q
      ? String(task.title || "").toLowerCase().includes(q) ||
        String(task.statement || "").toLowerCase().includes(q)
      : true;
    return matchSubject && matchTopic && matchLevel && matchQuery;
  });
}

export function calculateStats(tasks = [], attempts = []) {
  const totalTasks = tasks.length;
  const solvedTaskIds = new Set(
    attempts.filter((a) => a.ok).map((a) => a.taskId)
  );
  const solvedCount = solvedTaskIds.size;
  const totalAttempts = attempts.length;
  const correctAttempts = attempts.filter((a) => a.ok).length;
  const correctShare =
    totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;
  const overallShare =
    totalTasks > 0 ? Math.round((solvedCount / totalTasks) * 100) : 0;

  return {
    totalTasks,
    solvedCount,
    totalAttempts,
    correctShare,
    overallShare,
  };
}

export function calculateTopicStats(tasks = [], attempts = []) {
  const topics = getUniqueTopics(tasks);
  return topics.map((topic) => {
    const topicTasks = tasks.filter((t) => t.topic === topic);
    const topicTaskIds = new Set(topicTasks.map((t) => t.id));
    const solvedInTopic = new Set(
      attempts
        .filter((a) => a.ok && topicTaskIds.has(a.taskId))
        .map((a) => a.taskId)
    ).size;
    const share =
      topicTasks.length > 0
        ? Math.round((solvedInTopic / topicTasks.length) * 100)
        : 0;

    return {
      topic,
      total: topicTasks.length,
      solved: solvedInTopic,
      share,
    };
  });
}