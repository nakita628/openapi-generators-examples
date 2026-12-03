import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'VpcEndpointType?': type("'Interface' | 'Gateway' | 'GatewayLoadBalancer'"),
      VpcId: type('string'),
      ServiceName: type('string'),
      'PolicyDocument?': type('string'),
      'RouteTableId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(RouteTableIdSchema).and('unknown')).array(),
      ),
      'SubnetId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SubnetIdSchema).and('unknown')).array(),
      ),
      'SecurityGroupId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SecurityGroupIdSchema).and('unknown')).array(),
      ),
      'IpAddressType?': type("'ipv4' | 'dualstack' | 'ipv6'"),
      'DnsOptions?': type({
        'DnsRecordIpType?': type(DnsRecordIpTypeSchema).and(
          type('unknown').describe('The DNS records created for the endpoint.'),
        ),
        'PrivateDnsOnlyForInboundResolverEndpoint?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether to enable private DNS only for inbound endpoints. This option is available only for services that support both gateway and interface endpoints. It routes traffic that originates from the VPC to the gateway endpoint and traffic that originates from on-premises to the interface endpoint.',
          ),
        ),
      }).describe('Describes the DNS options for an endpoint.'),
      'ClientToken?': type('string'),
      'PrivateDnsEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      Action: type("'CreateVpcEndpoint'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'CreateVpcEndpoint'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
