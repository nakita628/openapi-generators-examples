import { os } from '@orpc/server'
import * as z from 'zod'
import { ListResolverEndpointIpAddressesResponseSchema, ResourceIdSchema } from '../components'

export const postXAmzTargetRoute53ResolverListResolverEndpointIpAddresses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses',
    description: 'Gets the IP addresses for a specified Resolver endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResolverEndpointId: z.intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Resolver endpoint that you want to get IP addresses for.',
          }),
      ),
    }),
  )
  .output(ListResolverEndpointIpAddressesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
