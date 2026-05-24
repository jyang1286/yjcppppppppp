<template>
  <div class="container">
    <!-- 顶部组件（全局组件） -->
    <HospitalTop />

    <!-- 路由组件内容区域 -->
    <div class="content">
      <!-- 路由展示 -->
      <router-view></router-view>
    </div>

    <!-- 底部组件（全局组件） -->
    <HospitalBottom />
  </div>
</template>

<script setup lang="ts">
// 全局组件无需导入，直接使用即可
</script>

<style scoped lang="scss">
.container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color:#fff;

  .content {
    width: 1200px;
    min-height: 700px;
    margin: 100px auto 0; /* ⭐关键：顶出 header */
  }
}
</style>
