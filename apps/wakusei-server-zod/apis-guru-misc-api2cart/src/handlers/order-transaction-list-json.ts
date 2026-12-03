import { os } from '@orpc/server'
import * as z from 'zod'
import { ModelResponseOrderTransactionListSchema } from '../components'

export const getOrderTransactionListJson = os
  .route({
    method: 'GET',
    path: '/order.transaction.list.json',
    tags: ['order'],
    description: 'Retrieve list of order transaction',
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
      order_ids: z.string(),
      store_id: z.string().exactOptional(),
      params: z.string().default('id,order_id,amount,description').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      page_cursor: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseOrderTransactionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
