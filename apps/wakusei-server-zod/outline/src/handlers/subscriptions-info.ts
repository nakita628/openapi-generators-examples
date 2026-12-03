import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      event: z
        .literal('documents')
        .meta({ description: 'The type of event that is subscribed to.' }),
      documentId: z
        .string()
        .meta({
          description:
            'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({
          description:
            'The subscribed collection. Provide exactly one of documentId or collectionId.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: SubscriptionSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
