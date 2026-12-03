import { os } from '@orpc/server'
import { DeleteEndpointConfigInputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteEndpointConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteEndpointConfig',
    description:
      '<p>Deletes an endpoint configuration. The <code>DeleteEndpointConfig</code> API deletes only the specified configuration. It does not delete endpoints created using the configuration. </p> <p>You must not delete an <code>EndpointConfig</code> in use by an endpoint that is live or while the <code>UpdateEndpoint</code> or <code>CreateEndpoint</code> operations are being performed on the endpoint. If you delete the <code>EndpointConfig</code> of an endpoint that is active or being created or updated you may lose visibility into the instance type the endpoint is using. The endpoint must be deleted in order to stop incurring charges.</p>',
    successDescription: 'Success',
  })
  .input(DeleteEndpointConfigInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
