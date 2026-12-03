import { os } from '@orpc/server'
import { DescribeReleaseLabelInputSchema, DescribeReleaseLabelOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceDescribeReleaseLabel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel',
    description:
      'Provides EMR release label details, such as releases available the region where the API request is run, and the available applications for a specific EMR release label. Can also list EMR release versions that support a specified version of Spark.',
    successDescription: 'Success',
  })
  .input(DescribeReleaseLabelInputSchema)
  .output(DescribeReleaseLabelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
