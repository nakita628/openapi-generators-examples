import { os } from '@orpc/server'
import * as z from 'zod'

export const getOrdersOrdersOrderIDName = os
  .route({
    method: 'GET',
    path: '/orders/orders/{orderID}/{name}',
    tags: ['Orders'],
    summary: 'Orders',
    description:
      'Retrieve order by ID and optionally name. This service is only accessible for LH privileged partners',
  })
  .input(z.object({ orderID: z.string(), name: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
