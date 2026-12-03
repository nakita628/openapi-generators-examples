import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetStorageGateway20130630CreateTapePool =
  os.postXAmzTargetStorageGateway20130630CreateTapePool.handler(async ({ input }) => { throw new Error('Not implemented') })
