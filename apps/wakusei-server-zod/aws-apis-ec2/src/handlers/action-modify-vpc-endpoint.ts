import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DryRun: z.stringbool().exactOptional(),
      VpcEndpointId: z.string(),
      ResetPolicy: z.stringbool().exactOptional(),
      PolicyDocument: z.string().exactOptional(),
      AddRouteTableId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(RouteTableIdSchema, z.any())),
        )
        .exactOptional(),
      RemoveRouteTableId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(RouteTableIdSchema, z.any())),
        )
        .exactOptional(),
      AddSubnetId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SubnetIdSchema, z.any())),
        )
        .exactOptional(),
      RemoveSubnetId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SubnetIdSchema, z.any())),
        )
        .exactOptional(),
      AddSecurityGroupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SecurityGroupIdSchema, z.any())),
        )
        .exactOptional(),
      RemoveSecurityGroupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SecurityGroupIdSchema, z.any())),
        )
        .exactOptional(),
      IpAddressType: z.enum(['ipv4', 'dualstack', 'ipv6']).exactOptional(),
      DnsOptions: z
        .object({
          DnsRecordIpType: z
            .intersection(
              DnsRecordIpTypeSchema,
              z.any().meta({ description: 'The DNS records created for the endpoint.' }),
            )
            .exactOptional(),
          PrivateDnsOnlyForInboundResolverEndpoint: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether to enable private DNS only for inbound endpoints. This option is available only for services that support both gateway and interface endpoints. It routes traffic that originates from the VPC to the gateway endpoint and traffic that originates from on-premises to the interface endpoint.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes the DNS options for an endpoint.' })
        .exactOptional(),
      PrivateDnsEnabled: z.stringbool().exactOptional(),
      Action: z.literal('ModifyVpcEndpoint'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('ModifyVpcEndpoint'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
