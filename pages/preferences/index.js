Page({
  data: {
    cuisineOptions: ['天津早点','天津菜','川菜','粤菜','湘菜','日本料理','韩式','西式','甜品','轻食','家常','面食','小吃'],
    avoidOptions: ['辣','油腻','生冷','高热量','芝士','香菜','蒜'],
    likeCuisines: [],
    avoidTags: [],
    spicyTolerance: 1,
    maxBudget: 40,
    minHealthScore: 1,
    speedPreference: ''
  },
  onLoad() {
    const prefs = wx.getStorageSync('preferences');
    if (prefs) {
      this.setData({
        likeCuisines: prefs.likeCuisines || [],
        avoidTags: prefs.avoidTags || [],
        spicyTolerance: typeof prefs.spicyTolerance === 'number' ? prefs.spicyTolerance : 1,
        maxBudget: typeof prefs.maxBudget === 'number' ? prefs.maxBudget : 40,
        minHealthScore: typeof prefs.minHealthScore === 'number' ? prefs.minHealthScore : 1,
        speedPreference: prefs.speedPreference || ''
      });
    }
  },
  toggleCuisine(e) {
    const val = e.currentTarget.dataset.value;
    const list = this.data.likeCuisines;
    const idx = list.indexOf(val);
    if (idx > -1) {
      list.splice(idx, 1);
    } else {
      list.push(val);
    }
    this.setData({ likeCuisines: list });
  },
  toggleAvoid(e) {
    const val = e.currentTarget.dataset.value;
    const list = this.data.avoidTags;
    const idx = list.indexOf(val);
    if (idx > -1) {
      list.splice(idx, 1);
    } else {
      list.push(val);
    }
    this.setData({ avoidTags: list });
  },
  onSpicyChange(e) {
    this.setData({ spicyTolerance: e.detail.value });
  },
  onBudgetChange(e) {
    this.setData({ maxBudget: e.detail.value });
  },
  onHealthChange(e) {
    this.setData({ minHealthScore: e.detail.value });
  },
  savePrefs() {
    const prefs = {
      likeCuisines: this.data.likeCuisines,
      avoidTags: this.data.avoidTags,
      spicyTolerance: this.data.spicyTolerance,
      maxBudget: this.data.maxBudget,
      minHealthScore: this.data.minHealthScore,
      speedPreference: this.data.speedPreference
    };
    try {
      wx.setStorageSync('preferences', prefs);
      const app = getApp();
      app.globalData.preferences = prefs;
      wx.showToast({ title: '已保存', icon: 'success' });
      setTimeout(() => {
        wx.navigateBack();
      }, 1000);
    } catch (e) {
      wx.showToast({ title: '保存失败', icon: 'error' });
    }
  },
  backHome() {
    wx.navigateBack();
  }
});
