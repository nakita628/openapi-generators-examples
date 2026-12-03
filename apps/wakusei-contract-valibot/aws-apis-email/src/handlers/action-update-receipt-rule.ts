import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateReceiptRule = os.getActionUpdateReceiptRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateReceiptRule = os.postActionUpdateReceiptRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
