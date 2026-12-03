import { os } from '@orpc/server'
import {
  DisassociateResolverEndpointIpAddressRequestSchema,
  DisassociateResolverEndpointIpAddressResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddress = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress',
    description:
      '<p>Removes IP addresses from an inbound or an outbound Resolver endpoint. If you want to remove more than one IP address, submit one <code>DisassociateResolverEndpointIpAddress</code> request for each IP address.</p> <p>To add an IP address to an endpoint, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverEndpointIpAddress.html">AssociateResolverEndpointIpAddress</a>. </p>',
    successDescription: 'Success',
  })
  .input(DisassociateResolverEndpointIpAddressRequestSchema)
  .output(DisassociateResolverEndpointIpAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
