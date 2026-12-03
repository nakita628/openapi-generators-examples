import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AllocationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAddressTransfersRouter = t.router({
  getActionDescribeAddressTransfers: t.procedure
    .input(
      v.object({
        AllocationId: v.optional(v.array(v.intersect([AllocationIdSchema, v.any()]))),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeAddressTransfers'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAddressTransfers: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAddressTransfers'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
