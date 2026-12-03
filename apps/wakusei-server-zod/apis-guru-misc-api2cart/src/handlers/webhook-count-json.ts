import { os } from '@orpc/server'
import * as z from 'zod'

export const getWebhookCountJson = os
  .route({
    method: 'GET',
    path: '/webhook.count.json',
    tags: ['webhook'],
    description: 'Count registered webhooks on the store.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      entity: z.string().exactOptional(),
      action: z.string().exactOptional(),
      active: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ webhook_count: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
