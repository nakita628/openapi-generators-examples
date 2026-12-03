import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomerAddSchema } from '../components'

export const postCustomerAddJson = os
  .route({
    method: 'POST',
    path: '/customer.add.json',
    tags: ['customer'],
    description: 'Add customer into store.',
    successDescription: 'successful operation',
  })
  .input(CustomerAddSchema)
  .output(
    z.object({
      result: z.object({ customer_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
