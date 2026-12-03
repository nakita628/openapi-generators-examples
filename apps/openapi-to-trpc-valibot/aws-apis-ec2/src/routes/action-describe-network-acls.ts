import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, NetworkAclIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkAclsRouter = t.router({
  getActionDescribeNetworkAcls: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        NetworkAclId: v.optional(v.array(v.intersect([NetworkAclIdSchema, v.any()]))),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        Action: v.literal('DescribeNetworkAcls'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkAcls: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeNetworkAcls'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
