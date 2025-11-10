<script setup lang="ts">
useHead({
  title: 'My App',
  meta: [
    { name: 'description', content: 'My amazing site.' },
  ],
  bodyAttrs: {
    class: 'test',
  },

})
definePageMeta({
  layout: 'default',
  validate: (_route) => {
    // console.log(_route, 'route')
    return true
  },
})
const counterStore = useCounterStore()
interface Data {
  data: any[]
  status: number
  msg: string
  success: boolean
}
/**
 * 数据获取
 * 使用 useFetch 获取游戏管理列表数据
 *
 * 关键配置说明：
 * - key: 确保请求的唯一性，避免缓存冲突
 * - server: false 表示不在服务端执行请求（仅客户端），避免阻塞 SSR
 * - lazy: false 表示立即执行请求，不等待组件挂载
 *
 * ⚠️ 重要：不要使用 await，否则会阻塞组件渲染！
 * 移除 await 后，组件会立即渲染，然后根据 pending 状态显示加载中
 */
const { data, status, refresh, pending, error } = useFetch<Data>('/api/game-manage/list', {
  method: 'POST',
  body: { page: 1, pageSize: 10 },
  // 确保请求的唯一性，避免缓存问题
  key: 'game-manage-list',
  // 不在服务端执行请求（仅客户端），避免阻塞页面渲染
  // 如果需要在 SSR 时也获取数据，可以设置为 true，但会阻塞首次渲染
  server: false,
  // 立即执行请求（不等待组件挂载）
  lazy: false,
})

// 监听数据变化，用于调试
// watch([data, status, pending, error], ([newData, newStatus, newPending, newError]) => {
//   console.log('[useFetch] 状态变化:', {
//     data: newData,
//     status: newStatus,
//     pending: newPending,
//     error: newError,
//   })
// }, { immediate: true })

onMounted(() => {
  // console.log('[onMounted] 组件已挂载，当前数据状态:', { data, status, pending, error })
  // // 如果数据为空且没有 pending，可能是请求没有执行，手动触发
  // if (!data.value && !pending.value && !error.value) {
  //   console.log('[onMounted] 数据为空，尝试手动执行请求')
  //   execute()
  // }
})
</script>

<template>
  <div>
    this is a about page
    <div>
      {{ counterStore.count }}
    </div>
    <div>
      <div>数据获取示例</div>
      <div>
        状态 status: {{ status }}
      </div>
      <div v-if="pending">
        加载中...
      </div>
      <div v-else-if="error" class="text-red-500">
        请求错误: {{ error }}
      </div>
      <div v-else>
        <div>
          <div> 数据</div>
          <div v-for="item in data?.data" :key="item.id">
            {{ item.id }}-{{ item.name }}
          </div>
        </div>
        <div v-if="!data" class="text-yellow-500">
          提示: 数据为空，请检查后端服务是否启动（http://localhost:3008）
        </div>
      </div>
    </div>
    <div />
    <div class="flex gap-2">
      <button class="border px-4 rounded-md bg-blue-500 text-white" @click="counterStore.increment">
        +
      </button>
      <button class="border px-4 rounded-md bg-red-500 text-white" @click="counterStore.decrement">
        -
      </button>
    </div>
    <div>
      <Test />

      <NuxtLink to="/about/system1">
        system1
      </NuxtLink>
      <NuxtLink to="/about/system2">
        system2
      </NuxtLink>
      <NuxtPage />
      <div>
        {{ sum(1, 2) }}
      </div>
    </div>
    <div>
      <div><span class="text-2xl font-bold dark:text-white"> 数据获取示例 </span></div>
      <div class="mt-4">
        <button class="border px-4 rounded-md bg-blue-500 text-white" @click="refresh()">
          重复获取数据
        </button>
      </div>
    </div>
  </div>
</template>
