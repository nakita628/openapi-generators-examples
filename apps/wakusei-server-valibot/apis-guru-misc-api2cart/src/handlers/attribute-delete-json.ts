import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteAttributeDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/attribute.delete.json',
    tags: ['attribute'],
    description: 'Delete attribute from store',
    successDescription: 'successful operation',
  })
  .input(v.object({ store_id: v.optional(v.string()), id: v.string() }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ deleted: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
