import { os } from '@orpc/server'
import { CreateRuleGroupRequestSchema, CreateRuleGroupResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729CreateRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup',
    description:
      '<p>Creates a <a>RuleGroup</a> per the specifications provided. </p> <p> A rule group defines a collection of rules to inspect and control web requests that you can use in a <a>WebACL</a>. When you create a rule group, you define an immutable capacity limit. If you update a rule group, you must stay within the capacity. This allows others to reuse the rule group with confidence in its capacity requirements. </p>',
    successDescription: 'Success',
  })
  .input(CreateRuleGroupRequestSchema)
  .output(CreateRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
