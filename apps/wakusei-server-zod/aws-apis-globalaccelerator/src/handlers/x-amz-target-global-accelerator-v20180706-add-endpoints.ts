import { os } from '@orpc/server'
import { AddEndpointsRequestSchema, AddEndpointsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706AddEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints',
    description:
      '<p>Add endpoints to an endpoint group. The <code>AddEndpoints</code> API operation is the recommended option for adding endpoints. The alternative options are to add endpoints when you create an endpoint group (with the <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_CreateEndpointGroup.html">CreateEndpointGroup</a> API) or when you update an endpoint group (with the <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_UpdateEndpointGroup.html">UpdateEndpointGroup</a> API). </p> <p>There are two advantages to using <code>AddEndpoints</code> to add endpoints:</p> <ul> <li> <p>It\'s faster, because Global Accelerator only has to resolve the new endpoints that you\'re adding.</p> </li> <li> <p>It\'s more convenient, because you don\'t need to specify all of the current endpoints that are already in the endpoint group in addition to the new endpoints that you want to add.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(AddEndpointsRequestSchema)
  .output(AddEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
