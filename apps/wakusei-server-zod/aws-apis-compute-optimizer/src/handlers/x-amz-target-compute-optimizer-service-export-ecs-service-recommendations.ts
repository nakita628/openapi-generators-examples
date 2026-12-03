import { os } from '@orpc/server'
import {
  ExportECSServiceRecommendationsRequestSchema,
  ExportECSServiceRecommendationsResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceExportECSServiceRecommendations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations',
    description:
      '<p> Exports optimization recommendations for Amazon ECS services on Fargate. </p> <p>Recommendations are exported in a CSV file, and its metadata in a JSON file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html">Exporting Recommendations</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>You can only have one Amazon ECS service export job in progress per Amazon Web Services Region.</p>',
    successDescription: 'Success',
  })
  .input(ExportECSServiceRecommendationsRequestSchema)
  .output(ExportECSServiceRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
