import { os } from '@orpc/server'
import {
  DeleteDetectorVersionRequestSchema,
  DeleteDetectorVersionResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteDetectorVersion',
    description:
      '<p>Deletes the detector version. You cannot delete detector versions that are in <code>ACTIVE</code> status.</p> <p>When you delete a detector version, Amazon Fraud Detector permanently deletes the detector and the data is no longer stored in Amazon Fraud Detector.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDetectorVersionRequestSchema)
  .output(DeleteDetectorVersionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
