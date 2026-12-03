import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeStackDriftDetectionStatusRouter = t.router({
  getActionDescribeStackDriftDetectionStatus: t.procedure
    .input(
      v.object({
        StackDriftDetectionId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        Action: v.literal('DescribeStackDriftDetectionStatus'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackDriftDetectionStatus: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeStackDriftDetectionStatus'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
