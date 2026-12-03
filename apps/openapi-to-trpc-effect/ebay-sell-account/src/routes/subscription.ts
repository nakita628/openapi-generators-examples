import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubscriptionResponseSchema } from '../components'

const t = initTRPC.create()

export const subscriptionRouter = t.router({
  getSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          continuation_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
