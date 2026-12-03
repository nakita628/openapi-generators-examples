import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteReceiptFilter = os.getActionDeleteReceiptFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteReceiptFilter = os.postActionDeleteReceiptFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
