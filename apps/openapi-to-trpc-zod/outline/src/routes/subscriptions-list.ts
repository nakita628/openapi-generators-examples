import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, PolicySchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsListRouter = t.router({
  postSubscriptionsList: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
