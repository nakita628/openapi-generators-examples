import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, SecurityGroupIdSchema, SecurityGroupNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSecurityGroupsRouter = t.router({
  getActionDescribeSecurityGroups: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        GroupId: z.array(z.intersection(SecurityGroupIdSchema, z.any())).exactOptional(),
        GroupName: z.array(z.intersection(SecurityGroupNameSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        Action: z.literal('DescribeSecurityGroups'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSecurityGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeSecurityGroups'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
