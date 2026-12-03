import { os } from '@orpc/server'
import { DeleteModelRequestSchema, DeleteModelResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModel',
    description:
      '<p>Deletes a model.</p> <p>You can delete models and model versions in Amazon Fraud Detector, provided that they are not associated with a detector version.</p> <p> When you delete a model, Amazon Fraud Detector permanently deletes that model and the data is no longer stored in Amazon Fraud Detector.</p>',
    successDescription: 'Success',
  })
  .input(DeleteModelRequestSchema)
  .output(DeleteModelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
