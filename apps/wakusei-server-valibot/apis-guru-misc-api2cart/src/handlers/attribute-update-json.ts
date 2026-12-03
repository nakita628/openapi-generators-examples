import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAttributeUpdateJson = os
  .route({
    method: 'POST',
    path: '/attribute.update.json',
    tags: ['attribute'],
    description: 'Update attribute data',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      name: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ updated: v.boolean() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
