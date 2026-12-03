import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRulesets = os.getRulesets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRulesets = os.postRulesets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRulesetsName = os.getRulesetsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRulesetsName = os.putRulesetsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRulesetsName = os.deleteRulesetsName.handler(async ({ input }) => { throw new Error('Not implemented') })
