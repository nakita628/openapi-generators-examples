import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        result: v.partial(v.object({ customer_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
