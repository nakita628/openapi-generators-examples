import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceNameSchema, XmlStringMaxLen64Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribePoliciesRouter = t.router({
  getActionDescribePolicies: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        PolicyNames: v.optional(v.array(ResourceNameSchema)),
        PolicyTypes: v.optional(v.array(XmlStringMaxLen64Schema)),
        NextToken: v.optional(v.string()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('DescribePolicies'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePolicies: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribePolicies'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
