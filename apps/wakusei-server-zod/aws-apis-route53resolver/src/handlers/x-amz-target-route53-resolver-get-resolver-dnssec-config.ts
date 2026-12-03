import { os } from '@orpc/server'
import {
  GetResolverDnssecConfigRequestSchema,
  GetResolverDnssecConfigResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverGetResolverDnssecConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig',
    description: 'Gets DNSSEC validation information for a specified resource.',
    successDescription: 'Success',
  })
  .input(GetResolverDnssecConfigRequestSchema)
  .output(GetResolverDnssecConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
