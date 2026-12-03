import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstanceSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterInstancesFromLoadBalancerRouter = t.router({
  getActionDeregisterInstancesFromLoadBalancer: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        Instances: z.array(InstanceSchema),
        Action: z.literal('DeregisterInstancesFromLoadBalancer'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterInstancesFromLoadBalancer: t.procedure
    .input(
      z.object({
        Action: z.literal('DeregisterInstancesFromLoadBalancer'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
