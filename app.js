App({
  globalData: {
    preferences: null
  },
  onLaunch() {
    try {
      const prefs = wx.getStorageSync('preferences');
      if (prefs) {
        this.globalData.preferences = prefs;
      } else {
        this.globalData.preferences = {
          likeCuisines: [],
          avoidTags: [],
          spicyTolerance: 1,
          maxBudget: 40,
          speedPreference: ''
        };
        wx.setStorageSync('preferences', this.globalData.preferences);
      }
    } catch (e) {
      console.error('加载偏好失败', e);
    }
  }
});
