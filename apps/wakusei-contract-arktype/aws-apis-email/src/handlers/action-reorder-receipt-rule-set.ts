import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionReorderReceiptRuleSet = os.getActionReorderReceiptRuleSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionReorderReceiptRuleSet = os.postActionReorderReceiptRuleSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
