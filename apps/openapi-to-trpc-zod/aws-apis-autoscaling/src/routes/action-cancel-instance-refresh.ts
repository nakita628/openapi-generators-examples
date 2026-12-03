import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCancelInstanceRefreshRouter = t.router({
  getActionCancelInstanceRefresh: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        Action: z.literal('CancelInstanceRefresh'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelInstanceRefresh: t.procedure
    .input(
      z.object({ Action: z.literal('CancelInstanceRefresh'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
