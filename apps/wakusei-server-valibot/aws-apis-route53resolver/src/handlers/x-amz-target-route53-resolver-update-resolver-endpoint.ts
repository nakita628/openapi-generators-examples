import { os } from '@orpc/server'
import {
  UpdateResolverEndpointRequestSchema,
  UpdateResolverEndpointResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverUpdateResolverEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint',
    description:
      "Updates the name, or enpoint type for an inbound or an outbound Resolver endpoint. You can only update between IPV4 and DUALSTACK, IPV6 endpoint type can't be updated to other type. ",
    successDescription: 'Success',
  })
  .input(UpdateResolverEndpointRequestSchema)
  .output(UpdateResolverEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
