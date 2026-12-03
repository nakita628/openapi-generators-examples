import { os } from '@orpc/server'
import { CardAddedEventSchema } from '../components'

export const postCardAdded = os
  .route({
    method: 'POST',
    path: '/card_added',
    summary: 'Triggered when a card is added for a customer.',
    description: 'Triggered when a card is added for a customer.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CardAddedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
