import { os } from '@orpc/server'
import { EnableRuleRequestSchema } from '../components'

export const postXAmzTargetAWSEventsEnableRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.EnableRule',
    description:
      '<p>Enables the specified rule. If the rule does not exist, the operation fails.</p> <p>When you enable a rule, incoming events might not immediately start matching to a newly enabled rule. Allow a short period of time for changes to take effect.</p>',
    successDescription: 'Success',
  })
  .input(EnableRuleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
