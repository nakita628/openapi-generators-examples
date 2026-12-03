import { os } from '@orpc/server'
import {
  UpdateResolverConfigRequestSchema,
  UpdateResolverConfigResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverUpdateResolverConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.UpdateResolverConfig',
    description:
      'Updates the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud.',
    successDescription: 'Success',
  })
  .input(UpdateResolverConfigRequestSchema)
  .output(UpdateResolverConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
