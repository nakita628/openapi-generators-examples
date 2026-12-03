import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteConfigurationSetEventDestinationRouter = t.router({
  getActionDeleteConfigurationSetEventDestination: t.procedure
    .input(
      z.object({
        ConfigurationSetName: z.string(),
        EventDestinationName: z.string(),
        Action: z.literal('DeleteConfigurationSetEventDestination'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteConfigurationSetEventDestination: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteConfigurationSetEventDestination'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
