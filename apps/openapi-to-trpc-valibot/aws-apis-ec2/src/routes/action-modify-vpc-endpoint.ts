import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  DnsRecordIpTypeSchema,
  RouteTableIdSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointRouter = t.router({
  getActionModifyVpcEndpoint: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        VpcEndpointId: v.string(),
        ResetPolicy: v.optional(v.boolean()),
        PolicyDocument: v.optional(v.string()),
        AddRouteTableId: v.optional(v.array(v.intersect([RouteTableIdSchema, v.any()]))),
        RemoveRouteTableId: v.optional(v.array(v.intersect([RouteTableIdSchema, v.any()]))),
        AddSubnetId: v.optional(v.array(v.intersect([SubnetIdSchema, v.any()]))),
        RemoveSubnetId: v.optional(v.array(v.intersect([SubnetIdSchema, v.any()]))),
        AddSecurityGroupId: v.optional(v.array(v.intersect([SecurityGroupIdSchema, v.any()]))),
        RemoveSecurityGroupId: v.optional(v.array(v.intersect([SecurityGroupIdSchema, v.any()]))),
        IpAddressType: v.optional(v.picklist(['ipv4', 'dualstack', 'ipv6'])),
        DnsOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DnsRecordIpType: v.intersect([
                  DnsRecordIpTypeSchema,
                  v.pipe(v.any(), v.description('The DNS records created for the endpoint.')),
                ]),
                PrivateDnsOnlyForInboundResolverEndpoint: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether to enable private DNS only for inbound endpoints. This option is available only for services that support both gateway and interface endpoints. It routes traffic that originates from the VPC to the gateway endpoint and traffic that originates from on-premises to the interface endpoint.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the DNS options for an endpoint.'),
          ),
        ),
        PrivateDnsEnabled: v.optional(v.boolean()),
        Action: v.literal('ModifyVpcEndpoint'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpoint: t.procedure
    .input(v.object({ Action: v.literal('ModifyVpcEndpoint'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
