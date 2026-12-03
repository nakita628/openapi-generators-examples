import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRulesInstanceId = os.getRulesInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRulesInstanceId = os.postRulesInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRulesInstanceIdRuleId = os.getRulesInstanceIdRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRulesInstanceIdRuleId = os.putRulesInstanceIdRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRulesInstanceIdRuleId = os.deleteRulesInstanceIdRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
