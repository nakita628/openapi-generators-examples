import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AvailabilityZoneSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableAvailabilityZonesForLoadBalancerRouter = t.router({
  getActionDisableAvailabilityZonesForLoadBalancer: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        AvailabilityZones: z.array(AvailabilityZoneSchema),
        Action: z.literal('DisableAvailabilityZonesForLoadBalancer'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAvailabilityZonesForLoadBalancer: t.procedure
    .input(
      z.object({
        Action: z.literal('DisableAvailabilityZonesForLoadBalancer'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
