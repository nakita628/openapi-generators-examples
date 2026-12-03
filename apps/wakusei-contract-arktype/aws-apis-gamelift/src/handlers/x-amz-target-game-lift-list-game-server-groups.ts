import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetGameLiftListGameServerGroups =
  os.postXAmzTargetGameLiftListGameServerGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
