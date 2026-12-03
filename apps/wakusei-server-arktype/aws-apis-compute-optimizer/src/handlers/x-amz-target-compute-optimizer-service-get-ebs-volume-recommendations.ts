import { os } from '@orpc/server'
import {
  GetEBSVolumeRecommendationsRequestSchema,
  GetEBSVolumeRecommendationsResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations',
    description:
      '<p>Returns Amazon Elastic Block Store (Amazon EBS) volume recommendations.</p> <p>Compute Optimizer generates recommendations for Amazon EBS volumes that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(GetEBSVolumeRecommendationsRequestSchema)
  .output(GetEBSVolumeRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
