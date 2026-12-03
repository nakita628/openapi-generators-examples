import { os } from '@orpc/server'
import * as z from 'zod'

export const postDeletePreset = os
  .route({
    method: 'POST',
    path: '/delete_preset',
    tags: ['プリセット'],
    summary: '既存のプリセットを削除する',
    description: '既存のプリセットを削除します。',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '削除するプリセットのプリセットID' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
