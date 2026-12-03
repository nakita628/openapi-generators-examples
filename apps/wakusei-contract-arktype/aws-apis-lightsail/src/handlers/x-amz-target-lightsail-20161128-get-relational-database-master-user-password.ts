import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPassword =
  os.postXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPassword.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
