import { os } from '@orpc/server'
import { CreateRuleGroupRequestSchema, CreateRuleGroupResponseSchema } from '../components'

export const postXAmzTargetNetworkFirewall20201112CreateRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup',
    description:
      '<p>Creates the specified stateless or stateful rule group, which includes the rules for network traffic inspection, a capacity setting, and tags. </p> <p>You provide your rule group specification in your request using either <code>RuleGroup</code> or <code>Rules</code>.</p>',
    successDescription: 'Success',
  })
  .input(CreateRuleGroupRequestSchema)
  .output(CreateRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
