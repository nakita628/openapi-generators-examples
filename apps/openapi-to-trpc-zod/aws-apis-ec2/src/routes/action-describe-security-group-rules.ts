import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSecurityGroupRulesRouter = t.router({
  getActionDescribeSecurityGroupRules: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        SecurityGroupRuleId: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        Action: z.literal('DescribeSecurityGroupRules'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSecurityGroupRules: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeSecurityGroupRules'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
