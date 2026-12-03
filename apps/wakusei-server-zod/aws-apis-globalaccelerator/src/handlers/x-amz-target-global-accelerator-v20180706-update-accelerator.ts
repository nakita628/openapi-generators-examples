import { os } from '@orpc/server'
import { UpdateAcceleratorRequestSchema, UpdateAcceleratorResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706UpdateAccelerator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator',
    description:
      '<p>Update an accelerator. </p> <important> <p>Global Accelerator is a global service that supports endpoints in multiple Amazon Web Services Regions but you must specify the US West (Oregon) Region to create, update, or otherwise work with accelerators. That is, for example, specify <code>--region us-west-2</code> on AWS CLI commands.</p> </important>',
    successDescription: 'Success',
  })
  .input(UpdateAcceleratorRequestSchema)
  .output(UpdateAcceleratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
