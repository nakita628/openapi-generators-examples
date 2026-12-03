import { os } from '@orpc/server'
import {
  CancelDataRepositoryTaskRequestSchema,
  CancelDataRepositoryTaskResponseSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CancelDataRepositoryTask',
    description:
      '<p>Cancels an existing Amazon FSx for Lustre data repository task if that task is in either the <code>PENDING</code> or <code>EXECUTING</code> state. When you cancel a task, Amazon FSx does the following.</p> <ul> <li> <p>Any files that FSx has already exported are not reverted.</p> </li> <li> <p>FSx continues to export any files that are "in-flight" when the cancel operation is received.</p> </li> <li> <p>FSx does not export any files that have not yet been exported.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(CancelDataRepositoryTaskRequestSchema)
  .output(CancelDataRepositoryTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
