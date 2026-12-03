import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCloneReceiptRuleSet = os.getActionCloneReceiptRuleSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCloneReceiptRuleSet = os.postActionCloneReceiptRuleSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
