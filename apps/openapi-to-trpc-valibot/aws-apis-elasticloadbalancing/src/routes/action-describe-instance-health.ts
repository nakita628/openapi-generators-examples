import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InstanceSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceHealthRouter = t.router({
  getActionDescribeInstanceHealth: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Instances: v.optional(v.array(InstanceSchema)),
        Action: v.literal('DescribeInstanceHealth'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceHealth: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeInstanceHealth'), Version: v.literal('2012-06-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
