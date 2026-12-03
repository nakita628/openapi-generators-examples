import { os } from '@orpc/server'
import { DescribeRuleRequestSchema, DescribeRuleResponseSchema } from '../components'

export const postXAmzTargetAWSEventsDescribeRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DescribeRule',
    description:
      '<p>Describes the specified rule.</p> <p>DescribeRule does not list the targets of a rule. To see the targets associated with a rule, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_ListTargetsByRule.html">ListTargetsByRule</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeRuleRequestSchema)
  .output(DescribeRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
