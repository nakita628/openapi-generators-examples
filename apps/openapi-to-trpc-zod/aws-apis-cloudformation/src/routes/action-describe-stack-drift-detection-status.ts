import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeStackDriftDetectionStatusRouter = t.router({
  getActionDescribeStackDriftDetectionStatus: t.procedure
    .input(
      z.object({
        StackDriftDetectionId: z.string().min(1).max(36),
        Action: z.literal('DescribeStackDriftDetectionStatus'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackDriftDetectionStatus: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeStackDriftDetectionStatus'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
