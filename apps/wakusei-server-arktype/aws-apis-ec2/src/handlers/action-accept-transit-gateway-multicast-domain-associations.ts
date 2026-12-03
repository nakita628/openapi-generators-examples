import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionAcceptTransitGatewayMulticastDomainAssociations = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptTransitGatewayMulticastDomainAssociations',
    description: 'Accepts a request to associate subnets with a transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      'TransitGatewayMulticastDomainId?': type('string'),
      'TransitGatewayAttachmentId?': type('string'),
      'SubnetIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'AcceptTransitGatewayMulticastDomainAssociations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAcceptTransitGatewayMulticastDomainAssociations = os
  .route({
    method: 'POST',
    path: '/#Action=AcceptTransitGatewayMulticastDomainAssociations',
    description: 'Accepts a request to associate subnets with a transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'AcceptTransitGatewayMulticastDomainAssociations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
