import { os } from '@orpc/server'
import {
  GetEC2InstanceRecommendationsRequestSchema,
  GetEC2InstanceRecommendationsResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations',
    description:
      '<p>Returns Amazon EC2 instance recommendations.</p> <p>Compute Optimizer generates recommendations for Amazon Elastic Compute Cloud (Amazon EC2) instances that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(GetEC2InstanceRecommendationsRequestSchema)
  .output(GetEC2InstanceRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
