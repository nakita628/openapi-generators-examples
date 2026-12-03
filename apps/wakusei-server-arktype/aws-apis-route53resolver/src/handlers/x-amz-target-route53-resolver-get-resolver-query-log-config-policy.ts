import { os } from '@orpc/server'
import {
  GetResolverQueryLogConfigPolicyRequestSchema,
  GetResolverQueryLogConfigPolicyResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy',
    description:
      'Gets information about a query logging policy. A query logging policy specifies the Resolver query logging operations and resources that you want to allow another Amazon Web Services account to be able to use.',
    successDescription: 'Success',
  })
  .input(GetResolverQueryLogConfigPolicyRequestSchema)
  .output(GetResolverQueryLogConfigPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
