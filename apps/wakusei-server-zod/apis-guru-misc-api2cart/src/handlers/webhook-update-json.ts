import { os } from '@orpc/server'
import * as z from 'zod'

export const putWebhookUpdateJson = os
  .route({
    method: 'PUT',
    path: '/webhook.update.json',
    tags: ['webhook'],
    description: 'Update Webhooks parameters.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      callback: z.string().exactOptional(),
      label: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      active: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
