<script setup lang="ts">
import { gameManageApi } from '~/api'
/**
 * 使用示例：在组件中使用封装的 API
 *
 * 方案一：使用 useApi（推荐）
 * 享受响应式、缓存、SSR 等特性
 */

// 使用 useApi 包裹 API 调用
// 这会返回响应式的 data, pending, error, refresh 等
const { data, pending, error, refresh } = useApi(
  () => gameManageApi.getList({ page: 1, pageSize: 10 }),
  {
    key: 'game-list', // 缓存 key，相同 key 的请求会被缓存
    server: true, // SSR 支持
  },
)

/**
 * 方案二：直接使用 useFetch（更灵活）
 * 如果你需要更多控制，可以直接使用 useFetch
 */
// const { data, pending, error } = await useFetch('/api/game-manage/list', {
//   method: 'POST',
//   body: { page: 1, pageSize: 10 },
//   key: 'game-list',
// })
</script>

<template>
  <div>
    <div v-if="pending">
      加载中...
    </div>
    <div v-else-if="error" class="text-red-500">
      错误: {{ error }}
    </div>
    <div v-else>
      <div v-for="item in data?.data" :key="item.id">
        {{ item.name }}
      </div>
      <button @click="refresh()">
        刷新
      </button>
    </div>
  </div>
</template>
