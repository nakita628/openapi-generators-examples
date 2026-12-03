import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSecurityProfileActivate = os.postSecurityProfileActivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityAuthenticate = os.getSecurityAuthenticate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityRole = os.getSecurityRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityRole = os.postSecurityRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityRole = os.deleteSecurityRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityApiKeyBulkUpdate = os.postSecurityApiKeyBulkUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityUserUsernamePassword = os.postSecurityUserUsernamePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSecurityUserUsernamePassword = os.putSecurityUserUsernamePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityUserPassword = os.postSecurityUserPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecurityUserPassword = os.putSecurityUserPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityApiKeyIdsClearCache = os.postSecurityApiKeyIdsClearCache.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityPrivilegeApplicationClearCache =
  os.postSecurityPrivilegeApplicationClearCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityRealmRealmsClearCache = os.postSecurityRealmRealmsClearCache.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityRoleNameClearCache = os.postSecurityRoleNameClearCache.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityServiceNamespaceServiceCredentialTokenNameClearCache =
  os.postSecurityServiceNamespaceServiceCredentialTokenNameClearCache.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityApiKeyClone = os.postSecurityApiKeyClone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecurityApiKeyClone = os.putSecurityApiKeyClone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityApiKey = os.getSecurityApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityApiKey = os.postSecurityApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecurityApiKey = os.putSecurityApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityApiKey = os.deleteSecurityApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityCrossClusterApiKey = os.postSecurityCrossClusterApiKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityServiceNamespaceServiceCredentialTokenName =
  os.postSecurityServiceNamespaceServiceCredentialTokenName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecurityServiceNamespaceServiceCredentialTokenName =
  os.putSecurityServiceNamespaceServiceCredentialTokenName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityServiceNamespaceServiceCredentialTokenName =
  os.deleteSecurityServiceNamespaceServiceCredentialTokenName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityServiceNamespaceServiceCredentialToken =
  os.postSecurityServiceNamespaceServiceCredentialToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityDelegatePki = os.postSecurityDelegatePki.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityPrivilegeApplicationName = os.getSecurityPrivilegeApplicationName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSecurityPrivilegeApplicationName =
  os.deleteSecurityPrivilegeApplicationName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityRoleName = os.getSecurityRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityRoleName = os.postSecurityRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecurityRoleName = os.putSecurityRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityRoleName = os.deleteSecurityRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityRoleMappingName = os.getSecurityRoleMappingName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityRoleMappingName = os.postSecurityRoleMappingName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSecurityRoleMappingName = os.putSecurityRoleMappingName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSecurityRoleMappingName = os.deleteSecurityRoleMappingName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityUserUsername = os.getSecurityUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityUserUsername = os.postSecurityUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecurityUserUsername = os.putSecurityUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityUserUsername = os.deleteSecurityUserUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityServiceNamespaceService = os.getSecurityServiceNamespaceService.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSecurityServiceNamespaceService = os.putSecurityServiceNamespaceService.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSecurityServiceNamespaceService =
  os.deleteSecurityServiceNamespaceService.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityUserUsernameDisable = os.postSecurityUserUsernameDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSecurityUserUsernameDisable = os.putSecurityUserUsernameDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityProfileUidDisable = os.postSecurityProfileUidDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSecurityProfileUidDisable = os.putSecurityProfileUidDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityUserUsernameEnable = os.postSecurityUserUsernameEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSecurityUserUsernameEnable = os.putSecurityUserUsernameEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityProfileUidEnable = os.postSecurityProfileUidEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSecurityProfileUidEnable = os.putSecurityProfileUidEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityEnrollKibana = os.getSecurityEnrollKibana.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityEnrollNode = os.getSecurityEnrollNode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityPrivilegeBuiltin = os.getSecurityPrivilegeBuiltin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityPrivilege = os.getSecurityPrivilege.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityPrivilege = os.postSecurityPrivilege.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecurityPrivilege = os.putSecurityPrivilege.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityPrivilegeApplication = os.getSecurityPrivilegeApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityRoleMapping = os.getSecurityRoleMapping.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityServiceNamespace = os.getSecurityServiceNamespace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityService = os.getSecurityService.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityServiceNamespaceServiceCredential =
  os.getSecurityServiceNamespaceServiceCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecuritySettings = os.getSecuritySettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecuritySettings = os.putSecuritySettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityStats = os.getSecurityStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityOauth2Token = os.postSecurityOauth2Token.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityOauth2Token = os.deleteSecurityOauth2Token.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityUser = os.getSecurityUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityUserPrivileges = os.getSecurityUserPrivileges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityProfileUid = os.getSecurityProfileUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityApiKeyGrant = os.postSecurityApiKeyGrant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityUserHasPrivileges = os.getSecurityUserHasPrivileges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityUserHasPrivileges = os.postSecurityUserHasPrivileges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityUserUserHasPrivileges = os.getSecurityUserUserHasPrivileges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityUserUserHasPrivileges = os.postSecurityUserUserHasPrivileges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityProfileHasPrivileges = os.getSecurityProfileHasPrivileges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityProfileHasPrivileges = os.postSecurityProfileHasPrivileges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityOidcAuthenticate = os.postSecurityOidcAuthenticate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityOidcLogout = os.postSecurityOidcLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityOidcPrepare = os.postSecurityOidcPrepare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityQueryApiKey = os.getSecurityQueryApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityQueryApiKey = os.postSecurityQueryApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityQueryRole = os.getSecurityQueryRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityQueryRole = os.postSecurityQueryRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityQueryUser = os.getSecurityQueryUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityQueryUser = os.postSecurityQueryUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecuritySamlAuthenticate = os.postSecuritySamlAuthenticate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecuritySamlCompleteLogout = os.postSecuritySamlCompleteLogout.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecuritySamlInvalidate = os.postSecuritySamlInvalidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecuritySamlLogout = os.postSecuritySamlLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecuritySamlPrepare = os.postSecuritySamlPrepare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecuritySamlMetadataRealmName = os.getSecuritySamlMetadataRealmName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityProfileSuggest = os.getSecurityProfileSuggest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityProfileSuggest = os.postSecurityProfileSuggest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSecurityApiKeyId = os.putSecurityApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSecurityCrossClusterApiKeyId = os.putSecurityCrossClusterApiKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityProfileUidData = os.postSecurityProfileUidData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSecurityProfileUidData = os.putSecurityProfileUidData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
