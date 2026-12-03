import { os } from '@orpc/server'
import {
  CreateCustomRoutingAcceleratorRequestSchema,
  CreateCustomRoutingAcceleratorResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAccelerator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator',
    description:
      '<p>Create a custom routing accelerator. A custom routing accelerator directs traffic to one of possibly thousands of Amazon EC2 instance destinations running in a single or multiple virtual private clouds (VPC) subnet endpoints.</p> <p>Be aware that, by default, all destination EC2 instances in a VPC subnet endpoint cannot receive traffic. To enable all destinations to receive traffic, or to specify individual port mappings that can receive traffic, see the <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_AllowCustomRoutingTraffic.html"> AllowCustomRoutingTraffic</a> operation.</p> <important> <p>Global Accelerator is a global service that supports endpoints in multiple Amazon Web Services Regions but you must specify the US West (Oregon) Region to create, update, or otherwise work with accelerators. That is, for example, specify <code>--region us-west-2</code> on AWS CLI commands.</p> </important>',
    successDescription: 'Success',
  })
  .input(CreateCustomRoutingAcceleratorRequestSchema)
  .output(CreateCustomRoutingAcceleratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
