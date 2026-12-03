import { os } from '@orpc/server'
import {
  PutFirewallRuleGroupPolicyRequestSchema,
  PutFirewallRuleGroupPolicyResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy',
    description:
      'Attaches an Identity and Access Management (Amazon Web Services IAM) policy for sharing the rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). ',
    successDescription: 'Success',
  })
  .input(PutFirewallRuleGroupPolicyRequestSchema)
  .output(PutFirewallRuleGroupPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
