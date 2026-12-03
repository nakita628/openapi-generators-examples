import { os } from '@orpc/server'
import { QuoteDeletedEventSchema } from '../components'

export const postQuoteDeleted = os
  .route({
    method: 'POST',
    path: '/quote_deleted',
    summary: 'Event triggered when a new quote is deleted.',
    description: 'Event triggered when a new quote is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(QuoteDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
