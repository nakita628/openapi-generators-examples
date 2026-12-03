import { os } from '@orpc/server'
import * as z from 'zod'
import { ListParallelDataResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701ListParallelData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData',
    description: 'Provides a list of your parallel data resources in Amazon Translate.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListParallelDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
