import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteReceiptRuleSet = os.getActionDeleteReceiptRuleSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteReceiptRuleSet = os.postActionDeleteReceiptRuleSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
