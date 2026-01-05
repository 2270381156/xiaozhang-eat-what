const dishes = [
  // 天津特色
  { name: '煎饼果子', cuisine: '天津早点', tags: ['小吃', '面食'], spicyLevel: 1, price: 12, deliverySpeed: 'fast', emoji: '🥞', healthScore: 3 },
  { name: '锅巴菜', cuisine: '天津早点', tags: ['小吃', '汤类'], spicyLevel: 0, price: 8, deliverySpeed: 'fast', emoji: '🥣', healthScore: 4 },
  { name: '老豆腐', cuisine: '天津早点', tags: ['小吃', '清淡'], spicyLevel: 1, price: 6, deliverySpeed: 'fast', emoji: '🥣', healthScore: 4 },
  { name: '狗不理包子', cuisine: '天津菜', tags: ['面食', '肉类'], spicyLevel: 0, price: 45, deliverySpeed: 'normal', emoji: '🥟', healthScore: 3 },
  { name: '八珍豆腐', cuisine: '天津菜', tags: ['海鲜', '下饭'], spicyLevel: 0, price: 48, deliverySpeed: 'normal', emoji: '🍲', healthScore: 4 },
  { name: '炸酱面', cuisine: '面食', tags: ['面', '咸香'], spicyLevel: 0, price: 22, deliverySpeed: 'fast', emoji: '🍜', healthScore: 3 },
  { name: '糖醋里脊', cuisine: '天津菜', tags: ['甜酸', '肉类'], spicyLevel: 0, price: 38, deliverySpeed: 'normal', emoji: '🍖', healthScore: 2 },
  { name: '罾蹦鲤鱼', cuisine: '天津菜', tags: ['鱼', '酸甜'], spicyLevel: 0, price: 68, deliverySpeed: 'slow', emoji: '🐟', healthScore: 3 },
  
  // 通用/川湘
  { name: '麻辣香锅', cuisine: '川菜', tags: ['辣', '下饭'], spicyLevel: 3, price: 38, deliverySpeed: 'normal', emoji: '🔥', healthScore: 2 },
  { name: '酸菜鱼', cuisine: '川菜', tags: ['鱼', '酸辣'], spicyLevel: 2, price: 42, deliverySpeed: 'normal', emoji: '🐟', healthScore: 3 },
  { name: '宫保鸡丁', cuisine: '川菜', tags: ['鸡肉', '下饭'], spicyLevel: 1, price: 32, deliverySpeed: 'fast', emoji: '🍗', healthScore: 3 },
  { name: '小炒黄牛肉', cuisine: '湘菜', tags: ['辣', '肉类'], spicyLevel: 3, price: 45, deliverySpeed: 'fast', emoji: '🥩', healthScore: 3 },
  
  // 粤式/清淡
  { name: '粤式烧腊饭', cuisine: '粤菜', tags: ['米饭', '肉类'], spicyLevel: 0, price: 28, deliverySpeed: 'fast', emoji: '🍖', healthScore: 3 },
  { name: '鲜虾云吞面', cuisine: '粤菜', tags: ['面', '清淡'], spicyLevel: 0, price: 26, deliverySpeed: 'fast', emoji: '🍜', healthScore: 4 },
  { name: '白灼菜心', cuisine: '粤菜', tags: ['蔬菜', '清淡'], spicyLevel: 0, price: 18, deliverySpeed: 'fast', emoji: '🥬', healthScore: 5 },
  
  // 日韩/西式
  { name: '三文鱼波奇饭', cuisine: '轻食', tags: ['生冷', '健康'], spicyLevel: 0, price: 45, deliverySpeed: 'fast', emoji: '🥗', healthScore: 5 },
  { name: '照烧鸡腿饭', cuisine: '日本料理', tags: ['米饭', '肉类'], spicyLevel: 0, price: 32, deliverySpeed: 'normal', emoji: '🍱', healthScore: 3 },
  { name: '韩式炸鸡', cuisine: '韩式', tags: ['油炸', '高热量'], spicyLevel: 1, price: 40, deliverySpeed: 'normal', emoji: '🍗', healthScore: 1 },
  { name: '部队锅', cuisine: '韩式', tags: ['汤锅', '辣'], spicyLevel: 2, price: 48, deliverySpeed: 'normal', emoji: '🍲', healthScore: 2 },
  { name: '能量沙拉碗', cuisine: '轻食', tags: ['低脂', '健康'], spicyLevel: 0, price: 35, deliverySpeed: 'fast', emoji: '🥗', healthScore: 5 },
  { name: '赛百味三明治', cuisine: '轻食', tags: ['低脂', '冷食'], spicyLevel: 0, price: 28, deliverySpeed: 'fast', emoji: '🥪', healthScore: 4 },
  { name: '意式肉酱面', cuisine: '西式', tags: ['面', '番茄'], spicyLevel: 0, price: 38, deliverySpeed: 'normal', emoji: '🍝', healthScore: 3 },
  { name: '美式汉堡', cuisine: '西式', tags: ['高热量', '肉类'], spicyLevel: 0, price: 42, deliverySpeed: 'fast', emoji: '🍔', healthScore: 2 },
  
  // 简餐/小吃
  { name: '黄焖鸡米饭', cuisine: '家常', tags: ['米饭', '肉类'], spicyLevel: 1, price: 22, deliverySpeed: 'fast', emoji: '🥘', healthScore: 3 },
  { name: '兰州拉面', cuisine: '面食', tags: ['面', '汤面'], spicyLevel: 1, price: 18, deliverySpeed: 'fast', emoji: '🍜', healthScore: 4 },
  { name: '沙县小吃套餐', cuisine: '家常', tags: ['清淡', '实惠'], spicyLevel: 0, price: 20, deliverySpeed: 'fast', emoji: '🥟', healthScore: 3 },
  { name: '麻辣烫', cuisine: '小吃', tags: ['辣', '汤类'], spicyLevel: 3, price: 25, deliverySpeed: 'fast', emoji: '🥘', healthScore: 2 },
  { name: '凉皮肉夹馍', cuisine: '小吃', tags: ['面食', '清爽'], spicyLevel: 1, price: 18, deliverySpeed: 'fast', emoji: '🥙', healthScore: 3 },
  { name: '水果捞', cuisine: '甜品', tags: ['甜', '生冷'], spicyLevel: 0, price: 25, deliverySpeed: 'fast', emoji: '🍉', healthScore: 4 }
];

module.exports = { dishes };
