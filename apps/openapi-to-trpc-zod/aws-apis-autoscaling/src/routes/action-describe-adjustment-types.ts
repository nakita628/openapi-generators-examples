import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeAdjustmentTypesRouter = t.router({
  getActionDescribeAdjustmentTypes: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeAdjustmentTypes'), Version: z.literal('2011-01-01') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAdjustmentTypes: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeAdjustmentTypes'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
