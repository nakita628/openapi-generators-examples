import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteConfigurationSetEventDestinationRouter = t.router({
  getActionDeleteConfigurationSetEventDestination: t.procedure
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        EventDestinationName: v.string(),
        Action: v.literal('DeleteConfigurationSetEventDestination'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteConfigurationSetEventDestination: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteConfigurationSetEventDestination'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
