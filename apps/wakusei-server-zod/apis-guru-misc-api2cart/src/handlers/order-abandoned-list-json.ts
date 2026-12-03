import { os } from '@orpc/server'
import * as z from 'zod'
import { ModelResponseOrderAbandonedListSchema } from '../components'

export const getOrderAbandonedListJson = os
  .route({
    method: 'GET',
    path: '/order.abandoned.list.json',
    tags: ['order'],
    description: 'Get list of orders that were left by customers before completing the order.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      customer_id: z.string().exactOptional(),
      customer_email: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      skip_empty_email: z.stringbool().default(false).exactOptional(),
      store_id: z.string().exactOptional(),
      page_cursor: z.string().exactOptional(),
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
      params: z.string().default('customer,totals,items').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseOrderAbandonedListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
