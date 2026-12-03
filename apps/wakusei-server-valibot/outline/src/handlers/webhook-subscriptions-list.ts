import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          query: v.pipe(
            v.string(),
            v.description('Search query to filter webhook subscriptions by name.'),
          ),
        }),
      ),
    ]),
  )
  .output(
    v.partial(v.object({ data: v.array(WebhookSubscriptionSchema), pagination: PaginationSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
