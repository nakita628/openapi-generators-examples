import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateReceiptRuleSet = os.getActionCreateReceiptRuleSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateReceiptRuleSet = os.postActionCreateReceiptRuleSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
