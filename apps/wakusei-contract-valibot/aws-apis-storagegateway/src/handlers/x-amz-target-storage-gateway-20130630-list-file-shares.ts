import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetStorageGateway20130630ListFileShares =
  os.postXAmzTargetStorageGateway20130630ListFileShares.handler(async ({ input }) => { throw new Error('Not implemented') })
