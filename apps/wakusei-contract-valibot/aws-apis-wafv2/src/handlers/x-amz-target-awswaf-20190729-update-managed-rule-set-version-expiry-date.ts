import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDate =
  os.postXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
