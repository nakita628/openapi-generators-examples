import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceStatusRouter = t.router({
  getActionDescribeInstanceStatus: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        InstanceId: z.array(z.intersection(InstanceIdSchema, z.any())).exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        IncludeAllInstances: z.boolean().exactOptional(),
        Action: z.literal('DescribeInstanceStatus'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceStatus: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeInstanceStatus'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
