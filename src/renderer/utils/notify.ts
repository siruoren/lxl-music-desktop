/**
 * 软件消息通知（非阻塞式角标通知，替代居中弹窗）。
 *
 * 用于音源自带消息提醒与软件更新消息等场景：通知显示在窗口右上角，
 * 自动消失、点击即可关闭，不遮挡内容、不阻断任何操作（容器 pointer-events: none，
 * 仅通知卡片本身可交互）。UI 组件见 components/common/AppNotify.vue。
 */
import { reactive } from 'vue'

export interface NotifyItem {
  id: number
  message: string
  actionLabel?: string
  onAction?: () => void
  timeout: number
  timer?: number
}

/** 当前展示中的通知列表（新通知插入到末尾，最多同时保留 MAX_COUNT 条） */
export const notifyList = reactive<NotifyItem[]>([])

const MAX_COUNT = 5
const DEFAULT_TIMEOUT = 10000
let seed = 0

/** 移除指定通知（点击关闭 / 自动超时时调用） */
export const removeNotify = (id: number): void => {
  const index = notifyList.findIndex(item => item.id === id)
  if (index < 0) return
  const [item] = notifyList.splice(index, 1)
  if (item.timer) clearTimeout(item.timer)
}

/**
 * 显示一条消息通知（不影响当前软件的使用）。
 * @param message 消息内容（支持换行）
 * @param options.timeout 自动关闭时间（ms，默认 10s，最大 60s）
 * @param options.actionLabel 可选操作按钮文案（如「打开更新地址」）
 * @param options.onAction 操作按钮点击回调
 */
export const notify = (
  message: string,
  options: { timeout?: number, actionLabel?: string, onAction?: () => void } = {},
): void => {
  const id = ++seed
  const timeout = Math.min(Math.max(options.timeout ?? DEFAULT_TIMEOUT, 3000), 60000)
  const item: NotifyItem = {
    id,
    message,
    actionLabel: options.actionLabel,
    onAction: options.onAction,
    timeout,
  }
  // 超出上限时先移除最早的通知
  while (notifyList.length >= MAX_COUNT) removeNotify(notifyList[0].id)
  notifyList.push(item)
  item.timer = window.setTimeout(() => {
    removeNotify(id)
  }, timeout)
}

/** 执行通知的操作按钮并关闭该通知（组件调用） */
export const handleNotifyAction = (item: NotifyItem): void => {
  removeNotify(item.id)
  item.onAction?.()
}
