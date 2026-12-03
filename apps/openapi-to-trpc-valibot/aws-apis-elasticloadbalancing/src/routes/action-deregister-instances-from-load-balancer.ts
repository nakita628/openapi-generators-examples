import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InstanceSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterInstancesFromLoadBalancerRouter = t.router({
  getActionDeregisterInstancesFromLoadBalancer: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Instances: v.array(InstanceSchema),
        Action: v.literal('DeregisterInstancesFromLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterInstancesFromLoadBalancer: t.procedure
    .input(
      v.object({
        Action: v.literal('DeregisterInstancesFromLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
