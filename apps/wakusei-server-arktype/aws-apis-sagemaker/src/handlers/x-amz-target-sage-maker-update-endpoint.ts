import { os } from '@orpc/server'
import { UpdateEndpointInputSchema, UpdateEndpointOutputSchema } from '../components'

export const postXAmzTargetSageMakerUpdateEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateEndpoint',
    description:
      '<p>Deploys the new <code>EndpointConfig</code> specified in the request, switches to using newly created endpoint, and then deletes resources provisioned for the endpoint using the previous <code>EndpointConfig</code> (there is no availability loss). </p> <p>When SageMaker receives the request, it sets the endpoint status to <code>Updating</code>. After updating the endpoint, it sets the status to <code>InService</code>. To check the status of an endpoint, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeEndpoint.html">DescribeEndpoint</a> API. </p> <note> <p>You must not delete an <code>EndpointConfig</code> in use by an endpoint that is live or while the <code>UpdateEndpoint</code> or <code>CreateEndpoint</code> operations are being performed on the endpoint. To update an endpoint, you must create a new <code>EndpointConfig</code>.</p> <p>If you delete the <code>EndpointConfig</code> of an endpoint that is active or being created or updated you may lose visibility into the instance type the endpoint is using. The endpoint must be deleted in order to stop incurring charges.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateEndpointInputSchema)
  .output(UpdateEndpointOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
