import { os } from '@orpc/server'
import { DeleteParallelDataRequestSchema, DeleteParallelDataResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701DeleteParallelData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData',
    description: 'Deletes a parallel data resource in Amazon Translate.',
    successDescription: 'Success',
  })
  .input(DeleteParallelDataRequestSchema)
  .output(DeleteParallelDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
