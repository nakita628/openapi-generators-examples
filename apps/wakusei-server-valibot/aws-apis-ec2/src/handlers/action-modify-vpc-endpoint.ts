import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  DnsRecordIpTypeSchema,
  RouteTableIdSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
} from '../components'

export const getActionModifyVpcEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpcEndpoint',
    description:
      'Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      VpcEndpointId: v.string(),
      ResetPolicy: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      PolicyDocument: v.optional(v.string()),
      AddRouteTableId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([RouteTableIdSchema, v.any()])),
        ),
      ),
      RemoveRouteTableId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([RouteTableIdSchema, v.any()])),
        ),
      ),
      AddSubnetId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([SubnetIdSchema, v.any()])),
        ),
      ),
      RemoveSubnetId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([SubnetIdSchema, v.any()])),
        ),
      ),
      AddSecurityGroupId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
        ),
      ),
      RemoveSecurityGroupId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
        ),
      ),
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
      PrivateDnsEnabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyVpcEndpoint'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVpcEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVpcEndpoint',
    description:
      'Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyVpcEndpoint'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
