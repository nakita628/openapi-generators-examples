import { os } from '@orpc/server'
import {
  UpdateModelVersionStatusRequestSchema,
  UpdateModelVersionStatusResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersionStatus',
    description:
      '<p>Updates the status of a model version.</p> <p>You can perform the following status updates:</p> <ol> <li> <p>Change the <code>TRAINING_IN_PROGRESS</code> status to <code>TRAINING_CANCELLED</code>.</p> </li> <li> <p>Change the <code>TRAINING_COMPLETE</code> status to <code>ACTIVE</code>.</p> </li> <li> <p>Change <code>ACTIVE</code> to <code>INACTIVE</code>.</p> </li> </ol>',
    successDescription: 'Success',
  })
  .input(UpdateModelVersionStatusRequestSchema)
  .output(UpdateModelVersionStatusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
