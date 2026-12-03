import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.intersection(
      PaginationSchema,
      z.object({
        event: z
          .literal('documents')
          .meta({ description: 'The type of event that is subscribed to.' }),
        documentId: z
          .string()
          .meta({
            description:
              'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({
            description:
              'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
          })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(SubscriptionSchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
