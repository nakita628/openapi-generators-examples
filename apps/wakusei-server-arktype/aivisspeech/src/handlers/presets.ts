import { os } from '@orpc/server'
import { type } from 'arktype'
import { PresetSchema } from '../components'

export const getPresets = os
  .route({
    method: 'GET',
    path: '/presets',
    tags: ['プリセット'],
    summary: 'エンジンが保持しているプリセットの設定を取得する',
    description: 'エンジンが保持しているプリセットの設定を返します。',
    successDescription: 'プリセットのリスト',
  })
  .output(type(PresetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
