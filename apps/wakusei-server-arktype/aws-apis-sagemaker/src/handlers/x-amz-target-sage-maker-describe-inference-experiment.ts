import { os } from '@orpc/server'
import {
  DescribeInferenceExperimentRequestSchema,
  DescribeInferenceExperimentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeInferenceExperiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeInferenceExperiment',
    description: 'Returns details about an inference experiment.',
    successDescription: 'Success',
  })
  .input(DescribeInferenceExperimentRequestSchema)
  .output(DescribeInferenceExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
