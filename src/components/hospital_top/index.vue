<template>
  <div>
    <div class="top">
      <!-- 内容区域 -->
      <div class="content">
        <!-- 左侧 -->
        <div class="left">
          <img src="../../assets/images/2.png" alt="" />
          <p>尚医通 预约挂号平台</p>
        </div>
        <!-- 右侧 -->
        <div class="right">
          <p class="help">帮助中心</p>
          <p class="login">登陆注册</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.top {
  position: fixed;
  top: 0;
  z-index: 999;
  width: 100%;
  height: 100px;
  background-color: #fff;
  border-bottom: 2px solid rgb(250, 250, 250);
  display: flex;
  justify-content: center;

  .content {
    width: 1200px;
    height: 100px;
    display: flex;
    justify-content: space-between;


    .left {
      display: flex;
      justify-content: center;
      align-items: center;
      img {
        width: 50px;
        height: 50px;
        margin-right: 20px;
      }
      p {
        font-size: 20px;
        color: #55a6fe;
      }
    }

    .right {
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 20px;
      color: #55a6fe;
      .help {
        margin-right: 20px;
      }
    }
  }
}
</style>
