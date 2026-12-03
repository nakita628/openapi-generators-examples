import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ModifyVerifiedAccessEndpointSubnetIdListSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../components'

export const getActionModifyVerifiedAccessEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessEndpoint',
    description: 'Modifies the configuration of an Amazon Web Services Verified Access endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessEndpointId: type('string'),
      'VerifiedAccessGroupId?': type('string'),
      'LoadBalancerOptions?': type({
        'SubnetIds?': type(ModifyVerifiedAccessEndpointSubnetIdListSchema).and(
          type('unknown').describe('The IDs of the subnets.'),
        ),
        'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
          type('unknown').describe('The IP protocol.'),
        ),
        'Port?': type(VerifiedAccessEndpointPortNumberSchema).and(
          type('unknown').describe('The IP port number.'),
        ),
      }).describe(
        'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
      ),
      'NetworkInterfaceOptions?': type({
        'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
          type('unknown').describe('The IP protocol.'),
        ),
        'Port?': type(VerifiedAccessEndpointPortNumberSchema).and(
          type('unknown').describe('The IP port number.'),
        ),
      }).describe('Options for a network-interface type Verified Access endpoint.'),
      'Description?': type('string'),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyVerifiedAccessEndpoint'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessEndpoint',
    description: 'Modifies the configuration of an Amazon Web Services Verified Access endpoint.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyVerifiedAccessEndpoint'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
