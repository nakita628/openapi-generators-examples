import { os } from '@orpc/server'
import * as z from 'zod'
import { OrderSchema } from '../components'

export const getOrderInfoJson = os
  .route({
    method: 'GET',
    path: '/order.info.json',
    tags: ['order'],
    description: 'Info about a specific order by ID',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      order_id: z.string().exactOptional(),
      id: z.string().exactOptional(),
      params: z
        .string()
        .default('order_id,customer,totals,address,items,bundles,status')
        .exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      enable_cache: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: OrderSchema.exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
