import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AvailabilityZoneSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableAvailabilityZonesForLoadBalancerRouter = t.router({
  getActionEnableAvailabilityZonesForLoadBalancer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          AvailabilityZones: Schema.Array(AvailabilityZoneSchema),
          Action: Schema.Literal('EnableAvailabilityZonesForLoadBalancer'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableAvailabilityZonesForLoadBalancer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('EnableAvailabilityZonesForLoadBalancer'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
