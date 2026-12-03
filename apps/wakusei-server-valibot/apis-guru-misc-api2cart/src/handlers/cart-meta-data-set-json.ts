import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCartMetaDataSetJson = os
  .route({
    method: 'POST',
    path: '/cart.meta_data.set.json',
    tags: ['cart'],
    description: 'Set meta data for a specific entity',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      entity_id: v.string(),
      entity: v.optional(v.optional(v.string(), 'product')),
      store_id: v.optional(v.string()),
      key: v.string(),
      value: v.string(),
      namespace: v.string(),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
