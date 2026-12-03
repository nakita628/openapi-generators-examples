import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeStaleSecurityGroupsRouter = t.router({
  getActionDescribeStaleSecurityGroups: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        MaxResults: z.int().min(5).max(255).exactOptional(),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        VpcId: z.string(),
        Action: z.literal('DescribeStaleSecurityGroups'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStaleSecurityGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeStaleSecurityGroups'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
