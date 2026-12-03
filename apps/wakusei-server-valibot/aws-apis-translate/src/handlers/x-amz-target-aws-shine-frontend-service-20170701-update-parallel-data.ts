import { os } from '@orpc/server'
import { UpdateParallelDataRequestSchema, UpdateParallelDataResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701UpdateParallelData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData',
    description:
      'Updates a previously created parallel data resource by importing a new input file from Amazon S3.',
    successDescription: 'Success',
  })
  .input(UpdateParallelDataRequestSchema)
  .output(UpdateParallelDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
