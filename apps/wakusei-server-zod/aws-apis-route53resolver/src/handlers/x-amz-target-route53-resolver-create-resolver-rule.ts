import { os } from '@orpc/server'
import { CreateResolverRuleRequestSchema, CreateResolverRuleResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverCreateResolverRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.CreateResolverRule',
    description:
      'For DNS queries that originate in your VPCs, specifies which Resolver endpoint the queries pass through, one domain name that you want to forward to your network, and the IP addresses of the DNS resolvers in your network.',
    successDescription: 'Success',
  })
  .input(CreateResolverRuleRequestSchema)
  .output(CreateResolverRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
