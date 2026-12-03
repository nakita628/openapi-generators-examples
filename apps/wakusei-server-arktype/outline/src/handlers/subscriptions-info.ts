import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicySchema, SubscriptionSchema } from '../components'

export const postSubscriptionsInfo = os
  .route({
    method: 'POST',
    path: '/subscriptions.info',
    tags: ['Subscriptions'],
    summary: 'Retrieve a subscription',
    description:
      "Retrieve the authenticated user's subscription for a specific document or collection, if one exists.",
  })
  .input(
    type({
      event: type("'documents'").describe('The type of event that is subscribed to.'),
      'documentId?': type('string').describe(
        'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
      ),
      'collectionId?': type('string.uuid').describe(
        'The subscribed collection. Provide exactly one of documentId or collectionId.',
      ),
    }),
  )
  .output(type({ 'data?': SubscriptionSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
