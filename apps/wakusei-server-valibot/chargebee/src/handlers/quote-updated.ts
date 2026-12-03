import { os } from '@orpc/server'
import { QuoteUpdatedEventSchema } from '../components'

export const postQuoteUpdated = os
  .route({
    method: 'POST',
    path: '/quote_updated',
    summary: 'Triggered when a quote is updated.',
    description: 'Triggered when a quote is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(QuoteUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
