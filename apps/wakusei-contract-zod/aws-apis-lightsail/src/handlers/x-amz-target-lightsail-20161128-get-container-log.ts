import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLightsail20161128GetContainerLog =
  os.postXAmzTargetLightsail20161128GetContainerLog.handler(async ({ input }) => { throw new Error('Not implemented') })
