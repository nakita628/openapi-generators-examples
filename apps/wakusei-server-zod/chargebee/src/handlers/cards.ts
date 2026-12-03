import { os } from '@orpc/server'
import * as z from 'zod'
import { CardSchema } from '../components'

export const getCardsCustomerId = os
  .route({
    method: 'GET',
    path: '/cards/{customer-id}',
    tags: ['cards'],
    summary: 'Retrieve card for a customer',
    description:
      '#### Deprecated\n\nThis operation is obsoleted by the [Retrieve a payment source API](/docs/api/payment_sources/retrieve-a-payment-source)\n.\n\nRetrieves the credit card for the customer id.\n',
  })
  .input(z.object({ 'customer-id': z.string() }))
  .output(
    z
      .object({ card: CardSchema.meta({ description: 'Resource object representing card\n' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
