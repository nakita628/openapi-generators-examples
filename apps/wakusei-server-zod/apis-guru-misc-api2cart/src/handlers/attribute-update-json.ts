import { os } from '@orpc/server'
import * as z from 'zod'

export const postAttributeUpdateJson = os
  .route({
    method: 'POST',
    path: '/attribute.update.json',
    tags: ['attribute'],
    description: 'Update attribute data',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      name: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ updated: z.boolean().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
