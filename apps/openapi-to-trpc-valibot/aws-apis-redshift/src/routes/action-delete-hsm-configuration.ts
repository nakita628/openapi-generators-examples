import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteHsmConfigurationRouter = t.router({
  getActionDeleteHsmConfiguration: t.procedure
    .input(
      v.object({
        HsmConfigurationIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteHsmConfiguration'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteHsmConfiguration: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteHsmConfiguration'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
