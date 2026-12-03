import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, VerifiedAccessGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessGroupsRouter = t.router({
  getActionDescribeVerifiedAccessGroups: t.procedure
    .input(
      z.object({
        VerifiedAccessGroupId: z
          .array(z.intersection(VerifiedAccessGroupIdSchema, z.any()))
          .exactOptional(),
        VerifiedAccessInstanceId: z.string().exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeVerifiedAccessGroups'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeVerifiedAccessGroups'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
