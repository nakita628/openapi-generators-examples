import { os } from '@orpc/server'
import {
  GetAutoScalingGroupRecommendationsRequestSchema,
  GetAutoScalingGroupRecommendationsResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations',
    description:
      '<p>Returns Auto Scaling group recommendations.</p> <p>Compute Optimizer generates recommendations for Amazon EC2 Auto Scaling groups that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(GetAutoScalingGroupRecommendationsRequestSchema)
  .output(GetAutoScalingGroupRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
