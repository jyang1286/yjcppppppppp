<template>
  <div class="bottom">
    <div class="content">
      <div class="left">京ICP备 05002081-1 京公网安备 11010502002525号</div>
      <div class="right">
        <span>联系我们</span>
        <span>合作伙伴</span>
        <span>用户协议</span>
        <span>隐私协议</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.bottom {
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 70px;
  background-color: #6d9df0;
  display: flex;
  justify-content: center;

  .content {
    width: 1200px;
    height: 100%;
    background-color: #6d9df0;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .left {
      font-size: 14px;
      color: #fff;
    }

    .right {
      font-size: 14px;
      color: #fff;
      display: flex;
      justify-content: space-between;
      width: 300px;

      span {
        cursor: pointer;
      }
    }
  }
}
</style>
