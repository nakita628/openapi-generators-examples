import { os } from '@orpc/server'
import { RemoveEndpointsRequestSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706RemoveEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints',
    description:
      "<p>Remove endpoints from an endpoint group. </p> <p>The <code>RemoveEndpoints</code> API operation is the recommended option for removing endpoints. The alternative is to remove endpoints by updating an endpoint group by using the <a href=\"https://docs.aws.amazon.com/global-accelerator/latest/api/API_UpdateEndpointGroup.html\">UpdateEndpointGroup</a> API operation. There are two advantages to using <code>AddEndpoints</code> to remove endpoints instead:</p> <ul> <li> <p>It's more convenient, because you only need to specify the endpoints that you want to remove. With the <code>UpdateEndpointGroup</code> API operation, you must specify all of the endpoints in the endpoint group except the ones that you want to remove from the group.</p> </li> <li> <p>It's faster, because Global Accelerator doesn't need to resolve any endpoints. With the <code>UpdateEndpointGroup</code> API operation, Global Accelerator must resolve all of the endpoints that remain in the group.</p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(RemoveEndpointsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
