import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteWebhookDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/webhook.delete.json',
    tags: ['webhook'],
    description: 'Delete registered webhook on the store.',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
