import { os } from '@orpc/server'
import * as z from 'zod'
import { OrderSchema } from '../components'

export const getStoreInventory = os
  .route({
    method: 'GET',
    path: '/store/inventory',
    tags: ['store'],
    summary: 'Returns pet inventories by status',
    description: 'Returns a map of status codes to quantities',
    successDescription: 'successful operation',
  })
  .output(z.record(z.string(), z.int32()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreOrder = os
  .route({
    method: 'POST',
    path: '/store/order',
    tags: ['store'],
    summary: 'Place an order for a pet',
    successDescription: 'successful operation',
  })
  .input(OrderSchema)
  .output(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreOrderOrderId = os
  .route({
    method: 'GET',
    path: '/store/order/{orderId}',
    tags: ['store'],
    summary: 'Find purchase order by ID',
    description:
      'For valid response try integer IDs with value >= 1 and <= 10. Other values will generated exceptions',
    successDescription: 'successful operation',
  })
  .input(z.object({ orderId: z.coerce.bigint().pipe(z.int64().min(1n).max(10n)) }))
  .output(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStoreOrderOrderId = os
  .route({
    method: 'DELETE',
    path: '/store/order/{orderId}',
    tags: ['store'],
    summary: 'Delete purchase order by ID',
    description:
      'For valid response try integer IDs with positive integer value. Negative or non-integer values will generate API errors',
    successStatus: 204,
  })
  .input(z.object({ orderId: z.coerce.bigint().pipe(z.int64().min(1n)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
