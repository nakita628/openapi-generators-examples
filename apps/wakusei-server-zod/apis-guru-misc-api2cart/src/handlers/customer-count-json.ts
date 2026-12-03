import { os } from '@orpc/server'
import * as z from 'zod'

export const getCustomerCountJson = os
  .route({
    method: 'GET',
    path: '/customer.count.json',
    tags: ['customer'],
    description: 'Get number of customers from store.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      group_id: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      customer_list_id: z.string().exactOptional(),
      avail: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ customers_count: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
