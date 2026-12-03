import { os } from '@orpc/server'
import { SalesOrderCreatedEventSchema } from '../components'

export const postSalesOrderCreated = os
  .route({
    method: 'POST',
    path: '/sales_order_created',
    summary: 'Triggered when a new sales order is created.',
    successDescription: 'Webhook received successfully',
  })
  .input(SalesOrderCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
