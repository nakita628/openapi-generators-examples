import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRulesV4 = os.getRulesV4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRulesV4 = os.postRulesV4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRulesV4 = os.deleteRulesV4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRulesV4Health = os.getRulesV4Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRulesV4Version = os.getRulesV4Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRulesV4RuleId = os.getRulesV4RuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRulesV4RuleId = os.putRulesV4RuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRulesV4RuleId = os.deleteRulesV4RuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
