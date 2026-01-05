const { saveHistory } = require('../../utils/pick.js');

Page({
  data: {
    historyList: [],
    inputName: '',
    inputPrice: ''
  },
  onShow() {
    this.loadHistory();
  },
  loadHistory() {
    const list = wx.getStorageSync('history') || [];
    this.setData({ historyList: list });
  },
  onNameInput(e) {
    this.setData({ inputName: e.detail.value });
  },
  onPriceInput(e) {
    this.setData({ inputPrice: e.detail.value });
  },
  addManual() {
    if (!this.data.inputName) {
      wx.showToast({ title: '写个名字呗', icon: 'none' });
      return;
    }
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${d}`;
    
    const dish = {
      name: this.data.inputName,
      price: this.data.inputPrice || 0,
      cuisine: '自选',
      emoji: '📝',
      healthScore: 3 // 手动输入默认3分
    };
    
    saveHistory(dateStr, dish);
    this.setData({ inputName: '', inputPrice: '' });
    this.loadHistory();
    wx.showToast({ title: '记下来啦', icon: 'success' });
  }
});
