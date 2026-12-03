import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeOrderableReplicationInstancesResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances',
    description:
      'Returns information about the replication instance types that can be created in the specified region.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxRecords?': type('string'), 'Marker?': type('string') }))
  .output(DescribeOrderableReplicationInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
