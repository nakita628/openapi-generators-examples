import { os } from '@orpc/server'
import {
  DescribeLocationObjectStorageRequestSchema,
  DescribeLocationObjectStorageResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceDescribeLocationObjectStorage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeLocationObjectStorage',
    description: 'Returns metadata about your DataSync location for an object storage system.',
    successDescription: 'Success',
  })
  .input(DescribeLocationObjectStorageRequestSchema)
  .output(DescribeLocationObjectStorageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
