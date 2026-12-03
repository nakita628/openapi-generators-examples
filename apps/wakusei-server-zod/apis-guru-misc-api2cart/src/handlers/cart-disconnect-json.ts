import { os } from '@orpc/server'
import * as z from 'zod'

export const getCartDisconnectJson = os
  .route({
    method: 'GET',
    path: '/cart.disconnect.json',
    tags: ['cart'],
    description: 'Disconnect with the store and clear store session data.',
    deprecated: true,
    successDescription: 'successful operation',
  })
  .input(z.object({ delete_bridge: z.stringbool().default(false).exactOptional() }))
  .output(
    z.object({
      result: z.object({ connection: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
