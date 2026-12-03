import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetStorageGateway20130630RefreshCache =
  os.postXAmzTargetStorageGateway20130630RefreshCache.handler(async ({ input }) => { throw new Error('Not implemented') })
