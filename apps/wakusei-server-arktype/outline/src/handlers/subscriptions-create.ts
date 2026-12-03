import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicySchema, SubscriptionSchema } from '../components'

export const postSubscriptionsCreate = os
  .route({
    method: 'POST',
    path: '/subscriptions.create',
    tags: ['Subscriptions'],
    summary: 'Create a subscription',
    description:
      'Subscribe the authenticated user to a document or collection so that they receive notifications when it changes. Provide exactly one of `documentId` or `collectionId`.',
  })
  .input(
    type({
      event: type("'documents'").describe('The type of event to subscribe to.'),
      'documentId?': type('string').describe(
        'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
      ),
      'collectionId?': type('string.uuid').describe(
        'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
      ),
    }),
  )
  .output(type({ 'data?': SubscriptionSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
