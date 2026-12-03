import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CheckUserSubscriptionResponseSchema,
  GetBroadcasterSubscriptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          user_id: Schema.optionalKey(Schema.Array(Schema.String)),
          first: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBroadcasterSubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckUserSubscriptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
