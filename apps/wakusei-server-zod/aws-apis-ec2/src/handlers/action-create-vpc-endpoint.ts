import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  DnsRecordIpTypeSchema,
  RouteTableIdSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  TagSpecificationSchema,
} from '../components'

export const getActionCreateVpcEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=CreateVpcEndpoint',
    description:
      'Creates a VPC endpoint for a specified service. An endpoint enables you to create a private connection between your VPC and the service. The service may be provided by Amazon Web Services, an Amazon Web Services Marketplace Partner, or another Amazon Web Services account. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      VpcEndpointType: z.enum(['Interface', 'Gateway', 'GatewayLoadBalancer']).exactOptional(),
      VpcId: z.string(),
      ServiceName: z.string(),
      PolicyDocument: z.string().exactOptional(),
      RouteTableId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(RouteTableIdSchema, z.any())),
        )
        .exactOptional(),
      SubnetId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SubnetIdSchema, z.any())),
        )
        .exactOptional(),
      SecurityGroupId: z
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
      ClientToken: z.string().exactOptional(),
      PrivateDnsEnabled: z.stringbool().exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateVpcEndpoint'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateVpcEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=CreateVpcEndpoint',
    description:
      'Creates a VPC endpoint for a specified service. An endpoint enables you to create a private connection between your VPC and the service. The service may be provided by Amazon Web Services, an Amazon Web Services Marketplace Partner, or another Amazon Web Services account. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateVpcEndpoint'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
