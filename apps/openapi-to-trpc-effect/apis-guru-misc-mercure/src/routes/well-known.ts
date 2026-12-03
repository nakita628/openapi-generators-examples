import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubscriptionsSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownMercure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topic: Schema.Array(Schema.String),
          'Last-Event-ID': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWellKnownMercure: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownMercureSubscriptions: t.procedure
    .output(Schema.toStandardSchemaV1(SubscriptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptionsTopic: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ topic: Schema.String })))
    .output(Schema.toStandardSchemaV1(SubscriptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptionsTopicSubscriber: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ topic: Schema.String, subscriber: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
