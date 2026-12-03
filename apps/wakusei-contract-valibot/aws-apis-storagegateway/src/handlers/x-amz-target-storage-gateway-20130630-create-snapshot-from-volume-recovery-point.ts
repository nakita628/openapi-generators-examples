import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPoint =
  os.postXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPoint.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
