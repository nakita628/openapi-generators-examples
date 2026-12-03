import { os } from '@orpc/server'
import { OmnichannelTransactionCreatedEventSchema } from '../components'

export const postOmnichannelTransactionCreated = os
  .route({
    method: 'POST',
    path: '/omnichannel_transaction_created',
    summary: 'Triggered when an omnichannel transaction is created',
    description: 'Triggered when an omnichannel transaction is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelTransactionCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
