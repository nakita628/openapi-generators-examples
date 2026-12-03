import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroup =
  os.postXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
