import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        query: z
          .string()
          .meta({ description: 'Search query to filter webhook subscriptions by name.' })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(WebhookSubscriptionSchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
