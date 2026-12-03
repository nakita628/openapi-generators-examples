import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTransactionRules = os.postTransactionRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionRulesTransactionRuleId = os.getTransactionRulesTransactionRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTransactionRulesTransactionRuleId =
  os.deleteTransactionRulesTransactionRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTransactionRulesTransactionRuleId =
  os.patchTransactionRulesTransactionRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
