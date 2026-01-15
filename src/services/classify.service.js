exports.classify = (text) => {
  const normalized = text.toLowerCase();

  let score = 0;
  let category = 'general';

  const rules = [
    { keyword: 'urgent', score: 3, category: 'incident' },
    { keyword: 'error', score: 2, category: 'incident' },
    { keyword: 'fail', score: 2, category: 'incident' },
    { keyword: 'payment', score: 2, category: 'billing' },
    { keyword: 'invoice', score: 1, category: 'billing' },
    { keyword: 'login', score: 1, category: 'support' }
  ];

  rules.forEach(rule => {
    if (normalized.includes(rule.keyword)) {
      score += rule.score;
      category = rule.category;
    }
  });

  let priority = 'low';
  if (score >= 4) priority = 'high';
  else if (score >= 2) priority = 'medium';

  const confidence = Math.min(0.3 + score * 0.15, 0.95);

  return {
    category,
    priority,
    confidence: Number(confidence.toFixed(2))
  };
};
