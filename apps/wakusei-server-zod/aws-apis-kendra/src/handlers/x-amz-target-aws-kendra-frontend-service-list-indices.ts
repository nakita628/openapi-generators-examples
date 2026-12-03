import { os } from '@orpc/server'
import * as z from 'zod'
import { ListIndicesResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListIndices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListIndices',
    description: 'Lists the Amazon Kendra indexes that you created.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListIndicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
