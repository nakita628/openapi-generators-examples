import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteCartDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/cart.delete.json',
    tags: ['cart'],
    description: 'Remove store from API2Cart',
    successDescription: 'successful operation',
  })
  .input(z.object({ delete_bridge: z.stringbool().default(true).exactOptional() }))
  .output(
    z.object({
      result: z.object({ store: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
