import { os } from '@orpc/server'
import { DeleteScalingPolicyRequestSchema, DeleteScalingPolicyResponseSchema } from '../components'

export const postXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy',
    description:
      '<p>Deletes the specified scaling policy for an Application Auto Scaling scalable target.</p> <p>Deleting a step scaling policy deletes the underlying alarm action, but does not delete the CloudWatch alarm associated with the scaling policy, even if it no longer has an associated action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-step-scaling-policies.html#delete-step-scaling-policy">Delete a step scaling policy</a> and <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking.html#delete-target-tracking-policy">Delete a target tracking scaling policy</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteScalingPolicyRequestSchema)
  .output(DeleteScalingPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
