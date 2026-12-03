import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ 'customer-id': v.string() }))
  .output(
    v.pipe(
      v.object({ card: v.pipe(CardSchema, v.description('Resource object representing card\n')) }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
