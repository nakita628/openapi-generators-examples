import { os } from '@orpc/server'
import {
  GetResolverRulePolicyRequestSchema,
  GetResolverRulePolicyResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverGetResolverRulePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetResolverRulePolicy',
    description:
      'Gets information about the Resolver rule policy for a specified rule. A Resolver rule policy includes the rule that you want to share with another account, the account that you want to share the rule with, and the Resolver operations that you want to allow the account to use. ',
    successDescription: 'Success',
  })
  .input(GetResolverRulePolicyRequestSchema)
  .output(GetResolverRulePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
