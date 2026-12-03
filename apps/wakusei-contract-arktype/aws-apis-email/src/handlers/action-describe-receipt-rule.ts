import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeReceiptRule = os.getActionDescribeReceiptRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeReceiptRule = os.postActionDescribeReceiptRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
