import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteReceiptRule = os.getActionDeleteReceiptRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteReceiptRule = os.postActionDeleteReceiptRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
