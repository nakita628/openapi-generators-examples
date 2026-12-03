import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsersSetpassword = os.postUsersSetpassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersTotp = os.getUsersTotp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersTotpSetup = os.postUsersTotpSetup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersTotpEnable = os.postUsersTotpEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersTotpRecoveryCodes = os.postUsersTotpRecoveryCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersTotpDisable = os.postUsersTotpDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersTotpResetUser = os.postUsersTotpResetUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersTotpEnabled = os.getUsersTotpEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersSetPasswordOfUser = os.postUsersSetPasswordOfUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersSetLoginTypeUser = os.postUsersSetLoginTypeUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersCreate = os.postUsersCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUpdateEmail = os.postUsersUpdateEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameInfoEmail = os.getUsersUsernameInfoEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersRenameEmail = os.postUsersRenameEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersChangeEmailEmail = os.postUsersChangeEmailEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersDeleteEmail = os.deleteUsersDeleteEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersOverwrite = os.postUsersOverwrite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersExport = os.getUsersExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersExtJwtTokens = os.getUsersExtJwtTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersGuests = os.getUsersGuests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersOnboarding = os.postUsersOnboarding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersOffboardPreviewEmail = os.getUsersOffboardPreviewEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersOffboardEmail = os.postUsersOffboardEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersEmail = os.getUsersEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersRefreshToken = os.getUsersRefreshToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersTutorialProgress = os.getUsersTutorialProgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersTutorialProgress = os.postUsersTutorialProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersLeaveInstance = os.postUsersLeaveInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsage = os.getUsersUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersAllRunnables = os.getUsersAllRunnables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersWhoami = os.getUsersWhoami.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersListInvites = os.getUsersListInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersAcceptInvite = os.postUsersAcceptInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersDeclineInvite = os.postUsersDeclineInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersExistsEmail = os.getUsersExistsEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersListAsSuperAdmin = os.getUsersListAsSuperAdmin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersTokensCreate = os.postUsersTokensCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersTokensImpersonate = os.postUsersTokensImpersonate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersLoginLinks = os.postUsersLoginLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersCloudTrialOffer = os.getUsersCloudTrialOffer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersCloudTrialOffer = os.postUsersCloudTrialOffer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersCloudTrialOfferGo = os.postUsersCloudTrialOfferGo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersOnboardingProfile = os.getUsersOnboardingProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersOnboardingProfile = os.postUsersOnboardingProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersTokensDeleteTokenPrefix = os.deleteUsersTokensDeleteTokenPrefix.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersTokensUpdateScopesTokenPrefix =
  os.postUsersTokensUpdateScopesTokenPrefix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersTokensUpdateLimitsTokenPrefix =
  os.postUsersTokensUpdateLimitsTokenPrefix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersTokensUpdateLabelTokenPrefix =
  os.postUsersTokensUpdateLabelTokenPrefix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersTokensList = os.getUsersTokensList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersTokensRiskCounts = os.getUsersTokensRiskCounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersTokensRiskCountsAsSuperAdmin = os.getUsersTokensRiskCountsAsSuperAdmin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersTokensListAsSuperAdmin = os.getUsersTokensListAsSuperAdmin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefix =
  os.deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefix.handler(async ({ input }) => { throw new Error('Not implemented') })
