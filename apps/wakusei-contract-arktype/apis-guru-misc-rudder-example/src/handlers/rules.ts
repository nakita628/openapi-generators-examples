import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRules = os.getRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRules = os.putRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRulesCategories = os.putRulesCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRulesCategoriesRuleCategoryId = os.getRulesCategoriesRuleCategoryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRulesCategoriesRuleCategoryId = os.postRulesCategoriesRuleCategoryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRulesCategoriesRuleCategoryId = os.deleteRulesCategoriesRuleCategoryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRulesTree = os.getRulesTree.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRulesRuleId = os.getRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRulesRuleId = os.postRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRulesRuleId = os.deleteRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
