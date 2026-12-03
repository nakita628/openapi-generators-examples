import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, VpcIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcsRouter = t.router({
  getActionDescribeVpcs: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        VpcId: z.array(z.intersection(VpcIdSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        Action: z.literal('DescribeVpcs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeVpcs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
