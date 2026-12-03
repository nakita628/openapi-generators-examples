import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const busRouter = t.router({
  postBusV1Events: t.procedure
    .input(
      z.object({
        event: EventSchema,
        notifiedSubscribers: z
          .array(z.string())
          .meta({ description: 'The IDs of subscriptions that have already received this event' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusV1SubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscriptionId: z.string(),
        topics: z.array(z.string()).meta({ description: 'The topics to subscribe to' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusV1SubscriptionsSubscriptionIdEvents: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(z.object({ events: z.array(EventSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
