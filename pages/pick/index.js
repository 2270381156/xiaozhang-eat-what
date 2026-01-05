const menus = {
  breakfast: ['蚝油生菜', '白灼菜心', '凉拌豆芽', '清炒小白菜', '蒜蓉西兰花', '上汤娃娃菜', '青椒土豆丝', '酸辣白菜', '蒜蓉油麦菜'],
  lunch: ['炸鸡', '炸串', '炸薯条', '油炸鸡排', '炸鸡翅', '炸虾', '炸春卷', '天妇罗', '炸丸子'],
  dinner: ['皮蛋瘦肉粥', '热干面', '煎饼果子', '馄饨', '小米粥', '南瓜粥', '八宝粥', '汤面', '疙瘩汤'],
  diet: ['宫保鸡丁', '鱼香肉丝', '西红柿炒鸡蛋', '麻婆豆腐', '回锅肉', '青椒肉丝', '糖醋里脊', '红烧肉', '菜花炒香菇']
};

const foodEmojis = {
  // 青菜类
  '蚝油生菜': '🥬', '白灼菜心': '🥬', '凉拌豆芽': '🥗', '清炒小白菜': '🥬',
  '蒜蓉西兰花': '🥦', '上汤娃娃菜': '🥬', '青椒土豆丝': '🥔', '酸辣白菜': '🥬', '蒜蓉油麦菜': '🥬',
  // 油炸类
  '炸鸡': '🍗', '炸串': '🍢', '炸薯条': '🍟', '油炸鸡排': '🍗',
  '炸鸡翅': '🍗', '炸虾': '🍤', '炸春卷': '🥟', '天妇罗': '🍤', '炸丸子': '🧆',
  // 暖胃类
  '皮蛋瘦肉粥': '🍲', '热干面': '🍜', '煎饼果子': '🥞', '馄饨': '🥟',
  '小米粥': '🍲', '南瓜粥': '🍲', '八宝粥': '🍲', '汤面': '🍜', '疙瘩汤': '🍲',
  // 炒菜类
  '宫保鸡丁': '🍗', '鱼香肉丝': '🥘', '西红柿炒鸡蛋': '🍅', '麻婆豆腐': '🧈',
  '回锅肉': '🥓', '青椒肉丝': '🌶️', '糖醋里脊': '🍖', '红烧肉': '🥩', '菜花炒香菇': '🥦'
};

Page({
  data: {
    currentMenuId: 'breakfast',
    currentMenuName: '青菜',
    selectedCount: 0,
    cards: [],
    
    menuTags: [
      { id: 'breakfast', name: '青菜', icon: '🥬' },
      { id: 'lunch', name: '油炸', icon: '🍗' },
      { id: 'dinner', name: '暖胃', icon: '🍲' },
      { id: 'diet', name: '炒菜', icon: '🥘' }
    ]
  },

  onLoad() {
    this.initCards();
  },

  initCards() {
    const items = menus[this.data.currentMenuId];
    const cards = items.map(name => ({
      name,
      emoji: foodEmojis[name] || '🍽️',
      flipped: false,
      selected: false
    }));
    this.setData({ cards, selectedCount: 0 });
  },

  switchMenu(e) {
    const id = e.currentTarget.dataset.id;
    if (id === this.data.currentMenuId) return;
    
    const tag = this.data.menuTags.find(t => t.id === id);
    this.setData({ 
      currentMenuId: id,
      currentMenuName: tag.name
    });
    this.initCards();
  },

  toggleCard(e) {
    const index = e.currentTarget.dataset.index;
    const cards = this.data.cards;
    const card = cards[index];
    let selectedCount = this.data.selectedCount;

    if (!card.flipped) {
      // 翻开
      card.flipped = true;
      // 延迟选中
      setTimeout(() => {
        if (this.data.selectedCount < 3) {
          const newCards = this.data.cards;
          newCards[index].selected = true;
          this.setData({ 
            cards: newCards,
            selectedCount: this.data.selectedCount + 1
          });
        }
      }, 300);
      this.setData({ cards });
    } else if (card.selected) {
      // 取消选中
      card.selected = false;
      selectedCount--;
      this.setData({ cards, selectedCount });
    } else {
      // 已翻开但未选中，尝试选中
      if (selectedCount < 3) {
        card.selected = true;
        selectedCount++;
        this.setData({ cards, selectedCount });
      }
    }
  },

  resetBlindbox() {
    const cards = this.data.cards.map(c => ({ ...c, flipped: false, selected: false }));
    this.setData({ cards, selectedCount: 0 });
  },

  startGame() {
    if (this.data.selectedCount !== 3) return;
    
    const selectedItems = this.data.cards
      .filter(c => c.selected)
      .map(c => c.name);
      
    // 保存选中的菜品到本地存储
    wx.setStorageSync('blindBoxSelectedItems', selectedItems);
    
    // 返回到首页转盘
    wx.navigateBack({
      fail: () => {
        wx.redirectTo({ url: '/pages/home/index' });
      }
    });
  },

  switchNav(e) {
    const name = e.currentTarget.dataset.name;
    if (name === '食物盲盒') return;
    if (name === '食物轮盘') {
      wx.navigateBack({
        fail: () => {
          wx.redirectTo({ url: '/pages/home/index' });
        }
      });
      return;
    }
    if (name === '吃喝玩乐') {
      wx.showToast({ title: '此功能开发中', icon: 'none' });
      return;
    }
    if (name === '选择自由') {
      wx.navigateTo({ url: '/pages/preferences/index' });
      return;
    }
  }
});
