import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, InstanceTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceTypesRouter = t.router({
  getActionDescribeInstanceTypes: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InstanceType: z.array(InstanceTypeSchema).min(0).max(100).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(100).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeInstanceTypes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceTypes: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeInstanceTypes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
