import { os } from '@orpc/server'
import { AllowCustomRoutingTrafficRequestSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTraffic = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic',
    description:
      '<p>Specify the Amazon EC2 instance (destination) IP addresses and ports for a VPC subnet endpoint that can receive traffic for a custom routing accelerator. You can allow traffic to all destinations in the subnet endpoint, or allow traffic to a specified list of destination IP addresses and ports in the subnet. Note that you cannot specify IP addresses or ports outside of the range that you configured for the endpoint group.</p> <p>After you make changes, you can verify that the updates are complete by checking the status of your accelerator: the status changes from IN_PROGRESS to DEPLOYED.</p>',
    successDescription: 'Success',
  })
  .input(AllowCustomRoutingTrafficRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
