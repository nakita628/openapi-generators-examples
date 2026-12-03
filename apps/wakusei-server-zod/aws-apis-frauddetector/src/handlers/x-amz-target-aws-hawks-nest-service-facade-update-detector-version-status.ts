import { os } from '@orpc/server'
import {
  UpdateDetectorVersionStatusRequestSchema,
  UpdateDetectorVersionStatusResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionStatus',
    description:
      'Updates the detector version’s status. You can perform the following promotions or demotions using <code>UpdateDetectorVersionStatus</code>: <code>DRAFT</code> to <code>ACTIVE</code>, <code>ACTIVE</code> to <code>INACTIVE</code>, and <code>INACTIVE</code> to <code>ACTIVE</code>.',
    successDescription: 'Success',
  })
  .input(UpdateDetectorVersionStatusRequestSchema)
  .output(UpdateDetectorVersionStatusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
