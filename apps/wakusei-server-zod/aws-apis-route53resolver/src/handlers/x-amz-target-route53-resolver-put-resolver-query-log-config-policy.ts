import { os } from '@orpc/server'
import {
  PutResolverQueryLogConfigPolicyRequestSchema,
  PutResolverQueryLogConfigPolicyResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy',
    description:
      'Specifies an Amazon Web Services account that you want to share a query logging configuration with, the query logging configuration that you want to share, and the operations that you want the account to be able to perform on the configuration.',
    successDescription: 'Success',
  })
  .input(PutResolverQueryLogConfigPolicyRequestSchema)
  .output(PutResolverQueryLogConfigPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
