import { os } from '@orpc/server'
import {
  ExportAutoScalingGroupRecommendationsRequestSchema,
  ExportAutoScalingGroupRecommendationsResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations',
    description:
      '<p>Exports optimization recommendations for Auto Scaling groups.</p> <p>Recommendations are exported in a comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON) (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html">Exporting Recommendations</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>You can have only one Auto Scaling group export job in progress per Amazon Web Services Region.</p>',
    successDescription: 'Success',
  })
  .input(ExportAutoScalingGroupRecommendationsRequestSchema)
  .output(ExportAutoScalingGroupRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
