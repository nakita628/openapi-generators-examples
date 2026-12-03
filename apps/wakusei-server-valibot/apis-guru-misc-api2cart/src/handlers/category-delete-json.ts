import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteCategoryDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/category.delete.json',
    tags: ['category'],
    description: 'Delete category in store',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ deleted: v.boolean() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
