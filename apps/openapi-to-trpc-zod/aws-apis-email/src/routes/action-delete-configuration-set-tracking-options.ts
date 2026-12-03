import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteConfigurationSetTrackingOptionsRouter = t.router({
  getActionDeleteConfigurationSetTrackingOptions: t.procedure
    .input(
      z.object({
        ConfigurationSetName: z.string(),
        Action: z.literal('DeleteConfigurationSetTrackingOptions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteConfigurationSetTrackingOptions: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteConfigurationSetTrackingOptions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
