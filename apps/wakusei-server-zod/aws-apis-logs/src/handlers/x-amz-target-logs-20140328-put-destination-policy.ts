import { os } from '@orpc/server'
import { PutDestinationPolicyRequestSchema } from '../components'

export const postXAmzTargetLogs20140328PutDestinationPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.PutDestinationPolicy',
    description:
      'Creates or updates an access policy associated with an existing destination. An access policy is an <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies_overview.html">IAM policy document</a> that is used to authorize claims to register a subscription filter against a given destination.',
    successDescription: 'Success',
  })
  .input(PutDestinationPolicyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
