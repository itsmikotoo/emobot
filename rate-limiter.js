const userInteractions = new Map();

export function trackInteraction(userId) {
  const now = Date.now();
  
  if (!userInteractions.has(userId)) {
    userInteractions.set(userId, {
      count: 1,
      firstInteraction: now,
      lastInteraction: now,
      interactions: [now]
    });
    return { count: 1, timeWindow: 0 };
  }
  
  const userData = userInteractions.get(userId);
  
  const recentInteractions = userData.interactions.filter(
    timestamp => now - timestamp < 3600000
  );
  
  recentInteractions.push(now);
  
  userData.count = recentInteractions.length;
  userData.lastInteraction = now;
  userData.interactions = recentInteractions;
  
  userInteractions.set(userId, userData);
  
  const timeWindow = now - userData.firstInteraction;
  
  return {
    count: userData.count,
    timeWindow: timeWindow
  };
}

export function getUserStats(userId) {
  return userInteractions.get(userId) || null;
}

export function resetUserInteractions(userId) {
  userInteractions.delete(userId);
}

setInterval(() => {
  const now = Date.now();
  const oneHourAgo = now - 3600000;
  
  for (const [userId, data] of userInteractions.entries()) {
    const recentInteractions = data.interactions.filter(
      timestamp => timestamp > oneHourAgo
    );
    
    if (recentInteractions.length === 0) {
      userInteractions.delete(userId);
    } else {
      data.interactions = recentInteractions;
      data.count = recentInteractions.length;
      userInteractions.set(userId, data);
    }
  }
}, 600000);
