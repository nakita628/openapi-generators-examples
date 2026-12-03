import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      event: z.literal('documents').meta({ description: 'The type of event to subscribe to.' }),
      documentId: z
        .string()
        .meta({
          description:
            'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({
          description:
            'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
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
