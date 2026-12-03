import { os } from '@orpc/server'
import { DifferentialPriceDeletedEventSchema } from '../components'

export const postDifferentialPriceDeleted = os
  .route({
    method: 'POST',
    path: '/differential_price_deleted',
    summary: 'Triggered when a differential price is deleted.',
    description: 'Triggered when a differential price is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(DifferentialPriceDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
