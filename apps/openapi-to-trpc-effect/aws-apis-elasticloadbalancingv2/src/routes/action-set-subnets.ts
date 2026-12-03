import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubnetIdSchema, SubnetMappingSchema } from '../components'

const t = initTRPC.create()

export const ActionSetSubnetsRouter = t.router({
  getActionSetSubnets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerArn: Schema.String,
          Subnets: Schema.optionalKey(Schema.Array(SubnetIdSchema)),
          SubnetMappings: Schema.optionalKey(Schema.Array(SubnetMappingSchema)),
          IpAddressType: Schema.optionalKey(Schema.Literals(['ipv4', 'dualstack'])),
          Action: Schema.Literal('SetSubnets'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSubnets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetSubnets'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
