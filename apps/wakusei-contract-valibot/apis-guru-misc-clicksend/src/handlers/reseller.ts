import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReseller = os.getReseller.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putReseller = os.putReseller.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResellerAccounts = os.getResellerAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResellerAccounts = os.postResellerAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResellerAccountsPublic = os.postResellerAccountsPublic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getResellerAccountsClientUserId = os.getResellerAccountsClientUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putResellerAccountsClientUserId = os.putResellerAccountsClientUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putResellerTransferCredit = os.putResellerTransferCredit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getResellerSubdomain = os.getResellerSubdomain.handler(async ({ input }) => { throw new Error('Not implemented') })
