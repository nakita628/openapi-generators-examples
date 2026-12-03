import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeAdjustmentTypesRouter = t.router({
  getActionDescribeAdjustmentTypes: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeAdjustmentTypes'), Version: v.literal('2011-01-01') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAdjustmentTypes: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeAdjustmentTypes'), Version: v.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
