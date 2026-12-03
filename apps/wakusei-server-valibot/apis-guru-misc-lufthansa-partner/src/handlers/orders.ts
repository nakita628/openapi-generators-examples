import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOrdersOrdersOrderIDName = os
  .route({
    method: 'GET',
    path: '/orders/orders/{orderID}/{name}',
    tags: ['Orders'],
    summary: 'Orders',
    description:
      'Retrieve order by ID and optionally name. This service is only accessible for LH privileged partners',
  })
  .input(v.object({ orderID: v.string(), name: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
