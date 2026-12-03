import { os } from '@orpc/server'
import * as z from 'zod'
import { ModelResponseCustomerGroupListSchema } from '../components'

export const getCustomerGroupListJson = os
  .route({
    method: 'GET',
    path: '/customer.group.list.json',
    tags: ['customer'],
    description: 'Get list of customers groups.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      page_cursor: z.string().exactOptional(),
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
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      group_ids: z.string().exactOptional(),
      params: z.string().default('id,name,additional_fields').exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseCustomerGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
