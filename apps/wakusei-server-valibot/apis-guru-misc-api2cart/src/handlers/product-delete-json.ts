import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteProductDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.delete.json',
    tags: ['product'],
    description: 'Product delete',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ delete_items: v.pipe(v.number(), v.integer()) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
