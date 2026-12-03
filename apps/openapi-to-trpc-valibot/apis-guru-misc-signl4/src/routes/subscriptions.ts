import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ChannelPriceInfoSchema,
  PrepaidBalanceInfoSchema,
  PrepaidSettingsInfoSchema,
  PrepaidTransactionInfoSchema,
  SubscriptionFeatureSchema,
  SubscriptionInfoSchema,
  TeamInfoSchema,
  UserLicenseInfoSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure.output(v.array(SubscriptionInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .output(SubscriptionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdChannelPrices: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .output(ChannelPriceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdFeatures: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .output(v.array(SubscriptionFeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdPrepaidBalance: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .output(PrepaidBalanceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdPrepaidSettings: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .output(PrepaidSettingsInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionIdPrepaidSettings: t.procedure
    .input(
      v.object({
        subscriptionId: v.string(),
        topUpAmount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        topUpEnabled: v.optional(v.boolean()),
        topUpLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PrepaidSettingsInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdPrepaidTransactions: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .output(v.array(PrepaidTransactionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionIdProfile: t.procedure
    .input(v.object({ subscriptionId: v.string(), name: v.optional(v.nullable(v.string())) }))
    .output(SubscriptionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdTeams: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .output(v.array(TeamInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUserLicenses: t.procedure
    .input(v.object({ subscriptionId: v.string() }))
    .output(UserLicenseInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
