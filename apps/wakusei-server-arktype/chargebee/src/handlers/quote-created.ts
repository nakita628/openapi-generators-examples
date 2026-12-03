import { os } from '@orpc/server'
import { QuoteCreatedEventSchema } from '../components'

export const postQuoteCreated = os
  .route({
    method: 'POST',
    path: '/quote_created',
    summary: 'Event triggered when a new quote is generated.',
    description: 'Event triggered when a new quote is generated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(QuoteCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
