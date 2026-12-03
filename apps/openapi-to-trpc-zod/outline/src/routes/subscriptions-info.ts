import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsInfoRouter = t.router({
  postSubscriptionsInfo: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
