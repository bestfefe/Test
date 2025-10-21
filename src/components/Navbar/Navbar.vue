<template>
  <div class="navbar-wrapper">
    <!-- 一级目录（水平） -->
    <a-menu mode="horizontal">
      <a-menu-item
        v-for="item in treeData"
        :key="item.value"
        :ref="(el) => (menuRefs[item.value] = el)"
        class="top-menu"
        @mouseenter="showSubMenu(item)"
      >
        <span>{{ item.label }}</span>
        <icon-down class="arrow-icon" />
      </a-menu-item>
    </a-menu>

    <!-- 二级及以下 -->
    <div
      v-if="activeSubTree"
      class="submenu-wrapper"
      :style="submenuStyle"
      @mouseleave="hideMenus"
    >
      <!-- 二级菜单 -->
      <div class="submenu-vertical">
        <div
          v-for="sub in activeSubTree.children"
          :key="sub.value"
          class="submenu-item"
          @mouseenter="showThirdMenu(sub)"
        >
          {{ sub.label }}
          <icon-right class="arrow-icon" />
        </div>
      </div>

      <!-- 三级及四级菜单 -->
      <div v-if="activeThirdTree" class="submenu-horizontal">
        <div
          v-for="third in activeThirdTree.children"
          :key="third.value"
          class="third-block"
        >
          <!-- 三级标题 -->
          <div class="third-title">{{ third.label }}</div>

          <!-- 四级菜单 -->
          <div
            v-if="third.children && third.children.length"
            class="fourth-list"
          >
            <div
              v-for="fourth in third.children"
              :key="fourth.value"
              class="fourth-item"
            >
              {{ fourth.label }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, nextTick } from 'vue';
import { IconDown, IconRight } from '@arco-design/web-vue/es/icon';
import { menuData } from '@/mock/menu';
import { buildTree } from '@/utils/buildTree';

const treeData = ref(buildTree(menuData));
const activeSubTree = ref(null);
const activeThirdTree = ref(null);
const submenuStyle = reactive({
  position: 'absolute',
  left: '0px',
  top: '0px',
});
const menuRefs = {};

const showSubMenu = async (item) => {
  activeSubTree.value = item;
  activeThirdTree.value = null;
  await nextTick();
  const el = menuRefs[item.value]?.$el;
  if (el) {
    const rect = el.getBoundingClientRect();
    submenuStyle.left = `${rect.left - 15}px`;
    submenuStyle.top = `${rect.bottom - 15}px`;
  }
};

const showThirdMenu = (sub) => {
  activeThirdTree.value = sub.children ? sub : null;
};

const hideMenus = () => {
  activeSubTree.value = null;
  activeThirdTree.value = null;
};
</script>

<style scoped>
.top-menu {
  color: #000000;
  font-size: 14px;
  font-weight: 400;
}
.navbar-wrapper {
  position: relative;
}
.navbar-wrapper > .arco-menu {
  border-bottom: 1px solid #000;
}
.arco-menu-item {
  margin-bottom: -20px;
}

/* 二级菜单容器 */
.submenu-wrapper {
  position: absolute;
  display: flex;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 100;
}

/* 二级菜单列表 */
.submenu-vertical {
  background: #f3f5f7;
  min-width: 134px;
  min-height: 23px;
  padding: 4px;
  font-size: 12px;
  font-weight: 400;
  border-right: 1px solid #eee;
  display: flex;
  flex-direction: column;
}

.submenu-item {
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  cursor: pointer;
  white-space: nowrap;
}
.submenu-item:hover {
  color: #102490;
}

/* 三级菜单容器：横向排列 */
.submenu-horizontal {
  display: flex;
  flex-wrap: wrap; /* 超出宽度自动换行 */
  padding: 8px 4px;
  gap: 8px 4px; /* 每个三级块之间的间距 */
  min-width: 681px;
  max-width: 611px;
}

/* 每个三级模块 */
.third-block {
  display: flex;
  flex-direction: column;
  padding-top: 0;
}

/* 三级标题 */
.third-title {
  display: inline;
  width: fit-content;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 400;
  margin-bottom: 4px;
  margin-top: -4px;
  background-color: #f2f3f9;
  color: #102490;
}

/* 四级列表 */
.fourth-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 8px;
  padding-left: 16px;
}

/* 四级项 */
.fourth-item {
  background-color: #f3f5f7;
  color: #000000;
  padding: 4px 8px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 400;
}
.fourth-item:hover {
  color: #165dff;
}

/* 图标 */
.arrow-icon {
  margin-left: 8px;
  font-size: 12px;
  color: #000000;
}
</style>
