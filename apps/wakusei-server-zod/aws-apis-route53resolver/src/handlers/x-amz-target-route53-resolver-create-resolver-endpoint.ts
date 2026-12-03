import { os } from '@orpc/server'
import {
  CreateResolverEndpointRequestSchema,
  CreateResolverEndpointResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverCreateResolverEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.CreateResolverEndpoint',
    description:
      '<p>Creates a Resolver endpoint. There are two types of Resolver endpoints, inbound and outbound:</p> <ul> <li> <p>An <i>inbound Resolver endpoint</i> forwards DNS queries to the DNS service for a VPC from your network.</p> </li> <li> <p>An <i>outbound Resolver endpoint</i> forwards DNS queries from the DNS service for a VPC to your network.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(CreateResolverEndpointRequestSchema)
  .output(CreateResolverEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
