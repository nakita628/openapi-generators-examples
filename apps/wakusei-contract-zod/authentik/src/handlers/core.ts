import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCoreApplicationEntitlements = os.getCoreApplicationEntitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCoreApplicationEntitlements = os.postCoreApplicationEntitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreApplicationEntitlementsPbmUuid =
  os.getCoreApplicationEntitlementsPbmUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCoreApplicationEntitlementsPbmUuid =
  os.putCoreApplicationEntitlementsPbmUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCoreApplicationEntitlementsPbmUuid =
  os.deleteCoreApplicationEntitlementsPbmUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCoreApplicationEntitlementsPbmUuid =
  os.patchCoreApplicationEntitlementsPbmUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreApplicationEntitlementsPbmUuidUsedBy =
  os.getCoreApplicationEntitlementsPbmUuidUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreApplicationEntitlementsRequestable =
  os.getCoreApplicationEntitlementsRequestable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreApplications = os.getCoreApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreApplications = os.postCoreApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreApplicationsSlug = os.getCoreApplicationsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCoreApplicationsSlug = os.putCoreApplicationsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCoreApplicationsSlug = os.deleteCoreApplicationsSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCoreApplicationsSlug = os.patchCoreApplicationsSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreApplicationsSlugCheckAccess = os.getCoreApplicationsSlugCheckAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreApplicationsSlugUsedBy = os.getCoreApplicationsSlugUsedBy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreApplicationsAccessible = os.getCoreApplicationsAccessible.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreApplicationsRequestable = os.getCoreApplicationsRequestable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreAuthenticatedSessions = os.getCoreAuthenticatedSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreAuthenticatedSessionsUuid = os.getCoreAuthenticatedSessionsUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCoreAuthenticatedSessionsUuid = os.deleteCoreAuthenticatedSessionsUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreAuthenticatedSessionsUuidUsedBy =
  os.getCoreAuthenticatedSessionsUuidUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCoreAuthenticatedSessionsBulkDelete =
  os.deleteCoreAuthenticatedSessionsBulkDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreBrands = os.getCoreBrands.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreBrands = os.postCoreBrands.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreBrandsBrandUuid = os.getCoreBrandsBrandUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCoreBrandsBrandUuid = os.putCoreBrandsBrandUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCoreBrandsBrandUuid = os.deleteCoreBrandsBrandUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCoreBrandsBrandUuid = os.patchCoreBrandsBrandUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreBrandsBrandUuidUsedBy = os.getCoreBrandsBrandUuidUsedBy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreBrandsCurrent = os.getCoreBrandsCurrent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreGroups = os.getCoreGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreGroups = os.postCoreGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreGroupsGroupUuid = os.getCoreGroupsGroupUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCoreGroupsGroupUuid = os.putCoreGroupsGroupUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCoreGroupsGroupUuid = os.deleteCoreGroupsGroupUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCoreGroupsGroupUuid = os.patchCoreGroupsGroupUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreGroupsGroupUuidAddUser = os.postCoreGroupsGroupUuidAddUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCoreGroupsGroupUuidRemoveUser = os.postCoreGroupsGroupUuidRemoveUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreGroupsGroupUuidUsedBy = os.getCoreGroupsGroupUuidUsedBy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreObjectAttributes = os.getCoreObjectAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreObjectAttributes = os.postCoreObjectAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreObjectAttributesAttributeId = os.getCoreObjectAttributesAttributeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCoreObjectAttributesAttributeId = os.putCoreObjectAttributesAttributeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCoreObjectAttributesAttributeId =
  os.deleteCoreObjectAttributesAttributeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCoreObjectAttributesAttributeId = os.patchCoreObjectAttributesAttributeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreTokens = os.getCoreTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreTokens = os.postCoreTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreTokensIdentifier = os.getCoreTokensIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCoreTokensIdentifier = os.putCoreTokensIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCoreTokensIdentifier = os.deleteCoreTokensIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCoreTokensIdentifier = os.patchCoreTokensIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCoreTokensIdentifierSetKey = os.postCoreTokensIdentifierSetKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreTokensIdentifierUsedBy = os.getCoreTokensIdentifierUsedBy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreTokensIdentifierViewKey = os.getCoreTokensIdentifierViewKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCoreTransactionalApplications = os.putCoreTransactionalApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreUserConsent = os.getCoreUserConsent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreUserConsentId = os.getCoreUserConsentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCoreUserConsentId = os.deleteCoreUserConsentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreUserConsentIdUsedBy = os.getCoreUserConsentIdUsedBy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreUsers = os.getCoreUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreUsers = os.postCoreUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreUsersId = os.getCoreUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCoreUsersId = os.putCoreUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCoreUsersId = os.deleteCoreUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCoreUsersId = os.patchCoreUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreUsersIdImpersonate = os.postCoreUsersIdImpersonate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCoreUsersIdRecovery = os.postCoreUsersIdRecovery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreUsersIdRecoveryEmail = os.postCoreUsersIdRecoveryEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCoreUsersIdSetPassword = os.postCoreUsersIdSetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCoreUsersIdSetPasswordHash = os.postCoreUsersIdSetPasswordHash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreUsersIdUsedBy = os.getCoreUsersIdUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreUsersAccountLockdown = os.postCoreUsersAccountLockdown.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCoreUsersExport = os.postCoreUsersExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreUsersImpersonateEnd = os.getCoreUsersImpersonateEnd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCoreUsersMe = os.getCoreUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCoreUsersPaths = os.getCoreUsersPaths.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoreUsersServiceAccount = os.postCoreUsersServiceAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCoreUsersSwitch = os.postCoreUsersSwitch.handler(async ({ input }) => { throw new Error('Not implemented') })
