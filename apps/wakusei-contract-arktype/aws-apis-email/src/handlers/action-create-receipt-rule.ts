import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateReceiptRule = os.getActionCreateReceiptRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateReceiptRule = os.postActionCreateReceiptRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
