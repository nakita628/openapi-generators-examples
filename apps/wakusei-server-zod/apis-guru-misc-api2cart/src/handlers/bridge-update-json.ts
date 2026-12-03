import { os } from '@orpc/server'
import * as z from 'zod'

export const postBridgeUpdateJson = os
  .route({
    method: 'POST',
    path: '/bridge.update.json',
    tags: ['bridge'],
    description: 'Update bridge in the store.',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z.object({ updated: z.boolean().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
