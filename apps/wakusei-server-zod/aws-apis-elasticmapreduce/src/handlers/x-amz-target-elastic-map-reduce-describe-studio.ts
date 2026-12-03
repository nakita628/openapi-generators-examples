import { os } from '@orpc/server'
import { DescribeStudioInputSchema, DescribeStudioOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceDescribeStudio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.DescribeStudio',
    description:
      'Returns details for the specified Amazon EMR Studio including ID, Name, VPC, Studio access URL, and so on.',
    successDescription: 'Success',
  })
  .input(DescribeStudioInputSchema)
  .output(DescribeStudioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
