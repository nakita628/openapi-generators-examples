import { os } from '@orpc/server'
import {
  GetECSServiceRecommendationsRequestSchema,
  GetECSServiceRecommendationsResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations',
    description:
      '<p> Returns Amazon ECS service recommendations. </p> <p> Compute Optimizer generates recommendations for Amazon ECS services on Fargate that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(GetECSServiceRecommendationsRequestSchema)
  .output(GetECSServiceRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
