import { os } from '@orpc/server'
import {
  AssociateResolverEndpointIpAddressRequestSchema,
  AssociateResolverEndpointIpAddressResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddress = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress',
    description:
      '<p>Adds IP addresses to an inbound or an outbound Resolver endpoint. If you want to add more than one IP address, submit one <code>AssociateResolverEndpointIpAddress</code> request for each IP address.</p> <p>To remove an IP address from an endpoint, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverEndpointIpAddress.html">DisassociateResolverEndpointIpAddress</a>. </p>',
    successDescription: 'Success',
  })
  .input(AssociateResolverEndpointIpAddressRequestSchema)
  .output(AssociateResolverEndpointIpAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
