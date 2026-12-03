import { os } from '@orpc/server'
import {
  DeleteInferenceExperimentRequestSchema,
  DeleteInferenceExperimentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDeleteInferenceExperiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteInferenceExperiment',
    description:
      '<p>Deletes an inference experiment.</p> <note> <p> This operation does not delete your endpoint, variants, or any underlying resources. This operation only deletes the metadata of your experiment. </p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteInferenceExperimentRequestSchema)
  .output(DeleteInferenceExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
