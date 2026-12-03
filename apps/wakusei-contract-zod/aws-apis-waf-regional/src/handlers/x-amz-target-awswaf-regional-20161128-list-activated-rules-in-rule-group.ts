import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroup =
  os.postXAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
