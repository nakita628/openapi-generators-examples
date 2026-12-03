import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventSubscriptionsResponseSchema, SubscribeToEventBodySchema } from '../components'

const t = initTRPC.create()

export const eventsubscriptionsRouter = t.router({
  postEventsubscriptions: t.procedure
    .input(SubscribeToEventBodySchema)
    .output(EventSubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsubscriptions: t.procedure
    .input(SubscribeToEventBodySchema)
    .output(EventSubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsubscriptionsSubscriptionId: t.procedure
    .input(v.object({ SubscriptionId: v.string() }))
    .output(EventSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
