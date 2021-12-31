<template>
  <div class="content">
    <el-form label-width="80px" size="mini">
      <el-form-item :label="messages.multiple">
        <el-switch v-model="allowMultipleChoice" @change="setAllowMultipleChoice"></el-switch>
        <span class="help-inline">{{ messages.tip_multiple }}</span>
      </el-form-item>
      <el-form-item :label="messages.refresh">
        <el-switch v-model="autoRefresh" @change="setAutoRefresh"></el-switch>
        <span class="help-inline">{{ messages.tip_refresh }}</span>
      </el-form-item>
      <el-form-item label="Port">{{ server.port }}</el-form-item>
      <el-form-item label="IPv4">
        <div v-for="item in server.ipv4" class="copy-list">
          <div class="text">{{ item }}</div>
          <span class="btn-copy" :data-clipboard-text="item">
                                        <i class="el-icon-tickets"></i>
                                        <i class="el-icon-tickets"></i>
                                    </span>
        </div>
      </el-form-item>
      <el-form-item>
        <a @click="handleSetShortcut" target="_blank" class="link">{{ messages.shortcut }}</a>
      </el-form-item>
      <el-form-item>
        <a v-bind:href="apiUrl" target="_blank" class="link">
          {{ messages.moreSettings }}</a>
      </el-form-item>
    </el-form>
  </div>

</template>

<script setup>
import {messages} from "../uses/useI18nMessage.js";
import {allowMultipleChoice, autoRefresh, server, apiUrl, init} from "../uses/useInit.js";
import {onMounted} from "vue";
import Clipboard from "clipboard";

const {bStorage, bProxy, bService, bContextMenu} = chrome.extension.getBackgroundPage();
const setAllowMultipleChoice = async (value) => {
  await bService.setAllowMultipleChoice(value);
  await init();
  await bContextMenu.setMenu();
};
const setAutoRefresh = () => {
  bStorage.set('auto-refresh', autoRefresh.value);
  bContextMenu.setMenu();
}
const handleSetShortcut = () => {
  chrome.tabs.create({url: 'chrome://extensions/shortcuts'})
};
onMounted(()=>{
  new Clipboard('.btn-copy')
})
</script>

<style scoped lang="scss">

.copy-list {
  display: flex;
  align-items: center;
  border-bottom: 1px dashed #efefef;

  .text {
    flex: 1;
  }

  .btn-copy {
    cursor: pointer;
    color: #409EFF;

    i:first-child {
      transform: translate(15px, -2px);
    }

    i:last-child {
      background: #ffffff;
      transform: translate(-2px, 1px);
    }
  }
}

</style>
