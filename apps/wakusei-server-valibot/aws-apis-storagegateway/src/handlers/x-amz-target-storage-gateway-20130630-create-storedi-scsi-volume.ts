import { os } from '@orpc/server'
import {
  CreateStorediSCSIVolumeInputSchema,
  CreateStorediSCSIVolumeOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630CreateStorediSCSIVolume = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume',
    description:
      '<p>Creates a volume on a specified gateway. This operation is only supported in the stored volume gateway type.</p> <p>The size of the volume to create is inferred from the disk size. You can choose to preserve existing data on the disk, create volume from an existing snapshot, or create an empty volume. If you choose to create an empty gateway volume, then any existing data on the disk is erased.</p> <p>In the request, you must specify the gateway and the disk information on which you are creating the volume. In response, the gateway creates the volume and returns volume information such as the volume Amazon Resource Name (ARN), its size, and the iSCSI target ARN that initiators can use to connect to the volume target.</p>',
    successDescription: 'Success',
  })
  .input(CreateStorediSCSIVolumeInputSchema)
  .output(CreateStorediSCSIVolumeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
