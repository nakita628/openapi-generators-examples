import { os } from '@orpc/server'
import { type } from 'arktype'
import { PresetSchema } from '../components'

export const postAddPreset = os
  .route({
    method: 'POST',
    path: '/add_preset',
    tags: ['プリセット'],
    summary: '新しいプリセットを追加する',
    description: '新しいプリセットを追加します。',
    successDescription: '追加したプリセットのプリセットID',
  })
  .input(PresetSchema)
  .output(type('number.integer'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
