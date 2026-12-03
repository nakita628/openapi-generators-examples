import { os } from '@orpc/server'
import * as z from 'zod'
import { A2CDateTimeSchema } from '../components'

export const getAccountFailedWebhooksJson = os
  .route({
    method: 'GET',
    path: '/account.failed_webhooks.json',
    tags: ['account'],
    description: 'List webhooks that was not delivered to the callback.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      ids: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          all_failed_webhook: z.string().exactOptional(),
          webhook: z
            .array(
              z.object({
                entity_id: z.string().exactOptional(),
                time: A2CDateTimeSchema.exactOptional(),
                webhook_id: z.int().exactOptional(),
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
