import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeTargetGroupAttributesRouter = t.router({
  getActionDescribeTargetGroupAttributes: t.procedure
    .input(
      z.object({
        TargetGroupArn: z.string(),
        Action: z.literal('DescribeTargetGroupAttributes'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTargetGroupAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeTargetGroupAttributes'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
