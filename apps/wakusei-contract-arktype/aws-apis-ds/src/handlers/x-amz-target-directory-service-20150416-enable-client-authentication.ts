import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetDirectoryService20150416EnableClientAuthentication =
  os.postXAmzTargetDirectoryService20150416EnableClientAuthentication.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
