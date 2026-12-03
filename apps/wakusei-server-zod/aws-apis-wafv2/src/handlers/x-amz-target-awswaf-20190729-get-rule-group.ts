import { os } from '@orpc/server'
import { GetRuleGroupRequestSchema, GetRuleGroupResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729GetRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.GetRuleGroup',
    description: 'Retrieves the specified <a>RuleGroup</a>.',
    successDescription: 'Success',
  })
  .input(GetRuleGroupRequestSchema)
  .output(GetRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
