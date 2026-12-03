import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AllocationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAddressesAttributeRouter = t.router({
  getActionDescribeAddressesAttribute: t.procedure
    .input(
      v.object({
        AllocationId: v.optional(v.array(v.intersect([AllocationIdSchema, v.any()]))),
        Attribute: v.optional(v.literal('domain-name')),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeAddressesAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAddressesAttribute: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAddressesAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
