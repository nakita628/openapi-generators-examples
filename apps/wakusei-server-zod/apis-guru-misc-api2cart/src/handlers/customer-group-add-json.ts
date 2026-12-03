import { os } from '@orpc/server'
import * as z from 'zod'

export const postCustomerGroupAddJson = os
  .route({
    method: 'POST',
    path: '/customer.group.add.json',
    tags: ['customer'],
    description: 'Create customer group.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      name: z.string(),
      store_id: z.string().exactOptional(),
      stores_ids: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({}).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
