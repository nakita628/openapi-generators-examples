import { os } from '@orpc/server'
import { RemoveTargetsRequestSchema, RemoveTargetsResponseSchema } from '../components'

export const postXAmzTargetAWSEventsRemoveTargets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.RemoveTargets',
    description:
      "<p>Removes the specified targets from the specified rule. When the rule is triggered, those targets are no longer be invoked.</p> <note> <p>A successful execution of <code>RemoveTargets</code> doesn't guarantee all targets are removed from the rule, it means that the target(s) listed in the request are removed.</p> </note> <p>When you remove a target, when the associated rule triggers, removed targets might continue to be invoked. Allow a short period of time for changes to take effect.</p> <p>This action can partially fail if too many requests are made at the same time. If that happens, <code>FailedEntryCount</code> is non-zero in the response and each entry in <code>FailedEntries</code> provides the ID of the failed target and the error code.</p>",
    successDescription: 'Success',
  })
  .input(RemoveTargetsRequestSchema)
  .output(RemoveTargetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
