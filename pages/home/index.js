const { dishes } = require('../../data/dishes.js');

Page({
  data: {
    // 转盘数据
    items: [], // 将从 dishes 中随机选取或使用固定列表
    animationData: {},
    spinning: false,
    bearEyesClosed: false, // 小熊眼睛是否闭合
    currentMenuId: 'breakfast', // 当前选中的菜单
    initialRotation: 0, // 初始偏转角度，使箭头对准第0个格子中心
    currentRotation: 0, // 当前累积旋转角度
    showResult: false, // 是否显示结果弹窗
    resultItem: '', // 结果文本
    
    // 底部菜单标签
    menuTags: [
      { id: 'breakfast', name: '青菜', color: '#FFFFFF', icon: '🥬', active: true },
      { id: 'lunch', name: '油炸香喷喷', color: '#FFFFFF', icon: '🍗', active: false },
      { id: 'dinner', name: '暖胃无负担', color: '#FFFFFF', icon: '🍲', active: false },
      { id: 'diet', name: '炒菜', color: '#FFFFFF', icon: '🥘', active: false }
    ]
  },

  onLoad() {
    this.initWheelItems();
  },

  onShow() {
    // 检查是否有盲盒选中的数据
    const blindBoxItems = wx.getStorageSync('blindBoxSelectedItems');
    if (blindBoxItems && blindBoxItems.length > 0) {
      // 使用盲盒数据
      this.initWheelWithItems(blindBoxItems);
      // 清除数据，避免下次进入还是这些
      wx.removeStorageSync('blindBoxSelectedItems');
    } else {
      // 正常加载
      this.initWheelItems();
    }
  },

  initWheelWithItems(items) {
    // 盲盒模式：直接使用传入的 items，不足10个补齐
    const targetCount = 10;
    let finalList = [...items];
    
    // 循环填充到10个
    while (finalList.length < targetCount) {
      finalList = finalList.concat(items.slice(0, targetCount - finalList.length));
    }
    
    this.setupWheel(finalList);
  },

  initWheelItems() {
    // 从本地存储加载当前菜单的菜品
    const savedMenus = wx.getStorageSync('customMenus') || this.getDefaultMenus();
    let list = savedMenus[this.data.currentMenuId] || [];

    // 兼容旧数据：如果是字符串数组，转换为对象数组
    if (list.length > 0 && typeof list[0] === 'string') {
      list = list.map(name => ({ name, enabled: true }));
    }

    // 只选择启用的菜品
    let enabledList = list.filter(item => item.enabled).map(item => item.name);

    // 空菜单时使用默认菜单作为兜底
    if (enabledList.length === 0) {
      const defaultMenus = this.getDefaultMenus();
      let defaultList = defaultMenus[this.data.currentMenuId] || [];
      if (defaultList.length > 0 && typeof defaultList[0] === 'object') {
        enabledList = defaultList.filter(item => item.enabled).map(item => item.name);
      } else {
        enabledList = defaultList;
      }
    }

    // 固定为10格
    const targetCount = 10;
    let finalList = [];

    if (enabledList.length === 0) {
      // 完全没有数据，使用默认填充
      finalList = Array(targetCount).fill('随便吃');
    } else if (enabledList.length >= targetCount) {
      // 超过10个，随机选10个
      finalList = this.getRandomSubset(enabledList, targetCount);
    } else {
      // 不足10个，循环填充到10个
      while (finalList.length < targetCount) {
        finalList = finalList.concat(enabledList.slice(0, targetCount - finalList.length));
      }
    }

    this.setupWheel(finalList);
  },

  setupWheel(finalList) {
    // 设置 items 并生成分段背景样式
    const wheelStyle = this.buildWheelStyle(finalList.length);
    // 计算初始旋转角度：让第0个格子中心对准右方箭头（0度）
    // 格子0默认在0度，需要转到0度，但格子是从中心开始的，需要-0.5偏移
    const sectorAngle = 360 / finalList.length;
    const initialRotation = -(sectorAngle / 2);

    // 重置动画到初始位置
    const resetAnim = wx.createAnimation({ duration: 0 });
    resetAnim.rotate(initialRotation).step();

    this.setData({ 
      items: finalList, 
      wheelStyle, 
      initialRotation,
      currentRotation: initialRotation,
      animationData: resetAnim.export()
    });
  },

  getRandomSubset(arr, count) {
    const copy = arr.slice();
    const result = [];
    while (result.length < count && copy.length) {
      const i = Math.floor(Math.random() * copy.length);
      result.push(copy.splice(i, 1)[0]);
    }
    return result;
  },

  buildWheelStyle(n) {
    if (!n || n <= 0) return '';
    const colors = ['#8B6F47', '#3A3A3A'];
    const step = 360 / n;
    let start = 0;
    const parts = [];
    for (let i = 0; i < n; i++) {
      const end = start + step;
      const color = colors[i % colors.length];
      parts.push(`${color} ${start}deg ${end}deg`);
      start = end;
    }
    return `background: conic-gradient(${parts.join(', ')});`;
  },

  getDefaultMenus() {
    // 与菜单编辑器保持一致的数据源（对象数组格式）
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

  // 点击底部菜单标签切换
  switchMenuTag(e) {
    const menuId = e.currentTarget.dataset.id;
    if (!menuId) return;
  
    // 更新菜单标签的激活状态
    const menuTags = this.data.menuTags.map(tag => ({
      ...tag,
      active: tag.id === menuId
    }));
  
    this.setData({
      currentMenuId: menuId,
      menuTags: menuTags
    });
  
    // 重新加载转盘数据
    this.initWheelItems();
  },

  openMeituan() {
    wx.navigateToMiniProgram({
      appId: 'wx2c348cf579062e56', // 美团外卖小程序AppID
      path: 'pages/home/index',
      success(res) {
        console.log('跳转美团外卖成功');
      },
      fail(err) {
        console.error('跳转美团外卖失败', err);
        wx.showToast({
          title: '跳转失败',
          icon: 'none'
        });
      }
    });
  },

  openTaobao() {
    // 淘宝没有小程序，尝试跳转饿了么或者提示
    wx.showModal({
      title: '淘宝闪购',
      content: '微信小程序暂不支持直接跳转淘宝，请打开淘宝APP参与闪购活动。',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  startSpin() {
    if (this.data.spinning) return;
    
    this.setData({ 
      spinning: true,
      bearEyesClosed: true  // 开始旋转时闭眼
    });

    const animation = wx.createAnimation({
      duration: 4000,
      timingFunction: 'cubic-bezier(0.17, 0.67, 0.12, 0.99)' // 固定的缓动曲线
    });

    const itemCount = this.data.items.length; // 10格
    const sectorAngle = 360 / itemCount; // 每格36度
    
    // 随机旋转：5-7圈 + 0-360度随机偏移
    const laps = 5 + Math.floor(Math.random() * 3);
    const randomOffset = Math.random() * 360;
    const totalRotation = laps * 360 + randomOffset;
    
    // 累积旋转（基于当前角度继续旋转）
    const newRotation = this.data.currentRotation + totalRotation;

    animation.rotate(newRotation).step();

    this.setData({
      animationData: animation.export(),
      currentRotation: newRotation
    });

    // 动画结束后计算结果
    setTimeout(() => {
      // 计算有效旋转角度（相对于初始位置）
      const effectiveRotation = newRotation - this.data.initialRotation;
      
      // 规范化角度到 [0, 360)
      const mod = (effectiveRotation % 360 + 360) % 360;
      
      // 指针角度(轮盘本地,从顶部顺时针)
      const pointerAngleFromTop = (360 - mod) % 360;
      
      // 用于分段判定角度(+半格)
      const pointerAngle = (pointerAngleFromTop + sectorAngle / 2) % 360;
      
      const index = Math.floor(pointerAngle / sectorAngle);
      
      // 处理浮点数精度可能导致的越界
      const selectedIndex = index >= itemCount ? 0 : index;
      const selectedItem = this.data.items[selectedIndex];

      this.setData({ 
        spinning: false,
        bearEyesClosed: false,  // 结束后睁眼
        showResult: true,
        resultItem: selectedItem
      });
      
    }, 4000);
  },

  hideResult() {
    this.setData({ showResult: false });
  },

  // 编辑菜单
  editMenu() {
    wx.navigateTo({ url: '/pages/menu-editor/index' });
  },

  // 底部导航跳转（模拟）
  switchNav(e) {
    const name = e.currentTarget.dataset.name;
    if (name === '食物轮盘') {
      // 已在食物轮盘页，不需要跳转
      return;
    }
    if (name === '吃喝玩乐') {
      wx.showToast({ title: '此功能开发中', icon: 'none' });
      return;
    }
    if (name === '食物盲盒') {
      wx.navigateTo({ 
        url: '/pages/pick/index',
        fail: (err) => {
          console.error('跳转失败:', err);
          wx.showToast({ title: '页面跳转失败', icon: 'none' });
        }
      });
      return;
    }
    if (name === '选择自由') {
      wx.navigateTo({ 
        url: '/pages/preferences/index',
        fail: (err) => {
          console.error('跳转失败:', err);
          wx.showToast({ title: '页面跳转失败', icon: 'none' });
        }
      });
      return;
    }
    wx.showToast({ title: `点击了${name}`, icon: 'none' });
  }
});
