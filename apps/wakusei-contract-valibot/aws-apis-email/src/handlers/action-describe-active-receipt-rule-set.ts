import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeActiveReceiptRuleSet =
  os.getActionDescribeActiveReceiptRuleSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeActiveReceiptRuleSet =
  os.postActionDescribeActiveReceiptRuleSet.handler(async ({ input }) => { throw new Error('Not implemented') })
