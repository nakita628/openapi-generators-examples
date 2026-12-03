import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLogs20140328GetLogRecord =
  os.postXAmzTargetLogs20140328GetLogRecord.handler(async ({ input }) => { throw new Error('Not implemented') })
