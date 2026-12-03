import { os } from '@orpc/server'
import { CancelBatchImportJobRequestSchema, CancelBatchImportJobResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchImportJob',
    description: ' Cancels an in-progress batch import job.',
    successDescription: 'Success',
  })
  .input(CancelBatchImportJobRequestSchema)
  .output(CancelBatchImportJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
