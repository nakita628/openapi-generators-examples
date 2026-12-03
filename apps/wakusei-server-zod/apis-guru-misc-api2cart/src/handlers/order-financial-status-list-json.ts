import { os } from '@orpc/server'
import * as z from 'zod'

export const getOrderFinancialStatusListJson = os
  .route({
    method: 'GET',
    path: '/order.financial_status.list.json',
    tags: ['order'],
    description: 'Retrieve list of financial statuses',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z
        .object({
          order_financial_statuses: z
            .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
            .exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
