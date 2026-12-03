import { os } from '@orpc/server'
import * as z from 'zod'

export const postWebhookCreateJson = os
  .route({
    method: 'POST',
    path: '/webhook.create.json',
    tags: ['webhook'],
    description: 'Create webhook on the store and subscribe to it.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      entity: z.string(),
      action: z.string(),
      callback: z.string().exactOptional(),
      label: z.string().exactOptional(),
      fields: z.string().default('force_all').exactOptional(),
      active: z.stringbool().default(true).exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
