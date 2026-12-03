import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRollbackInstanceRefreshRouter = t.router({
  getActionRollbackInstanceRefresh: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        Action: z.literal('RollbackInstanceRefresh'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRollbackInstanceRefresh: t.procedure
    .input(
      z.object({ Action: z.literal('RollbackInstanceRefresh'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
