import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibility =
  os.postXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibility.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
