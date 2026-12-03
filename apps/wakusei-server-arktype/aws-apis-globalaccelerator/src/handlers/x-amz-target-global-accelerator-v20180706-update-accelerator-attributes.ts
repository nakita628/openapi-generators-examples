import { os } from '@orpc/server'
import {
  UpdateAcceleratorAttributesRequestSchema,
  UpdateAcceleratorAttributesResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes',
    description: 'Update the attributes for an accelerator. ',
    successDescription: 'Success',
  })
  .input(UpdateAcceleratorAttributesRequestSchema)
  .output(UpdateAcceleratorAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
