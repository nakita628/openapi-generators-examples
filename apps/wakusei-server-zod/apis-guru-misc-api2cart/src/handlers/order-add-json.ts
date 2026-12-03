import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      result: z.object({ order_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
