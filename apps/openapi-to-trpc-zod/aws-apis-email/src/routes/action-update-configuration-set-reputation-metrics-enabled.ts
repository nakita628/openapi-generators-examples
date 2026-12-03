import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUpdateConfigurationSetReputationMetricsEnabledRouter = t.router({
  getActionUpdateConfigurationSetReputationMetricsEnabled: t.procedure
    .input(
      z.object({
        ConfigurationSetName: z.string(),
        Enabled: z.boolean(),
        Action: z.literal('UpdateConfigurationSetReputationMetricsEnabled'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateConfigurationSetReputationMetricsEnabled: t.procedure
    .input(
      z.object({
        Action: z.literal('UpdateConfigurationSetReputationMetricsEnabled'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
