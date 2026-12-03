import { os } from '@orpc/server'
import { DeleteExperimentRequestSchema, DeleteExperimentResponseSchema } from '../components'

export const postXAmzTargetSageMakerDeleteExperiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteExperiment',
    description:
      'Deletes an SageMaker experiment. All trials associated with the experiment must be deleted first. Use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListTrials.html">ListTrials</a> API to get a list of the trials associated with the experiment.',
    successDescription: 'Success',
  })
  .input(DeleteExperimentRequestSchema)
  .output(DeleteExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
