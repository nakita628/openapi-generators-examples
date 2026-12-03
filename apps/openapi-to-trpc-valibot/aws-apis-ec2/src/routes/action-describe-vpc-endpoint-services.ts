import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcEndpointServicesRouter = t.router({
  getActionDescribeVpcEndpointServices: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ServiceName: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeVpcEndpointServices'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcEndpointServices: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeVpcEndpointServices'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
