import { os } from '@orpc/server'
import * as v from 'valibot'

export const postProductStoreAssignJson = os
  .route({
    method: 'POST',
    path: '/product.store.assign.json',
    tags: ['product'],
    description: 'Assign product to store',
    successDescription: 'successful operation',
  })
  .input(v.object({ product_id: v.string(), store_id: v.string() }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
