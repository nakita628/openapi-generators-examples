import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderAddSchema } from '../components'

export const postOrderAddJson = os
  .route({
    method: 'POST',
    path: '/order.add.json',
    tags: ['order'],
    description: 'Add a new order to the cart.',
    successDescription: 'successful operation',
  })
  .input(OrderAddSchema)
  .output(
    type({
      'result?': type({ 'order_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
