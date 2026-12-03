import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AvailabilityZoneSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableAvailabilityZonesForLoadBalancerRouter = t.router({
  getActionDisableAvailabilityZonesForLoadBalancer: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        AvailabilityZones: v.array(AvailabilityZoneSchema),
        Action: v.literal('DisableAvailabilityZonesForLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAvailabilityZonesForLoadBalancer: t.procedure
    .input(
      v.object({
        Action: v.literal('DisableAvailabilityZonesForLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
