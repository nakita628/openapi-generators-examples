import { os } from '@orpc/server'
import { PurchaseCreatedEventSchema } from '../components'

export const postPurchaseCreated = os
  .route({
    method: 'POST',
    path: '/purchase_created',
    summary: 'Triggered when a purchase resource is created successfully',
    description: 'Triggered when a purchase resource is created successfully\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PurchaseCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
