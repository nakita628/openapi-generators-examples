import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetActiveReceiptRuleSet = os.getActionSetActiveReceiptRuleSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetActiveReceiptRuleSet = os.postActionSetActiveReceiptRuleSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
