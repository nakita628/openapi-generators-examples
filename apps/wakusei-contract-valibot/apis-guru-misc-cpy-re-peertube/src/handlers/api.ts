import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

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
export const getApiV1Accounts = os.getApiV1Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AccountsName = os.getApiV1AccountsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AccountsNameFollowers = os.getApiV1AccountsNameFollowers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1AccountsNameRatings = os.getApiV1AccountsNameRatings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1AccountsNameVideoChannelSyncs =
  os.getApiV1AccountsNameVideoChannelSyncs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1AccountsNameVideoChannels = os.getApiV1AccountsNameVideoChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1AccountsNameVideoPlaylists = os.getApiV1AccountsNameVideoPlaylists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1AccountsNameVideos = os.getApiV1AccountsNameVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1BlocklistStatus = os.getApiV1BlocklistStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Config = os.getApiV1Config.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ConfigAbout = os.getApiV1ConfigAbout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ConfigCustom = os.getApiV1ConfigCustom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1ConfigCustom = os.putApiV1ConfigCustom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1ConfigCustom = os.deleteApiV1ConfigCustom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1CustomPagesHomepageInstance = os.getApiV1CustomPagesHomepageInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1CustomPagesHomepageInstance = os.putApiV1CustomPagesHomepageInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1JobsPause = os.postApiV1JobsPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1JobsResume = os.postApiV1JobsResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1JobsState = os.getApiV1JobsState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1MetricsPlayback = os.postApiV1MetricsPlayback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1OauthClientsLocal = os.getApiV1OauthClientsLocal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Plugins = os.getApiV1Plugins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1PluginsAvailable = os.getApiV1PluginsAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1PluginsInstall = os.postApiV1PluginsInstall.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1PluginsUninstall = os.postApiV1PluginsUninstall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1PluginsUpdate = os.postApiV1PluginsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1PluginsNpmName = os.getApiV1PluginsNpmName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1PluginsNpmNamePublicSettings = os.getApiV1PluginsNpmNamePublicSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1PluginsNpmNameRegisteredSettings =
  os.getApiV1PluginsNpmNameRegisteredSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1PluginsNpmNameSettings = os.putApiV1PluginsNpmNameSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1SearchVideoChannels = os.getApiV1SearchVideoChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1SearchVideoPlaylists = os.getApiV1SearchVideoPlaylists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1SearchVideos = os.getApiV1SearchVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ServerAuditLogs = os.getApiV1ServerAuditLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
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
export const getApiV1ServerFollowers = os.getApiV1ServerFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1ServerFollowersNameWithHost =
  os.deleteApiV1ServerFollowersNameWithHost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ServerFollowersNameWithHostAccept =
  os.postApiV1ServerFollowersNameWithHostAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ServerFollowersNameWithHostReject =
  os.postApiV1ServerFollowersNameWithHostReject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ServerFollowing = os.getApiV1ServerFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ServerFollowing = os.postApiV1ServerFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1ServerFollowingHostOrHandle =
  os.deleteApiV1ServerFollowingHostOrHandle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ServerLogs = os.getApiV1ServerLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ServerLogsClient = os.postApiV1ServerLogsClient.handler(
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
export const putApiV1ServerRedundancyHost = os.putApiV1ServerRedundancyHost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ServerStats = os.getApiV1ServerStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Users = os.getApiV1Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Users = os.postApiV1Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersAskSendVerifyEmail = os.postApiV1UsersAskSendVerifyEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMe = os.getApiV1UsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1UsersMe = os.putApiV1UsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMeAbuses = os.getApiV1UsersMeAbuses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1UsersMeAvatar = os.deleteApiV1UsersMeAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersMeAvatarPick = os.postApiV1UsersMeAvatarPick.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMeHistoryVideos = os.getApiV1UsersMeHistoryVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersMeHistoryVideosRemove = os.postApiV1UsersMeHistoryVideosRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1UsersMeHistoryVideosVideoId =
  os.deleteApiV1UsersMeHistoryVideosVideoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1UsersMeNotificationSettings = os.putApiV1UsersMeNotificationSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMeNotifications = os.getApiV1UsersMeNotifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersMeNotificationsRead = os.postApiV1UsersMeNotificationsRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersMeNotificationsReadAll = os.postApiV1UsersMeNotificationsReadAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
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
export const getApiV1UsersMeVideoPlaylistsVideosExist =
  os.getApiV1UsersMeVideoPlaylistsVideosExist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMeVideoQuotaUsed = os.getApiV1UsersMeVideoQuotaUsed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMeVideos = os.getApiV1UsersMeVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMeVideosImports = os.getApiV1UsersMeVideosImports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersMeVideosVideoIdRating = os.getApiV1UsersMeVideosVideoIdRating.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersRegister = os.postApiV1UsersRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersRegistrations = os.getApiV1UsersRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersRegistrationsAskSendVerifyEmail =
  os.postApiV1UsersRegistrationsAskSendVerifyEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersRegistrationsRequest = os.postApiV1UsersRegistrationsRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1UsersRegistrationsRegistrationId =
  os.deleteApiV1UsersRegistrationsRegistrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersRegistrationsRegistrationIdAccept =
  os.postApiV1UsersRegistrationsRegistrationIdAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersRegistrationsRegistrationIdReject =
  os.postApiV1UsersRegistrationsRegistrationIdReject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersRegistrationsRegistrationIdVerifyEmail =
  os.postApiV1UsersRegistrationsRegistrationIdVerifyEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersRevokeToken = os.postApiV1UsersRevokeToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersToken = os.postApiV1UsersToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersId = os.getApiV1UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1UsersId = os.putApiV1UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1UsersId = os.deleteApiV1UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersIdTwoFactorConfirmRequest =
  os.postApiV1UsersIdTwoFactorConfirmRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersIdTwoFactorDisable = os.postApiV1UsersIdTwoFactorDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersIdTwoFactorRequest = os.postApiV1UsersIdTwoFactorRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersIdVerifyEmail = os.postApiV1UsersIdVerifyEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideoChannelSyncs = os.postApiV1VideoChannelSyncs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideoChannelSyncsChannelSyncId =
  os.deleteApiV1VideoChannelSyncsChannelSyncId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelSyncsChannelSyncIdSync =
  os.postApiV1VideoChannelSyncsChannelSyncIdSync.handler(async ({ input }) => { throw new Error('Not implemented') })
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
export const deleteApiV1VideoChannelsChannelHandleAvatar =
  os.deleteApiV1VideoChannelsChannelHandleAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelsChannelHandleAvatarPick =
  os.postApiV1VideoChannelsChannelHandleAvatarPick.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideoChannelsChannelHandleBanner =
  os.deleteApiV1VideoChannelsChannelHandleBanner.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelsChannelHandleBannerPick =
  os.postApiV1VideoChannelsChannelHandleBannerPick.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoChannelsChannelHandleFollowers =
  os.getApiV1VideoChannelsChannelHandleFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoChannelsChannelHandleImportVideos =
  os.postApiV1VideoChannelsChannelHandleImportVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoChannelsChannelHandleVideoPlaylists =
  os.getApiV1VideoChannelsChannelHandleVideoPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoChannelsChannelHandleVideos =
  os.getApiV1VideoChannelsChannelHandleVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoPlaylists = os.getApiV1VideoPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideoPlaylists = os.postApiV1VideoPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideoPlaylistsPrivacies = os.getApiV1VideoPlaylistsPrivacies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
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
export const getApiV1Videos = os.getApiV1Videos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosBlacklist = os.getApiV1VideosBlacklist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosCategories = os.getApiV1VideosCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosImports = os.postApiV1VideosImports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideosImportsId = os.deleteApiV1VideosImportsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosImportsIdCancel = os.postApiV1VideosImportsIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosLanguages = os.getApiV1VideosLanguages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosLicences = os.getApiV1VideosLicences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosLive = os.postApiV1VideosLive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosLiveId = os.getApiV1VideosLiveId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1VideosLiveId = os.putApiV1VideosLiveId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosLiveIdSessions = os.getApiV1VideosLiveIdSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosOwnership = os.getApiV1VideosOwnership.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosOwnershipIdAccept = os.postApiV1VideosOwnershipIdAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosOwnershipIdRefuse = os.postApiV1VideosOwnershipIdRefuse.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosPrivacies = os.getApiV1VideosPrivacies.handler(async ({ input }) => { throw new Error('Not implemented') })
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
export const getApiV1VideosId = os.getApiV1VideosId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1VideosId = os.putApiV1VideosId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideosId = os.deleteApiV1VideosId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosIdBlacklist = os.postApiV1VideosIdBlacklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideosIdBlacklist = os.deleteApiV1VideosIdBlacklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdCaptions = os.getApiV1VideosIdCaptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1VideosIdCaptionsCaptionLanguage =
  os.putApiV1VideosIdCaptionsCaptionLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideosIdCaptionsCaptionLanguage =
  os.deleteApiV1VideosIdCaptionsCaptionLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosIdCommentThreads = os.getApiV1VideosIdCommentThreads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosIdCommentThreads = os.postApiV1VideosIdCommentThreads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdCommentThreadsThreadId =
  os.getApiV1VideosIdCommentThreadsThreadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosIdCommentsCommentId = os.postApiV1VideosIdCommentsCommentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideosIdCommentsCommentId = os.deleteApiV1VideosIdCommentsCommentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdDescription = os.getApiV1VideosIdDescription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosIdGiveOwnership = os.postApiV1VideosIdGiveOwnership.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1VideosIdHls = os.deleteApiV1VideosIdHls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosIdLiveSession = os.getApiV1VideosIdLiveSession.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1VideosIdRate = os.putApiV1VideosIdRate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosIdSource = os.postApiV1VideosIdSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VideosIdStatsOverall = os.getApiV1VideosIdStatsOverall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdStatsRetention = os.getApiV1VideosIdStatsRetention.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1VideosIdStatsTimeseriesMetric =
  os.getApiV1VideosIdStatsTimeseriesMetric.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosIdStudioEdit = os.postApiV1VideosIdStudioEdit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosIdToken = os.postApiV1VideosIdToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1VideosIdTranscoding = os.postApiV1VideosIdTranscoding.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1VideosIdViews = os.postApiV1VideosIdViews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1VideosIdWatching = os.putApiV1VideosIdWatching.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1VideosIdWebtorrent = os.deleteApiV1VideosIdWebtorrent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
