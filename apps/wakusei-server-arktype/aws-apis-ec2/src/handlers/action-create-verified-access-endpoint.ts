import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateVerifiedAccessEndpointSubnetIdListSchema,
  LoadBalancerArnSchema,
  NetworkInterfaceIdSchema,
  SecurityGroupIdSchema,
  TagSpecificationSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../components'

export const getActionCreateVerifiedAccessEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=CreateVerifiedAccessEndpoint',
    description:
      'An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessGroupId: type('string'),
      EndpointType: type("'load-balancer' | 'network-interface'"),
      AttachmentType: type("'vpc'"),
      DomainCertificateArn: type('string'),
      ApplicationDomain: type('string'),
      EndpointDomainPrefix: type('string'),
      'SecurityGroupId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SecurityGroupIdSchema).and('unknown')).array(),
      ),
      'LoadBalancerOptions?': type({
        'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
          type('unknown').describe('The IP protocol.'),
        ),
        'Port?': type(VerifiedAccessEndpointPortNumberSchema).and(
          type('unknown').describe('The IP port number.'),
        ),
        'LoadBalancerArn?': type(LoadBalancerArnSchema).and(
          type('unknown').describe('The ARN of the load balancer.'),
        ),
        'SubnetIds?': type(CreateVerifiedAccessEndpointSubnetIdListSchema).and(
          type('unknown').describe('The IDs of the subnets.'),
        ),
      }).describe(
        'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
      ),
      'NetworkInterfaceOptions?': type({
        'NetworkInterfaceId?': type(NetworkInterfaceIdSchema).and(
          type('unknown').describe('The ID of the network interface.'),
        ),
        'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
          type('unknown').describe('The IP protocol.'),
        ),
        'Port?': type(VerifiedAccessEndpointPortNumberSchema).and(
          type('unknown').describe('The IP port number.'),
        ),
      }).describe('Options for a network interface-type endpoint.'),
      'Description?': type('string'),
      'PolicyDocument?': type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateVerifiedAccessEndpoint'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateVerifiedAccessEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=CreateVerifiedAccessEndpoint',
    description:
      'An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateVerifiedAccessEndpoint'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
