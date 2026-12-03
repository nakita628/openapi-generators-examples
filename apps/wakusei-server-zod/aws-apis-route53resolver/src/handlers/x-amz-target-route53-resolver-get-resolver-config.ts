import { os } from '@orpc/server'
import { GetResolverConfigRequestSchema, GetResolverConfigResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverGetResolverConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetResolverConfig',
    description:
      'Retrieves the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud.',
    successDescription: 'Success',
  })
  .input(GetResolverConfigRequestSchema)
  .output(GetResolverConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
