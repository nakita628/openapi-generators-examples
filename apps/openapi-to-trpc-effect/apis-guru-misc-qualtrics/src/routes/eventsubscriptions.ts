import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventSubscriptionsResponseSchema, SubscribeToEventBodySchema } from '../components'

const t = initTRPC.create()

export const eventsubscriptionsRouter = t.router({
  postEventsubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(SubscribeToEventBodySchema))
    .output(Schema.toStandardSchemaV1(EventSubscriptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(SubscribeToEventBodySchema))
    .output(Schema.toStandardSchemaV1(EventSubscriptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsubscriptionsSubscriptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ SubscriptionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventSubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
