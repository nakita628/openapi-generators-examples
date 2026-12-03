import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstanceSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceHealthRouter = t.router({
  getActionDescribeInstanceHealth: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        Instances: z.array(InstanceSchema).exactOptional(),
        Action: z.literal('DescribeInstanceHealth'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceHealth: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeInstanceHealth'), Version: z.literal('2012-06-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
