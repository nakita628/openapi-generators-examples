import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getSubscriptions: t.procedure.output(z.array(SubscriptionInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(SubscriptionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdChannelPrices: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(ChannelPriceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdFeatures: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(z.array(SubscriptionFeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdPrepaidBalance: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(PrepaidBalanceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdPrepaidSettings: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(PrepaidSettingsInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionIdPrepaidSettings: t.procedure
    .input(
      z.object({
        subscriptionId: z.string(),
        topUpAmount: z.int32().exactOptional(),
        topUpEnabled: z.boolean().exactOptional(),
        topUpLimit: z.int32().exactOptional(),
      }),
    )
    .output(PrepaidSettingsInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdPrepaidTransactions: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(z.array(PrepaidTransactionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsSubscriptionIdProfile: t.procedure
    .input(z.object({ subscriptionId: z.string(), name: z.string().nullable().exactOptional() }))
    .output(SubscriptionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdTeams: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(z.array(TeamInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUserLicenses: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(UserLicenseInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
