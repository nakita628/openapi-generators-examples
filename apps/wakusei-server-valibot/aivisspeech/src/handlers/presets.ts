import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(PresetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
