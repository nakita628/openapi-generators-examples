import { os } from '@orpc/server'
import { AttachVolumeInputSchema, AttachVolumeOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630AttachVolume = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.AttachVolume',
    description:
      'Connects a volume to an iSCSI connection and then attaches the volume to the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance.',
    successDescription: 'Success',
  })
  .input(AttachVolumeInputSchema)
  .output(AttachVolumeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
