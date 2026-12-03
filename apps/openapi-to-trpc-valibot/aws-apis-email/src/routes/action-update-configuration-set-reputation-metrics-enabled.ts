import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionUpdateConfigurationSetReputationMetricsEnabledRouter = t.router({
  getActionUpdateConfigurationSetReputationMetricsEnabled: t.procedure
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        Enabled: v.boolean(),
        Action: v.literal('UpdateConfigurationSetReputationMetricsEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateConfigurationSetReputationMetricsEnabled: t.procedure
    .input(
      v.object({
        Action: v.literal('UpdateConfigurationSetReputationMetricsEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
