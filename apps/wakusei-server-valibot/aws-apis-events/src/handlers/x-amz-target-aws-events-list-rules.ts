import { os } from '@orpc/server'
import { ListRulesRequestSchema, ListRulesResponseSchema } from '../components'

export const postXAmzTargetAWSEventsListRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListRules',
    description:
      '<p>Lists your Amazon EventBridge rules. You can either list all the rules or you can provide a prefix to match to the rule names.</p> <p>ListRules does not list the targets of a rule. To see the targets associated with a rule, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_ListTargetsByRule.html">ListTargetsByRule</a>.</p>',
    successDescription: 'Success',
  })
  .input(ListRulesRequestSchema)
  .output(ListRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
