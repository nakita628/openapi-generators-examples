import { os } from '@orpc/server'
import { DeleteExternalModelRequestSchema, DeleteExternalModelResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteExternalModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteExternalModel',
    description:
      '<p>Removes a SageMaker model from Amazon Fraud Detector.</p> <p>You can remove an Amazon SageMaker model if it is not associated with a detector version. Removing a SageMaker model disconnects it from Amazon Fraud Detector, but the model remains available in SageMaker.</p>',
    successDescription: 'Success',
  })
  .input(DeleteExternalModelRequestSchema)
  .output(DeleteExternalModelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
