import { os } from '@orpc/server'
import { CardUpdatedEventSchema } from '../components'

export const postCardUpdated = os
  .route({
    method: 'POST',
    path: '/card_updated',
    summary: 'Triggered when the card is updated for a customer.',
    description: 'Triggered when the card is updated for a customer.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CardUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
