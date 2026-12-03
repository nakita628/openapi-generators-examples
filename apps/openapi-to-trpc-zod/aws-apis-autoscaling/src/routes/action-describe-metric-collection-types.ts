import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeMetricCollectionTypesRouter = t.router({
  getActionDescribeMetricCollectionTypes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeMetricCollectionTypes'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeMetricCollectionTypes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeMetricCollectionTypes'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
