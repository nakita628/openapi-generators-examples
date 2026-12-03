import { os } from '@orpc/server'
import * as z from 'zod'
import { WebhookSchema } from '../components'

export const getWebhookListJson = os
  .route({
    method: 'GET',
    path: '/webhook.list.json',
    tags: ['webhook'],
    description: 'List registered webhook on the store.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      params: z.string().default('id,entity,action,callback').exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      entity: z.string().exactOptional(),
      action: z.string().exactOptional(),
      active: z.stringbool().exactOptional(),
      ids: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ webhook: z.array(WebhookSchema).exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
