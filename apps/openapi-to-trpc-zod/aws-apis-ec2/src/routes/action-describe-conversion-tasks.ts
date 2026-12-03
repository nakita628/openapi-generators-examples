import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConversionTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeConversionTasksRouter = t.router({
  getActionDescribeConversionTasks: t.procedure
    .input(
      z.object({
        ConversionTaskId: z.array(z.intersection(ConversionTaskIdSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeConversionTasks'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeConversionTasks: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeConversionTasks'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
