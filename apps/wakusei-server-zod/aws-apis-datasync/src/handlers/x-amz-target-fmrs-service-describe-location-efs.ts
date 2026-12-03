import { os } from '@orpc/server'
import { DescribeLocationEfsRequestSchema, DescribeLocationEfsResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceDescribeLocationEfs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeLocationEfs',
    description: 'Returns metadata about your DataSync location for an Amazon EFS file system.',
    successDescription: 'Success',
  })
  .input(DescribeLocationEfsRequestSchema)
  .output(DescribeLocationEfsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
