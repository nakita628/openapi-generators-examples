import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('削除するプリセットのプリセットID'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
