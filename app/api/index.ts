/**
 * API 接口定义
 *
 * 使用底层封装的 request 函数定义具体的 API 接口
 * 这些函数可以在任何地方使用（组件、composables、中间件、服务端等）
 */

import type { ApiResponse } from '~/utils/request'
import { get, post } from '~/utils/request'

/**
 * 游戏管理相关接口
 */
export const gameManageApi = {
  /**
   * 获取游戏列表
   */
  getList(params: { page: number, pageSize: number }) {
    return post<Array<{ id: number, name: string }>>('/api/game-manage/list', params)
  },

  // /**
  //  * 获取游戏详情
  //  */
  // getDetail(id: number) {
  //   return get<{ id: number, name: string }>(`/api/game-manage/${id}`)
  // },

  // /**
  //  * 创建游戏
  //  */
  // create(data: { name: string }) {
  //   return post('/api/game-manage/create', data)
  // },

}
