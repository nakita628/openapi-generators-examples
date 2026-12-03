import { os } from '@orpc/server'
import * as z from 'zod'

export const getWebhookEventsJson = os
  .route({
    method: 'GET',
    path: '/webhook.events.json',
    tags: ['webhook'],
    description: 'List all Webhooks that are available on this store.',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z
        .object({
          events: z
            .array(
              z.object({
                action: z.string().exactOptional(),
                entity: z.string().exactOptional(),
                webhook_name: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
