import { os } from '@orpc/server'
import {
  PutResolverRulePolicyRequestSchema,
  PutResolverRulePolicyResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverPutResolverRulePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.PutResolverRulePolicy',
    description:
      'Specifies an Amazon Web Services rule that you want to share with another account, the account that you want to share the rule with, and the operations that you want the account to be able to perform on the rule.',
    successDescription: 'Success',
  })
  .input(PutResolverRulePolicyRequestSchema)
  .output(PutResolverRulePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
