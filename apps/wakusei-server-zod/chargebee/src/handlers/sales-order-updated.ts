import { os } from '@orpc/server'
import { SalesOrderUpdatedEventSchema } from '../components'

export const postSalesOrderUpdated = os
  .route({
    method: 'POST',
    path: '/sales_order_updated',
    summary: 'Triggered when a sales order is updated.',
    successDescription: 'Webhook received successfully',
  })
  .input(SalesOrderUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
