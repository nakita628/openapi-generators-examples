import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729DeleteRuleGroup =
  os.postXAmzTargetAWSWAF20190729DeleteRuleGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
