import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729GetRuleGroup =
  os.postXAmzTargetAWSWAF20190729GetRuleGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
