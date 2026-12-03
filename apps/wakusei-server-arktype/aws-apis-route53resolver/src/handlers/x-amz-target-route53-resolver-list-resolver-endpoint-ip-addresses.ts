import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListResolverEndpointIpAddressesResponseSchema, ResourceIdSchema } from '../components'

export const postXAmzTargetRoute53ResolverListResolverEndpointIpAddresses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses',
    description: 'Gets the IP addresses for a specified Resolver endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ResolverEndpointId: type(ResourceIdSchema).and(
        type('unknown').describe(
          'The ID of the Resolver endpoint that you want to get IP addresses for.',
        ),
      ),
    }),
  )
  .output(ListResolverEndpointIpAddressesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
