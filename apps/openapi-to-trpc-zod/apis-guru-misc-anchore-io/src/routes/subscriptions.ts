import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubscriptionListSchema, SubscriptionRequestSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      z.object({
        subscription_key: z.string().exactOptional(),
        subscription_type: z.string().exactOptional(),
      }),
    )
    .output(SubscriptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(SubscriptionRequestSchema)
    .output(SubscriptionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(SubscriptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscriptionId: z.string(),
        active: z
          .boolean()
          .meta({ description: 'Toggle the subscription processing on or off' })
          .exactOptional(),
        subscription_value: z
          .string()
          .nullable()
          .meta({ description: 'The new subscription value, e.g. the new tag to be subscribed to' })
          .exactOptional(),
      }),
    )
    .output(SubscriptionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
