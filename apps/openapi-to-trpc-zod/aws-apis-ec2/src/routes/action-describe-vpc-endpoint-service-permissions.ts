import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcEndpointServicePermissionsRouter = t.router({
  getActionDescribeVpcEndpointServicePermissions: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ServiceId: z.string(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeVpcEndpointServicePermissions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcEndpointServicePermissions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeVpcEndpointServicePermissions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
