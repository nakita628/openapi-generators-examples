import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLogs20140328GetDataProtectionPolicy =
  os.postXAmzTargetLogs20140328GetDataProtectionPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
