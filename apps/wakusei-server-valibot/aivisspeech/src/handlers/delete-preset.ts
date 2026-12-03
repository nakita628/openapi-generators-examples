import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('削除するプリセットのプリセットID'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
