import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeIpamPoolsRouter = t.router({
  getActionDescribeIpamPools: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        IpamPoolId: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('DescribeIpamPools'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIpamPools: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeIpamPools'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
