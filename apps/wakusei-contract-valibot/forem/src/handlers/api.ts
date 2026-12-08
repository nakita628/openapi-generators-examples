import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiAgentSessions = os.getApiAgentSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAgentSessions = os.postApiAgentSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAgentSessionsId = os.getApiAgentSessionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAgentSessionsPresign = os.postApiAgentSessionsPresign.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAgentSessionsIdRawUrl = os.getApiAgentSessionsIdRawUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAnalyticsTotals = os.getApiAnalyticsTotals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAnalyticsHistorical = os.getApiAnalyticsHistorical.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAnalyticsPastDay = os.getApiAnalyticsPastDay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAnalyticsReferrers = os.getApiAnalyticsReferrers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAnalyticsTopContributors = os.getApiAnalyticsTopContributors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAnalyticsFollowerEngagement = os.getApiAnalyticsFollowerEngagement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAnalyticsDashboard = os.getApiAnalyticsDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAnalyticsHeatmap = os.getApiAnalyticsHeatmap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiArticles = os.getApiArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiArticles = os.postApiArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiArticlesSearch = os.getApiArticlesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiArticlesLatest = os.getApiArticlesLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiArticlesId = os.getApiArticlesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiArticlesId = os.putApiArticlesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiArticlesUsernameSlug = os.getApiArticlesUsernameSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiArticlesMe = os.getApiArticlesMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiArticlesMePublished = os.getApiArticlesMePublished.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiArticlesMeUnpublished = os.getApiArticlesMeUnpublished.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiArticlesMeAll = os.getApiArticlesMeAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiArticlesIdUnpublish = os.putApiArticlesIdUnpublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiArticlesSemanticSearch = os.getApiArticlesSemanticSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiArticlesPreview = os.postApiArticlesPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSegments = os.getApiSegments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSegments = os.postApiSegments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSegmentsId = os.getApiSegmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiSegmentsId = os.deleteApiSegmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSegmentsIdUsers = os.getApiSegmentsIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiSegmentsIdAddUsers = os.putApiSegmentsIdAddUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiSegmentsIdRemoveUsers = os.putApiSegmentsIdRemoveUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBadgeAchievements = os.getApiBadgeAchievements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBadgeAchievements = os.postApiBadgeAchievements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBadgeAchievementsId = os.getApiBadgeAchievementsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiBadgeAchievementsId = os.deleteApiBadgeAchievementsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBadges = os.getApiBadges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBadges = os.postApiBadges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBadgesId = os.getApiBadgesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiBadgesId = os.deleteApiBadgesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiBadgesId = os.patchApiBadgesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBillboardCampaigns = os.getApiBillboardCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBillboardCampaigns = os.postApiBillboardCampaigns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBillboardCampaignsId = os.getApiBillboardCampaignsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiBillboardCampaignsId = os.putApiBillboardCampaignsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBillboards = os.getApiBillboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBillboards = os.postApiBillboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBillboardsId = os.getApiBillboardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiBillboardsId = os.putApiBillboardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiBillboardsIdUnpublish = os.putApiBillboardsIdUnpublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiBillboardsPreview = os.postApiBillboardsPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiComments = os.getApiComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCommentsId = os.getApiCommentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCommentsPreview = os.postApiCommentsPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiConcepts = os.getApiConcepts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiConceptsId = os.getApiConceptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiConceptsId = os.patchApiConceptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiConceptsIdArticles = os.getApiConceptsIdArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAdminConcepts = os.getApiAdminConcepts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAdminConcepts = os.postApiAdminConcepts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAdminConceptsId = os.getApiAdminConceptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiAdminConceptsId = os.deleteApiAdminConceptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiAdminConceptsId = os.patchApiAdminConceptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAdminConceptsIdTriggerLookback =
  os.postApiAdminConceptsIdTriggerLookback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiConceptsSearch = os.getApiConceptsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiEvents = os.getApiEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiEvents = os.postApiEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiEventsId = os.getApiEventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiEventsId = os.deleteApiEventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiEventsId = os.patchApiEventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiEventsEventIdMemberships = os.getApiEventsEventIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiEventsEventIdMemberships = os.postApiEventsEventIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiEventsEventIdMembershipsId = os.deleteApiEventsEventIdMembershipsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiEventsEventIdMembershipsId = os.patchApiEventsEventIdMembershipsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiFeedbackMessagesId = os.patchApiFeedbackMessagesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFollowsTags = os.getApiFollowsTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFollowersUsers = os.getApiFollowersUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFollows = os.postApiFollows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHealthChecksApp = os.getApiHealthChecksApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHealthChecksDatabase = os.getApiHealthChecksDatabase.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiHealthChecksCache = os.getApiHealthChecksCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiImages = os.postApiImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiImagesGenerate = os.postApiImagesGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiInstance = os.getApiInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1OpenapiJson = os.getApiV1OpenapiJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOrganizationsOrganizationIdArticleAnalytics =
  os.getApiOrganizationsOrganizationIdArticleAnalytics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOrganizationsOrganizationIdArticleReactions =
  os.getApiOrganizationsOrganizationIdArticleReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOrganizationsUsername = os.getApiOrganizationsUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOrganizationsOrganizationIdOrUsernameUsers =
  os.getApiOrganizationsOrganizationIdOrUsernameUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOrganizationsOrganizationIdOrUsernameListings =
  os.getApiOrganizationsOrganizationIdOrUsernameListings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOrganizationsOrganizationIdOrUsernameArticles =
  os.getApiOrganizationsOrganizationIdOrUsernameArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOrganizations = os.getApiOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOrganizations = os.postApiOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOrganizationsId = os.getApiOrganizationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiOrganizationsId = os.putApiOrganizationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiOrganizationsId = os.deleteApiOrganizationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPages = os.getApiPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPages = os.postApiPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPagesId = os.getApiPagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiPagesId = os.putApiPagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiPagesId = os.deleteApiPagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPagesPreview = os.postApiPagesPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPodcastEpisodes = os.getApiPodcastEpisodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiProfileImagesUsername = os.getApiProfileImagesUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiReactionsToggle = os.postApiReactionsToggle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReactions = os.postApiReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReadinglist = os.getApiReadinglist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRecommendedArticlesLists = os.getApiRecommendedArticlesLists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiRecommendedArticlesLists = os.postApiRecommendedArticlesLists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRecommendedArticlesListsId = os.getApiRecommendedArticlesListsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiRecommendedArticlesListsId = os.patchApiRecommendedArticlesListsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRelatedArticles = os.getApiRelatedArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAdminRequestRedirects = os.getApiAdminRequestRedirects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminRequestRedirects = os.postApiAdminRequestRedirects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAdminRequestRedirectsId = os.getApiAdminRequestRedirectsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiAdminRequestRedirectsId = os.deleteApiAdminRequestRedirectsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiAdminRequestRedirectsId = os.patchApiAdminRequestRedirectsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSubforems = os.getApiSubforems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSurveys = os.getApiSurveys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSurveys = os.postApiSurveys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSurveysIdOrSlug = os.getApiSurveysIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiSurveysIdOrSlug = os.deleteApiSurveysIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiSurveysIdOrSlug = os.patchApiSurveysIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSurveysIdOrSlugPollVotes = os.getApiSurveysIdOrSlugPollVotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSurveysIdOrSlugPollTextResponses =
  os.getApiSurveysIdOrSlugPollTextResponses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTags = os.getApiTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiTags = os.postApiTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTagsSupported = os.getApiTagsSupported.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiTagsId = os.putApiTagsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiTagsIdModerators = os.postApiTagsIdModerators.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiTagsIdModerators = os.deleteApiTagsIdModerators.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiTrends = os.getApiTrends.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTrendsIdOrSlug = os.getApiTrendsIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTrendsTrendIdOrSlugArticles = os.getApiTrendsTrendIdOrSlugArticles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiUsersIdSuspend = os.putApiUsersIdSuspend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiUsersIdLimited = os.putApiUsersIdLimited.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUsersIdLimited = os.deleteApiUsersIdLimited.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiUsersIdSpam = os.putApiUsersIdSpam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUsersIdSpam = os.deleteApiUsersIdSpam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiUsersIdTrusted = os.putApiUsersIdTrusted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUsersIdTrusted = os.deleteApiUsersIdTrusted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiUsersIdBaseSubscriber = os.putApiUsersIdBaseSubscriber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiUsersIdBaseSubscriber = os.deleteApiUsersIdBaseSubscriber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsersMe = os.getApiUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersId = os.getApiUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsersSearch = os.getApiUsersSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiUsersIdUnpublish = os.putApiUsersIdUnpublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAdminUsers = os.getApiAdminUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAdminUsers = os.postApiAdminUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAdminUsersId = os.getApiAdminUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiAdminUsersId = os.patchApiAdminUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiAdminUsersIdEmail = os.putApiAdminUsersIdEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiAdminUsersIdStatus = os.putApiAdminUsersIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiAdminUsersIdNotificationSettings =
  os.putApiAdminUsersIdNotificationSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAdminUsersIdMerge = os.postApiAdminUsersIdMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAdminUsersUserIdNotes = os.getApiAdminUsersUserIdNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminUsersUserIdNotes = os.postApiAdminUsersUserIdNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiAdminUsersUserIdIdentities = os.getApiAdminUsersUserIdIdentities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiAdminUsersUserIdIdentities = os.postApiAdminUsersUserIdIdentities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiAdminUsersUserIdIdentitiesId =
  os.deleteApiAdminUsersUserIdIdentitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAdminUsersIdentitiesBulk = os.postApiAdminUsersIdentitiesBulk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiVideos = os.getApiVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
