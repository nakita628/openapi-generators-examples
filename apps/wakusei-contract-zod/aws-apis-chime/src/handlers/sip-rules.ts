import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSipRules = os.getSipRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSipRules = os.postSipRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSipRulesSipRuleId = os.getSipRulesSipRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSipRulesSipRuleId = os.putSipRulesSipRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSipRulesSipRuleId = os.deleteSipRulesSipRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
