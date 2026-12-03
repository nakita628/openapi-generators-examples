import { os } from '@orpc/server'
import { UpdateVTLDeviceTypeInputSchema, UpdateVTLDeviceTypeOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630UpdateVTLDeviceType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType',
    description:
      'Updates the type of medium changer in a tape gateway. When you activate a tape gateway, you select a medium changer type for the tape gateway. This operation enables you to select a different type of medium changer after a tape gateway is activated. This operation is only supported in the tape gateway type.',
    successDescription: 'Success',
  })
  .input(UpdateVTLDeviceTypeInputSchema)
  .output(UpdateVTLDeviceTypeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
