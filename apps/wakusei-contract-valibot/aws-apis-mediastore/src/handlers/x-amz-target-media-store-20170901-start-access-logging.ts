import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMediaStore20170901StartAccessLogging =
  os.postXAmzTargetMediaStore20170901StartAccessLogging.handler(async ({ input }) => { throw new Error('Not implemented') })
