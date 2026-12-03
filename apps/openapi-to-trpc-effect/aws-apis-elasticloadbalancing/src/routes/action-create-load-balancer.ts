import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AvailabilityZoneSchema,
  ListenerSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerRouter = t.router({
  getActionCreateLoadBalancer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          Listeners: Schema.Array(ListenerSchema),
          AvailabilityZones: Schema.optionalKey(Schema.Array(AvailabilityZoneSchema)),
          Subnets: Schema.optionalKey(Schema.Array(SubnetIdSchema)),
          SecurityGroups: Schema.optionalKey(Schema.Array(SecurityGroupIdSchema)),
          Scheme: Schema.optionalKey(Schema.String),
          Tags: Schema.optionalKey(Schema.Array(TagSchema).check(Schema.isMinLength(1))),
          Action: Schema.Literal('CreateLoadBalancer'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateLoadBalancer'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
