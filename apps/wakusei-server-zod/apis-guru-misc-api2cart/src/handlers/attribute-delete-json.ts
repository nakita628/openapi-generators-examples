import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteAttributeDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/attribute.delete.json',
    tags: ['attribute'],
    description: 'Delete attribute from store',
    successDescription: 'successful operation',
  })
  .input(z.object({ store_id: z.string().exactOptional(), id: z.string() }))
  .output(
    z.object({
      result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
