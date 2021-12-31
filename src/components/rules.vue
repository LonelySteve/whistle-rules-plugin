<template>
  <div class="content list">
    <div class="item">
      <div class="name">{{ messages.defaultRule }}</div>
      <el-switch v-model="defaultEnabled" @change="changeDefault"></el-switch>
    </div>
    <div class="item" v-for="(item, index) in rules" :key="index">
      <div class="name">{{ item.name }}</div>
      <el-switch v-model="item.selected" @change="change(item)"></el-switch>
    </div>
  </div>
</template>

<script setup>
import {messages} from "../uses/useI18nMessage.js";
import {defaultEnabled, rules, init} from "../uses/useInit.js";
import {reload} from "../uses/useUtils.js";

const {bService, bContextMenu} = chrome.extension.getBackgroundPage();

const setEnable = async (item, enable) => {
  await bService.setRuleEnable(item, enable);
  await init();
  await reload();
  await bContextMenu.setMenu();
}
const change = (item) => {
  setEnable(item, item.selected);
  bContextMenu.setMenu();
}
const changeDefault = async (value) => {
  await bService.changeDefaultRule(value);
  await init();
  await reload();
  await bContextMenu.setMenu();
}
</script>

<style scoped lang="scss">
.list {
  .item {
    height: 20px;
    line-height: 20px;
    margin: 8px 0;
    display: flex;

    &:first-child {
      margin-top: 0;
    }

    &:last-child {
      margin-bottom: 0;
    }

    .el-switch {
      width: 40px;
      margin-left: 20px;
    }

    .name {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      color: #606267;
      flex: 1;
    }
  }
}
</style>
