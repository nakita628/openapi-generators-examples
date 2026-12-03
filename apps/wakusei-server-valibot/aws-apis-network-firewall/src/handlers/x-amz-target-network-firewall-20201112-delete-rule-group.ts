import { os } from '@orpc/server'
import { DeleteRuleGroupRequestSchema, DeleteRuleGroupResponseSchema } from '../components'

export const postXAmzTargetNetworkFirewall20201112DeleteRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup',
    description: 'Deletes the specified <a>RuleGroup</a>. ',
    successDescription: 'Success',
  })
  .input(DeleteRuleGroupRequestSchema)
  .output(DeleteRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
