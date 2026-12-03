import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicySchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsInfoRouter = t.router({
  postSubscriptionsInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event: Schema.Literal('documents').annotate({
            description: 'The type of event that is subscribed to.',
          }),
          documentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
            }),
          ),
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The subscribed collection. Provide exactly one of documentId or collectionId.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(SubscriptionSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
