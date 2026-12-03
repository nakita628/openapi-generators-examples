import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetDirectoryService20150416DisableClientAuthentication =
  os.postXAmzTargetDirectoryService20150416DisableClientAuthentication.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
