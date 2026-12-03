import { os } from '@orpc/server'
import { DescribeEndpointInputSchema, DescribeEndpointOutputSchema } from '../components'

export const postXAmzTargetSageMakerDescribeEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeEndpoint',
    description: 'Returns the description of an endpoint.',
    successDescription: 'Success',
  })
  .input(DescribeEndpointInputSchema)
  .output(DescribeEndpointOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
