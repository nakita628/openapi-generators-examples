import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetStorageGateway20130630UpdateFileSystemAssociation =
  os.postXAmzTargetStorageGateway20130630UpdateFileSystemAssociation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
