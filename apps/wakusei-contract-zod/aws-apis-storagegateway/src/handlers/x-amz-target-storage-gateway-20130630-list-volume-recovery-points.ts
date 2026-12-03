import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetStorageGateway20130630ListVolumeRecoveryPoints =
  os.postXAmzTargetStorageGateway20130630ListVolumeRecoveryPoints.handler(async ({ input }) => { throw new Error('Not implemented') })
