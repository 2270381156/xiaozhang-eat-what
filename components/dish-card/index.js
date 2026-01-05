Component({
  properties: {
    dish: {
      type: Object,
      value: null
    }
  },
  data: {},
  methods: {
    goToMeituan() {
      const dishName = this.data.dish.name;
      
      // 1. 复制菜名到剪贴板，方便搜索
      wx.setClipboardData({
        data: dishName,
        success: () => {
          wx.showToast({ title: '菜名已复制', icon: 'none' });
        }
      });

      // 2. 跳转美团外卖小程序
      wx.navigateToMiniProgram({
        appId: 'wxde8ac0a21135c07d', // 美团外卖AppID
        // path: 'pages/home/index', // 默认跳首页，因为搜索页路径经常变
        success(res) {
          console.log('跳转成功');
        },
        fail(err) {
          console.error('跳转失败', err);
          wx.showToast({
            title: '跳转失败，请手动打开美团',
            icon: 'none'
          });
        }
      });
    }
  }
});
