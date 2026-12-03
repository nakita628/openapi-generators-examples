import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  SubnetMappingSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerRouter = t.router({
  getActionCreateLoadBalancer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String,
          Subnets: Schema.optionalKey(Schema.Array(SubnetIdSchema)),
          SubnetMappings: Schema.optionalKey(Schema.Array(SubnetMappingSchema)),
          SecurityGroups: Schema.optionalKey(Schema.Array(SecurityGroupIdSchema)),
          Scheme: Schema.optionalKey(Schema.Literals(['internet-facing', 'internal'])),
          Tags: Schema.optionalKey(Schema.Array(TagSchema).check(Schema.isMinLength(1))),
          Type: Schema.optionalKey(Schema.Literals(['application', 'network', 'gateway'])),
          IpAddressType: Schema.optionalKey(Schema.Literals(['ipv4', 'dualstack'])),
          CustomerOwnedIpv4Pool: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          Action: Schema.Literal('CreateLoadBalancer'),
          Version: Schema.Literal('2015-12-01'),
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
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
