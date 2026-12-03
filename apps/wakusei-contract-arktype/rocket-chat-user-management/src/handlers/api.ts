import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1PermissionsListAll = os.getApiV1PermissionsListAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1PermissionsUpdate = os.postApiV1PermissionsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1PermissionsAddRole = os.postApiV1PermissionsAddRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1PermissionsRemoveRole = os.postApiV1PermissionsRemoveRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1RolesCreate = os.postApiV1RolesCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1RolesUpdate = os.postApiV1RolesUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1RolesAddUserToRole = os.postApiV1RolesAddUserToRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1RolesGetUsersInRole = os.getApiV1RolesGetUsersInRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1RolesList = os.getApiV1RolesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1RolesSync = os.getApiV1RolesSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1RolesDelete = os.postApiV1RolesDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1RolesRemoveUserFromRole = os.postApiV1RolesRemoveUserFromRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1RolesGetUsersInPublicRoles = os.getApiV1RolesGetUsersInPublicRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersCreate = os.postApiV1UsersCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersRegister = os.postApiV1UsersRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersUpdate = os.postApiV1UsersUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersUpdateOwnBasicInfo = os.postApiV1UsersUpdateOwnBasicInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersInfo = os.getApiV1UsersInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersList = os.getApiV1UsersList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersSetAvatar = os.postApiV1UsersSetAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersGetAvatar = os.getApiV1UsersGetAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersResetAvatar = os.postApiV1UsersResetAvatar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersSetStatus = os.postApiV1UsersSetStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersGetStatus = os.getApiV1UsersGetStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersSetActiveStatus = os.postApiV1UsersSetActiveStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersDeactivateIdle = os.postApiV1UsersDeactivateIdle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersGetPresence = os.getApiV1UsersGetPresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersPresence = os.getApiV1UsersPresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersDelete = os.postApiV1UsersDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersDeleteOwnAccount = os.postApiV1UsersDeleteOwnAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersCreateToken = os.postApiV1UsersCreateToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersGetPreferences = os.getApiV1UsersGetPreferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersSetPreferences = os.postApiV1UsersSetPreferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersForgotPassword = os.postApiV1UsersForgotPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersGetUsernameSuggestion = os.getApiV1UsersGetUsernameSuggestion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersGetAvatarSuggestion = os.getApiV1UsersGetAvatarSuggestion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersCheckUsernameAvailability =
  os.getApiV1UsersCheckUsernameAvailability.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersGeneratePersonalAccessToken =
  os.postApiV1UsersGeneratePersonalAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersRegeneratePersonalAccessToken =
  os.postApiV1UsersRegeneratePersonalAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersGetPersonalAccessTokens = os.getApiV1UsersGetPersonalAccessTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersRemovePersonalAccessToken =
  os.postApiV1UsersRemovePersonalAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersRequestDataDownload = os.getApiV1UsersRequestDataDownload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersLogoutOtherClients = os.postApiV1UsersLogoutOtherClients.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersAutocomplete = os.getApiV1UsersAutocomplete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersRemoveOtherTokens = os.postApiV1UsersRemoveOtherTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersResetE2EKey = os.postApiV1UsersResetE2EKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersResetTOTP = os.postApiV1UsersResetTOTP.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersListTeams = os.getApiV1UsersListTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ModerationReportUser = os.postApiV1ModerationReportUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersLogout = os.postApiV1UsersLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1LdapSyncNow = os.postApiV1LdapSyncNow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1LdapTestConnection = os.postApiV1LdapTestConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1LdapTestSearch = os.postApiV1LdapTestSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AvatarSubject = os.getApiV1AvatarSubject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersSendWelcomeEmail = os.postApiV1UsersSendWelcomeEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1SendInvitationEmail = os.postApiV1SendInvitationEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersSendConfirmationEmail = os.postApiV1UsersSendConfirmationEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersVerifyEmail = os.postApiV1UsersVerifyEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersListByStatus = os.getApiV1UsersListByStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1SamlParseMetadata = os.postApiV1SamlParseMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
