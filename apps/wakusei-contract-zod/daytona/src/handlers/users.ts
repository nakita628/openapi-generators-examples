import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersAccountProviders = os.getUsersAccountProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersLinkedAccounts = os.postUsersLinkedAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersLinkedAccountsProviderProviderUserId =
  os.deleteUsersLinkedAccountsProviderProviderUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMfaSmsEnroll = os.postUsersMfaSmsEnroll.handler(async ({ input }) => { throw new Error('Not implemented') })
