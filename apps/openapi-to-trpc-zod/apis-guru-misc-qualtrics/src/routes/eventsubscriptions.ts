import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ SubscriptionId: z.string() }))
    .output(EventSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
