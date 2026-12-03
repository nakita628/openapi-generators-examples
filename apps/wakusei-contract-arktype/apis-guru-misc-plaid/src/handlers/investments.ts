import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInvestmentsHoldingsGet = os.postInvestmentsHoldingsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInvestmentsTransactionsGet = os.postInvestmentsTransactionsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
