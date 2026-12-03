import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, TransitGatewayPolicyTableIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTransitGatewayPolicyTablesRouter = t.router({
  getActionDescribeTransitGatewayPolicyTables: t.procedure
    .input(
      z.object({
        TransitGatewayPolicyTableIds: z
          .array(z.intersection(TransitGatewayPolicyTableIdSchema, z.any()))
          .exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeTransitGatewayPolicyTables'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTransitGatewayPolicyTables: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeTransitGatewayPolicyTables'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
