import { os } from '@orpc/server'
import {
  GetECSServiceRecommendationProjectedMetricsRequestSchema,
  GetECSServiceRecommendationProjectedMetricsResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetrics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
    description: ' Returns the projected metrics of Amazon ECS service recommendations. ',
    successDescription: 'Success',
  })
  .input(GetECSServiceRecommendationProjectedMetricsRequestSchema)
  .output(GetECSServiceRecommendationProjectedMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
