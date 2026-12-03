import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConversionTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeConversionTasksRouter = t.router({
  getActionDescribeConversionTasks: t.procedure
    .input(
      v.object({
        ConversionTaskId: v.optional(v.array(v.intersect([ConversionTaskIdSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeConversionTasks'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeConversionTasks: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeConversionTasks'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
