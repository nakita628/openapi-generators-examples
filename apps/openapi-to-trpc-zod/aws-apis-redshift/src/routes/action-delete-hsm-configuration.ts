import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteHsmConfigurationRouter = t.router({
  getActionDeleteHsmConfiguration: t.procedure
    .input(
      z.object({
        HsmConfigurationIdentifier: z.string().max(2147483647),
        Action: z.literal('DeleteHsmConfiguration'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteHsmConfiguration: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteHsmConfiguration'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
