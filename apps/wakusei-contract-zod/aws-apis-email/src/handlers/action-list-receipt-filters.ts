import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListReceiptFilters = os.getActionListReceiptFilters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListReceiptFilters = os.postActionListReceiptFilters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
