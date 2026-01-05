# 转盘功能实现说明

## 修复内容总结

### 1. 转盘格子初始布局修正 ✅
**文件**: `index.wxml`

格子旋转角度设置为 `(index - 0.5) * anglePerDish`:
- 第0个格子中心位于: -18° (10个格子时,anglePerDish = 36°)
- 第1个格子中心位于: 18°
- 第i个格子中心位于: (i - 0.5) × 36°

这样确保了第0个格子的**中心**对齐-18度,而不是左边界对齐0度。

### 2. 箭头指示器对齐 ✅
**文件**: `index.wxml`, `index.wxss`

箭头通过CSS定位在转盘右侧(0度方向):
```css
.arrow-pointer {
  position: absolute;
  right: -20rpx;
  top: 50%;
  transform: translateY(-50%);
  border-left: 30rpx solid #FF0000; /* 红色三角形箭头 */
}
```

### 3. 选中索引计算逻辑修正 ✅
**文件**: `index.js` - `startSpin()` 方法

**核心逻辑**:
```javascript
// 1. 随机选择目标格子
const targetIndex = Math.floor(Math.random() * dishCount);

// 2. 计算目标格子中心角度(与WXML布局一致)
const targetCenterAngle = (targetIndex - 0.5) * anglePerDish;

// 3. 计算旋转角度(顺时针旋转,让目标格子中心转到0度)
const finalAngle = spins * 360 - targetCenterAngle;

// 4. 直接使用targetIndex作为选中索引(无需复杂计算)
this.setData({ selectedIndex: targetIndex });
```

**关键改进**:
- 移除了复杂的反向计算逻辑
- 直接使用预定的 `targetIndex`,因为旋转角度已经精确计算
- 避免了角度标准化可能导致的浮点数误差

### 4. 选中格子高亮效果 ✅
**文件**: `index.wxml`, `index.wxss`

**WXML动态class绑定**:
```html
<view class="wheel-item {{selectedIndex === index ? 'selected' : ''}}">
```

**CSS高亮样式**:
```css
.wheel-item.selected .dish-name {
  color: #FFFFFF;
  text-shadow: 2rpx 2rpx 4rpx rgba(0,0,0,0.8);
  font-size: 32rpx;
  animation: pulse 0.5s ease-in-out;
}
```

### 5. 锥形渐变背景优化 ✅
**文件**: `index.js` - `buildWheelStyle()` 方法

为每个格子生成不同颜色的锥形渐变:
```javascript
buildWheelStyle() {
  const dishCount = this.data.wheelDishes.length;
  const anglePerDish = 360 / dishCount;
  const colors = ['#FF6B6B', '#4ECDC4', '#FFD93D', ...];
  
  let gradientStops = [];
  for (let i = 0; i < dishCount; i++) {
    const startAngle = i * anglePerDish;
    const endAngle = (i + 1) * anglePerDish;
    // 选中格子使用红色,其他格子使用预设颜色
    const color = i === this.data.selectedIndex ? '#FF0000' : colors[i % colors.length];
    gradientStops.push(`${color} ${startAngle}deg ${endAngle}deg`);
  }
  
  return `background: conic-gradient(${gradientStops.join(', ')});`;
}
```

## 数学原理说明

### 格子布局
假设有10个格子(anglePerDish = 36°):

| 格子索引 | 旋转角度 | 中心位置 | 覆盖范围 |
|---------|---------|---------|---------|
| 0 | -18° | -18° | [-36°, 0°) |
| 1 | 18° | 18° | [0°, 36°) |
| 2 | 54° | 54° | [36°, 72°) |
| ... | ... | ... | ... |

### 旋转计算
要让第3个格子(中心在54°)被箭头(0°)指中:
- 需要旋转: -54° (逆时针54°,或顺时针306°)
- 加上5圈效果: 5×360 - 54 = 1746°

### 高亮持久化
- **开始旋转时**: `selectedIndex = -1` (清除上次高亮)
- **旋转结束后**: `selectedIndex = targetIndex` (显示本次高亮)
- **下次旋转**: 再次清除,重新计算

## 测试要点

1. ✅ 转盘应该有10个格子,每个格子显示一道菜名
2. ✅ 点击中心按钮开始旋转
3. ✅ 旋转5圈后停止在随机位置
4. ✅ 箭头精确指向选中格子的中心
5. ✅ 选中格子背景变为红色
6. ✅ 选中格子文字放大并有脉冲动画
7. ✅ 下方显示选中的菜品卡片

## 已知限制

- 转盘最多显示10个格子(为了视觉效果)
- 如果菜品不足10个,显示所有可用菜品
- 考虑用户过敏偏好过滤菜品
