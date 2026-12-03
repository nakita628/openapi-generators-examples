import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteConfigurationSetRouter = t.router({
  getActionDeleteConfigurationSet: t.procedure
    .input(
      z.object({
        ConfigurationSetName: z.string(),
        Action: z.literal('DeleteConfigurationSet'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteConfigurationSet: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteConfigurationSet'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
