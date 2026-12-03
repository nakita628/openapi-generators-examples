import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiLicenseManagerSitePvtLoginsListPaged =
  os.getApiLicenseManagerSitePvtLoginsListPaged.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLicenseManagerSitePvtRolesListPaged =
  os.getApiLicenseManagerSitePvtRolesListPaged.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLicenseManagerUsers = os.postApiLicenseManagerUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLicenseManagerUsersUserId = os.getApiLicenseManagerUsersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLicenseManagerUsersUserIdRoles = os.getApiLicenseManagerUsersUserIdRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiLicenseManagerUsersUserIdRoles = os.putApiLicenseManagerUsersUserIdRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiLicenseManagerUsersUserIdRolesRoleId =
  os.deleteApiLicenseManagerUsersUserIdRolesRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiVlmAccount = os.getApiVlmAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiVlmAccountStores = os.getApiVlmAccountStores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiVlmAppkeys = os.getApiVlmAppkeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiVlmAppkeys = os.postApiVlmAppkeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiVlmAppkeysId = os.putApiVlmAppkeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
