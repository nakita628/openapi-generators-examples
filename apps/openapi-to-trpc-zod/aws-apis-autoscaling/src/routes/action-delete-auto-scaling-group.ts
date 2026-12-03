import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteAutoScalingGroupRouter = t.router({
  getActionDeleteAutoScalingGroup: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        ForceDelete: z.boolean().exactOptional(),
        Action: z.literal('DeleteAutoScalingGroup'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAutoScalingGroup: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteAutoScalingGroup'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
