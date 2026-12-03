import { os } from '@orpc/server'
import * as z from 'zod'
import { OrderSchema } from '../components'

export const getOrderFindJson = os
  .route({
    method: 'GET',
    path: '/order.find.json',
    tags: ['order'],
    description:
      'This method is deprecated and won\'t be supported in the future. Please use "order.list" instead.',
    deprecated: true,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      customer_id: z.string().exactOptional(),
      customer_email: z.string().exactOptional(),
      order_status: z.string().exactOptional(),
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
      params: z
        .string()
        .default('order_id,customer,totals,address,items,bundles,status')
        .exactOptional(),
      exclude: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      financial_status: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ order: z.array(OrderSchema).exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
