import { os } from '@orpc/server'
import { GetParallelDataRequestSchema, GetParallelDataResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701GetParallelData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData',
    description: 'Provides information about a parallel data resource.',
    successDescription: 'Success',
  })
  .input(GetParallelDataRequestSchema)
  .output(GetParallelDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
