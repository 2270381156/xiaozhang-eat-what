function seededRandom(seed) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function seededRandomIndex(length, seed) {
  if (!length || length <= 0) return 0;
  if (typeof seed === 'number' && !Number.isNaN(seed)) {
    return Math.floor(seededRandom(seed) * length);
  }
  return Math.floor(Math.random() * length);
}

function filterByPreferences(list, prefs) {
  let filtered = list.slice();
  
  // 1. 忌口 (强过滤)
  if (prefs.avoidTags && prefs.avoidTags.length > 0) {
    filtered = filtered.filter(d => !d.tags.some(t => prefs.avoidTags.includes(t)));
  }
  
  // 2. 预算 (强过滤)
  if (typeof prefs.maxBudget === 'number') {
    filtered = filtered.filter(d => d.price <= prefs.maxBudget);
  }

  // 3. 辣度 (强过滤)
  if (typeof prefs.spicyTolerance === 'number') {
    filtered = filtered.filter(d => d.spicyLevel <= prefs.spicyTolerance);
  }

  // 4. 健康度 (强过滤)
  if (typeof prefs.minHealthScore === 'number') {
    filtered = filtered.filter(d => (d.healthScore || 3) >= prefs.minHealthScore);
  }

  // 5. 喜好菜系 (加权/优先，这里简化为：如果有喜好，且喜好结果不为空，则只看喜好的；否则看全部)
  // 这样避免选了“川菜”结果因为其他条件过滤完没东西了
  if (prefs.likeCuisines && prefs.likeCuisines.length > 0) {
    const liked = filtered.filter(d => prefs.likeCuisines.includes(d.cuisine));
    if (liked.length > 0) {
      filtered = liked;
    }
  }

  return filtered.length ? filtered : list; // 如果过滤完没了，就返回原列表(保底)
}

// 返回多个推荐
function pickDailyRecommendations(list, prefs, count = 5, seed) {
  const pool = filterByPreferences(list, prefs || {});
  const result = [];
  const poolCopy = pool.slice();
  
  // 使用种子生成随机序列
  for (let i = 0; i < count; i++) {
    if (poolCopy.length === 0) break;
    // 每一轮用 seed + i 作为新种子
    const currentSeed = (typeof seed === 'number') ? seed + i * 137 : Math.random();
    const idx = seededRandomIndex(poolCopy.length, currentSeed);
    result.push(poolCopy[idx]);
    poolCopy.splice(idx, 1); // 移除已选，避免重复
  }
  
  // 如果不够5个，且原列表还有剩余（说明被过滤太狠了），可以考虑从原列表补几个（可选逻辑，这里暂不补，保持精准）
  return result;
}

function pickWithPreferences(list, prefs, seed) {
  const res = pickDailyRecommendations(list, prefs, 1, seed);
  return res[0];
}

function saveHistory(dateStr, dish) {
  try {
    const key = 'history';
    const list = wx.getStorageSync(key) || [];
    // 检查当天是否已经有完全一样的记录，避免重复添加
    // 但用户可能一天吃两顿一样的，这里允许重复，只按时间倒序
    // 格式：{ date: '2023-12-25', time: '12:00', name: 'xx', ... }
    const nowTime = new Date().toTimeString().slice(0, 5);
    list.unshift({ 
      date: dateStr, 
      time: nowTime,
      name: dish.name, 
      cuisine: dish.cuisine, 
      price: dish.price, 
      emoji: dish.emoji,
      healthScore: dish.healthScore
    });
    wx.setStorageSync(key, list.slice(0, 100)); 
  } catch (e) {
    console.error('保存历史失败', e);
  }
}

module.exports = { pickDailyRecommendations, pickWithPreferences, saveHistory };
