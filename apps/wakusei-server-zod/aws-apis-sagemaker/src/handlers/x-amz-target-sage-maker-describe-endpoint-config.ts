import { os } from '@orpc/server'
import {
  DescribeEndpointConfigInputSchema,
  DescribeEndpointConfigOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeEndpointConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeEndpointConfig',
    description:
      'Returns the description of an endpoint configuration created using the <code>CreateEndpointConfig</code> API.',
    successDescription: 'Success',
  })
  .input(DescribeEndpointConfigInputSchema)
  .output(DescribeEndpointConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
