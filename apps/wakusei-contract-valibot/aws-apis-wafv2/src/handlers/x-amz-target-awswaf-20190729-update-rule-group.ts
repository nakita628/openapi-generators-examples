import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729UpdateRuleGroup =
  os.postXAmzTargetAWSWAF20190729UpdateRuleGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
