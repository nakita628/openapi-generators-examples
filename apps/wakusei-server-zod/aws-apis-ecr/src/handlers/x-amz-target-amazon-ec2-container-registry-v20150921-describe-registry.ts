import { os } from '@orpc/server'
import { DescribeRegistryRequestSchema, DescribeRegistryResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistry = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry',
    description:
      'Describes the settings for a registry. The replication configuration for a repository can be created or updated with the <a>PutReplicationConfiguration</a> API action.',
    successDescription: 'Success',
  })
  .input(DescribeRegistryRequestSchema)
  .output(DescribeRegistryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
