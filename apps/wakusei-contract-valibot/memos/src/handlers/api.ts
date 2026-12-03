import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiAiEmbeddingIndexStatus = os.getApiAiEmbeddingIndexStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAiProviderTypes = os.getApiAiProviderTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAiProvidersProviderIdModels = os.getApiAiProvidersProviderIdModels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAiSuggestTags = os.postApiAiSuggestTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAiTranscribe = os.postApiAiTranscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAttachments = os.getApiAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAttachments = os.postApiAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAttachmentsAttachment = os.getApiAttachmentsAttachment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiAttachmentsAttachment = os.deleteApiAttachmentsAttachment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiAttachmentsAttachment = os.patchApiAttachmentsAttachment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAttachmentsBatchDelete = os.postApiAttachmentsBatchDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAttachmentsUpload = os.postApiAttachmentsUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAuthMe = os.getApiAuthMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAuthRefresh = os.postApiAuthRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAuthSignin = os.postApiAuthSignin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAuthSignout = os.postApiAuthSignout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiIdentityProviders = os.getApiIdentityProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiIdentityProviders = os.postApiIdentityProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiIdentityProvidersIdentityProvider =
  os.getApiIdentityProvidersIdentityProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiIdentityProvidersIdentityProvider =
  os.deleteApiIdentityProvidersIdentityProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiIdentityProvidersIdentityProvider =
  os.patchApiIdentityProvidersIdentityProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiInstanceConfiguration = os.getApiInstanceConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiInstanceProfile = os.getApiInstanceProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiInstanceSettingsNotificationTestEmail =
  os.postApiInstanceSettingsNotificationTestEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiInstanceSettingsBatchGet = os.postApiInstanceSettingsBatchGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiInstanceStats = os.getApiInstanceStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiInstanceInstance = os.getApiInstanceInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiInstanceInstance = os.patchApiInstanceInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMemos = os.getApiMemos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiMemos = os.postApiMemos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMemosLinkMetadata = os.getApiMemosLinkMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiMemosLinkMetadataBatchGet = os.postApiMemosLinkMetadataBatchGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMemosMemo = os.getApiMemosMemo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiMemosMemo = os.deleteApiMemosMemo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiMemosMemo = os.patchApiMemosMemo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMemosMemoAttachments = os.getApiMemosMemoAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiMemosMemoAttachments = os.patchApiMemosMemoAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMemosMemoReactions = os.getApiMemosMemoReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiMemosMemoReactions = os.postApiMemosMemoReactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiMemosMemoReactionsReaction = os.deleteApiMemosMemoReactionsReaction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMemosMemoRelations = os.getApiMemosMemoRelations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiMemosMemoRelations = os.patchApiMemosMemoRelations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMemosMemoShares = os.getApiMemosMemoShares.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiMemosMemoShares = os.postApiMemosMemoShares.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiMemosMemoSharesShare = os.deleteApiMemosMemoSharesShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMemosSemanticSearch = os.getApiMemosSemanticSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSharesShareTokenMemo = os.getApiSharesShareTokenMemo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSpaces = os.getApiSpaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSpaces = os.postApiSpaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSpacesSpace = os.getApiSpacesSpace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiSpacesSpace = os.deleteApiSpacesSpace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiSpacesSpace = os.patchApiSpacesSpace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSpacesSpaceInvitations = os.getApiSpacesSpaceInvitations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSpacesSpaceInvitations = os.postApiSpacesSpaceInvitations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSpacesSpaceInvitationsInvitation =
  os.getApiSpacesSpaceInvitationsInvitation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiSpacesSpaceInvitationsInvitation =
  os.deleteApiSpacesSpaceInvitationsInvitation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSpacesSpaceInvitationsInvitationAccept =
  os.postApiSpacesSpaceInvitationsInvitationAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSpacesSpaceInvitationsInvitationDecline =
  os.postApiSpacesSpaceInvitationsInvitationDecline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSpacesSpaceMembers = os.getApiSpacesSpaceMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSpacesSpaceMembersMember = os.getApiSpacesSpaceMembersMember.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiSpacesSpaceMembersMember = os.deleteApiSpacesSpaceMembersMember.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiSpacesSpaceMembersMember = os.patchApiSpacesSpaceMembersMember.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsers = os.getApiUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUsers = os.postApiUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersUser = os.getApiUsersUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUsersUser = os.deleteApiUsersUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiUsersUser = os.patchApiUsersUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersUserLinkedIdentities = os.getApiUsersUserLinkedIdentities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUsersUserLinkedIdentities = os.postApiUsersUserLinkedIdentities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsersUserLinkedIdentitiesLinkedIdentity =
  os.getApiUsersUserLinkedIdentitiesLinkedIdentity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUsersUserLinkedIdentitiesLinkedIdentity =
  os.deleteApiUsersUserLinkedIdentitiesLinkedIdentity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersUserNotifications = os.getApiUsersUserNotifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiUsersUserNotificationsNotification =
  os.deleteApiUsersUserNotificationsNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiUsersUserNotificationsNotification =
  os.patchApiUsersUserNotificationsNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersUserPersonalAccessTokens = os.getApiUsersUserPersonalAccessTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUsersUserPersonalAccessTokens = os.postApiUsersUserPersonalAccessTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiUsersUserPersonalAccessTokensPersonalAccessToken =
  os.deleteApiUsersUserPersonalAccessTokensPersonalAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersUserSettings = os.getApiUsersUserSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersUserSettingsSetting = os.getApiUsersUserSettingsSetting.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiUsersUserSettingsSetting = os.patchApiUsersUserSettingsSetting.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsersUserSpaceInvitations = os.getApiUsersUserSpaceInvitations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsersUserStats = os.getApiUsersUserStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersUserUsage = os.getApiUsersUserUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersUserViews = os.getApiUsersUserViews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUsersUserViews = os.postApiUsersUserViews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersUserViewsView = os.getApiUsersUserViewsView.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUsersUserViewsView = os.deleteApiUsersUserViewsView.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiUsersUserViewsView = os.patchApiUsersUserViewsView.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUsersUserViewsReorder = os.postApiUsersUserViewsReorder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsersUserWebhooks = os.getApiUsersUserWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUsersUserWebhooks = os.postApiUsersUserWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUsersUserWebhooksWebhook = os.deleteApiUsersUserWebhooksWebhook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiUsersUserWebhooksWebhook = os.patchApiUsersUserWebhooksWebhook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsersUserWebhooksWebhookGetSigningSecret =
  os.getApiUsersUserWebhooksWebhookGetSigningSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersUserGetStats = os.getApiUsersUserGetStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUsersUserImportMemos = os.postApiUsersUserImportMemos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUsersBatchGet = os.postApiUsersBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
