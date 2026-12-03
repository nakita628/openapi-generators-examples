import { os } from '@orpc/server'
import {
  DescribeManagedRuleGroupRequestSchema,
  DescribeManagedRuleGroupResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729DescribeManagedRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup',
    description:
      'Provides high-level information for a managed rule group, including descriptions of the rules. ',
    successDescription: 'Success',
  })
  .input(DescribeManagedRuleGroupRequestSchema)
  .output(DescribeManagedRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
