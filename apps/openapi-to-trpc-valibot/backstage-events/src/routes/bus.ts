import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const busRouter = t.router({
  postBusV1Events: t.procedure
    .input(
      v.object({
        event: EventSchema,
        notifiedSubscribers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The IDs of subscriptions that have already received this event'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusV1SubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.string(),
        topics: v.pipe(v.array(v.string()), v.description('The topics to subscribe to')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusV1SubscriptionsSubscriptionIdEvents: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .output(v.object({ events: v.array(EventSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
