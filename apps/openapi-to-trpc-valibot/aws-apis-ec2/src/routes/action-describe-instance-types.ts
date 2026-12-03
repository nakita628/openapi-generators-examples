import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, InstanceTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceTypesRouter = t.router({
  getActionDescribeInstanceTypes: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InstanceType: v.optional(
          v.pipe(v.array(InstanceTypeSchema), v.minLength(0), v.maxLength(100)),
        ),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(100))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeInstanceTypes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceTypes: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeInstanceTypes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
