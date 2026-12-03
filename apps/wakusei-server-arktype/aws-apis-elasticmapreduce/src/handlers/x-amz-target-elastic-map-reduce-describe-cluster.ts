import { os } from '@orpc/server'
import { DescribeClusterInputSchema, DescribeClusterOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceDescribeCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.DescribeCluster',
    description:
      'Provides cluster-level details including status, hardware and software configuration, VPC settings, and so on.',
    successDescription: 'Success',
  })
  .input(DescribeClusterInputSchema)
  .output(DescribeClusterOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
