import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteConfigurationSetRouter = t.router({
  getActionDeleteConfigurationSet: t.procedure
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        Action: v.literal('DeleteConfigurationSet'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteConfigurationSet: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteConfigurationSet'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
