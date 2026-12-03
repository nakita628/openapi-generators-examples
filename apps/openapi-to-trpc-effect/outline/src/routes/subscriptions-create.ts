import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicySchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsCreateRouter = t.router({
  postSubscriptionsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event: Schema.Literal('documents').annotate({
            description: 'The type of event to subscribe to.',
          }),
          documentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
            }),
          ),
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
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
