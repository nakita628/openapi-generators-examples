import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetTransferServiceListSecurityPolicies =
  os.postXAmzTargetTransferServiceListSecurityPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
