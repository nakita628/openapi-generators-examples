import { os } from '@orpc/server'
import { DetachVolumeInputSchema, DetachVolumeOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DetachVolume = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DetachVolume',
    description:
      'Disconnects a volume from an iSCSI connection and then detaches the volume from the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance. This operation is only supported in the volume gateway type.',
    successDescription: 'Success',
  })
  .input(DetachVolumeInputSchema)
  .output(DetachVolumeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
