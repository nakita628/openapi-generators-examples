import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRulesRuleName = os.getRulesRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRulesRuleName = os.postRulesRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRulesRuleName = os.deleteRulesRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRulesRuleName = os.patchRulesRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRulesRuleNameDisable = os.postRulesRuleNameDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRulesRuleNameEnable = os.postRulesRuleNameEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRules = os.getRules.handler(async ({ input }) => { throw new Error('Not implemented') })
