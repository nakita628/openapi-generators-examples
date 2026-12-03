import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AvailabilityZoneSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableAvailabilityZonesForLoadBalancerRouter = t.router({
  getActionEnableAvailabilityZonesForLoadBalancer: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        AvailabilityZones: z.array(AvailabilityZoneSchema),
        Action: z.literal('EnableAvailabilityZonesForLoadBalancer'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableAvailabilityZonesForLoadBalancer: t.procedure
    .input(
      z.object({
        Action: z.literal('EnableAvailabilityZonesForLoadBalancer'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
