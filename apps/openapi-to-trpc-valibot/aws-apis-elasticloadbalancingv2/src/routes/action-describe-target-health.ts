import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TargetDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTargetHealthRouter = t.router({
  getActionDescribeTargetHealth: t.procedure
    .input(
      v.object({
        TargetGroupArn: v.string(),
        Targets: v.optional(v.array(TargetDescriptionSchema)),
        Action: v.literal('DescribeTargetHealth'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTargetHealth: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeTargetHealth'), Version: v.literal('2015-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
