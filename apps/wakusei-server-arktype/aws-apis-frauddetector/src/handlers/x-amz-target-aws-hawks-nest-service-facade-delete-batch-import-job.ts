import { os } from '@orpc/server'
import { DeleteBatchImportJobRequestSchema, DeleteBatchImportJobResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchImportJob',
    description:
      'Deletes the specified batch import job ID record. This action does not delete the data that was batch imported. ',
    successDescription: 'Success',
  })
  .input(DeleteBatchImportJobRequestSchema)
  .output(DeleteBatchImportJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
