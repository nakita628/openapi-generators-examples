import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetReceiptRulePosition = os.getActionSetReceiptRulePosition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetReceiptRulePosition = os.postActionSetReceiptRulePosition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
