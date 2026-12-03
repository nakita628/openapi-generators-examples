import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProviderAccounts = os.getProviderAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putProviderAccounts = os.putProviderAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProviderAccountsProfile = os.getProviderAccountsProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProviderAccountsProviderAccountId = os.getProviderAccountsProviderAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProviderAccountsProviderAccountId =
  os.deleteProviderAccountsProviderAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putProviderAccountsProviderAccountIdPreferences =
  os.putProviderAccountsProviderAccountIdPreferences.handler(async ({ input }) => { throw new Error('Not implemented') })
