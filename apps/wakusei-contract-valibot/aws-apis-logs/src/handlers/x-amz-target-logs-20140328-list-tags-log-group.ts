import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLogs20140328ListTagsLogGroup =
  os.postXAmzTargetLogs20140328ListTagsLogGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
