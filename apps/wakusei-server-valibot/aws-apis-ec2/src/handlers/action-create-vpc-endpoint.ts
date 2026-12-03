import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      VpcEndpointType: v.optional(v.picklist(['Interface', 'Gateway', 'GatewayLoadBalancer'])),
      VpcId: v.string(),
      ServiceName: v.string(),
      PolicyDocument: v.optional(v.string()),
      RouteTableId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([RouteTableIdSchema, v.any()])),
        ),
      ),
      SubnetId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([SubnetIdSchema, v.any()])),
        ),
      ),
      SecurityGroupId: v.optional(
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
      ClientToken: v.optional(v.string()),
      PrivateDnsEnabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateVpcEndpoint'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('CreateVpcEndpoint'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
