import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMediaStore20170901StopAccessLogging =
  os.postXAmzTargetMediaStore20170901StopAccessLogging.handler(async ({ input }) => { throw new Error('Not implemented') })
