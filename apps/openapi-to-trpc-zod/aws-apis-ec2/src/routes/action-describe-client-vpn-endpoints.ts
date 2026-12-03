import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClientVpnEndpointIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeClientVpnEndpointsRouter = t.router({
  getActionDescribeClientVpnEndpoints: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z
          .array(z.intersection(ClientVpnEndpointIdSchema, z.any()))
          .exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeClientVpnEndpoints'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeClientVpnEndpoints: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeClientVpnEndpoints'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
