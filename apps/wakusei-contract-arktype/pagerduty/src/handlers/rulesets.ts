import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRulesets = os.getRulesets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRulesets = os.postRulesets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRulesetsId = os.getRulesetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRulesetsId = os.putRulesetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRulesetsId = os.deleteRulesetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRulesetsIdRules = os.getRulesetsIdRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRulesetsIdRules = os.postRulesetsIdRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRulesetsIdRulesRuleId = os.getRulesetsIdRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRulesetsIdRulesRuleId = os.putRulesetsIdRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRulesetsIdRulesRuleId = os.deleteRulesetsIdRulesRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
