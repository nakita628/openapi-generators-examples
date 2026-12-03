import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListParallelDataResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701ListParallelData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData',
    description: 'Provides a list of your parallel data resources in Amazon Translate.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListParallelDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
