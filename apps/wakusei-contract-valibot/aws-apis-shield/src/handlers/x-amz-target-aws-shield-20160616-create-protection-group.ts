import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSShield20160616CreateProtectionGroup =
  os.postXAmzTargetAWSShield20160616CreateProtectionGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
