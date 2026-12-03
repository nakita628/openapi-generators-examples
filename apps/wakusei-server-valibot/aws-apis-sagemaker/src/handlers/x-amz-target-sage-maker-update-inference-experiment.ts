import { os } from '@orpc/server'
import {
  UpdateInferenceExperimentRequestSchema,
  UpdateInferenceExperimentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerUpdateInferenceExperiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateInferenceExperiment',
    description:
      ' Updates an inference experiment that you created. The status of the inference experiment has to be either <code>Created</code>, <code>Running</code>. For more information on the status of an inference experiment, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeInferenceExperiment.html">DescribeInferenceExperiment</a>. ',
    successDescription: 'Success',
  })
  .input(UpdateInferenceExperimentRequestSchema)
  .output(UpdateInferenceExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
