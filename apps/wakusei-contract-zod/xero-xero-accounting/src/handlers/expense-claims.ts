import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExpenseClaims = os.getExpenseClaims.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putExpenseClaims = os.putExpenseClaims.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExpenseClaimsExpenseClaimID = os.getExpenseClaimsExpenseClaimID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postExpenseClaimsExpenseClaimID = os.postExpenseClaimsExpenseClaimID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getExpenseClaimsExpenseClaimIDHistory =
  os.getExpenseClaimsExpenseClaimIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putExpenseClaimsExpenseClaimIDHistory =
  os.putExpenseClaimsExpenseClaimIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
