import { os } from '@orpc/server'
import { DeleteRuleGroupRequestSchema, DeleteRuleGroupResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729DeleteRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup',
    description: 'Deletes the specified <a>RuleGroup</a>.',
    successDescription: 'Success',
  })
  .input(DeleteRuleGroupRequestSchema)
  .output(DeleteRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
