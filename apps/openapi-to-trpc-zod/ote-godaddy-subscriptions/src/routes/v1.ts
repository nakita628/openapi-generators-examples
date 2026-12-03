import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductGroupSchema, SubscriptionListSchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Subscriptions: t.procedure
    .input(
      z.object({
        productGroupKeys: z.array(z.string()).exactOptional(),
        includes: z.union([z.literal('addons'), z.literal('relations')]).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        limit: z.int().min(1).max(2000).default(25).exactOptional(),
        sort: z.enum(['expiresAt', '-expiresAt']).default('-expiresAt').exactOptional(),
      }),
    )
    .output(SubscriptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsProductGroups: t.procedure.output(z.array(ProductGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscriptionId: z.string(),
        paymentProfileId: z
          .int()
          .meta({
            description:
              'Unique identifier of the payment profile you want to be used for automatic renewal',
          })
          .exactOptional(),
        renewAuto: z
          .boolean()
          .meta({ description: 'Whether or not you want the Subscription renew automatically' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
