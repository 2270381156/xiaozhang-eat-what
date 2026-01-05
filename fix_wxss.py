
import os

file_path = r'c:\Users\zg\Desktop\小张今天吃什么\pages\pick\index.wxss'
content = r'''/* pages/pick/index.wxss */
page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100%;
  color: #fff;
}

.container {
  padding: 20rpx;
  padding-bottom: 140rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header {
  text-align: center;
  margin-bottom: 30rpx;
}

.title {
  font-size: 48rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
  text-shadow: 2rpx 2rpx 4rpx rgba(0,0,0,0.3);
}

.subtitle {
  font-size: 28rpx;
  opacity: 0.9;
}

.counter {
  display: inline-block;
  padding: 10rpx 30rpx;
  background: rgba(255,255,255,0.25);
  border-radius: 30rpx;
  margin-top: 20rpx;
  font-weight: 600;
  font-size: 28rpx;
}

/* 菜单标签 */
.menu-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20rpx;
  margin-bottom: 40rpx;
  width: 100%;
}

.menu-tag {
  padding: 16rpx 32rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
  background: rgba(255,255,255,0.2);
  color: #fff;
  transition: all 0.3s;
  border: 2rpx solid transparent;
}

.menu-tag.active {
  background: #fff;
  color: #764ba2;
  border-color: #fff;
  box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.2);
  font-weight: bold;
}

/* 盲盒网格 */
.blindbox-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20rpx;
  width: 100%;
  margin-bottom: 40rpx;
}

.blindbox-card {
  position: relative;
  width: 100%;
  padding-bottom: 100%; /* 1:1 Aspect Ratio */
  perspective: 1000rpx;
}

.card-inner {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.blindbox-card.flipped .card-inner {
  transform: rotateY(180deg);
}

.card-front,
.card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  box-shadow: 0 8rpx 20rpx rgba(0,0,0,0.2);
}

.card-front {
  background: linear-gradient(135deg, #ffd89b 0%, #19547b 100%);
  border: 4rpx solid rgba(255,255,255,0.4);
}

.card-front .icon {
  font-size: 60rpx;
  margin-bottom: 10rpx;
}

.card-front .text {
  font-size: 24rpx;
  font-weight: bold;
  text-shadow: 1rpx 1rpx 2rpx rgba(0,0,0,0.3);
}

.card-back {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border: 4rpx solid rgba(255,255,255,0.6);
  transform: rotateY(180deg);
  padding: 10rpx;
  box-sizing: border-box;
}

.blindbox-card.selected .card-back {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-color: #fff;
  box-shadow: 0 0 30rpx rgba(79, 172, 254, 0.6);
}

.card-back .emoji {
  font-size: 50rpx;
  margin-bottom: 10rpx;
}

.card-back .name {
  font-size: 24rpx;
  font-weight: bold;
  text-align: center;
  line-height: 1.3;
  text-shadow: 1rpx 1rpx 2rpx rgba(0,0,0,0.3);
}

/* 底部按钮 */
.actions {
  display: flex;
  gap: 30rpx;
  margin-top: 20rpx;
}

.btn {
  padding: 20rpx 60rpx;
  border-radius: 50rpx;
  font-size: 30rpx;
  font-weight: bold;
  border: none;
  box-shadow: 0 6rpx 20rpx rgba(0,0,0,0.2);
}

.btn-reset {
  background: rgba(255,255,255,0.3);
  color: #fff;
}

.btn-start {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: #fff;
}

.btn-start[disabled] {
  opacity: 0.5;
  background: #ccc;
}

/* 底部导航栏 */
.bottom-tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 120rpx;
  background-color: #f8f8f8;
  display: flex;
  justify-content: space-around;
  align-items: center;
  border-top: 1rpx solid #e5e5e5;
  padding-bottom: 20rpx;
  z-index: 100;
}

.tab-bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 22rpx;
  color: #999;
}

.tab-bar-item.active {
  color: #ff6b4a;
}

.icon-text {
  font-size: 40rpx;
  line-height: 50rpx;
  margin-bottom: 6rpx;
}
'''

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)
