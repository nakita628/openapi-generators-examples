import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductGroupSchema, SubscriptionListSchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Subscriptions: t.procedure
    .input(
      v.object({
        productGroupKeys: v.optional(v.array(v.string())),
        includes: v.optional(v.union([v.literal('addons'), v.literal('relations')])),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2000)), 25),
        sort: v.optional(v.picklist(['expiresAt', '-expiresAt']), '-expiresAt'),
      }),
    )
    .output(SubscriptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsProductGroups: t.procedure.output(v.array(ProductGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SubscriptionsSubscriptionId: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsSubscriptionId: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.string(),
        paymentProfileId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Unique identifier of the payment profile you want to be used for automatic renewal',
            ),
          ),
        ),
        renewAuto: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not you want the Subscription renew automatically'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
