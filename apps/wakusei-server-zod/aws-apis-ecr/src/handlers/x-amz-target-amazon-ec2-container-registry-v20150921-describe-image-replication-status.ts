import { os } from '@orpc/server'
import {
  DescribeImageReplicationStatusRequestSchema,
  DescribeImageReplicationStatusResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus',
    description: 'Returns the replication status for a specified image.',
    successDescription: 'Success',
  })
  .input(DescribeImageReplicationStatusRequestSchema)
  .output(DescribeImageReplicationStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
