import { os } from '@orpc/server'
import {
  UpdateEndpointWeightsAndCapacitiesInputSchema,
  UpdateEndpointWeightsAndCapacitiesOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerUpdateEndpointWeightsAndCapacities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities',
    description:
      'Updates variant weight of one or more variants associated with an existing endpoint, or capacity of one variant associated with an existing endpoint. When it receives the request, SageMaker sets the endpoint status to <code>Updating</code>. After updating the endpoint, it sets the status to <code>InService</code>. To check the status of an endpoint, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeEndpoint.html">DescribeEndpoint</a> API. ',
    successDescription: 'Success',
  })
  .input(UpdateEndpointWeightsAndCapacitiesInputSchema)
  .output(UpdateEndpointWeightsAndCapacitiesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
