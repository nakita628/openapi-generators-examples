import { os } from '@orpc/server'
import { ListRuleGroupsRequestSchema, ListRuleGroupsResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729ListRuleGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.ListRuleGroups',
    description:
      'Retrieves an array of <a>RuleGroupSummary</a> objects for the rule groups that you manage. ',
    successDescription: 'Success',
  })
  .input(ListRuleGroupsRequestSchema)
  .output(ListRuleGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
