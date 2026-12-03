import { os } from '@orpc/server'
import { DenyCustomRoutingTrafficRequestSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTraffic = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic',
    description:
      '<p>Specify the Amazon EC2 instance (destination) IP addresses and ports for a VPC subnet endpoint that cannot receive traffic for a custom routing accelerator. You can deny traffic to all destinations in the VPC endpoint, or deny traffic to a specified list of destination IP addresses and ports. Note that you cannot specify IP addresses or ports outside of the range that you configured for the endpoint group.</p> <p>After you make changes, you can verify that the updates are complete by checking the status of your accelerator: the status changes from IN_PROGRESS to DEPLOYED.</p>',
    successDescription: 'Success',
  })
  .input(DenyCustomRoutingTrafficRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
