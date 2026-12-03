import { os } from '@orpc/server'
import { CreateAcceleratorRequestSchema, CreateAcceleratorResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706CreateAccelerator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator',
    description:
      '<p>Create an accelerator. An accelerator includes one or more listeners that process inbound connections and direct traffic to one or more endpoint groups, each of which includes endpoints, such as Network Load Balancers. </p> <important> <p>Global Accelerator is a global service that supports endpoints in multiple Amazon Web Services Regions but you must specify the US West (Oregon) Region to create, update, or otherwise work with accelerators. That is, for example, specify <code>--region us-west-2</code> on AWS CLI commands.</p> </important>',
    successDescription: 'Success',
  })
  .input(CreateAcceleratorRequestSchema)
  .output(CreateAcceleratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
