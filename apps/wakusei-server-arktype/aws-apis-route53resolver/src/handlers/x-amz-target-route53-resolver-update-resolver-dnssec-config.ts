import { os } from '@orpc/server'
import {
  UpdateResolverDnssecConfigRequestSchema,
  UpdateResolverDnssecConfigResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverUpdateResolverDnssecConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig',
    description:
      'Updates an existing DNSSEC validation configuration. If there is no existing DNSSEC validation configuration, one is created.',
    successDescription: 'Success',
  })
  .input(UpdateResolverDnssecConfigRequestSchema)
  .output(UpdateResolverDnssecConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
