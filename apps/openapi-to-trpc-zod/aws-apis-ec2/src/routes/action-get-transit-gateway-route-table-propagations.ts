import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetTransitGatewayRouteTablePropagationsRouter = t.router({
  getActionGetTransitGatewayRouteTablePropagations: t.procedure
    .input(
      z.object({
        TransitGatewayRouteTableId: z.string(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetTransitGatewayRouteTablePropagations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTransitGatewayRouteTablePropagations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetTransitGatewayRouteTablePropagations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
