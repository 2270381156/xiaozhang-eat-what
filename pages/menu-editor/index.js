// pages/menu-editor/index.js
const { dishes } = require('../../data/dishes.js');

Page({
  data: {
    menuCategories: [
      { id: 'breakfast', name: '青菜', icon: '🥬', items: [] },
      { id: 'lunch', name: '油炸香喷喷', icon: '🍗', items: [] },
      { id: 'dinner', name: '暖胃无负担', icon: '🍲', items: [] },
      { id: 'diet', name: '炒菜', icon: '🥘', items: [] }
    ],
    currentCategory: null,
    editingCategoryIndex: -1
  },

  onLoad() {
    this.loadMenuData();
  },

  loadMenuData() {
    // 从本地存储加载自定义菜单，如果没有则使用默认分类
    const savedMenus = wx.getStorageSync('customMenus') || this.getDefaultMenus();
    const categories = this.data.menuCategories.map(cat => {
      let items = savedMenus[cat.id] || [];
      // 兼容旧数据：如果是字符串数组，转换为对象数组
      if (items.length > 0 && typeof items[0] === 'string') {
        items = items.map(name => ({ name, enabled: true }));
      }
      return {
        ...cat,
        items: items
      };
    });
    this.setData({ menuCategories: categories });
  },

  getDefaultMenus() {
    const toItemObjects = (names) => names.map(name => ({ name, enabled: true }));
    return {
      breakfast: toItemObjects([
        '蚝油生菜', '白灼菜心', '凉拌豆芽', '清炒小白菜',
        '蒜蓉西兰花', '上汤娃娃菜', '青椒土豆丝', '酸辣白菜'
      ]),
      lunch: toItemObjects([
        '炸鸡', '炸串', '炸薯条', '油炸鸡排',
        '炸鸡翅', '炸虾', '炸春卷', '天妇罗'
      ]),
      dinner: toItemObjects([
        '皮蛋瘦肉粥', '热干面', '煎饼果子', '馄饨',
        '小米粥', '南瓜粥', '八宝粥', '汤面'
      ]),
      diet: toItemObjects([
        '宫保鸡丁', '鱼香肉丝', '西红柿炒鸡蛋', '麻婆豆腐',
        '回锅肉', '青椒肉丝', '糖醋里脊', '红烧肉',
        '大盘鸡', '口水鸡', '菜花炒香菇', '炒三鲜'
      ])
    };
  },

  addNewItem(e) {
    const index = e.currentTarget.dataset.index;
    const category = this.data.menuCategories[index];
    
    // 弹出输入框让用户添加食物
    wx.showModal({
      title: `新增到${category.name}`,
      editable: true,
      placeholderText: '请输入菜品名称',
      success: (res) => {
        if (res.confirm && res.content) {
          const categories = this.data.menuCategories;
          categories[index].items.push({ name: res.content.trim(), enabled: true });
          this.setData({ menuCategories: categories });
          this.saveMenuData();
        }
      }
    });
  },

  toggleItem(e) {
    const { catIndex, itemIndex } = e.currentTarget.dataset;
    const categories = this.data.menuCategories;
    categories[catIndex].items[itemIndex].enabled = !categories[catIndex].items[itemIndex].enabled;
    this.setData({ menuCategories: categories });
    this.saveMenuData();
  },

  deleteItem(e) {
    const { catIndex, itemIndex } = e.currentTarget.dataset;
    
      wx.showModal({
        title: '确认删除',
        content: '确定要删除这个菜品吗？',
        success: (res) => {
          if (res.confirm) {
            const categories = this.data.menuCategories;
            categories[catIndex].items.splice(itemIndex, 1);
            this.setData({ menuCategories: categories });
            this.saveMenuData();
          }
        }
      });
  },

  addItem() {
      // 显示所有分类供选择
      const categoryNames = this.data.menuCategories.map(cat => cat.name);
    
    wx.showModal({
        title: '添加菜单',
        content: '请选择要添加菜品的分类',
        showCancel: true,
        success: (res) => {
          if (res.confirm) {
            // 显示分类选择
            wx.showActionSheet({
              itemList: categoryNames,
              success: (sheetRes) => {
                const categoryIndex = sheetRes.tapIndex;
                // 选择完分类后，输入菜品名称
                this.promptAddDish(categoryIndex);
              }
            });
          }
        }
      });
    },

    promptAddDish(categoryIndex) {
      const category = this.data.menuCategories[categoryIndex];
      wx.showModal({
        title: `添加到${category.name}`,
      editable: true,
      placeholderText: '请输入菜品名称',
      success: (res) => {
        if (res.confirm && res.content) {
          const categories = this.data.menuCategories;
            categories[categoryIndex].items.push({ name: res.content.trim(), enabled: true });
          this.setData({ menuCategories: categories });
          this.saveMenuData();
        }
      }
    });
  },

  saveMenuData() {
    const menuData = {};
    this.data.menuCategories.forEach(cat => {
      menuData[cat.id] = cat.items;
    });
    wx.setStorageSync('customMenus', menuData);
    wx.showToast({ title: '保存成功', icon: 'success' });
  },

  shareCategory(e) {
    const index = e.currentTarget.dataset.index;
      const category = this.data.menuCategories[index];
      const enabledItems = category.items.filter(item => item.enabled).map(item => item.name);
    
      wx.showModal({
        title: '分享菜单',
        content: `${category.name}：\n${enabledItems.join('、')}`,
        showCancel: false,
        confirmText: '知道了'
      });
    },

    deleteCategory(e) {
      const index = e.currentTarget.dataset.index;
      const category = this.data.menuCategories[index];
    
      wx.showModal({
        title: '确认删除',
        content: `确定要清空${category.name}的所有菜品吗？`,
        success: (res) => {
          if (res.confirm) {
            const categories = this.data.menuCategories;
            categories[index].items = [];
            this.setData({ menuCategories: categories });
            this.saveMenuData();
          }
        }
      });
  },

  goBack() {
    wx.navigateBack();
  },

  resetMenuData() {
    wx.showModal({
      title: '确认重置',
      content: '这将清除所有自定义菜单并恢复默认设置，确定要继续吗？',
      confirmColor: '#E74C3C',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('customMenus');
          this.loadMenuData();
          wx.showToast({
            title: '已重置',
            icon: 'success'
          });
        }
      }
    });
  }
});
