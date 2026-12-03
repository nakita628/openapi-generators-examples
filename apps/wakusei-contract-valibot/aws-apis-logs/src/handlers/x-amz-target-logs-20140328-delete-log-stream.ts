import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLogs20140328DeleteLogStream =
  os.postXAmzTargetLogs20140328DeleteLogStream.handler(async ({ input }) => { throw new Error('Not implemented') })
