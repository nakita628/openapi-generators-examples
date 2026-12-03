import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteCartMetaDataUnsetJson = os
  .route({
    method: 'DELETE',
    path: '/cart.meta_data.unset.json',
    tags: ['cart'],
    description: 'Unset meta data for a specific entity',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      entity_id: v.string(),
      entity: v.optional(v.optional(v.string(), 'product')),
      store_id: v.optional(v.string()),
      key: v.string(),
      id: v.string(),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ status: v.boolean() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
