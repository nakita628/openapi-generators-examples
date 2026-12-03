import { os } from '@orpc/server'
import { CreateBatchImportJobRequestSchema, CreateBatchImportJobResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchImportJob',
    description: 'Creates a batch import job. ',
    successDescription: 'Success',
  })
  .input(CreateBatchImportJobRequestSchema)
  .output(CreateBatchImportJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
