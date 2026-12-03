import { os } from '@orpc/server'
import { DescribeStepInputSchema, DescribeStepOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceDescribeStep = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.DescribeStep',
    description: 'Provides more detail about the cluster step.',
    successDescription: 'Success',
  })
  .input(DescribeStepInputSchema)
  .output(DescribeStepOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
