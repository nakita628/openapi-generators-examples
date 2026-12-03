import { os } from '@orpc/server'
import * as v from 'valibot'
import { PresetSchema } from '../components'

export const postUpdatePreset = os
  .route({
    method: 'POST',
    path: '/update_preset',
    tags: ['プリセット'],
    summary: '既存のプリセットを更新する',
    description: '既存のプリセットを更新します。',
    successDescription: '更新したプリセットのプリセットID',
  })
  .input(PresetSchema)
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
