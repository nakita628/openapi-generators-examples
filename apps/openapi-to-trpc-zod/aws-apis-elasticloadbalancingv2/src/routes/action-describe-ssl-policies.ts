import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SslPolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSSLPoliciesRouter = t.router({
  getActionDescribeSSLPolicies: t.procedure
    .input(
      z.object({
        Names: z.array(SslPolicyNameSchema).exactOptional(),
        Marker: z.string().exactOptional(),
        PageSize: z.int().min(1).max(400).exactOptional(),
        LoadBalancerType: z.enum(['application', 'network', 'gateway']).exactOptional(),
        Action: z.literal('DescribeSSLPolicies'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSSLPolicies: t.procedure
    .input(z.object({ Action: z.literal('DescribeSSLPolicies'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
