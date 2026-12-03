import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubscriptionListSchema, SubscriptionRequestSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(v.partial(v.object({ subscription_key: v.string(), subscription_type: v.string() })))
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
    .input(v.object({ subscriptionId: v.string() }))
    .output(SubscriptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.string(),
        active: v.optional(
          v.pipe(v.boolean(), v.description('Toggle the subscription processing on or off')),
        ),
        subscription_value: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The new subscription value, e.g. the new tag to be subscribed to'),
          ),
        ),
      }),
    )
    .output(SubscriptionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
