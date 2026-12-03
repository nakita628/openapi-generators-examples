import { os } from '@orpc/server'
import { DescribeArchiveRequestSchema, DescribeArchiveResponseSchema } from '../components'

export const postXAmzTargetAWSEventsDescribeArchive = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DescribeArchive',
    description: 'Retrieves details about an archive.',
    successDescription: 'Success',
  })
  .input(DescribeArchiveRequestSchema)
  .output(DescribeArchiveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
