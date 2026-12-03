import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessPointNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancersRouter = t.router({
  getActionDescribeLoadBalancers: t.procedure
    .input(
      z.object({
        LoadBalancerNames: z.array(AccessPointNameSchema).exactOptional(),
        Marker: z.string().exactOptional(),
        PageSize: z.int().min(1).max(400).exactOptional(),
        Action: z.literal('DescribeLoadBalancers'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancers: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeLoadBalancers'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
