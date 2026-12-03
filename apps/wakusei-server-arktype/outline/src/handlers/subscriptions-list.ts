import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationSchema, PolicySchema, SubscriptionSchema } from '../components'

export const postSubscriptionsList = os
  .route({
    method: 'POST',
    path: '/subscriptions.list',
    tags: ['Subscriptions'],
    summary: 'List subscriptions',
    description: "List the authenticated user's subscriptions for a given document or collection.",
  })
  .input(
    type(PaginationSchema).and(
      type({
        event: type("'documents'").describe('The type of event that is subscribed to.'),
        'documentId?': type('string').describe(
          'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        ),
        'collectionId?': type('string.uuid').describe(
          'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
        ),
      }),
    ),
  )
  .output(
    type({
      'data?': type(SubscriptionSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
