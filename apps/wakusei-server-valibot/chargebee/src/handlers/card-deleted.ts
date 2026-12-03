import { os } from '@orpc/server'
import { CardDeletedEventSchema } from '../components'

export const postCardDeleted = os
  .route({
    method: 'POST',
    path: '/card_deleted',
    summary: 'Triggered when a card is deleted for a customer.',
    description: 'Triggered when a card is deleted for a customer.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CardDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
