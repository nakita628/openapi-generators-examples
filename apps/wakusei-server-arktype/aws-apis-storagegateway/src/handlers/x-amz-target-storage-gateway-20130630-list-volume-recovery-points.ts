import { os } from '@orpc/server'
import {
  ListVolumeRecoveryPointsInputSchema,
  ListVolumeRecoveryPointsOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630ListVolumeRecoveryPoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints',
    description:
      '<p>Lists the recovery points for a specified gateway. This operation is only supported in the cached volume gateway type.</p> <p>Each cache volume has one recovery point. A volume recovery point is a point in time at which all data of the volume is consistent and from which you can create a snapshot or clone a new cached volume from a source volume. To create a snapshot from a volume recovery point use the <a>CreateSnapshotFromVolumeRecoveryPoint</a> operation.</p>',
    successDescription: 'Success',
  })
  .input(ListVolumeRecoveryPointsInputSchema)
  .output(ListVolumeRecoveryPointsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
