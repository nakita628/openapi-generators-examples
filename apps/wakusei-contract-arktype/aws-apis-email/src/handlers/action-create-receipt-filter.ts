import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateReceiptFilter = os.getActionCreateReceiptFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateReceiptFilter = os.postActionCreateReceiptFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
