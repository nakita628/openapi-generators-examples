import { os } from '@orpc/server'
import {
  DeleteResolverEndpointRequestSchema,
  DeleteResolverEndpointResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverDeleteResolverEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint',
    description:
      "<p>Deletes a Resolver endpoint. The effect of deleting a Resolver endpoint depends on whether it's an inbound or an outbound Resolver endpoint:</p> <ul> <li> <p> <b>Inbound</b>: DNS queries from your network are no longer routed to the DNS service for the specified VPC.</p> </li> <li> <p> <b>Outbound</b>: DNS queries from a VPC are no longer routed to your network.</p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(DeleteResolverEndpointRequestSchema)
  .output(DeleteResolverEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
