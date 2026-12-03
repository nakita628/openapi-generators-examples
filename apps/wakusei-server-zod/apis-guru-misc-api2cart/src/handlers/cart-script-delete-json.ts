import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteCartScriptDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/cart.script.delete.json',
    tags: ['cart'],
    description: 'Remove script from the storefront',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.string(), store_id: z.string().exactOptional() }))
  .output(
    z.object({
      result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
