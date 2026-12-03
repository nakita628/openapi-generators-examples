import { os } from '@orpc/server'
import {
  GetFirewallRuleGroupPolicyRequestSchema,
  GetFirewallRuleGroupPolicyResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy',
    description:
      'Returns the Identity and Access Management (Amazon Web Services IAM) policy for sharing the specified rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). ',
    successDescription: 'Success',
  })
  .input(GetFirewallRuleGroupPolicyRequestSchema)
  .output(GetFirewallRuleGroupPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
