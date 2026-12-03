import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const busRouter = t.router({
  postBusV1Events: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event: EventSchema,
          notifiedSubscribers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The IDs of subscriptions that have already received this event',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusV1SubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          topics: Schema.Array(Schema.String).annotate({
            description: 'The topics to subscribe to',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusV1SubscriptionsSubscriptionIdEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ events: Schema.Array(EventSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
