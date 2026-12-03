import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccounts = os.postAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountname = os.getAccountsAccountname.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsAccountname = os.deleteAccountsAccountname.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountsAccountnameState = os.putAccountsAccountnameState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountnameUsers = os.getAccountsAccountnameUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountsAccountnameUsers = os.postAccountsAccountnameUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountnameUsersUsername = os.getAccountsAccountnameUsersUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountsAccountnameUsersUsername =
  os.deleteAccountsAccountnameUsersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountnameUsersUsernameCredentials =
  os.getAccountsAccountnameUsersUsernameCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountnameUsersUsernameCredentials =
  os.postAccountsAccountnameUsersUsernameCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsAccountnameUsersUsernameCredentials =
  os.deleteAccountsAccountnameUsersUsernameCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
