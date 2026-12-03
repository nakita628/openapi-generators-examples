import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisableLoggingRouter = t.router({
  getActionDisableLogging: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DisableLogging'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableLogging: t.procedure
    .input(v.object({ Action: v.literal('DisableLogging'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
