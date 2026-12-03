import { os } from '@orpc/server'
import { UpdateRuleGroupRequestSchema, UpdateRuleGroupResponseSchema } from '../components'

export const postXAmzTargetNetworkFirewall20201112UpdateRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup',
    description:
      '<p>Updates the rule settings for the specified rule group. You use a rule group by reference in one or more firewall policies. When you modify a rule group, you modify all firewall policies that use the rule group. </p> <p>To update a rule group, first call <a>DescribeRuleGroup</a> to retrieve the current <a>RuleGroup</a> object, update the object as needed, and then provide the updated object to this call. </p>',
    successDescription: 'Success',
  })
  .input(UpdateRuleGroupRequestSchema)
  .output(UpdateRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
