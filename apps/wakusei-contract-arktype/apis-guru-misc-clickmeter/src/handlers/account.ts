import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccount = os.getAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccount = os.postAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountDomainwhitelist = os.getAccountDomainwhitelist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountDomainwhitelist = os.postAccountDomainwhitelist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountDomainwhitelistWhitelistId =
  os.deleteAccountDomainwhitelistWhitelistId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountGuests = os.getAccountGuests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountGuests = os.postAccountGuests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountGuestsCount = os.getAccountGuestsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountGuestsGuestId = os.getAccountGuestsGuestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountGuestsGuestId = os.postAccountGuestsGuestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountGuestsGuestId = os.deleteAccountGuestsGuestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountGuestsGuestIdPermissions = os.getAccountGuestsGuestIdPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountGuestsGuestIdPermissionsCount =
  os.getAccountGuestsGuestIdPermissionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountGuestsGuestIdTypePermissionsPatch =
  os.postAccountGuestsGuestIdTypePermissionsPatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountGuestsGuestIdTypePermissionsPatch =
  os.putAccountGuestsGuestIdTypePermissionsPatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountIpblacklist = os.getAccountIpblacklist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountIpblacklist = os.postAccountIpblacklist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountIpblacklistBlacklistId = os.deleteAccountIpblacklistBlacklistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountPlan = os.getAccountPlan.handler(async ({ input }) => { throw new Error('Not implemented') })
