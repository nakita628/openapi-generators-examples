import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListResolverEndpointIpAddressesResponseSchema, ResourceIdSchema } from '../components'

export const postXAmzTargetRoute53ResolverListResolverEndpointIpAddresses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses',
    description: 'Gets the IP addresses for a specified Resolver endpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResolverEndpointId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Resolver endpoint that you want to get IP addresses for.'),
        ),
      ]),
    }),
  )
  .output(ListResolverEndpointIpAddressesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
