import { os } from '@orpc/server'
import { DeleteDetectorRequestSchema, DeleteDetectorResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteDetector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteDetector',
    description:
      '<p>Deletes the detector. Before deleting a detector, you must first delete all detector versions and rule versions associated with the detector.</p> <p>When you delete a detector, Amazon Fraud Detector permanently deletes the detector and the data is no longer stored in Amazon Fraud Detector.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDetectorRequestSchema)
  .output(DeleteDetectorResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
