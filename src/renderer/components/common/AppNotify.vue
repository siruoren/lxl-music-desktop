<template>
  <div class="app-notify" :class="$style.notify" aria-hidden="true">
    <transition-group name="app-notify">
      <section
        v-for="item in notifyList"
        :key="item.id"
        :class="$style.item"
        :title="$t('close')"
        @click="removeNotify(item.id)"
      >
        <div :class="$style.message">{{ item.message }}</div>
        <div :class="$style.footer">
          <button
            v-if="item.actionLabel"
            :class="$style.actionBtn"
            @click.stop="handleNotifyAction(item)"
          >{{ item.actionLabel }}</button>
          <span :class="$style.closeBtn" @click.stop="removeNotify(item.id)">✕</span>
        </div>
      </section>
    </transition-group>
  </div>
</template>

<script setup>
import { notifyList, removeNotify, handleNotifyAction } from '@renderer/utils/notify'
</script>

<style lang="less" module>
@import '../../assets/styles/variables.less';

.notify {
  position: fixed;
  top: 44px;
  right: 14px;
  z-index: 300;
  display: flex;
  flex-flow: column nowrap;
  align-items: flex-end;
  gap: 10px;
  // 容器不拦截任何点击，仅通知卡片本身可交互 —— 通知不影响当前软件的使用
  pointer-events: none;
}

.item {
  pointer-events: auto;
  max-width: 320px;
  padding: 10px 12px;
  border-radius: @radius-border;
  background-color: var(--color-content-background);
  border: 1px solid var(--color-primary-light-100-alpha-300);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.18);
  cursor: pointer;
  user-select: none;
}

.message {
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 12px;
  line-height: 1.5;
  max-height: 180px;
  overflow-y: auto;
}

.footer {
  margin-top: 6px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
}

.actionBtn {
  border: none;
  background: transparent;
  color: var(--color-primary);
  font-size: 12px;
  cursor: pointer;
  padding: 2px 4px;

  &:hover {
    text-decoration: underline;
  }
}

.closeBtn {
  font-size: 12px;
  opacity: .6;
  cursor: pointer;

  &:hover {
    opacity: 1;
  }
}
</style>

<style lang="less">
@import '../../assets/styles/variables.less';

// transition-group 的过渡类名无法走 CSS Module，这里用全局类名（限定于 .app-notify 内）
.app-notify-enter-active,
.app-notify-leave-active {
  transition: transform @transition-normal, opacity @transition-normal;
}
.app-notify-enter-from,
.app-notify-leave-to {
  transform: translateX(24px);
  opacity: 0;
}
</style>
