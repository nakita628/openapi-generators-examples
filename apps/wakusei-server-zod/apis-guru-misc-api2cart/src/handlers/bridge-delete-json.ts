import { os } from '@orpc/server'
import * as z from 'zod'

export const postBridgeDeleteJson = os
  .route({
    method: 'POST',
    path: '/bridge.delete.json',
    tags: ['bridge'],
    description: 'Delete bridge from the store.',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
