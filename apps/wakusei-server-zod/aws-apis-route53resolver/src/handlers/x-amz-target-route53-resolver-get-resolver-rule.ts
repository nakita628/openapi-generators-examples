import { os } from '@orpc/server'
import { GetResolverRuleRequestSchema, GetResolverRuleResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverGetResolverRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetResolverRule',
    description:
      'Gets information about a specified Resolver rule, such as the domain name that the rule forwards DNS queries for and the ID of the outbound Resolver endpoint that the rule is associated with.',
    successDescription: 'Success',
  })
  .input(GetResolverRuleRequestSchema)
  .output(GetResolverRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
