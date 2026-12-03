import { os } from '@orpc/server'
import { DisableRuleRequestSchema } from '../components'

export const postXAmzTargetAWSEventsDisableRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DisableRule',
    description:
      "<p>Disables the specified rule. A disabled rule won't match any events, and won't self-trigger if it has a schedule expression.</p> <p>When you disable a rule, incoming events might continue to match to the disabled rule. Allow a short period of time for changes to take effect.</p>",
    successDescription: 'Success',
  })
  .input(DisableRuleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
