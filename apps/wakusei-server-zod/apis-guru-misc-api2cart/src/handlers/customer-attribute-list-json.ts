import { os } from '@orpc/server'
import * as z from 'zod'
import { ModelResponseCustomerAttributeListSchema } from '../components'

export const getCustomerAttributeListJson = os
  .route({
    method: 'GET',
    path: '/customer.attribute.list.json',
    tags: ['customer'],
    description: 'Get attributes for specific customer',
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
      page_cursor: z.string().exactOptional(),
      customer_id: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('force_all').exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseCustomerAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
