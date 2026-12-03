import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729ListRuleGroups =
  os.postXAmzTargetAWSWAF20190729ListRuleGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
