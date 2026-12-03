import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserId = os.patchUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdAddons = os.getUsersUserIdAddons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdAddonsProvider = os.getUsersUserIdAddonsProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdAddonsProviderAccounts = os.getUsersUserIdAddonsProviderAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdAddonsProviderAccountsAccountId =
  os.getUsersUserIdAddonsProviderAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdInstitutions = os.getUsersUserIdInstitutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdNodes = os.getUsersUserIdNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdPreprints = os.getUsersUserIdPreprints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdRegistrations = os.getUsersUserIdRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
