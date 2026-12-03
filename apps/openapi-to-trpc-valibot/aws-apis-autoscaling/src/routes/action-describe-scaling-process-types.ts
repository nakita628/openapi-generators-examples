import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeScalingProcessTypesRouter = t.router({
  getActionDescribeScalingProcessTypes: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeScalingProcessTypes'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScalingProcessTypes: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeScalingProcessTypes'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
