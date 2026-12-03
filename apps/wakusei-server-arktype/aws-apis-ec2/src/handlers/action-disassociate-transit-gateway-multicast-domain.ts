import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubnetIdSchema } from '../components'

export const getActionDisassociateTransitGatewayMulticastDomain = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateTransitGatewayMulticastDomain',
    description: 'Disassociates the specified subnets from the transit gateway multicast domain. ',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayMulticastDomainId: type('string'),
      TransitGatewayAttachmentId: type('string'),
      SubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SubnetIdSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DisassociateTransitGatewayMulticastDomain'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateTransitGatewayMulticastDomain = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateTransitGatewayMulticastDomain',
    description: 'Disassociates the specified subnets from the transit gateway multicast domain. ',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'DisassociateTransitGatewayMulticastDomain'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
