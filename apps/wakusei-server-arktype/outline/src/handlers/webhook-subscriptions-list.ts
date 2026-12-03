import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema, WebhookSubscriptionSchema } from '../components'

export const postWebhookSubscriptionsList = os
  .route({
    method: 'POST',
    path: '/webhookSubscriptions.list',
    tags: ['WebhookSubscriptions'],
    summary: 'List all webhook subscriptions',
    description:
      'List all webhook subscriptions for the workspace. Only workspace administrators can access this endpoint.',
  })
  .input(
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'query?': type('string').describe('Search query to filter webhook subscriptions by name.'),
      }),
    ),
  )
  .output(
    type({ 'data?': type(WebhookSubscriptionSchema).array(), 'pagination?': PaginationSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
