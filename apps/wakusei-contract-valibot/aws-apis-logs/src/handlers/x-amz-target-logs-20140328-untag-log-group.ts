import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLogs20140328UntagLogGroup =
  os.postXAmzTargetLogs20140328UntagLogGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
