import { os } from '@orpc/server'
import * as z from 'zod'
import { SubscriberSchema } from '../components'

export const getSubscriberListJson = os
  .route({
    method: 'GET',
    path: '/subscriber.list.json',
    tags: ['subscriber'],
    description: 'Get subscribers list',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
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
      subscribed: z.stringbool().exactOptional(),
      store_id: z.string().exactOptional(),
      email: z.string().exactOptional(),
      params: z.string().default('force_all').exactOptional(),
      exclude: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      page_cursor: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          subscribers: z.array(SubscriberSchema).exactOptional(),
          total_count: z.int().exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
