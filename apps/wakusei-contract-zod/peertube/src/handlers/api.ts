import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1AccountsName = os.getApiV1AccountsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AccountsNameVideos = os.getApiV1AccountsNameVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1AccountsNameFollowers = os.getApiV1AccountsNameFollowers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Accounts = os.getApiV1Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Config = os.getApiV1Config.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ConfigAbout = os.getApiV1ConfigAbout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ConfigCustom = os.getApiV1ConfigCustom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1ConfigCustom = os.putApiV1ConfigCustom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1ConfigCustom = os.deleteApiV1ConfigCustom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ConfigInstanceBannerPick = os.postApiV1ConfigInstanceBannerPick.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1ConfigInstanceBanner = os.deleteApiV1ConfigInstanceBanner.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ConfigInstanceAvatarPick = os.postApiV1ConfigInstanceAvatarPick.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1ConfigInstanceAvatar = os.deleteApiV1ConfigInstanceAvatar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ConfigInstanceLogoLogoTypePick =
  os.postApiV1ConfigInstanceLogoLogoTypePick.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1ConfigInstanceLogoLogoType =
  os.deleteApiV1ConfigInstanceLogoLogoType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1CustomPagesHomepageInstance = os.getApiV1CustomPagesHomepageInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1CustomPagesHomepageInstance = os.putApiV1CustomPagesHomepageInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1JobsPause = os.postApiV1JobsPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1JobsResume = os.postApiV1JobsResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1JobsState = os.getApiV1JobsState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1JobsJobTypeJobIdCancel = os.postApiV1JobsJobTypeJobIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ServerFollowers = os.getApiV1ServerFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1ServerFollowersHandle = os.deleteApiV1ServerFollowersHandle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ServerFollowersHandleReject = os.postApiV1ServerFollowersHandleReject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ServerFollowersHandleAccept = os.postApiV1ServerFollowersHandleAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ServerFollowing = os.getApiV1ServerFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ServerFollowing = os.postApiV1ServerFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1ServerFollowingHostOrHandle =
  os.deleteApiV1ServerFollowingHostOrHandle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Users = os.getApiV1Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Users = os.postApiV1Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersId = os.getApiV1UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1UsersId = os.putApiV1UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1UsersId = os.deleteApiV1UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersIdBlock = os.postApiV1UsersIdBlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersIdUnblock = os.postApiV1UsersIdUnblock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1OauthClientsLocal = os.getApiV1OauthClientsLocal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersToken = os.postApiV1UsersToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersRevokeToken = os.postApiV1UsersRevokeToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersIdTokenSessions = os.getApiV1UsersIdTokenSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersIdTokenSessionsTokenSessionIdRevoke =
  os.postApiV1UsersIdTokenSessionsTokenSessionIdRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersAskSendVerifyEmail = os.postApiV1UsersAskSendVerifyEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersRegistrationsAskSendVerifyEmail =
  os.postApiV1UsersRegistrationsAskSendVerifyEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersIdVerifyEmail = os.postApiV1UsersIdVerifyEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersRegistrationsRegistrationIdVerifyEmail =
  os.postApiV1UsersRegistrationsRegistrationIdVerifyEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersAskResetPassword = os.postApiV1UsersAskResetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersIdResetPassword = os.postApiV1UsersIdResetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersIdTwoFactorRequest = os.postApiV1UsersIdTwoFactorRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersIdTwoFactorConfirmRequest =
  os.postApiV1UsersIdTwoFactorConfirmRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersIdTwoFactorDisable = os.postApiV1UsersIdTwoFactorDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersUserIdImportsImportResumable =
  os.postApiV1UsersUserIdImportsImportResumable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1UsersUserIdImportsImportResumable =
  os.putApiV1UsersUserIdImportsImportResumable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1UsersUserIdImportsImportResumable =
  os.deleteApiV1UsersUserIdImportsImportResumable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersUserIdImportsLatest = os.getApiV1UsersUserIdImportsLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersUserIdExportsRequest = os.postApiV1UsersUserIdExportsRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersUserIdExports = os.getApiV1UsersUserIdExports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1UsersUserIdExportsId = os.deleteApiV1UsersUserIdExportsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMe = os.getApiV1UsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1UsersMe = os.putApiV1UsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1UsersMe = os.deleteApiV1UsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMeVideosComments = os.getApiV1UsersMeVideosComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMeVideosImports = os.getApiV1UsersMeVideosImports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMeVideoQuotaUsed = os.getApiV1UsersMeVideoQuotaUsed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMeVideosVideoIdOrUUIDRating =
  os.getApiV1UsersMeVideosVideoIdOrUUIDRating.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMeVideos = os.getApiV1UsersMeVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMeSubscriptions = os.getApiV1UsersMeSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersMeSubscriptions = os.postApiV1UsersMeSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMeSubscriptionsExist = os.getApiV1UsersMeSubscriptionsExist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMeSubscriptionsVideos = os.getApiV1UsersMeSubscriptionsVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMeSubscriptionsSubscriptionHandle =
  os.getApiV1UsersMeSubscriptionsSubscriptionHandle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1UsersMeSubscriptionsSubscriptionHandle =
  os.deleteApiV1UsersMeSubscriptionsSubscriptionHandle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMeNotifications = os.getApiV1UsersMeNotifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersMeNotificationsRead = os.postApiV1UsersMeNotificationsRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersMeNotificationsReadAll = os.postApiV1UsersMeNotificationsReadAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1UsersMeNotificationSettings = os.putApiV1UsersMeNotificationSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersMeNewFeatureInfoRead = os.postApiV1UsersMeNewFeatureInfoRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMeHistoryVideos = os.getApiV1UsersMeHistoryVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1UsersMeHistoryVideosVideoIdOrUUID =
  os.deleteApiV1UsersMeHistoryVideosVideoIdOrUUID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersMeHistoryVideosRemove = os.postApiV1UsersMeHistoryVideosRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersMeAvatarPick = os.postApiV1UsersMeAvatarPick.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1UsersMeAvatar = os.deleteApiV1UsersMeAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersRegister = os.postApiV1UsersRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersRegistrationsRequest = os.postApiV1UsersRegistrationsRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersRegistrationsRegistrationIdAccept =
  os.postApiV1UsersRegistrationsRegistrationIdAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersRegistrationsRegistrationIdReject =
  os.postApiV1UsersRegistrationsRegistrationIdReject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1UsersRegistrationsRegistrationId =
  os.deleteApiV1UsersRegistrationsRegistrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersRegistrations = os.getApiV1UsersRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosOwnership = os.getApiV1VideosOwnership.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosOwnershipIdAccept = os.postApiV1VideosOwnershipIdAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosOwnershipIdRefuse = os.postApiV1VideosOwnershipIdRefuse.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideosOwnershipId = os.deleteApiV1VideosOwnershipId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosVideoIdOrUUIDOwnership = os.getApiV1VideosVideoIdOrUUIDOwnership.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosVideoIdOrUUIDGiveOwnership =
  os.postApiV1VideosVideoIdOrUUIDGiveOwnership.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoChannelsOwnership = os.getApiV1VideoChannelsOwnership.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideoChannelsOwnershipIdAccept =
  os.postApiV1VideoChannelsOwnershipIdAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelsOwnershipIdRefuse =
  os.postApiV1VideoChannelsOwnershipIdRefuse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideoChannelsOwnershipId = os.deleteApiV1VideoChannelsOwnershipId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideoChannelsChannelHandleOwnership =
  os.getApiV1VideoChannelsChannelHandleOwnership.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelsChannelHandleGiveOwnership =
  os.postApiV1VideoChannelsChannelHandleGiveOwnership.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosIdToken = os.postApiV1VideosIdToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosIdStudioEdit = os.postApiV1VideosIdStudioEdit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosIdDuplicate = os.postApiV1VideosIdDuplicate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Videos = os.getApiV1Videos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1RecommendationsVideos = os.getApiV1RecommendationsVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosCategories = os.getApiV1VideosCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosLicences = os.getApiV1VideosLicences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosLanguages = os.getApiV1VideosLanguages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosPrivacies = os.getApiV1VideosPrivacies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosId = os.getApiV1VideosId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1VideosId = os.putApiV1VideosId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideosId = os.deleteApiV1VideosId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosIdViews = os.postApiV1VideosIdViews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosIdStatsOverall = os.getApiV1VideosIdStatsOverall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdStatsUserAgent = os.getApiV1VideosIdStatsUserAgent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdStatsRetention = os.getApiV1VideosIdStatsRetention.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdStatsTimeseriesMetric =
  os.getApiV1VideosIdStatsTimeseriesMetric.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosUpload = os.postApiV1VideosUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosUploadResumable = os.postApiV1VideosUploadResumable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1VideosUploadResumable = os.putApiV1VideosUploadResumable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideosUploadResumable = os.deleteApiV1VideosUploadResumable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosImports = os.postApiV1VideosImports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosImportsIdCancel = os.postApiV1VideosImportsIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosImportsIdRetry = os.postApiV1VideosImportsIdRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosIdImportRetry = os.postApiV1VideosIdImportRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideosImportsId = os.deleteApiV1VideosImportsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosLive = os.postApiV1VideosLive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosLiveId = os.getApiV1VideosLiveId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1VideosLiveId = os.putApiV1VideosLiveId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosLiveIdSessions = os.getApiV1VideosLiveIdSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdLiveSession = os.getApiV1VideosIdLiveSession.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdSource = os.getApiV1VideosIdSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideosIdSourceFile = os.deleteApiV1VideosIdSourceFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosIdSourceReplaceResumable =
  os.postApiV1VideosIdSourceReplaceResumable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1VideosIdSourceReplaceResumable =
  os.putApiV1VideosIdSourceReplaceResumable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideosIdSourceReplaceResumable =
  os.deleteApiV1VideosIdSourceReplaceResumable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMeAbuses = os.getApiV1UsersMeAbuses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Abuses = os.getApiV1Abuses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Abuses = os.postApiV1Abuses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1AbusesAbuseId = os.putApiV1AbusesAbuseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1AbusesAbuseId = os.deleteApiV1AbusesAbuseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AbusesAbuseIdMessages = os.getApiV1AbusesAbuseIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1AbusesAbuseIdMessages = os.postApiV1AbusesAbuseIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1AbusesAbuseIdMessagesAbuseMessageId =
  os.deleteApiV1AbusesAbuseIdMessagesAbuseMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosIdBlacklist = os.postApiV1VideosIdBlacklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1VideosIdBlacklist = os.putApiV1VideosIdBlacklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideosIdBlacklist = os.deleteApiV1VideosIdBlacklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosBlacklist = os.getApiV1VideosBlacklist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosIdStoryboards = os.getApiV1VideosIdStoryboards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdCaptions = os.getApiV1VideosIdCaptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosIdCaptionsGenerate = os.postApiV1VideosIdCaptionsGenerate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1VideosIdCaptionsCaptionLanguage =
  os.putApiV1VideosIdCaptionsCaptionLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideosIdCaptionsCaptionLanguage =
  os.deleteApiV1VideosIdCaptionsCaptionLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosIdChapters = os.getApiV1VideosIdChapters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1VideosIdChapters = os.putApiV1VideosIdChapters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosIdEmbedPrivacy = os.getApiV1VideosIdEmbedPrivacy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1VideosIdEmbedPrivacy = os.putApiV1VideosIdEmbedPrivacy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdEmbedPrivacyAllowed = os.getApiV1VideosIdEmbedPrivacyAllowed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdPasswords = os.getApiV1VideosIdPasswords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosIdPasswords = os.postApiV1VideosIdPasswords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1VideosIdPasswords = os.putApiV1VideosIdPasswords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideosIdPasswordsPasswordId =
  os.deleteApiV1VideosIdPasswordsPasswordId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoChannels = os.getApiV1VideoChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannels = os.postApiV1VideoChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoChannelsChannelHandle = os.getApiV1VideoChannelsChannelHandle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1VideoChannelsChannelHandle = os.putApiV1VideoChannelsChannelHandle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideoChannelsChannelHandle =
  os.deleteApiV1VideoChannelsChannelHandle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoChannelsChannelHandleVideos =
  os.getApiV1VideoChannelsChannelHandleVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoChannelsChannelHandleActivities =
  os.getApiV1VideoChannelsChannelHandleActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoChannelsChannelHandleVideoPlaylists =
  os.getApiV1VideoChannelsChannelHandleVideoPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelsChannelHandleVideoPlaylistsReorder =
  os.postApiV1VideoChannelsChannelHandleVideoPlaylistsReorder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoChannelsChannelHandleFollowers =
  os.getApiV1VideoChannelsChannelHandleFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelsChannelHandleAvatarPick =
  os.postApiV1VideoChannelsChannelHandleAvatarPick.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideoChannelsChannelHandleAvatar =
  os.deleteApiV1VideoChannelsChannelHandleAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelsChannelHandleBannerPick =
  os.postApiV1VideoChannelsChannelHandleBannerPick.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideoChannelsChannelHandleBanner =
  os.deleteApiV1VideoChannelsChannelHandleBanner.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelsChannelHandleImportVideos =
  os.postApiV1VideoChannelsChannelHandleImportVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelSyncs = os.postApiV1VideoChannelSyncs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideoChannelSyncsChannelSyncId =
  os.deleteApiV1VideoChannelSyncsChannelSyncId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelSyncsChannelSyncIdSync =
  os.postApiV1VideoChannelSyncsChannelSyncIdSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1PlayerSettingsVideosId = os.getApiV1PlayerSettingsVideosId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1PlayerSettingsVideosId = os.putApiV1PlayerSettingsVideosId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1PlayerSettingsVideoChannelsChannelHandle =
  os.getApiV1PlayerSettingsVideoChannelsChannelHandle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1PlayerSettingsVideoChannelsChannelHandle =
  os.putApiV1PlayerSettingsVideoChannelsChannelHandle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoPlaylistsPrivacies = os.getApiV1VideoPlaylistsPrivacies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideoPlaylists = os.getApiV1VideoPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoPlaylists = os.postApiV1VideoPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoPlaylistsPlaylistId = os.getApiV1VideoPlaylistsPlaylistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1VideoPlaylistsPlaylistId = os.putApiV1VideoPlaylistsPlaylistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideoPlaylistsPlaylistId = os.deleteApiV1VideoPlaylistsPlaylistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideoPlaylistsPlaylistIdVideos =
  os.getApiV1VideoPlaylistsPlaylistIdVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoPlaylistsPlaylistIdVideos =
  os.postApiV1VideoPlaylistsPlaylistIdVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoPlaylistsPlaylistIdVideosReorder =
  os.postApiV1VideoPlaylistsPlaylistIdVideosReorder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId =
  os.putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId =
  os.deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMeVideoPlaylistsVideosExist =
  os.getApiV1UsersMeVideoPlaylistsVideosExist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AccountsNameVideoPlaylists = os.getApiV1AccountsNameVideoPlaylists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1AccountsNameVideoChannels = os.getApiV1AccountsNameVideoChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1AccountsNameVideoChannelSyncs =
  os.getApiV1AccountsNameVideoChannelSyncs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AccountsNameRatings = os.getApiV1AccountsNameRatings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdCommentThreads = os.getApiV1VideosIdCommentThreads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosIdCommentThreads = os.postApiV1VideosIdCommentThreads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdCommentThreadsThreadId =
  os.getApiV1VideosIdCommentThreadsThreadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosIdCommentsCommentIdReplies =
  os.getApiV1VideosIdCommentsCommentIdReplies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosComments = os.getApiV1VideosComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosIdCommentsCommentId = os.postApiV1VideosIdCommentsCommentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideosIdCommentsCommentId = os.deleteApiV1VideosIdCommentsCommentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosIdCommentsCommentIdApprove =
  os.postApiV1VideosIdCommentsCommentIdApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1VideosIdRate = os.putApiV1VideosIdRate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideosIdHls = os.deleteApiV1VideosIdHls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideosIdWebVideos = os.deleteApiV1VideosIdWebVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosIdTranscoding = os.postApiV1VideosIdTranscoding.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1SearchVideos = os.getApiV1SearchVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1SearchVideoChannels = os.getApiV1SearchVideoChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1SearchVideoPlaylists = os.getApiV1SearchVideoPlaylists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1BlocklistStatus = os.getApiV1BlocklistStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMeBlocklistAccounts = os.getApiV1UsersMeBlocklistAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersMeBlocklistAccounts = os.postApiV1UsersMeBlocklistAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1UsersMeBlocklistAccountsAccountName =
  os.deleteApiV1UsersMeBlocklistAccountsAccountName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMeBlocklistServers = os.getApiV1UsersMeBlocklistServers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersMeBlocklistServers = os.postApiV1UsersMeBlocklistServers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1UsersMeBlocklistServersHost =
  os.deleteApiV1UsersMeBlocklistServersHost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ServerBlocklistAccounts = os.getApiV1ServerBlocklistAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ServerBlocklistAccounts = os.postApiV1ServerBlocklistAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1ServerBlocklistAccountsAccountName =
  os.deleteApiV1ServerBlocklistAccountsAccountName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ServerBlocklistServers = os.getApiV1ServerBlocklistServers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ServerBlocklistServers = os.postApiV1ServerBlocklistServers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1ServerBlocklistServersHost =
  os.deleteApiV1ServerBlocklistServersHost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ServerBlocklistSubscriptions = os.getApiV1ServerBlocklistSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ServerBlocklistSubscriptions =
  os.postApiV1ServerBlocklistSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1ServerBlocklistSubscriptionsId =
  os.deleteApiV1ServerBlocklistSubscriptionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ServerBlocklistPublicLog = os.getApiV1ServerBlocklistPublicLog.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1ServerRedundancyHost = os.putApiV1ServerRedundancyHost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ServerRedundancyVideos = os.getApiV1ServerRedundancyVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ServerRedundancyVideos = os.postApiV1ServerRedundancyVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1ServerRedundancyVideosRedundancyId =
  os.deleteApiV1ServerRedundancyVideosRedundancyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ServerStats = os.getApiV1ServerStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ServerContact = os.postApiV1ServerContact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ServerDebug = os.getApiV1ServerDebug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ServerDebugRunCommand = os.postApiV1ServerDebugRunCommand.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ServerLogsClient = os.postApiV1ServerLogsClient.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ServerLogs = os.getApiV1ServerLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ServerAuditLogs = os.getApiV1ServerAuditLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Plugins = os.getApiV1Plugins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1PluginsAvailable = os.getApiV1PluginsAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1PluginsInstall = os.postApiV1PluginsInstall.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1PluginsUpdate = os.postApiV1PluginsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1PluginsUninstall = os.postApiV1PluginsUninstall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1PluginsNpmName = os.getApiV1PluginsNpmName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1PluginsNpmNameSettings = os.putApiV1PluginsNpmNameSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1PluginsNpmNamePublicSettings = os.getApiV1PluginsNpmNamePublicSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1PluginsNpmNameRegisteredSettings =
  os.getApiV1PluginsNpmNameRegisteredSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1MetricsPlayback = os.postApiV1MetricsPlayback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1RunnersRegistrationTokensGenerate =
  os.postApiV1RunnersRegistrationTokensGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1RunnersRegistrationTokensRegistrationTokenId =
  os.deleteApiV1RunnersRegistrationTokensRegistrationTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1RunnersRegistrationTokens = os.getApiV1RunnersRegistrationTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1RunnersRegister = os.postApiV1RunnersRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1RunnersUnregister = os.postApiV1RunnersUnregister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1RunnersRunnerId = os.deleteApiV1RunnersRunnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Runners = os.getApiV1Runners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1RunnersJobsRequest = os.postApiV1RunnersJobsRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1RunnersJobsJobUUIDAccept = os.postApiV1RunnersJobsJobUUIDAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1RunnersJobsJobUUIDAbort = os.postApiV1RunnersJobsJobUUIDAbort.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1RunnersJobsJobUUIDUpdate = os.postApiV1RunnersJobsJobUUIDUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1RunnersJobsJobUUIDError = os.postApiV1RunnersJobsJobUUIDError.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1RunnersJobsJobUUIDSuccess = os.postApiV1RunnersJobsJobUUIDSuccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudio =
  os.postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudio.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQuality =
  os.postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQuality.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQuality =
  os.postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQuality.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQuality =
  os.postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQuality.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilename =
  os.postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilename.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1RunnersJobsJobUUIDCancel = os.postApiV1RunnersJobsJobUUIDCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1RunnersJobsJobUUID = os.deleteApiV1RunnersJobsJobUUID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1RunnersJobs = os.getApiV1RunnersJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AutomaticTagsPoliciesAccountsAccountNameComments =
  os.getApiV1AutomaticTagsPoliciesAccountsAccountNameComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1AutomaticTagsPoliciesAccountsAccountNameComments =
  os.putApiV1AutomaticTagsPoliciesAccountsAccountNameComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AutomaticTagsAccountsAccountNameAvailable =
  os.getApiV1AutomaticTagsAccountsAccountNameAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AutomaticTagsServerAvailable = os.getApiV1AutomaticTagsServerAvailable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1AutomaticTagsPoliciesServerVideos =
  os.getApiV1AutomaticTagsPoliciesServerVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1AutomaticTagsPoliciesServerVideos =
  os.putApiV1AutomaticTagsPoliciesServerVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchedWordsAccountsAccountNameLists =
  os.getApiV1WatchedWordsAccountsAccountNameLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1WatchedWordsAccountsAccountNameLists =
  os.postApiV1WatchedWordsAccountsAccountNameLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1WatchedWordsAccountsAccountNameListsListId =
  os.putApiV1WatchedWordsAccountsAccountNameListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1WatchedWordsAccountsAccountNameListsListId =
  os.deleteApiV1WatchedWordsAccountsAccountNameListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchedWordsServerLists = os.getApiV1WatchedWordsServerLists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1WatchedWordsServerLists = os.postApiV1WatchedWordsServerLists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1WatchedWordsServerListsListId =
  os.putApiV1WatchedWordsServerListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1WatchedWordsServerListsListId =
  os.deleteApiV1WatchedWordsServerListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchedWordsAccountsAccountNameSubscriptions =
  os.getApiV1WatchedWordsAccountsAccountNameSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1WatchedWordsAccountsAccountNameSubscriptions =
  os.postApiV1WatchedWordsAccountsAccountNameSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsId =
  os.deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchedWordsServerSubscriptions =
  os.getApiV1WatchedWordsServerSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1WatchedWordsServerSubscriptions =
  os.postApiV1WatchedWordsServerSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1WatchedWordsServerSubscriptionsId =
  os.deleteApiV1WatchedWordsServerSubscriptionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ClientConfigUpdateLanguage = os.postApiV1ClientConfigUpdateLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1ClientConfigUpdateInterfaceLanguage =
  os.postApiV1ClientConfigUpdateInterfaceLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoChannelsChannelHandleCollaborators =
  os.getApiV1VideoChannelsChannelHandleCollaborators.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelsChannelHandleCollaboratorsInvite =
  os.postApiV1VideoChannelsChannelHandleCollaboratorsInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAccept =
  os.postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAccept.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdReject =
  os.postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdReject.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorId =
  os.deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
