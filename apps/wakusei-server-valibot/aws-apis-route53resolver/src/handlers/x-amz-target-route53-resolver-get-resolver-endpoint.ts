import { os } from '@orpc/server'
import { GetResolverEndpointRequestSchema, GetResolverEndpointResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverGetResolverEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetResolverEndpoint',
    description:
      "Gets information about a specified Resolver endpoint, such as whether it's an inbound or an outbound Resolver endpoint, and the current status of the endpoint.",
    successDescription: 'Success',
  })
  .input(GetResolverEndpointRequestSchema)
  .output(GetResolverEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
