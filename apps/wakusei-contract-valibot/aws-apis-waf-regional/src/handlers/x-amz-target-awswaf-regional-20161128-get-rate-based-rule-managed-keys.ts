import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeys =
  os.postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeys.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
