import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeClientVpnAuthorizationRulesRouter = t.router({
  getActionDescribeClientVpnAuthorizationRules: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        DryRun: z.boolean().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        Action: z.literal('DescribeClientVpnAuthorizationRules'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeClientVpnAuthorizationRules: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeClientVpnAuthorizationRules'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
