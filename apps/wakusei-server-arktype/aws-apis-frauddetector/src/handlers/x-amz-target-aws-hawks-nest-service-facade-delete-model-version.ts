import { os } from '@orpc/server'
import { DeleteModelVersionRequestSchema, DeleteModelVersionResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteModelVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteModelVersion',
    description:
      '<p>Deletes a model version.</p> <p>You can delete models and model versions in Amazon Fraud Detector, provided that they are not associated with a detector version.</p> <p> When you delete a model version, Amazon Fraud Detector permanently deletes that model version and the data is no longer stored in Amazon Fraud Detector.</p>',
    successDescription: 'Success',
  })
  .input(DeleteModelVersionRequestSchema)
  .output(DeleteModelVersionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
