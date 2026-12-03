import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  DnsRecordIpTypeSchema,
  RouteTableIdSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateVpcEndpointRouter = t.router({
  getActionCreateVpcEndpoint: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        VpcEndpointType: v.optional(v.picklist(['Interface', 'Gateway', 'GatewayLoadBalancer'])),
        VpcId: v.string(),
        ServiceName: v.string(),
        PolicyDocument: v.optional(v.string()),
        RouteTableId: v.optional(v.array(v.intersect([RouteTableIdSchema, v.any()]))),
        SubnetId: v.optional(v.array(v.intersect([SubnetIdSchema, v.any()]))),
        SecurityGroupId: v.optional(v.array(v.intersect([SecurityGroupIdSchema, v.any()]))),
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
        ClientToken: v.optional(v.string()),
        PrivateDnsEnabled: v.optional(v.boolean()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('CreateVpcEndpoint'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpcEndpoint: t.procedure
    .input(v.object({ Action: v.literal('CreateVpcEndpoint'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
