import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AcceptChatMessageRequestResponseSchema,
  ActivityStreamResponseSchema,
  AddChatGroupAdminsActionSignaturesSchema,
  AddChatGroupAdminsResponseSchema,
  AddChatGroupMembersActionSignaturesSchema,
  AddChatGroupMembersConversationParticipantKeysSchema,
  AddChatGroupMembersResponseSchema,
  AddChatModeratorRequestSchema,
  AddChatModeratorResponseSchema,
  AddConversationKeysActionSignaturesSchema,
  AddConversationKeysConversationParticipantKeysSchema,
  AddConversationKeysResponseSchema,
  AddListsMemberResponseSchema,
  AddMediaToLibraryRequestSchema,
  AddMediaToLibraryResponseSchema,
  AddPostToAmplifyProgramsRequestSchema,
  AddPostToAmplifyProgramsResponseSchema,
  AddUserPublicKeyPublicKeySchema,
  AddUserPublicKeyResponseSchema,
  AnalyticsIdSchema,
  AppendMediaUploadResponseSchema,
  ApproveChatGroupAdminRequestActionSignaturesSchema,
  ApproveChatGroupAdminRequestResponseSchema,
  ArchiveChatConversationActionSignaturesSchema,
  ArchiveChatConversationResponseSchema,
  ArticleCreateDraftRequestSchema,
  ArticleCreateDraftResponseSchema,
  ArticlePublishResponseSchema,
  BlockUsersDmsResponseSchema,
  CancelScheduledCallResponseSchema,
  ChatMediaUploadAppendResponseSchema,
  ChatMediaUploadFinalizeResponseSchema,
  ChatMediaUploadInitializeRequestSchema,
  ChatMediaUploadInitializeResponseSchema,
  CommunityIdSchema,
  CreateAccountActivitySubscriptionResponseSchema,
  CreateActivitySubscriptionRequestSchema,
  CreateActivitySubscriptionResponseSchema,
  CreateBotRequestSchema,
  CreateBotResponseSchema,
  CreateBroadcastRequestSchema,
  CreateBroadcastResponseSchema,
  CreateCallRequestSchema,
  CreateCallResponseSchema,
  CreateChatConversationRequestSchema,
  CreateChatConversationResponseSchema,
  CreateChatGroupAdminRequestActionSignaturesSchema,
  CreateChatGroupAdminRequestResponseSchema,
  CreateChatGroupJoinRequestActionSignaturesSchema,
  CreateChatGroupJoinRequestResponseSchema,
  CreateCommunityNotesRequestSchema,
  CreateCommunityNotesResponseSchema,
  CreateComplianceJobsResponseSchema,
  CreateDirectMessagesByConversationIdAttachmentsSchema,
  CreateDirectMessagesByConversationIdResponseSchema,
  CreateDirectMessagesByParticipantIdAttachmentsSchema,
  CreateDirectMessagesByParticipantIdResponseSchema,
  CreateDirectMessagesConversationRequestSchema,
  CreateDirectMessagesConversationResponseSchema,
  CreateListsRequestSchema,
  CreateListsResponseSchema,
  CreateMediaMetadataRequestSchema,
  CreateMediaMetadataResponseSchema,
  CreateMediaSubtitlesRequestSchema,
  CreateMediaSubtitlesResponseSchema,
  CreatePostDraftRequestSchema,
  CreatePostDraftResponseSchema,
  CreatePostsRequestSchema,
  CreatePostsResponseSchema,
  CreateScheduledBroadcastRequestSchema,
  CreateScheduledBroadcastResponseSchema,
  CreateSourceRequestSchema,
  CreateSourceResponseSchema,
  CreateUserBroadcastResponseSchema,
  CreateUserSourceResponseSchema,
  CreateUsersBookmarkFolderResponseSchema,
  CreateUsersBookmarkResponseSchema,
  CreateWebhookReplayJobRequestSchema,
  CreateWebhookReplayJobResponseSchema,
  CreateWebhooksRequestSchema,
  CreateWebhooksResponseSchema,
  CreateWebhooksStreamLinkResponseSchema,
  DeleteAccountActivitySubscriptionResponseSchema,
  DeleteActivitySubscriptionResponseSchema,
  DeleteActivitySubscriptionsByIdsResponseSchema,
  DeleteAllConnectionsResponseSchema,
  DeleteBotResponseSchema,
  DeleteBroadcastChatMessageResponseSchema,
  DeleteBroadcastResponseSchema,
  DeleteChatConversationActionSignaturesSchema,
  DeleteChatConversationLegacyActionSignaturesSchema,
  DeleteChatConversationLegacyResponseSchema,
  DeleteChatConversationMessageTtlActionSignaturesSchema,
  DeleteChatConversationMessageTtlResponseSchema,
  DeleteChatConversationResponseSchema,
  DeleteChatMessagesActionSignaturesSchema,
  DeleteChatMessagesResponseSchema,
  DeleteCommunityNotesResponseSchema,
  DeleteComplianceJobsByIdResponseSchema,
  DeleteConnectionsByEndpointResponseSchema,
  DeleteConnectionsByUuidsRequestSchema,
  DeleteConnectionsByUuidsResponseSchema,
  DeleteDirectMessagesEventsResponseSchema,
  DeleteListsResponseSchema,
  DeleteMediaSubtitlesRequestSchema,
  DeleteMediaSubtitlesResponseSchema,
  DeletePostDraftResponseSchema,
  DeletePostsResponseSchema,
  DeleteScheduledBroadcastResponseSchema,
  DeleteSourceResponseSchema,
  DeleteUserBroadcastResponseSchema,
  DeleteUserSourceResponseSchema,
  DeleteUsersBookmarkResponseSchema,
  DeleteWebhooksResponseSchema,
  DeleteWebhooksStreamLinkResponseSchema,
  DisableChatGroupInviteActionSignaturesSchema,
  DisableChatGroupInviteResponseSchema,
  EnableChatGroupInviteActionSignaturesSchema,
  EnableChatGroupInviteResponseSchema,
  EnsureAccountRequestSchema,
  EnsureAccountResponseSchema,
  EvaluateCommunityNotesRequestSchema,
  EvaluateCommunityNotesResponseSchema,
  FinalizeMediaUploadResponseSchema,
  FollowListResponseSchema,
  FollowUserResponseSchema,
  GetAccountActivitySubscriptionCountResponseSchema,
  GetAccountActivitySubscriptionsResponseSchema,
  GetActivitySubscriptionsResponseSchema,
  GetAmplifyProgramPostsResponseSchema,
  GetAmplifyProgramResponseSchema,
  GetAmplifyProgramsResponseSchema,
  GetBotsResponseSchema,
  GetBroadcastChatResponseSchema,
  GetBroadcastResponseSchema,
  GetCallResponseSchema,
  GetChatConversationEventsResponseSchema,
  GetChatConversationPinnedMessagesResponseSchema,
  GetChatConversationResponseSchema,
  GetChatConversationsResponseSchema,
  GetChatGroupAdminRequestsResponseSchema,
  GetChatGroupInviteResponseSchema,
  GetChatMessageRequestResponseSchema,
  GetChatMessageRequestsResponseSchema,
  GetChatModeratorsResponseSchema,
  GetChatMutedUsersResponseSchema,
  GetChatSettingsResponseSchema,
  GetCommunitiesByIdResponseSchema,
  GetComplianceJobsByIdResponseSchema,
  GetComplianceJobsResponseSchema,
  GetConnectionHistoryResponseSchema,
  GetDeveloperAccountResponseSchema,
  GetDirectMessagesEventsByConversationIdResponseSchema,
  GetDirectMessagesEventsByIdResponseSchema,
  GetDirectMessagesEventsByParticipantIdResponseSchema,
  GetDirectMessagesEventsResponseSchema,
  GetListsByIdResponseSchema,
  GetListsFollowersResponseSchema,
  GetListsMembersResponseSchema,
  GetListsPostsResponseSchema,
  GetMediaAnalyticsResponseSchema,
  GetMediaByMediaKeyResponseSchema,
  GetMediaByMediaKeysResponseSchema,
  GetMediaLibraryCategoriesResponseSchema,
  GetMediaUploadStatusResponseSchema,
  GetNewsResponseSchema,
  GetPostDraftsResponseSchema,
  GetPostsAnalyticsResponseSchema,
  GetPostsByIdResponseSchema,
  GetPostsByIdsResponseSchema,
  GetPostsCountsAllResponseSchema,
  GetPostsCountsRecentResponseSchema,
  GetPostsLikingUsersResponseSchema,
  GetPostsQuotedPostsResponseSchema,
  GetPostsRepostedByResponseSchema,
  GetPostsRepostsResponseSchema,
  GetRegionResponseSchema,
  GetRuleCountsResponseSchema,
  GetRulesResponseSchema,
  GetScheduledBroadcastResponseSchema,
  GetScheduledCallResponseSchema,
  GetSourceResponseSchema,
  GetSourceStreamKeyResponseSchema,
  GetSpacesBuyersResponseSchema,
  GetSpacesByCreatorIdsResponseSchema,
  GetSpacesByIdResponseSchema,
  GetSpacesByIdsResponseSchema,
  GetSpacesPostsResponseSchema,
  GetTrendsByWoeidResponseSchema,
  GetTrendsLocationsResponseSchema,
  GetTrendsPersonalizedTrendsResponseSchema,
  GetUsageCreditsResponseSchema,
  GetUsageResponseSchema,
  GetUserBroadcastResponseSchema,
  GetUserSourceResponseSchema,
  GetUsersAffiliatesResponseSchema,
  GetUsersBlockingResponseSchema,
  GetUsersBookmarkFoldersResponseSchema,
  GetUsersBookmarksByFolderIdResponseSchema,
  GetUsersBookmarksResponseSchema,
  GetUsersByIdResponseSchema,
  GetUsersByIdsResponseSchema,
  GetUsersByUsernameResponseSchema,
  GetUsersByUsernamesResponseSchema,
  GetUsersFollowedListsResponseSchema,
  GetUsersFollowersResponseSchema,
  GetUsersFollowingResponseSchema,
  GetUsersLikedPostsResponseSchema,
  GetUsersListMembershipsResponseSchema,
  GetUsersMeFollowersResponseSchema,
  GetUsersMeFollowingResponseSchema,
  GetUsersMeResponseSchema,
  GetUsersMentionsResponseSchema,
  GetUsersMutingResponseSchema,
  GetUsersOwnedListsResponseSchema,
  GetUsersPinnedListsResponseSchema,
  GetUsersPostsResponseSchema,
  GetUsersPublicKeyResponseSchema,
  GetUsersPublicKeysResponseSchema,
  GetUsersRepostsOfMeResponseSchema,
  GetUsersTimelineResponseSchema,
  GetWebhooksResponseSchema,
  GetWebhooksStreamLinksResponseSchema,
  GoLiveScheduledBroadcastResponseSchema,
  HidePostsReplyResponseSchema,
  InitializeChatGroupResponseSchema,
  InitializeMediaUploadRequestSchema,
  InitializeMediaUploadResponseSchema,
  JoinCallMediaSchema,
  JoinCallResponseSchema,
  LeaveCallResponseSchema,
  LikePostResponseSchema,
  ListBroadcastsResponseSchema,
  ListIdSchema,
  ListLiveCategoriesResponseSchema,
  ListScheduledBroadcastsResponseSchema,
  ListScheduledCallsResponseSchema,
  ListSourcesResponseSchema,
  ListUserBroadcastsResponseSchema,
  ListUserSourcesResponseSchema,
  MarkChatConversationReadActionSignaturesSchema,
  MarkChatConversationReadResponseSchema,
  MarkChatConversationUnreadResponseSchema,
  MediaIdSchema,
  MediaUploadRequestSchema,
  MediaUploadResponseSchema,
  MuteBroadcastChatUserResponseSchema,
  MuteChatConversationActionSignaturesSchema,
  MuteChatConversationResponseSchema,
  MuteChatUserRequestSchema,
  MuteChatUserResponseSchema,
  MuteUserResponseSchema,
  NoteIdSchema,
  PinListResponseSchema,
  PostIdSchema,
  PublicKeyIdSchema,
  RejectChatGroupAdminRequestActionSignaturesSchema,
  RejectChatGroupAdminRequestResponseSchema,
  RejectChatGroupJoinRequestsActionSignaturesSchema,
  RejectChatGroupJoinRequestsResponseSchema,
  RemoveChatGroupAdminsActionSignaturesSchema,
  RemoveChatGroupAdminsResponseSchema,
  RemoveChatGroupMembersActionSignaturesSchema,
  RemoveChatGroupMembersGroupKeyRotationDataSchema,
  RemoveChatGroupMembersResponseSchema,
  RemoveChatModeratorResponseSchema,
  RemoveListsMemberByUserIdResponseSchema,
  RemoveMediaFromLibraryResponseSchema,
  RepostPostResponseSchema,
  RespondToScheduledCallResponseSchema,
  RevokeBotTokenResponseSchema,
  RotateBotTokenResponseSchema,
  ScheduleCallRequestSchema,
  ScheduleCallResponseSchema,
  SearchCommunitiesResponseSchema,
  SearchCommunityNotesWrittenResponseSchema,
  SearchEligiblePostsResponseSchema,
  SearchNewsResponseSchema,
  SearchPostsAllResponseSchema,
  SearchPostsRecentResponseSchema,
  SearchSpacesResponseSchema,
  SearchUsersResponseSchema,
  SendBroadcastChatResponseSchema,
  SendChatMessageContentSchema,
  SendChatMessageResponseSchema,
  SendChatTypingIndicatorResponseSchema,
  StreamLabelsComplianceResponseSchema,
  StreamLikesComplianceResponseSchema,
  StreamLikesFirehoseResponseSchema,
  StreamLikesSample10ResponseSchema,
  StreamPostsComplianceResponseSchema,
  StreamPostsFirehoseEnResponseSchema,
  StreamPostsFirehoseJaResponseSchema,
  StreamPostsFirehoseKoResponseSchema,
  StreamPostsFirehosePtResponseSchema,
  StreamPostsFirehoseResponseSchema,
  StreamPostsResponseSchema,
  StreamPostsSample10ResponseSchema,
  StreamPostsSampleResponseSchema,
  StreamUsersComplianceResponseSchema,
  UnarchiveChatConversationActionSignaturesSchema,
  UnarchiveChatConversationLegacyActionSignaturesSchema,
  UnarchiveChatConversationLegacyResponseSchema,
  UnarchiveChatConversationResponseSchema,
  UnblockUsersDmsResponseSchema,
  UnfollowListResponseSchema,
  UnfollowUserResponseSchema,
  UnlikePostResponseSchema,
  UnmuteBroadcastChatUserResponseSchema,
  UnmuteChatConversationActionSignaturesSchema,
  UnmuteChatConversationResponseSchema,
  UnmuteChatUserResponseSchema,
  UnmuteUserResponseSchema,
  UnpinListResponseSchema,
  UnrepostPostResponseSchema,
  UpdateActivitySubscriptionResponseSchema,
  UpdateBotResponseSchema,
  UpdateBroadcastResponseSchema,
  UpdateBroadcastStateResponseSchema,
  UpdateChatConversationMessageTtlActionSignaturesSchema,
  UpdateChatConversationMessageTtlResponseSchema,
  UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema,
  UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema,
  UpdateChatConversationScreenCaptureResponseSchema,
  UpdateChatGroupActionSignaturesSchema,
  UpdateChatGroupAdminSettingsActionSignaturesSchema,
  UpdateChatGroupAdminSettingsResponseSchema,
  UpdateChatGroupConversationParticipantKeysSchema,
  UpdateChatGroupResponseSchema,
  UpdateChatGroupRotatedPmkBundleSchema,
  UpdateChatSettingsRequestSchema,
  UpdateChatSettingsResponseSchema,
  UpdateListsResponseSchema,
  UpdateMediaInLibraryMonetizationSchema,
  UpdateMediaInLibraryResponseSchema,
  UpdateRulesAddSchema,
  UpdateRulesDeleteSchema,
  UpdateRulesResponseSchema,
  UpdateScheduledBroadcastResponseSchema,
  UpdateScheduledCallResponseSchema,
  UpdateSourceResponseSchema,
  UpdateUserBroadcastStateResponseSchema,
  UpdateUserSourceResponseSchema,
  UploadComplianceJobSubmissionResponseSchema,
  UserIdSchema,
  UsersIdBlockResponseSchema,
  UsersIdUnblockResponseSchema,
  ValidateAccountActivitySubscriptionResponseSchema,
  ValidateWebhooksResponseSchema,
  WebhookConfigIdSchema,
} from './components'

export const contract = {
  get2Account: oc
    .route({
      method: 'GET',
      path: '/2/account',
      tags: ['Account'],
      summary: 'Get Developer Account',
      description:
        "Returns the X Developer Platform account that is billed for the authenticated user's API access. A user with no such account gets a resource-not-found error entry.",
      successDescription: 'The request has succeeded.',
    })
    .output(GetDeveloperAccountResponseSchema),
  post2Account: oc
    .route({
      method: 'POST',
      path: '/2/account',
      tags: ['Account'],
      summary: 'Ensure Developer Account',
      description:
        'Creates an X Developer Platform account for the authenticated user if they do not already have one, and returns it. Idempotent: when the user already has an account it is returned unchanged with `created` false.',
      successDescription: 'The request has succeeded.',
    })
    .input(EnsureAccountRequestSchema)
    .output(EnsureAccountResponseSchema),
  get2AccountActivitySubscriptionsCount: oc
    .route({
      method: 'GET',
      path: '/2/account_activity/subscriptions/count',
      tags: ['Account Activity'],
      summary: 'Get Subscription Count',
      description: 'Retrieves a count of currently active Account Activity subscriptions.',
      successDescription: 'The request has succeeded.',
    })
    .output(GetAccountActivitySubscriptionCountResponseSchema),
  get2AccountActivityWebhooksWebhookIdSubscriptionsAll: oc
    .route({
      method: 'GET',
      path: '/2/account_activity/webhooks/{webhook_id}/subscriptions/all',
      tags: ['Account Activity'],
      summary: 'Validate Subscription',
      description: "Checks a user's Account Activity subscription for a given webhook.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ webhook_id: WebhookConfigIdSchema }))
    .output(ValidateAccountActivitySubscriptionResponseSchema),
  post2AccountActivityWebhooksWebhookIdSubscriptionsAll: oc
    .route({
      method: 'POST',
      path: '/2/account_activity/webhooks/{webhook_id}/subscriptions/all',
      tags: ['Account Activity'],
      summary: 'Create Subscription',
      description: 'Creates an Account Activity subscription for the user and the given webhook.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ webhook_id: WebhookConfigIdSchema }))
    .output(CreateAccountActivitySubscriptionResponseSchema),
  get2AccountActivityWebhooksWebhookIdSubscriptionsAllList: oc
    .route({
      method: 'GET',
      path: '/2/account_activity/webhooks/{webhook_id}/subscriptions/all/list',
      tags: ['Account Activity'],
      summary: 'Get Subscriptions',
      description: 'Retrieves a list of all active subscriptions for a given webhook.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ webhook_id: WebhookConfigIdSchema }))
    .output(GetAccountActivitySubscriptionsResponseSchema),
  delete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAll: oc
    .route({
      method: 'DELETE',
      path: '/2/account_activity/webhooks/{webhook_id}/subscriptions/{user_id}/all',
      tags: ['Account Activity'],
      summary: 'Delete Subscription',
      description: 'Deletes an Account Activity subscription for the given webhook and user ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema }))
    .output(DeleteAccountActivitySubscriptionResponseSchema),
  get2ActivityStream: oc
    .route({
      method: 'GET',
      path: '/2/activity/stream',
      tags: ['Stream'],
      summary: 'Activity Stream',
      description: 'Stream of X Activities',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(ActivityStreamResponseSchema),
  get2ActivitySubscriptions: oc
    .route({
      method: 'GET',
      path: '/2/activity/subscriptions',
      tags: ['Activity'],
      summary: 'Get X Activity Subscriptions',
      description:
        'Get a list of active subscriptions for XAA. Optional user_id narrows the list to subscriptions whose filter.user_id matches; with a user-context token it must identify the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '1000',
            ),
            v.metadata({ default: 1000 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(16))),
        user_id: v.optional(UserIdSchema),
      }),
    )
    .output(GetActivitySubscriptionsResponseSchema),
  post2ActivitySubscriptions: oc
    .route({
      method: 'POST',
      path: '/2/activity/subscriptions',
      tags: ['Activity'],
      summary: 'Create X Activity Subscription',
      description:
        'Creates a subscription for an X activity event. OAuth2 user-context tokens must hold the scope matching the requested event_type: dm.read for chat.* and dm.* events, like.read for like.* events, mute.read for mute.* events, block.read for block.* events, follows.read for subscriptions.* events, and tweet.read for all other event types. Mute and block subscriptions are actor-only: filter.user_id must identify the authenticated user and direction is not supported. subscriptions.* events require a user-context token and filter.user_id must identify the authenticated user. Optional filter.qualifiers further narrow supported chat, follow, unfollow, like, subscriptions, and trends events.',
      successDescription: 'The request has succeeded.',
    })
    .input(CreateActivitySubscriptionRequestSchema)
    .output(CreateActivitySubscriptionResponseSchema),
  delete2ActivitySubscriptions: oc
    .route({
      method: 'DELETE',
      path: '/2/activity/subscriptions',
      tags: ['Activity'],
      summary: 'Delete X Activity Subscriptions by IDs',
      description: 'Deletes multiple subscriptions for X activity events by their IDs',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
          v.minLength(1),
          v.maxLength(100),
        ),
      }),
    )
    .output(DeleteActivitySubscriptionsByIdsResponseSchema),
  put2ActivitySubscriptionsSubscriptionId: oc
    .route({
      method: 'PUT',
      path: '/2/activity/subscriptions/{subscription_id}',
      tags: ['Activity'],
      summary: 'Update X Activity Subscription',
      description: 'Updates a subscription for an X activity event',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        subscription_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        tag: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('Optional caller-defined tag.'),
          ),
        ),
        webhook_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
            v.description('Webhook to deliver the subscription events to.'),
          ),
        ),
      }),
    )
    .output(UpdateActivitySubscriptionResponseSchema),
  delete2ActivitySubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/2/activity/subscriptions/{subscription_id}',
      tags: ['Activity'],
      summary: 'Delete X Activity Subscription',
      description: 'Deletes a subscription for an X activity event',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ subscription_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(DeleteActivitySubscriptionResponseSchema),
  post2ArticlesDraft: oc
    .route({
      method: 'POST',
      path: '/2/articles/draft',
      tags: ['Articles'],
      summary: 'Create Draft Article',
      description: 'Creates a new Article draft that can later be published.',
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(ArticleCreateDraftRequestSchema)
    .output(ArticleCreateDraftResponseSchema),
  post2ArticlesArticleIdPublish: oc
    .route({
      method: 'POST',
      path: '/2/articles/{article_id}/publish',
      tags: ['Articles'],
      summary: 'Publish Article',
      description: 'Publishes a draft Article, making it publicly visible.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ article_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(ArticlePublishResponseSchema),
  get2Bots: oc
    .route({
      method: 'GET',
      path: '/2/bots',
      tags: ['Bots'],
      summary: 'Get Bots',
      description:
        "Retrieves the bot accounts in the calling app's project. meta.max_bots is the most bots the project can have.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetBotsResponseSchema),
  post2Bots: oc
    .route({
      method: 'POST',
      path: '/2/bots',
      tags: ['Bots'],
      summary: 'Create a Bot',
      description:
        "Creates a bot account in the calling app's project and returns its bearer token. Idempotent on handle: repeating the request for a handle that already names one of the project's bots returns that bot with a freshly minted token, revoking the previous one — safe to retry when a response was lost, since the replaced token was never seen. With an OAuth 2.0 user token, the user must be an admin of the project's developer account. On API Connect, where the request bills the user's own account, the bot is created in the user's project instead; its token is still minted for the calling app.",
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(CreateBotRequestSchema)
    .output(CreateBotResponseSchema),
  put2BotsId: oc
    .route({
      method: 'PUT',
      path: '/2/bots/{id}',
      tags: ['Bots'],
      summary: 'Update Bot',
      description: "Updates a bot's handle, display name, or who may send it Direct Messages.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        display_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('New display name.'),
          ),
        ),
        dm_permission: v.optional(
          v.pipe(
            v.picklist(['everyone', 'premium', 'no_one']),
            v.description(
              "Who may send the bot Direct Messages: everyone, or premium for verified senders only. Premium isn't meant for org-only bots, since everyone in an org-only bot's developer account should be able to message it, verified or not; requesting premium for one may be refused with a 400. The no_one value is deprecated and kept only so bots that already use it can keep it; choosing it for any other bot may be refused with a 400.",
            ),
          ),
        ),
        handle: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[A-Za-z0-9_]{5,15}$/),
              v.minCodePoints(5),
              v.maxCodePoints(15),
            ),
            v.description(
              'New handle (X screen name): 5-15 characters, letters, numbers, or underscores.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateBotResponseSchema),
  delete2BotsId: oc
    .route({
      method: 'DELETE',
      path: '/2/bots/{id}',
      tags: ['Bots'],
      summary: 'Delete Bot',
      description:
        "Deletes a bot account from the calling app's project. With an OAuth 2.0 user token, the user must be an admin of the project's developer account. On API Connect, where the request bills the user's own account, the bot is deleted from the user's project instead.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(DeleteBotResponseSchema),
  post2BotsIdToken: oc
    .route({
      method: 'POST',
      path: '/2/bots/{id}/token',
      tags: ['Bots'],
      summary: 'Rotate Bot Token',
      description:
        'Mints a new bearer token for a bot and invalidates every token previously issued for it. The new token is returned only once.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Scopes for the new bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).',
            ),
          ),
        ),
      }),
    )
    .output(RotateBotTokenResponseSchema),
  delete2BotsIdToken: oc
    .route({
      method: 'DELETE',
      path: '/2/bots/{id}/token',
      tags: ['Bots'],
      summary: 'Revoke Bot Token',
      description:
        "Revokes a bot's bearer token. The bot account is kept, and rotating its token mints a new one.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(RevokeBotTokenResponseSchema),
  get2Broadcasts: oc
    .route({
      method: 'GET',
      path: '/2/broadcasts',
      tags: ['Broadcasts'],
      summary: 'List Broadcasts',
      description:
        "Returns the authenticated user's live-video broadcasts, or selected owned broadcasts when ids are provided.\n\nAt most one of `ids`, `max_results` may be provided. At most one of `ids`, `pagination_token` may be provided.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/))),
            v.minLength(1),
            v.maxLength(100),
          ),
        ),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        'broadcast.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'available_for_replay',
                  'broadcast_id',
                  'chat_option',
                  'created_at_ms',
                  'end_ms',
                  'height',
                  'id',
                  'image_url',
                  'image_url_medium',
                  'image_url_small',
                  'is_high_latency',
                  'language',
                  'live_category_id',
                  'media_key',
                  'scheduled_end_ms',
                  'scheduled_start_ms',
                  'share_url',
                  'source_id',
                  'start_ms',
                  'state',
                  'title',
                  'total_watched',
                  'total_watching',
                  'tweet_id',
                  'twitter_user_id',
                  'updated_at_ms',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Broadcast object.'),
          ),
        ),
      }),
    )
    .output(ListBroadcastsResponseSchema),
  post2Broadcasts: oc
    .route({
      method: 'POST',
      path: '/2/broadcasts',
      tags: ['Broadcasts'],
      summary: 'Go Live on a Source',
      description:
        "Takes one or more of the authenticated user's sources live and returns 201 with the new broadcast. Several sources (`source_id` plus `additional_source_ids`, one per video format) go live together as one broadcast; they must all be RTMP sources in one region, and when one of them is already live its broadcast is returned only if it holds every listed source. The broadcast goes live immediately (state `RUNNING`), even before the encoder sends video, and is ended (`TIMED_OUT`) if no video arrives within 5 minutes. It is announced in a Post unless `should_not_tweet` is true. When the source already has a live broadcast, returns 200 with that broadcast unchanged and ignores the request's `title`, `locale`, `chat_option` and `should_not_tweet`. A missing `tweet_id` means the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created; read it later with GET /2/broadcasts/:id. A 409 `conflict` means the source can't go live right now: either it can't take video before the encoder connects (external HLS sources, or regions where this isn't available), so retry once video is flowing, or another broadcast is live on it, so END that broadcast first. The `detail` says which, and names the live broadcast when known.",
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(CreateBroadcastRequestSchema)
    .output(CreateBroadcastResponseSchema),
  get2BroadcastsCategories: oc
    .route({
      method: 'GET',
      path: '/2/broadcasts/categories',
      tags: ['Broadcasts'],
      summary: 'List Live Categories',
      description:
        "Returns the live categories a host can pick when going live, in display order. Pass a category's `id` as `live_category_id` on POST /2/broadcasts. Ids are permanent; names can change, so store the id and show the current name. The whole list is returned in one response, without paging.",
      successDescription: 'The request has succeeded.',
    })
    .output(ListLiveCategoriesResponseSchema),
  get2BroadcastsChatModerators: oc
    .route({
      method: 'GET',
      path: '/2/broadcasts/chat/moderators',
      tags: ['Broadcasts'],
      summary: 'Get Chat Moderators',
      description:
        "Returns the authenticated broadcaster's persistent moderators as User resources. The list applies to all of their current and future broadcast chats.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetChatModeratorsResponseSchema),
  post2BroadcastsChatModerators: oc
    .route({
      method: 'POST',
      path: '/2/broadcasts/chat/moderators',
      tags: ['Broadcasts'],
      summary: 'Add a Chat Moderator',
      description:
        "Adds a moderator to the authenticated broadcaster's persistent list and returns the updated moderator user IDs. The list applies to all current and future broadcast chats.",
      successDescription: 'The request has succeeded.',
    })
    .input(AddChatModeratorRequestSchema)
    .output(AddChatModeratorResponseSchema),
  delete2BroadcastsChatModeratorsUserId: oc
    .route({
      method: 'DELETE',
      path: '/2/broadcasts/chat/moderators/{user_id}',
      tags: ['Broadcasts'],
      summary: 'Remove a Chat Moderator',
      description:
        "Removes a moderator from the authenticated broadcaster's persistent list and returns the updated moderator user IDs.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ user_id: v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)) }))
    .output(RemoveChatModeratorResponseSchema),
  get2BroadcastsChatMutes: oc
    .route({
      method: 'GET',
      path: '/2/broadcasts/chat/mutes',
      tags: ['Broadcasts'],
      summary: 'Get Muted Chat Users',
      description:
        "Returns the users muted in the authenticated broadcaster's chat, with the expiry time of timed mutes. Mutes apply to all of their broadcasts. Expired timed mutes are omitted. Use `expansions=user_id` to include the muted users.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        'broadcast_chat_mute.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('end_at_ms')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a BroadcastChatMute object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('user_id')),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(GetChatMutedUsersResponseSchema),
  post2BroadcastsChatMutes: oc
    .route({
      method: 'POST',
      path: '/2/broadcasts/chat/mutes',
      tags: ['Broadcasts'],
      summary: 'Mute or Time Out a User in Chat',
      description:
        "Prevents a user from posting messages in all of a broadcaster's chats. Without `broadcast_id`, the user is muted in the authenticated user's own chats. Moderators pass `broadcast_id` to mute the user in that broadcast host's chats. When `end_at_ms` is provided, the mute expires at that time.",
      successDescription: 'The request has succeeded.',
    })
    .input(MuteChatUserRequestSchema)
    .output(MuteChatUserResponseSchema),
  delete2BroadcastsChatMutesUserId: oc
    .route({
      method: 'DELETE',
      path: '/2/broadcasts/chat/mutes/{user_id}',
      tags: ['Broadcasts'],
      summary: 'Unmute a User in Chat',
      description:
        "Allows a muted user to post messages in a broadcaster's chats again. Without `broadcast_id`, the user is unmuted in the authenticated user's own chats. Moderators pass `broadcast_id` to unmute the user in that broadcast host's chats.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
        broadcast_id: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/))),
      }),
    )
    .output(UnmuteChatUserResponseSchema),
  get2BroadcastsScheduled: oc
    .route({
      method: 'GET',
      path: '/2/broadcasts/scheduled',
      tags: ['Broadcasts'],
      summary: 'List Scheduled Broadcasts',
      description: 'Returns scheduled broadcasts owned by the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        oldest_start_time: v.optional(v.string()),
        newest_start_time: v.optional(v.string()),
        pagination_token: v.optional(v.string()),
      }),
    )
    .output(ListScheduledBroadcastsResponseSchema),
  post2BroadcastsScheduled: oc
    .route({
      method: 'POST',
      path: '/2/broadcasts/scheduled',
      tags: ['Broadcasts'],
      summary: 'Create a Scheduled Broadcast',
      description:
        "Schedules a broadcast for the authenticated user on one of their sources: `source_id` is required. Passing a stream key as `source_id` is deprecated and stops working when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027; pass the source's `id` from GET /2/sources instead.",
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(CreateScheduledBroadcastRequestSchema)
    .output(CreateScheduledBroadcastResponseSchema),
  get2BroadcastsScheduledId: oc
    .route({
      method: 'GET',
      path: '/2/broadcasts/scheduled/{id}',
      tags: ['Broadcasts'],
      summary: 'Get a Scheduled Broadcast',
      description: 'Returns a single scheduled broadcast by its alphanumeric broadcast id.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)) }))
    .output(GetScheduledBroadcastResponseSchema),
  put2BroadcastsScheduledId: oc
    .route({
      method: 'PUT',
      path: '/2/broadcasts/scheduled/{id}',
      tags: ['Broadcasts'],
      summary: 'Update a Scheduled Broadcast',
      description:
        "Updates a scheduled broadcast. Path `:id` is the broadcast id; the body must include `scheduled_broadcast_id`. Re-send every field that should be kept. Passing a stream key as `source_id` is deprecated and stops working when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027; pass the source's `id` from GET /2/sources instead.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        available_for_replay: v.optional(v.pipe(v.boolean(), v.description('Enable replay.'))),
        chat_option: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
            v.description(
              "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Description.'))),
        is_locked: v.optional(v.pipe(v.boolean(), v.description('Lock the broadcast.'))),
        locale: v.optional(v.pipe(v.string(), v.description('Locale.'))),
        manual_publish: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, do not auto-publish at start; call POST .../live when ready.'),
          ),
        ),
        roll_forward: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Deprecated: recurring schedules are being retired and `true` will be rejected.',
            ),
          ),
        ),
        scheduled_broadcast_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
          v.description('Numeric scheduler id from create/list/get.'),
        ),
        scheduled_end_ms: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
          v.description('End time, ms since Unix epoch (decimal string).'),
        ),
        scheduled_start_ms: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
          v.description('Start time, ms since Unix epoch (decimal string).'),
        ),
        source_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
            ),
          ),
        ),
        thumbnail_media_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
            v.description('Pre-live slate media id (numeric string).'),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title / status text.'))),
      }),
    )
    .output(UpdateScheduledBroadcastResponseSchema),
  delete2BroadcastsScheduledId: oc
    .route({
      method: 'DELETE',
      path: '/2/broadcasts/scheduled/{id}',
      tags: ['Broadcasts'],
      summary: 'Delete a Scheduled Broadcast',
      description: 'Deletes a scheduled broadcast by its alphanumeric broadcast id.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        roll_forward: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DeleteScheduledBroadcastResponseSchema),
  post2BroadcastsScheduledIdLive: oc
    .route({
      method: 'POST',
      path: '/2/broadcasts/scheduled/{id}/live',
      tags: ['Broadcasts'],
      summary: 'Go Live on a Scheduled Broadcast',
      description:
        'Publishes a schedule that was created or updated with `manual_publish: true`. Without that flag the coordinator auto-publishes at start and this call is rejected.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)) }))
    .output(GoLiveScheduledBroadcastResponseSchema),
  get2BroadcastsId: oc
    .route({
      method: 'GET',
      path: '/2/broadcasts/{id}',
      tags: ['Broadcasts'],
      summary: 'Get a Broadcast',
      description: 'Returns a broadcast owned by the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        'broadcast.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'available_for_replay',
                  'broadcast_id',
                  'chat_option',
                  'created_at_ms',
                  'end_ms',
                  'height',
                  'id',
                  'image_url',
                  'image_url_medium',
                  'image_url_small',
                  'is_high_latency',
                  'language',
                  'live_category_id',
                  'media_key',
                  'scheduled_end_ms',
                  'scheduled_start_ms',
                  'share_url',
                  'source_id',
                  'start_ms',
                  'state',
                  'title',
                  'total_watched',
                  'total_watching',
                  'tweet_id',
                  'twitter_user_id',
                  'updated_at_ms',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Broadcast object.'),
          ),
        ),
      }),
    )
    .output(GetBroadcastResponseSchema),
  put2BroadcastsId: oc
    .route({
      method: 'PUT',
      path: '/2/broadcasts/{id}',
      tags: ['Broadcasts'],
      summary: 'Update a Broadcast',
      description:
        "Changes the title, chat option or live category of one of the authenticated user's broadcasts and returns the broadcast. Send at least one of `title`, `chat_option` and `live_category_id`; fields left out keep their values. A broadcast can be updated before it starts, while it is live and after it has ended. A 409 `conflict` means the broadcast can't be edited, for example because it was deleted or moderated.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        chat_option: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(6)),
            v.description(
              "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
            ),
          ),
        ),
        live_category_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description(
              "New live category, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. An empty string removes the broadcast's category.",
            ),
          ),
        ),
        title: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('New broadcast title.')),
        ),
      }),
    )
    .output(UpdateBroadcastResponseSchema),
  delete2BroadcastsId: oc
    .route({
      method: 'DELETE',
      path: '/2/broadcasts/{id}',
      tags: ['Broadcasts'],
      summary: 'Delete a Broadcast',
      description:
        "Deletes one of the authenticated user's broadcasts, scheduled or ended, including its replay. A running broadcast must be ended first.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)) }))
    .output(DeleteBroadcastResponseSchema),
  get2BroadcastsIdChat: oc
    .route({
      method: 'GET',
      path: '/2/broadcasts/{id}/chat',
      tags: ['Broadcasts'],
      summary: 'Get Broadcast Chat History',
      description:
        'Returns newest-first chat messages for a broadcast owned by the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(200),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'broadcast_chat_message.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'author_name',
                  'author_username',
                  'broadcast_id',
                  'created_at_ms',
                  'id',
                  'relay_source',
                  'relay_user',
                  'reply_to',
                  'text',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a BroadcastChatMessage object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('author_id')),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(GetBroadcastChatResponseSchema),
  post2BroadcastsIdChat: oc
    .route({
      method: 'POST',
      path: '/2/broadcasts/{id}/chat',
      tags: ['Broadcasts'],
      summary: 'Send a Chat Message to a Live Broadcast',
      description:
        'Posts a chat message to a running broadcast, attributed to the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        relay_source: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description(
              "The platform this message was relayed from, shown as that platform's icon next to the message: `youtube`, `twitch`, `kick`, `facebook`, `rumble`, `tiktok` or `instagram`. Only apps approved for chat relay may set it.",
            ),
          ),
        ),
        relay_user: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description(
              "The name of the person who wrote this message on the platform it was relayed from, shown next to that platform's icon. Display text only, not an X account. Requires `relay_source`. Links are not allowed.",
            ),
          ),
        ),
        reply_to: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
            v.description('Message id to reply to, returned as timestamp when sent.'),
          ),
        ),
        text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
          v.description('The chat message text.'),
        ),
      }),
    )
    .output(SendBroadcastChatResponseSchema),
  post2BroadcastsIdChatMutes: oc
    .route({
      method: 'POST',
      path: '/2/broadcasts/{id}/chat/mutes',
      tags: ['Broadcasts'],
      summary: 'Mute or Time Out a User in a Broadcast Chat',
      description:
        'Prevents a user from posting further messages in a running broadcast chat. When `end_at_ms` is provided, the mute expires at that time. The authenticated user must be the broadcast host or a moderator.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        end_at_ms: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
            v.description(
              'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
            ),
          ),
        ),
        message_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
            v.description('A chat message to remove while muting the user.'),
          ),
        ),
        user_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
          v.description('The user to mute.'),
        ),
      }),
    )
    .output(MuteBroadcastChatUserResponseSchema),
  delete2BroadcastsIdChatMutesUserId: oc
    .route({
      method: 'DELETE',
      path: '/2/broadcasts/{id}/chat/mutes/{user_id}',
      tags: ['Broadcasts'],
      summary: 'Unmute a User in a Broadcast Chat',
      description:
        'Allows a muted user to post messages in a running broadcast chat again. The authenticated user must be the broadcast host or a moderator.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        user_id: v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
      }),
    )
    .output(UnmuteBroadcastChatUserResponseSchema),
  delete2BroadcastsIdChatMessageId: oc
    .route({
      method: 'DELETE',
      path: '/2/broadcasts/{id}/chat/{message_id}',
      tags: ['Broadcasts'],
      summary: 'Remove a Chat Message from a Live Broadcast',
      description:
        'Removes a specific chat message from a running broadcast where the authenticated user is the host or a moderator.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        message_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      }),
    )
    .output(DeleteBroadcastChatMessageResponseSchema),
  put2BroadcastsIdState: oc
    .route({
      method: 'PUT',
      path: '/2/broadcasts/{id}/state',
      tags: ['Broadcasts'],
      summary: 'End a Broadcast',
      description:
        "Ends one of the authenticated user's broadcasts. Only `state: END` is supported.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        chat_option: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Not allowed with `END`.')),
        ),
        locale: v.optional(v.pipe(v.string(), v.description('Not allowed with `END`.'))),
        should_not_tweet: v.optional(v.pipe(v.boolean(), v.description('Not allowed with `END`.'))),
        state: v.pipe(v.string(), v.description('`END`. `PUBLISH` is not supported.')),
        title: v.optional(v.pipe(v.string(), v.description('Not allowed with `END`.'))),
      }),
    )
    .output(UpdateBroadcastStateResponseSchema),
  post2Calls: oc
    .route({
      method: 'POST',
      path: '/2/calls',
      tags: ['Calls'],
      summary: 'Create a Call',
      description:
        'Starts an X call hosted by the authenticated user (typically a bot). Pass an XChat conversation_id to start the call in that conversation, or omit it for a standalone call anyone can join with the returned join_url (subject to join_policy). The call starts empty: put an agent in it with POST /2/calls/:id/join. When the host joins a conversation call, the other members are rung.',
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(CreateCallRequestSchema)
    .output(CreateCallResponseSchema),
  get2CallsScheduled: oc
    .route({
      method: 'GET',
      path: '/2/calls/scheduled',
      tags: ['Calls'],
      summary: 'List Scheduled Calls',
      description:
        "Returns the X calls on the authenticated user's calendar, earliest first: events on their X Calls calendar, and events on the Microsoft Outlook calendars they linked to X whose conference is an X call. Calls still running at start_time are included. The window defaults to the next 24 hours and may span at most 7 days. Use scheduled_call.fields to select which fields are returned.\n\nWhen both are provided, `start_time` must be earlier than `end_time`.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        'scheduled_call.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'calendar',
                  'call_id',
                  'description',
                  'end_time',
                  'id',
                  'join_url',
                  'occurrence_start_time',
                  'recurrence',
                  'start_time',
                  'status',
                  'time_zone',
                  'title',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ScheduledCall object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['call_id', 'invitees', 'organizer_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'call.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'conversation_id',
                  'created_at',
                  'id',
                  'join_policy',
                  'join_url',
                  'participant_count',
                  'title',
                  'viewer_may_join',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Call object.'),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(ListScheduledCallsResponseSchema),
  post2CallsScheduled: oc
    .route({
      method: 'POST',
      path: '/2/calls/scheduled',
      tags: ['Calls'],
      summary: 'Schedule a Call',
      description:
        "Puts an X call on the authenticated user's X Calls calendar, with them as its organizer, and invites people to it. The call exists right away: share its join_url, or put an agent in it at start time with POST /2/calls/:id/join. A recurrence (an RFC 5545 RRULE) repeats it. Invitees get an email unless notify_invitees is false.",
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(ScheduleCallRequestSchema)
    .output(ScheduleCallResponseSchema),
  get2CallsScheduledId: oc
    .route({
      method: 'GET',
      path: '/2/calls/scheduled/{id}',
      tags: ['Calls'],
      summary: 'Get a Scheduled Call',
      description:
        'Returns a scheduled call the authenticated user organizes or is invited to, at its occurrence running now or its next one within a year: its time, call, recurrence and who is invited and how they answered. Changes can take a few seconds to show here. Use scheduled_call.fields to select which fields are returned.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        'scheduled_call.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'calendar',
                  'call_id',
                  'description',
                  'end_time',
                  'id',
                  'join_url',
                  'occurrence_start_time',
                  'recurrence',
                  'start_time',
                  'status',
                  'time_zone',
                  'title',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ScheduledCall object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['call_id', 'invitees', 'organizer_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'call.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'conversation_id',
                  'created_at',
                  'id',
                  'join_policy',
                  'join_url',
                  'participant_count',
                  'title',
                  'viewer_may_join',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Call object.'),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(GetScheduledCallResponseSchema),
  put2CallsScheduledId: oc
    .route({
      method: 'PUT',
      path: '/2/calls/scheduled/{id}',
      tags: ['Calls'],
      summary: 'Update a Scheduled Call',
      description:
        'Moves, renames or re-invites a scheduled call the authenticated user organizes. Only the fields sent change. For a recurring call, scope and occurrence_start_time pick the occurrences: all of them (the default), one, or one and every one after it.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description('What the call is about.'),
          ),
        ),
        duration_minutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(44640)),
            v.description('How long the call lasts, in minutes.'),
          ),
        ),
        invitee_ids: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
              v.minLength(1),
              v.maxLength(100),
            ),
            v.description(
              'Everyone to invite: replaces the invite list. At most 25 of them may be people not invited yet.',
            ),
          ),
        ),
        notify_invitees: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether invitees get an email about the change. Defaults to true.'),
          ),
        ),
        occurrence_start_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
              ),
            ),
            v.description(
              'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
            ),
          ),
        ),
        recurrence: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description('RFC 5545 RRULE to repeat the call by, such as FREQ=WEEKLY;BYDAY=MO.'),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.picklist(['all', 'this', 'this_and_following']),
            v.description(
              'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
            ),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
              ),
            ),
            v.description('When the call (or the chosen occurrence) starts now (RFC 3339).'),
          ),
        ),
        time_zone: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('IANA time zone the recurrence follows.'),
          ),
        ),
        title: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('Title invitees see.')),
        ),
      }),
    )
    .output(UpdateScheduledCallResponseSchema),
  delete2CallsScheduledId: oc
    .route({
      method: 'DELETE',
      path: '/2/calls/scheduled/{id}',
      tags: ['Calls'],
      summary: 'Cancel a Scheduled Call',
      description:
        "Cancels a scheduled call the authenticated user organizes, and takes it off invitees' calendars. For a recurring call, scope and occurrence_start_time pick the occurrences: all of them (the default), one, or one and every one after it. Cancelling what is already cancelled succeeds.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        scope: v.optional(v.picklist(['all', 'this', 'this_and_following'])),
        occurrence_start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        notify_invitees: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(CancelScheduledCallResponseSchema),
  post2CallsScheduledIdRsvp: oc
    .route({
      method: 'POST',
      path: '/2/calls/scheduled/{id}/rsvp',
      tags: ['Calls'],
      summary: 'Respond to a Scheduled Call',
      description:
        'Accepts, declines or tentatively accepts an invitation to a scheduled call for the authenticated user. For a recurring call, scope and occurrence_start_time pick the occurrences the answer is for: all of them (the default), one, or one and every one after it.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        occurrence_start_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
              ),
            ),
            v.description(
              'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
            ),
          ),
        ),
        response: v.pipe(
          v.picklist(['accepted', 'declined', 'tentative']),
          v.description('The answer to the invitation.'),
        ),
        scope: v.optional(
          v.pipe(
            v.picklist(['all', 'this', 'this_and_following']),
            v.description(
              'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
            ),
          ),
        ),
      }),
    )
    .output(RespondToScheduledCallResponseSchema),
  get2CallsId: oc
    .route({
      method: 'GET',
      path: '/2/calls/{id}',
      tags: ['Calls'],
      summary: 'Get a Call',
      description:
        "Returns a call's title, join policy, host and participant count, and whether the authenticated user may join it without asking the host.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/)),
        'call.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'conversation_id',
                  'created_at',
                  'id',
                  'join_policy',
                  'join_url',
                  'participant_count',
                  'title',
                  'viewer_may_join',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Call object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('host_id')),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(GetCallResponseSchema),
  post2CallsIdJoin: oc
    .route({
      method: 'POST',
      path: '/2/calls/{id}/join',
      tags: ['Calls'],
      summary: 'Join a Call',
      description:
        'Starts a media session that takes part in the call as the authenticated user. The response carries a media_url and a short-lived media_token: open a WebSocket to media_url with the token as a Bearer credential to exchange PCM16 audio and events with the call; the user enters the call when the WebSocket connects. On a closed or trusted call the session asks the host first (admission: requires_approval).',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/)),
        media: v.optional(JoinCallMediaSchema),
      }),
    )
    .output(JoinCallResponseSchema),
  post2CallsIdLeave: oc
    .route({
      method: 'POST',
      path: '/2/calls/{id}/leave',
      tags: ['Calls'],
      summary: 'Leave a Call',
      description:
        "Ends the authenticated user's media session in the call (its WebSocket receives session.ended with reason left) and removes the user from the call.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/)) }))
    .output(LeaveCallResponseSchema),
  get2ChatConversations: oc
    .route({
      method: 'GET',
      path: '/2/chat/conversations',
      tags: ['Chat'],
      summary: 'Get Chat Conversations',
      description:
        "Retrieves a list of Chat conversations for the authenticated user's inbox, newest first: the most recently active conversation comes first. To find the chat with a particular person, start with participant_query set to their @username or name; with expansions=participant_ids, user.fields=receives_your_chat says how you can message each match. The unread, last_read_event_id and newest_event_id fields give your read state, computed from your latest read receipt and each conversation's latest notifying message. Request them with chat_conversation.fields=unread,last_read_event_id,newest_event_id.\n\nThe filters unread_only, type, is_archived, is_muted, participant_ids, participant_query, start_time and end_time are optional, and all filters must match (AND). participant_query keeps conversations where another participant's username, or a word of their display name, starts with the query, ignoring case and accents; with a leading @ it matches usernames only. It considers the 100 people who best match the query, uses only public profile information, and never matches group names, nicknames or messages. start_time and end_time apply to the time of each conversation's latest message.\n\nEach page covers max_results conversations and returns those that match, so a page can hold fewer than max_results, or none, while meta.next_token is set and has_more is true: keep paging, passing meta.next_token as pagination_token. Once a page reaches a conversation whose latest message is older than start_time, has_more is false. A pagination_token only works with the same filters as the request that returned it; with other filters, the request fails with a 400.\n\nWhen both are provided, `start_time` must be earlier than `end_time`.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '200',
            ),
            v.metadata({ default: 200 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        unread_only: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        type: v.optional(v.picklist(['direct', 'group'])),
        is_archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_muted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        participant_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
            v.minLength(1),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        participant_query: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'chat_conversation.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'admin_settings',
                  'created_at',
                  'group_avatar_url',
                  'group_description',
                  'group_description_key_version',
                  'group_name',
                  'id',
                  'invite',
                  'is_archived',
                  'is_muted',
                  'last_read_event_id',
                  'message_ttl_ms',
                  'newest_event_id',
                  'pending_member_ids',
                  'screen_capture_blocking_enabled',
                  'screen_capture_detection_enabled',
                  'type',
                  'unread',
                  'updated_at',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ChatConversation object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['admin_ids', 'member_ids', 'participant_ids'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(GetChatConversationsResponseSchema),
  post2ChatConversationsGroup: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/group',
      tags: ['Chat'],
      summary: 'Create Chat Group Conversation',
      description:
        'Creates a new encrypted Chat group conversation on behalf of the authenticated user.',
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(CreateChatConversationRequestSchema)
    .output(CreateChatConversationResponseSchema),
  post2ChatConversationsGroupInitialize: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/group/initialize',
      tags: ['Chat'],
      summary: 'Initialize Chat Group',
      description:
        'Initializes a new Chat group conversation and returns a unique conversation ID. Use the returned conversation_id in a subsequent POST /chat/conversations/group call to fully create and configure the group.',
      successDescription: 'The request has succeeded.',
    })
    .output(InitializeChatGroupResponseSchema),
  get2ChatConversationsId: oc
    .route({
      method: 'GET',
      path: '/2/chat/conversations/{id}',
      tags: ['Chat'],
      summary: 'Get Chat Conversation',
      description:
        "Returns metadata for a Chat conversation including type, muted status, group details, and your unread state. For the unread state, request chat_conversation.fields=unread,last_read_event_id,newest_event_id: those fields give your read state, computed from your latest read receipt and the conversation's latest notifying message. Use chat_conversation.fields to select which fields are returned. Use expansions to hydrate member, admin, or participant user objects. Use user.fields to control which profile fields are returned for expanded users; in a 1:1 chat, user.fields=receives_your_chat on the participant says how you can message them: encrypted, unencrypted, or none.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        'chat_conversation.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'admin_settings',
                  'created_at',
                  'group_avatar_url',
                  'group_description',
                  'group_description_key_version',
                  'group_name',
                  'id',
                  'invite',
                  'is_archived',
                  'is_muted',
                  'last_read_event_id',
                  'message_ttl_ms',
                  'newest_event_id',
                  'pending_member_ids',
                  'screen_capture_blocking_enabled',
                  'screen_capture_detection_enabled',
                  'type',
                  'unread',
                  'updated_at',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ChatConversation object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['admin_ids', 'member_ids', 'participant_ids'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(GetChatConversationResponseSchema),
  put2ChatConversationsId: oc
    .route({
      method: 'PUT',
      path: '/2/chat/conversations/{id}',
      tags: ['Chat'],
      summary: 'Update a Chat Group Conversation',
      description:
        'Renames an encrypted Chat group conversation, changes its avatar, or sets its description. The client encrypts each value with the conversation key and lists the values it changed in modified_fields.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(UpdateChatGroupActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
        base64_encoded_key_rotation: v.optional(
          v.pipe(v.string(), v.description('Base64-encoded key rotation payload.')),
        ),
        conversation_key_version: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
          v.description('Version of the conversation key the values are encrypted with.'),
        ),
        conversation_participant_keys: v.optional(
          v.pipe(
            v.array(UpdateChatGroupConversationParticipantKeysSchema),
            v.description('Encrypted conversation keys for each participant.'),
          ),
        ),
        group_avatar_url: v.optional(
          v.pipe(v.string(), v.description('Encrypted group avatar URL.')),
        ),
        group_description: v.optional(
          v.pipe(v.string(), v.description('Encrypted group description.')),
        ),
        group_name: v.optional(v.pipe(v.string(), v.description('Encrypted group name.'))),
        modified_fields: v.pipe(
          v.pipe(
            v.array(v.picklist(['group_name', 'group_avatar_url', 'group_description'])),
            v.minLength(1),
          ),
          v.description('The group values this request changes.'),
        ),
        rotated_pmk_bundle: v.optional(
          v.pipe(
            v.array(UpdateChatGroupRotatedPmkBundleSchema),
            v.description('Pin keys re-wrapped with the rotated conversation key.'),
          ),
        ),
      }),
    )
    .output(UpdateChatGroupResponseSchema),
  delete2ChatConversationsId: oc
    .route({
      method: 'DELETE',
      path: '/2/chat/conversations/{id}',
      tags: ['Chat'],
      summary: 'Delete a Chat Conversation Using the Legacy Route',
      description:
        "Deletes a Chat conversation for the authenticated user only; other participants keep it. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient. Deleting a pending message request's conversation deletes the request, like Delete in the X app. Legacy route: prefer `POST /2/chat/conversations/{id}/delete`, which takes the same request and returns the same response.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(DeleteChatConversationLegacyActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(DeleteChatConversationLegacyResponseSchema),
  get2ChatConversationsIdAdminRequests: oc
    .route({
      method: 'GET',
      path: '/2/chat/conversations/{id}/admin_requests',
      tags: ['Chat'],
      summary: 'Get Pending Admin Requests for a Chat Group Conversation',
      description:
        'Returns the users who have asked to become admins of an encrypted Chat group conversation. Only a group admin can list admin requests. Use user.fields to select which profile fields are returned.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        pagination_token: v.optional(v.string()),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetChatGroupAdminRequestsResponseSchema),
  post2ChatConversationsIdAdminRequests: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/admin_requests',
      tags: ['Chat'],
      summary: 'Request Admin Permissions in a Chat Group Conversation',
      description:
        'Asks the admins of an encrypted Chat group conversation to make the authenticated user an admin. An admin approves or rejects the request.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(CreateChatGroupAdminRequestActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(CreateChatGroupAdminRequestResponseSchema),
  post2ChatConversationsIdAdminRequestsUserIdApprove: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/admin_requests/{user_id}/approve',
      tags: ['Chat'],
      summary: 'Approve an Admin Request in a Chat Group Conversation',
      description:
        'Makes the user who requested admin permissions an admin of an encrypted Chat group conversation. Only a group admin can approve.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        user_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(ApproveChatGroupAdminRequestActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(ApproveChatGroupAdminRequestResponseSchema),
  post2ChatConversationsIdAdminRequestsUserIdReject: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/admin_requests/{user_id}/reject',
      tags: ['Chat'],
      summary: 'Reject an Admin Request in a Chat Group Conversation',
      description:
        "Declines a user's pending request for admin permissions in an encrypted Chat group conversation. Only a group admin can reject.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        user_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(RejectChatGroupAdminRequestActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(RejectChatGroupAdminRequestResponseSchema),
  put2ChatConversationsIdAdminSettings: oc
    .route({
      method: 'PUT',
      path: '/2/chat/conversations/{id}/admin_settings',
      tags: ['Chat'],
      summary: 'Update the Admin-Only Settings of a Chat Group Conversation',
      description:
        "Sets which actions only admins can perform in an existing encrypted Chat group conversation. A setting set to true restricts that action to admins, and false opens it to all members. Setting `send_message` to true makes the group announcement-only. Omitted settings keep their stored value. When sending `action_signatures`, sign over the full merged settings: the stored values with this request's changes applied, not only the settings in the request.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(UpdateChatGroupAdminSettingsActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
        add_member: v.optional(
          v.pipe(v.boolean(), v.description('When true, only admins can add members.')),
        ),
        block_screen_capture: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, only admins can change screen capture blocking. Through the API, only admins can change screen capture in a group, whatever this setting says.',
            ),
          ),
        ),
        edit_group_info: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, only admins can edit the group name, avatar, and description.',
            ),
          ),
        ),
        edit_message_ttl: v.optional(
          v.pipe(
            v.boolean(),
            v.description('When true, only admins can change the disappearing-message timer.'),
          ),
        ),
        send_message: v.optional(
          v.pipe(v.boolean(), v.description('When true, only admins can send messages.')),
        ),
        start_call: v.optional(
          v.pipe(v.boolean(), v.description('When true, only admins can start calls.')),
        ),
      }),
    )
    .output(UpdateChatGroupAdminSettingsResponseSchema),
  post2ChatConversationsIdAdmins: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/admins',
      tags: ['Chat'],
      summary: 'Add Admins to a Chat Group Conversation',
      description:
        'Grants admin rights to one or more members of an existing encrypted Chat group conversation.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(AddChatGroupAdminsActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
        user_ids: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))), v.minLength(1)),
          v.description('List of member user IDs to make admins.'),
        ),
      }),
    )
    .output(AddChatGroupAdminsResponseSchema),
  post2ChatConversationsIdAdminsRemove: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/admins/remove',
      tags: ['Chat'],
      summary: 'Remove Admins from a Chat Group Conversation',
      description:
        'Revokes admin rights from one or more admins of an existing encrypted Chat group conversation. They stay members of the group.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(RemoveChatGroupAdminsActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
        user_ids: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))), v.minLength(1)),
          v.description('List of admin user IDs to revoke admin rights from.'),
        ),
      }),
    )
    .output(RemoveChatGroupAdminsResponseSchema),
  post2ChatConversationsIdArchive: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/archive',
      tags: ['Chat'],
      summary: 'Archive a Chat Conversation',
      description:
        "Archives a Chat conversation for the authenticated user only. Archiving an archived conversation changes nothing. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(ArchiveChatConversationActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(ArchiveChatConversationResponseSchema),
  delete2ChatConversationsIdArchive: oc
    .route({
      method: 'DELETE',
      path: '/2/chat/conversations/{id}/archive',
      tags: ['Chat'],
      summary: 'Unarchive a Chat Conversation Using the Legacy Route',
      description:
        "Unarchives a Chat conversation for the authenticated user only. Unarchiving a conversation that is not archived changes nothing. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient. Legacy route: prefer `POST /2/chat/conversations/{id}/unarchive`, which takes the same request and returns the same response.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(UnarchiveChatConversationLegacyActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(UnarchiveChatConversationLegacyResponseSchema),
  post2ChatConversationsIdDelete: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/delete',
      tags: ['Chat'],
      summary: 'Delete a Chat Conversation',
      description:
        "Deletes a Chat conversation for the authenticated user only; other participants keep it. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient. Deleting a pending message request's conversation deletes the request, like Delete in the X app.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(DeleteChatConversationActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(DeleteChatConversationResponseSchema),
  get2ChatConversationsIdEvents: oc
    .route({
      method: 'GET',
      path: '/2/chat/conversations/{id}/events',
      tags: ['Chat'],
      summary: 'Get Chat Conversation Events',
      description:
        "Retrieves the events of a specific Chat conversation, newest first, with pagination support: messages, key changes, group changes, and read receipts. Events with an id above the conversation's last_read_event_id are unread: they come after the point you read up to. To collect them, page until an event's id is at or below it. Only `id` and `encoded_event` are always present. Events are either end-to-end encrypted or unencrypted, such as messages sent before the conversation was encrypted. Encrypted events carry `conversation_key_version`, and usually `conversation_token` and `message_event_signature`; treat an encrypted event without `message_event_signature` as unverified. An event without `conversation_key_version` is unencrypted. Decode each `encoded_event` client-side, and decrypt it with the conversation key named by `conversation_key_version` when that is present. A page holds up to `max_results` events and can hold fewer while `has_more` is true. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'chat_message_event.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'conversation_id',
                  'conversation_key_version',
                  'conversation_token',
                  'created_at',
                  'encoded_event',
                  'id',
                  'is_trusted',
                  'message_event_signature',
                  'previous_id',
                  'sender_id',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ChatMessageEvent object.'),
          ),
        ),
      }),
    )
    .output(GetChatConversationEventsResponseSchema),
  post2ChatConversationsIdInvite: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/invite',
      tags: ['Chat'],
      summary: 'Enable a Chat Group Invite Link',
      description:
        "Turns on the invite link for an encrypted Chat group conversation and returns the link details. The client builds the link and sends it as invite_url, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. invite_url is required when action_signatures is sent. To make the link expire, send validity_duration_msec or validity_expiry_timestamp_msec. With action_signatures, send validity_expiry_timestamp_msec, because the signed payload carries the expiry. The group name and avatar sent here are stored unencrypted and shown to anyone who opens the link.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(EnableChatGroupInviteActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
        affiliate_user_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
            v.description('ID of the affiliate account to associate with the link.'),
          ),
        ),
        decrypted_avatar_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^https:\/\//), v.maxCodePoints(2048)),
            v.description('Group avatar URL (https) to show on the invite preview.'),
          ),
        ),
        decrypted_title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Group name to show on the invite preview.'),
          ),
        ),
        invite_url: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^https:\/\/x\.com\/i\/chat\/group_join\/g[0-9]{1,19}\/[A-Za-z0-9_-]{10}$/),
            ),
            v.description(
              "Invite link built by the client, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. The conversation segment must match the path ID. It is part of the signed payload, so it is required when action_signatures is sent.",
            ),
          ),
        ),
        validity_duration_msec: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
            v.description(
              'How long the link stays valid, in milliseconds, from the time of the request. With action_signatures, send validity_expiry_timestamp_msec instead.',
            ),
          ),
        ),
        validity_expiry_timestamp_msec: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
            v.description(
              'When the link expires, in epoch milliseconds. Must be in the future. If validity_duration_msec is also sent, the two must agree within a minute.',
            ),
          ),
        ),
        welcome_message: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Message shown to people who open the link.'),
          ),
        ),
      }),
    )
    .output(EnableChatGroupInviteResponseSchema),
  post2ChatConversationsIdInviteDisable: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/invite/disable',
      tags: ['Chat'],
      summary: 'Disable a Chat Group Invite Link',
      description:
        'Turns off the invite link for an encrypted Chat group conversation. The existing link stops working.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(DisableChatGroupInviteActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(DisableChatGroupInviteResponseSchema),
  get2ChatConversationsIdInvitesToken: oc
    .route({
      method: 'GET',
      path: '/2/chat/conversations/{id}/invites/{token}',
      tags: ['Chat'],
      summary: 'Get a Chat Group Invite Link',
      description:
        "Returns the preview of an encrypted Chat group conversation from its invite link: group name, avatar, member count, and the authenticated user's join state. The conversation ID and the token both come from the invite link.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        token: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{10}$/)),
        'chat_group_invite.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'conversation_id',
                  'expires_at',
                  'group_avatar_url',
                  'group_name',
                  'invite_url',
                  'join_state',
                  'member_count',
                  'token',
                  'welcome_message',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ChatGroupInvite object.'),
          ),
        ),
      }),
    )
    .output(GetChatGroupInviteResponseSchema),
  post2ChatConversationsIdJoinRequests: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/join_requests',
      tags: ['Chat'],
      summary: 'Request to Join a Chat Group',
      description:
        'Asks to join an encrypted Chat group conversation through its invite link. The request stays pending until a group admin adds the user to the group.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(CreateChatGroupJoinRequestActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
        token: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{10}$/)),
          v.description("The 10-character invite token from the group's invite link."),
        ),
      }),
    )
    .output(CreateChatGroupJoinRequestResponseSchema),
  post2ChatConversationsIdJoinRequestsReject: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/join_requests/reject',
      tags: ['Chat'],
      summary: 'Reject Join Requests for a Chat Group Conversation',
      description:
        'Rejects pending requests to join an encrypted Chat group conversation. Only group admins can reject requests. To approve a request instead, add the requesting users with addChatGroupMembers; adding a user clears their pending request.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^g[0-9]{1,19}$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(RejectChatGroupJoinRequestsActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
        user_ids: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))), v.minLength(1)),
          v.description('List of user IDs whose join requests to reject.'),
        ),
      }),
    )
    .output(RejectChatGroupJoinRequestsResponseSchema),
  post2ChatConversationsIdKeys: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/keys',
      tags: ['Chat'],
      summary: 'Add Conversation Keys',
      description:
        "Adds (initializes or rotates) the encryption keys for a Chat conversation. Call this before sending messages in a new 1:1 conversation, and again with a newer key version to rotate the conversation key. For 1:1 conversations, provide the recipient's user ID as the conversation id; the server constructs the canonical conversation ID from the authenticated user and recipient. The request body must contain the conversation key version and participant keys (the conversation key encrypted for each participant using their public key).",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(AddConversationKeysActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
        base64_encoded_key_rotation: v.optional(
          v.pipe(
            v.string(),
            v.description('Base64-encoded key rotation payload for ratchet tree key management.'),
          ),
        ),
        conversation_key_version: v.pipe(
          v.string(),
          v.description(
            'Version of the conversation encryption key (typically a timestamp in milliseconds).',
          ),
        ),
        conversation_participant_keys: v.pipe(
          v.array(AddConversationKeysConversationParticipantKeysSchema),
          v.description('Encrypted conversation keys for each participant.'),
        ),
      }),
    )
    .output(AddConversationKeysResponseSchema),
  post2ChatConversationsIdMembers: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/members',
      tags: ['Chat'],
      summary: 'Add Members to a Chat Group Conversation',
      description:
        'Adds one or more members to an existing encrypted Chat group conversation, rotating the conversation key. Adding a user who has a pending join request approves that request; approval needs the same key-rotation body as adding any member.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(AddChatGroupMembersActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
        conversation_key_version: v.optional(
          v.pipe(v.string(), v.description('Version of the new rotated conversation key.')),
        ),
        conversation_participant_keys: v.optional(
          v.pipe(
            v.array(AddChatGroupMembersConversationParticipantKeysSchema),
            v.description('Encrypted conversation keys for each participant.'),
          ),
        ),
        encrypted_avatar_url: v.optional(
          v.pipe(
            v.string(),
            v.description('Re-encrypted group avatar URL with new conversation key.'),
          ),
        ),
        encrypted_title: v.optional(
          v.pipe(v.string(), v.description('Re-encrypted group title with new conversation key.')),
        ),
        user_ids: v.pipe(
          v.array(v.string()),
          v.description('List of user IDs to add to the group conversation.'),
        ),
      }),
    )
    .output(AddChatGroupMembersResponseSchema),
  post2ChatConversationsIdMembersRemove: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/members/remove',
      tags: ['Chat'],
      summary: 'Remove Members from a Chat Group Conversation',
      description:
        'Removes one or more members from an existing encrypted Chat group conversation. To leave a group, pass your own user ID. Leaving does not delete the conversation for the caller. When the removal rotates the conversation key, send group_key_rotation_data and the action signatures for the removal and the key change, in that order.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(RemoveChatGroupMembersActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
        group_key_rotation_data: v.optional(RemoveChatGroupMembersGroupKeyRotationDataSchema),
        user_ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description('List of user IDs to remove from the group conversation.'),
        ),
      }),
    )
    .output(RemoveChatGroupMembersResponseSchema),
  put2ChatConversationsIdMessageTtl: oc
    .route({
      method: 'PUT',
      path: '/2/chat/conversations/{id}/message_ttl',
      tags: ['Chat'],
      summary: 'Turn On Disappearing Messages in a Chat Conversation',
      description:
        "Sets how long new messages in a 1:1 or group Chat conversation last before they disappear, for every participant. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(UpdateChatConversationMessageTtlActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
        message_ttl_ms: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
          v.description('How long new messages last, in milliseconds.'),
        ),
      }),
    )
    .output(UpdateChatConversationMessageTtlResponseSchema),
  post2ChatConversationsIdMessageTtlRemove: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/message_ttl/remove',
      tags: ['Chat'],
      summary: 'Turn Off Disappearing Messages in a Chat Conversation',
      description:
        "Stops new messages in a 1:1 or group Chat conversation from disappearing, for every participant. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(DeleteChatConversationMessageTtlActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(DeleteChatConversationMessageTtlResponseSchema),
  post2ChatConversationsIdMessages: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/messages',
      tags: ['Chat'],
      summary: 'Send Chat Message',
      description:
        "Sends a message or reaction to a Chat conversation, which you can find with `participant_query` on Get Chat Conversations. Send it end-to-end encrypted by default: `encoded_message_create_event`, built with the Chat XDK. Plaintext `content` is only a fallback for a 1:1 chat that X Chat can't encrypt: use it only when the recipient's `receives_your_chat` user field (`user.fields=receives_your_chat`) is `unencrypted`. When `content` is refused, nothing is sent and the problem's `detail` says why; HTTP 400 https://api.x.com/2/problems/encryption-required means the chat can be encrypted or is a group, so send it encrypted instead. A recipient you can't message (closed inbox, system account, or a block) returns HTTP 403 https://api.x.com/2/problems/recipient-not-messageable.",
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        content: v.optional(SendChatMessageContentSchema),
        conversation_token: v.optional(
          v.pipe(v.string(), v.description('Optional conversation token.')),
        ),
        encoded_message_create_event: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default. The end-to-end encrypted message: a base64 Thrift MessageCreateEvent from the Chat XDK.',
            ),
          ),
        ),
        encoded_message_event_signature: v.optional(
          v.pipe(
            v.string(),
            v.description('Base64-encoded Thrift MessageEventSignature for message verification.'),
          ),
        ),
        message_id: v.pipe(v.string(), v.description('Unique identifier for this message.')),
        xdk_version: v.optional(
          v.pipe(v.string(), v.description('Version of the Chat XDK that produced the payload.')),
        ),
      }),
    )
    .output(SendChatMessageResponseSchema),
  post2ChatConversationsIdMessagesDelete: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/messages/delete',
      tags: ['Chat'],
      summary: 'Delete Chat Messages',
      description:
        "Deletes one or more messages from a Chat conversation. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient. Delete for all removes a message you sent (or, in groups you administer, any message) for every participant; delete for self removes any message only from your own view.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.pipe(
          v.array(DeleteChatMessagesActionSignaturesSchema),
          v.description('Signatures for this action, forwarded in the order they are sent.'),
        ),
        delete_message_action: v.pipe(
          v.picklist(['delete_for_all', 'delete_for_self']),
          v.description(
            "delete_for_all removes the messages for every participant; delete_for_self removes them only from the authenticated user's view.",
          ),
        ),
        media_hash_keys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Hash keys of encrypted media blobs to delete alongside the messages (delete_for_all only).',
            ),
          ),
        ),
        sequence_ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description('Sequence IDs of the messages to delete.'),
        ),
      }),
    )
    .output(DeleteChatMessagesResponseSchema),
  post2ChatConversationsIdMute: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/mute',
      tags: ['Chat'],
      summary: 'Mute a Chat Conversation',
      description:
        "Mutes notifications for a Chat conversation for the authenticated user only. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(MuteChatConversationActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(MuteChatConversationResponseSchema),
  get2ChatConversationsIdPinnedMessages: oc
    .route({
      method: 'GET',
      path: '/2/chat/conversations/{id}/pinned_messages',
      tags: ['Chat'],
      summary: 'Get Chat Conversation Pinned Messages',
      description:
        "Retrieves the pinned message events of a Chat conversation with pagination support. Each event is a Base64-encoded Thrift pin event whose contents are end-to-end encrypted; decode and decrypt it client-side. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        pagination_token: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        'chat_pinned_message.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('encoded_event')),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ChatPinnedMessage object.'),
          ),
        ),
      }),
    )
    .output(GetChatConversationPinnedMessagesResponseSchema),
  post2ChatConversationsIdRead: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/read',
      tags: ['Chat'],
      summary: 'Mark Conversation as Read',
      description:
        "Marks a specific Chat conversation as read on behalf of the authenticated user. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient. Without action_signatures the conversation is marked read up to its newest event and the read receipt is unsigned. With one action signature over a MarkConversationReadEvent, the server sends that signed read receipt, marking the conversation read up to the event it names.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(MarkChatConversationReadActionSignaturesSchema),
            v.description(
              'Signature over the read receipt (a MarkConversationReadEvent). Omit to send it unsigned.',
            ),
          ),
        ),
      }),
    )
    .output(MarkChatConversationReadResponseSchema),
  put2ChatConversationsIdScreenCapture: oc
    .route({
      method: 'PUT',
      path: '/2/chat/conversations/{id}/screen_capture',
      tags: ['Chat'],
      summary: 'Update Screen Capture Settings for a Chat Conversation',
      description:
        "Turns screenshot blocking or screenshot detection on or off in a Chat conversation, for every participant. In a group conversation, only admins can change these settings. Each request changes one setting: send either blocking or detection. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        blocking: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether participants are prevented from taking screenshots.'),
          ),
        ),
        blocking_action_signatures: v.optional(
          v.pipe(
            v.array(UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema),
            v.description(
              'Signatures for the screenshot blocking change, forwarded in the order they are sent.',
            ),
          ),
        ),
        detection: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether participants are notified when someone takes a screenshot.'),
          ),
        ),
        detection_action_signatures: v.optional(
          v.pipe(
            v.array(UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema),
            v.description(
              'Signatures for the screenshot detection change, forwarded in the order they are sent.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateChatConversationScreenCaptureResponseSchema),
  post2ChatConversationsIdTyping: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/typing',
      tags: ['Chat'],
      summary: 'Send Typing Indicator',
      description:
        "Sends a typing indicator to a specific Chat conversation on behalf of the authenticated user. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
      }),
    )
    .output(SendChatTypingIndicatorResponseSchema),
  post2ChatConversationsIdUnarchive: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/unarchive',
      tags: ['Chat'],
      summary: 'Unarchive a Chat Conversation',
      description:
        "Unarchives a Chat conversation for the authenticated user only. Unarchiving a conversation that is not archived changes nothing. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(UnarchiveChatConversationActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(UnarchiveChatConversationResponseSchema),
  post2ChatConversationsIdUnmute: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/unmute',
      tags: ['Chat'],
      summary: 'Unmute a Chat Conversation',
      description:
        "Unmutes notifications for a Chat conversation for the authenticated user only. Works for group and 1:1 conversations. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        action_signatures: v.optional(
          v.pipe(
            v.array(UnmuteChatConversationActionSignaturesSchema),
            v.description('Signatures for this action, forwarded in the order they are sent.'),
          ),
        ),
      }),
    )
    .output(UnmuteChatConversationResponseSchema),
  post2ChatConversationsIdUnread: oc
    .route({
      method: 'POST',
      path: '/2/chat/conversations/{id}/unread',
      tags: ['Chat'],
      summary: 'Mark Conversation as Unread',
      description:
        "Marks a specific Chat conversation as unread on behalf of the authenticated user. For 1:1 conversations, provide the recipient's user ID; the server constructs the canonical conversation ID from the authenticated user and recipient.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
      }),
    )
    .output(MarkChatConversationUnreadResponseSchema),
  post2ChatMediaUploadInitialize: oc
    .route({
      method: 'POST',
      path: '/2/chat/media/upload/initialize',
      tags: ['Chat'],
      summary: 'Initialize Chat Media Upload',
      description: 'Initializes an XChat media upload session.',
      successDescription: 'The request has succeeded.',
    })
    .input(ChatMediaUploadInitializeRequestSchema)
    .output(ChatMediaUploadInitializeResponseSchema),
  post2ChatMediaUploadIdAppend: oc
    .route({
      method: 'POST',
      path: '/2/chat/media/upload/{id}/append',
      tags: ['Chat'],
      summary: 'Append Chat Media Upload',
      description: 'Appends media data to an XChat upload session.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.description('The XChat conversation the upload belongs to.'),
        ),
        media: v.pipe(
          v.union([v.file(), v.string()]),
          v.description(
            'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
          ),
        ),
        media_hash_key: v.pipe(
          v.string(),
          v.description('The media hash key returned by the initialize step.'),
        ),
        segment_index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
          v.description('The index of this segment in the upload sequence.'),
        ),
      }),
    )
    .output(ChatMediaUploadAppendResponseSchema),
  post2ChatMediaUploadIdFinalize: oc
    .route({
      method: 'POST',
      path: '/2/chat/media/upload/{id}/finalize',
      tags: ['Chat'],
      summary: 'Finalize Chat Media Upload',
      description: 'Finalizes an XChat media upload session.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        conversation_id: v.pipe(
          v.string(),
          v.description('The XChat conversation the upload belongs to.'),
        ),
        media_hash_key: v.pipe(
          v.string(),
          v.description('The media hash key returned by the initialize step.'),
        ),
        message_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional message identifier associated with the upload.'),
          ),
        ),
        num_parts: v.pipe(
          v.string(),
          v.description('Total number of uploaded parts, as a numeric string.'),
        ),
        ttl_msec: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional TTL for the media in milliseconds, as a numeric string.'),
          ),
        ),
      }),
    )
    .output(ChatMediaUploadFinalizeResponseSchema),
  get2ChatMediaIdMediaHashKey: oc
    .route({
      method: 'GET',
      path: '/2/chat/media/{id}/{media_hash_key}',
      tags: ['Chat'],
      summary: 'Download Chat Media',
      description:
        'Downloads encrypted media bytes from an XChat conversation. The response body contains raw binary bytes. A media item too large to return in one response fails with a 413 problem of type `https://api.x.com/2/problems/response-too-large`, and a retry fails the same way.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/)),
        media_hash_key: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,50}$/)),
      }),
    ),
  get2ChatMessageRequests: oc
    .route({
      method: 'GET',
      path: '/2/chat/message_requests',
      tags: ['Chat'],
      summary: 'Get Chat Message Requests',
      description:
        "Retrieves the authenticated user's pending Chat message requests from one inbox. Message contents are end-to-end encrypted unless the conversation is unencrypted. Accepting or deleting requests between pages can skip or repeat requests, and a page can be empty while `next_token` is set.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        inbox_type: v.optional(
          v.optional(v.picklist(['you_may_know', 'low_quality']), 'you_may_know'),
        ),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(50),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,10}$/))),
        'chat_message_request.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'conversation_id',
                  'conversation_key_events',
                  'encoded_message_create_event',
                  'has_more_events',
                  'message_events',
                  'sender_id',
                  'sender_recently_modified_profile',
                  'social_proof_user_ids',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ChatMessageRequest object.'),
          ),
        ),
      }),
    )
    .output(GetChatMessageRequestsResponseSchema),
  get2ChatMessageRequestsId: oc
    .route({
      method: 'GET',
      path: '/2/chat/message_requests/{id}',
      tags: ['Chat'],
      summary: 'Get Chat Message Request',
      description:
        'Retrieves the message request state of a 1:1 Chat conversation and its newest message events. Like opening the request in an X app, reading it marks the returned messages as delivered and updates the unread badge.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/)),
        'chat_message_request_detail.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'conversation_id',
                  'conversation_key_events',
                  'has_more_events',
                  'message_events',
                  'message_request_state',
                  'participant_id',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ChatMessageRequestDetail object.'),
          ),
        ),
      }),
    )
    .output(GetChatMessageRequestResponseSchema),
  post2ChatMessageRequestsIdAccept: oc
    .route({
      method: 'POST',
      path: '/2/chat/message_requests/{id}/accept',
      tags: ['Chat'],
      summary: 'Accept a Chat Message Request',
      description:
        "Accepts the other user's pending message request in a 1:1 Chat conversation, which moves to the authenticated user's inbox. Without a pending request, including after a successful accept, the response is 404. Replying to a request does not accept it.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/)) }))
    .output(AcceptChatMessageRequestResponseSchema),
  get2ChatSettings: oc
    .route({
      method: 'GET',
      path: '/2/chat/settings',
      tags: ['Chat'],
      summary: 'Get Chat Settings',
      description:
        "Returns the authenticated user's Chat privacy settings: who can message them, read receipts, the message quality filter, and audio/video call permissions.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        'chat_settings.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'allow_dms_from',
                  'always_allow_dms_from_subscribers',
                  'av_settings',
                  'dm_quality_filter',
                  'dm_receipt_settings',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ChatSettings object.'),
          ),
        ),
      }),
    )
    .output(GetChatSettingsResponseSchema),
  put2ChatSettings: oc
    .route({
      method: 'PUT',
      path: '/2/chat/settings',
      tags: ['Chat'],
      summary: 'Update Chat Settings',
      description:
        "Updates the authenticated user's Chat privacy settings: who can message them, read receipts, the message quality filter, and audio/video call permissions. allow_dms_from, dm_receipt_settings, and dm_quality_filter accept only their listed values, matched exactly and case-sensitively; anything else is a 400. av_settings must set at least one of its settings. Whether settings omitted from a partial av_settings keep their values or are reset is not yet confirmed; send every av_settings field you want to keep.",
      successDescription: 'The request has succeeded.',
    })
    .input(UpdateChatSettingsRequestSchema)
    .output(UpdateChatSettingsResponseSchema),
  get2CommunitiesSearch: oc
    .route({
      method: 'GET',
      path: '/2/communities/search',
      tags: ['Communities'],
      summary: 'Search Communities',
      description: 'Retrieves a list of Communities matching the specified search query.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 10, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(10),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        'community.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'access',
                  'created_at',
                  'description',
                  'id',
                  'join_policy',
                  'member_count',
                  'name',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Community object.'),
          ),
        ),
      }),
    )
    .output(SearchCommunitiesResponseSchema),
  get2CommunitiesId: oc
    .route({
      method: 'GET',
      path: '/2/communities/{id}',
      tags: ['Communities'],
      summary: 'Get Community by ID',
      description: 'Retrieves details of a specific Community by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: CommunityIdSchema,
        'community.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'access',
                  'created_at',
                  'description',
                  'id',
                  'join_policy',
                  'member_count',
                  'name',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Community object.'),
          ),
        ),
      }),
    )
    .output(GetCommunitiesByIdResponseSchema),
  get2ComplianceJobs: oc
    .route({
      method: 'GET',
      path: '/2/compliance/jobs',
      tags: ['Compliance'],
      summary: 'Get Compliance Jobs',
      description: 'Retrieves a list of Compliance Jobs filtered by job type and optional status.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        type: v.picklist(['tweets', 'users']),
        status: v.optional(v.picklist(['created', 'in_progress', 'failed', 'complete'])),
        'compliance_job.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'download_expires_at',
                  'download_url',
                  'id',
                  'name',
                  'resumable',
                  'status',
                  'type',
                  'upload_expires_at',
                  'upload_url',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ComplianceJob object.'),
          ),
        ),
      }),
    )
    .output(GetComplianceJobsResponseSchema),
  post2ComplianceJobs: oc
    .route({
      method: 'POST',
      path: '/2/compliance/jobs',
      tags: ['Compliance'],
      summary: 'Create Compliance Job',
      description: 'Creates a new Compliance Job for the specified job type.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        'compliance_job.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'download_expires_at',
                  'download_url',
                  'id',
                  'name',
                  'resumable',
                  'status',
                  'type',
                  'upload_expires_at',
                  'upload_url',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ComplianceJob object.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('A user-provided name for this job.'),
          ),
        ),
        resumable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to enable the upload URL with support for resumable uploads.'),
          ),
        ),
        type: v.pipe(
          v.picklist(['tweets', 'users']),
          v.description('Type of compliance job to list.'),
        ),
      }),
    )
    .output(CreateComplianceJobsResponseSchema),
  get2ComplianceJobsId: oc
    .route({
      method: 'GET',
      path: '/2/compliance/jobs/{id}',
      tags: ['Compliance'],
      summary: 'Get Compliance Job by ID',
      description: 'Retrieves details of a specific Compliance Job by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        'compliance_job.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'download_expires_at',
                  'download_url',
                  'id',
                  'name',
                  'resumable',
                  'status',
                  'type',
                  'upload_expires_at',
                  'upload_url',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ComplianceJob object.'),
          ),
        ),
      }),
    )
    .output(GetComplianceJobsByIdResponseSchema),
  delete2ComplianceJobsId: oc
    .route({
      method: 'DELETE',
      path: '/2/compliance/jobs/{id}',
      tags: ['Compliance'],
      summary: 'Cancel Compliance Job',
      description:
        'Cancels a Compliance Job that has not finished processing; its status becomes failed and a new job of the same type can be created.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        'compliance_job.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'download_expires_at',
                  'download_url',
                  'id',
                  'name',
                  'resumable',
                  'status',
                  'type',
                  'upload_expires_at',
                  'upload_url',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ComplianceJob object.'),
          ),
        ),
      }),
    )
    .output(DeleteComplianceJobsByIdResponseSchema),
  get2ComplianceJobsIdDownload: oc
    .route({
      method: 'GET',
      path: '/2/compliance/jobs/{id}/download',
      tags: ['Compliance'],
      summary: 'Download Compliance Job Results',
      description:
        'Downloads the results file of a completed Compliance Job using the signed URL returned at job creation.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        token: v.string(),
        'compliance_job.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'download_expires_at',
                  'download_url',
                  'id',
                  'name',
                  'resumable',
                  'status',
                  'type',
                  'upload_expires_at',
                  'upload_url',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ComplianceJob object.'),
          ),
        ),
      }),
    ),
  put2ComplianceJobsIdUpload: oc
    .route({
      method: 'PUT',
      path: '/2/compliance/jobs/{id}/upload',
      tags: ['Compliance'],
      summary: 'Upload Compliance Job Submission',
      description:
        'Uploads the newline-delimited ID file for a Compliance Job using the signed URL returned at job creation.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        token: v.string(),
        'compliance_job.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'download_expires_at',
                  'download_url',
                  'id',
                  'name',
                  'resumable',
                  'status',
                  'type',
                  'upload_expires_at',
                  'upload_url',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a ComplianceJob object.'),
          ),
        ),
      }),
    )
    .output(UploadComplianceJobSubmissionResponseSchema),
  get2Connections: oc
    .route({
      method: 'GET',
      path: '/2/connections',
      tags: ['Connections'],
      summary: 'Get Connection History',
      description:
        'Returns active and historical streaming connections with disconnect reasons for the authenticated application.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        status: v.optional(v.optional(v.picklist(['active', 'inactive', 'all']), 'active')),
        endpoints: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'filtered_stream',
                'sample_stream',
                'sample10_stream',
                'firehose_stream',
                'tweets_compliance_stream',
                'users_compliance_stream',
                'tweet_label_stream',
                'firehose_stream_lang_en',
                'firehose_stream_lang_ja',
                'firehose_stream_lang_ko',
                'firehose_stream_lang_pt',
                'likes_firehose_stream',
                'likes_sample10_stream',
                'likes_compliance_stream',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'connection.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'client_ip',
                  'connected_at',
                  'disconnect_reason',
                  'disconnected_at',
                  'endpoint_name',
                  'id',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Connection object.'),
          ),
        ),
      }),
    )
    .output(GetConnectionHistoryResponseSchema),
  delete2Connections: oc
    .route({
      method: 'DELETE',
      path: '/2/connections',
      tags: ['Connections'],
      summary: 'Terminate Multiple Connections',
      description:
        'Terminates multiple streaming connections by their UUIDs for the authenticated application.',
      successDescription: 'The request has succeeded.',
    })
    .input(DeleteConnectionsByUuidsRequestSchema)
    .output(DeleteConnectionsByUuidsResponseSchema),
  delete2ConnectionsAll: oc
    .route({
      method: 'DELETE',
      path: '/2/connections/all',
      tags: ['Connections'],
      summary: 'Terminate All Connections',
      description: 'Terminates all active streaming connections for the authenticated application.',
      successDescription: 'The request has succeeded.',
    })
    .output(DeleteAllConnectionsResponseSchema),
  delete2ConnectionsEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/2/connections/{endpoint_id}',
      tags: ['Connections'],
      summary: 'Terminate Connections by Endpoint',
      description:
        'Terminates all streaming connections for a specific endpoint ID for the authenticated application.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        endpoint_id: v.picklist([
          'filtered_stream',
          'sample_stream',
          'sample10_stream',
          'firehose_stream',
          'tweets_compliance_stream',
          'users_compliance_stream',
          'tweet_label_stream',
          'firehose_stream_lang_en',
          'firehose_stream_lang_ja',
          'firehose_stream_lang_ko',
          'firehose_stream_lang_pt',
          'likes_firehose_stream',
          'likes_sample10_stream',
          'likes_compliance_stream',
        ]),
      }),
    )
    .output(DeleteConnectionsByEndpointResponseSchema),
  post2DmConversations: oc
    .route({
      method: 'POST',
      path: '/2/dm_conversations',
      tags: ['Direct Messages'],
      summary: 'Create DM Conversation',
      description: 'Initiates a new direct message conversation with specified participants.',
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(CreateDirectMessagesConversationRequestSchema)
    .output(CreateDirectMessagesConversationResponseSchema),
  get2DmConversationsMediaDmIdMediaIdResourceId: oc
    .route({
      method: 'GET',
      path: '/2/dm_conversations/media/{dm_id}/{media_id}/{resource_id}',
      tags: ['Direct Messages'],
      summary: 'Download DM Media',
      description:
        'Downloads media attached to a legacy Direct Message. The requesting user must be a participant in the conversation containing the specified DM event. The response body contains raw binary bytes.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ dm_id: v.string(), media_id: v.string(), resource_id: v.string() })),
  get2DmConversationsWithParticipantIdDmEvents: oc
    .route({
      method: 'GET',
      path: '/2/dm_conversations/with/{participant_id}/dm_events',
      tags: ['Direct Messages'],
      summary: 'Get DM Events by Participant ID',
      description:
        'Retrieves direct message events for the one-to-one conversation between the authenticated user and a specific participant.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        participant_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(16))),
        event_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave'])),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
            ),
          ),
        ),
        'dm_event.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'attachments',
                  'created_at',
                  'dm_conversation_id',
                  'entities',
                  'event_type',
                  'id',
                  'text',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a DmEvent object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'attachments.media_keys',
                'attachments.media_keys',
                'participant_ids',
                'referenced_posts',
                'sender_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
      }),
    )
    .output(GetDirectMessagesEventsByParticipantIdResponseSchema),
  post2DmConversationsWithParticipantIdMessages: oc
    .route({
      method: 'POST',
      path: '/2/dm_conversations/with/{participant_id}/messages',
      tags: ['Direct Messages'],
      summary: 'Create DM Message by Participant ID',
      description: 'Sends a new direct message to a specific participant by their ID.',
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        participant_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        attachments: v.optional(
          v.pipe(
            v.array(CreateDirectMessagesByParticipantIdAttachmentsSchema),
            v.description('Attachments to include with the message.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Text of the Direct Message.'),
          ),
        ),
      }),
    )
    .output(CreateDirectMessagesByParticipantIdResponseSchema),
  post2DmConversationsDmConversationIdMessages: oc
    .route({
      method: 'POST',
      path: '/2/dm_conversations/{dm_conversation_id}/messages',
      tags: ['Direct Messages'],
      summary: 'Create DM Message by Conversation ID',
      description: 'Sends a new direct message to a specific conversation by its ID.',
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        dm_conversation_id: v.string(),
        attachments: v.optional(
          v.pipe(
            v.array(CreateDirectMessagesByConversationIdAttachmentsSchema),
            v.description('Attachments to include with the message.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Text of the Direct Message.'),
          ),
        ),
      }),
    )
    .output(CreateDirectMessagesByConversationIdResponseSchema),
  get2DmConversationsIdDmEvents: oc
    .route({
      method: 'GET',
      path: '/2/dm_conversations/{id}/dm_events',
      tags: ['Direct Messages'],
      summary: 'Get DM Events by Conversation ID',
      description: 'Retrieves direct message events for a specific conversation by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/)),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(16))),
        event_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave'])),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
            ),
          ),
        ),
        'dm_event.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'attachments',
                  'created_at',
                  'dm_conversation_id',
                  'entities',
                  'event_type',
                  'id',
                  'text',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a DmEvent object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'attachments.media_keys',
                'attachments.media_keys',
                'participant_ids',
                'referenced_posts',
                'sender_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
      }),
    )
    .output(GetDirectMessagesEventsByConversationIdResponseSchema),
  get2DmEvents: oc
    .route({
      method: 'GET',
      path: '/2/dm_events',
      tags: ['Direct Messages'],
      summary: 'Get DM Events',
      description: 'Retrieves a list of recent direct message events across all conversations.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(16))),
        event_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave'])),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
            ),
          ),
        ),
        'dm_event.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'attachments',
                  'created_at',
                  'dm_conversation_id',
                  'entities',
                  'event_type',
                  'id',
                  'text',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a DmEvent object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'attachments.media_keys',
                'attachments.media_keys',
                'participant_ids',
                'referenced_posts',
                'sender_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
      }),
    )
    .output(GetDirectMessagesEventsResponseSchema),
  get2DmEventsEventId: oc
    .route({
      method: 'GET',
      path: '/2/dm_events/{event_id}',
      tags: ['Direct Messages'],
      summary: 'Get DM Event by ID',
      description: 'Retrieves details of a specific direct message event by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        event_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        'dm_event.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'attachments',
                  'created_at',
                  'dm_conversation_id',
                  'entities',
                  'event_type',
                  'id',
                  'text',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a DmEvent object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'attachments.media_keys',
                'attachments.media_keys',
                'participant_ids',
                'referenced_posts',
                'sender_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
      }),
    )
    .output(GetDirectMessagesEventsByIdResponseSchema),
  delete2DmEventsEventId: oc
    .route({
      method: 'DELETE',
      path: '/2/dm_events/{event_id}',
      tags: ['Direct Messages'],
      summary: 'Delete DM Event',
      description:
        'Deletes a specific direct message event by its ID, if owned by the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ event_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(DeleteDirectMessagesEventsResponseSchema),
  get2LikesComplianceStream: oc
    .route({
      method: 'GET',
      path: '/2/likes/compliance/stream',
      tags: ['Stream'],
      summary: 'Stream Likes Compliance Data',
      description: 'Streams all compliance data related to Likes for Users.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(StreamLikesComplianceResponseSchema),
  get2LikesFirehoseStream: oc
    .route({
      method: 'GET',
      path: '/2/likes/firehose/stream',
      tags: ['Stream'],
      summary: 'Stream All Likes',
      description: 'Streams all public Likes in real-time.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(20),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'like_with_tweet_author.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'attachments_media_keys',
                'created_at',
                'id',
                'liked_tweet_author_id',
                'liked_tweet_id',
                'timestamp_ms',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['attachments.media_keys', 'liked_tweet_author_id', 'liked_tweet_id']),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alt_text',
                'duration_ms',
                'height',
                'media_key',
                'non_public_metrics',
                'organic_metrics',
                'preview_image_url',
                'promoted_metrics',
                'public_metrics',
                'type',
                'url',
                'variants',
                'width',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'affiliation',
                'confirmed_email',
                'connection_status',
                'created_at',
                'description',
                'entities',
                'id',
                'is_identity_verified',
                'location',
                'most_recent_tweet_id',
                'name',
                'parody',
                'pinned_tweet_id',
                'profile_banner_url',
                'profile_image_url',
                'protected',
                'public_metrics',
                'receives_your_dm',
                'subscription',
                'subscription_type',
                'url',
                'username',
                'verified',
                'verified_followers_count',
                'verified_type',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article',
                'attachments',
                'author_id',
                'card_uri',
                'community_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'display_text_range',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'matched_media_notes',
                'media_metadata',
                'non_public_metrics',
                'note_request_suggestions',
                'note_tweet',
                'organic_metrics',
                'paid_partnership',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'scopes',
                'source',
                'suggested_source_links',
                'suggested_source_links_with_counts',
                'text',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(StreamLikesFirehoseResponseSchema),
  get2LikesSample10Stream: oc
    .route({
      method: 'GET',
      path: '/2/likes/sample10/stream',
      tags: ['Stream'],
      summary: 'Stream Sampled Likes',
      description: 'Streams a 10% sample of public Likes in real-time.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'like_with_tweet_author.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'attachments_media_keys',
                'created_at',
                'id',
                'liked_tweet_author_id',
                'liked_tweet_id',
                'timestamp_ms',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['attachments.media_keys', 'liked_tweet_author_id', 'liked_tweet_id']),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alt_text',
                'duration_ms',
                'height',
                'media_key',
                'non_public_metrics',
                'organic_metrics',
                'preview_image_url',
                'promoted_metrics',
                'public_metrics',
                'type',
                'url',
                'variants',
                'width',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'affiliation',
                'confirmed_email',
                'connection_status',
                'created_at',
                'description',
                'entities',
                'id',
                'is_identity_verified',
                'location',
                'most_recent_tweet_id',
                'name',
                'parody',
                'pinned_tweet_id',
                'profile_banner_url',
                'profile_image_url',
                'protected',
                'public_metrics',
                'receives_your_dm',
                'subscription',
                'subscription_type',
                'url',
                'username',
                'verified',
                'verified_followers_count',
                'verified_type',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article',
                'attachments',
                'author_id',
                'card_uri',
                'community_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'display_text_range',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'matched_media_notes',
                'media_metadata',
                'non_public_metrics',
                'note_request_suggestions',
                'note_tweet',
                'organic_metrics',
                'paid_partnership',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'scopes',
                'source',
                'suggested_source_links',
                'suggested_source_links_with_counts',
                'text',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(StreamLikesSample10ResponseSchema),
  post2Lists: oc
    .route({
      method: 'POST',
      path: '/2/lists',
      tags: ['Lists'],
      summary: 'Create List',
      description: 'Creates a new List for the authenticated user.',
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(CreateListsRequestSchema)
    .output(CreateListsResponseSchema),
  get2ListsId: oc
    .route({
      method: 'GET',
      path: '/2/lists/{id}',
      tags: ['Lists'],
      summary: 'Get List by ID',
      description: 'Retrieves details of a specific List by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: ListIdSchema,
        'list.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'private',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a List object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('owner_id')),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(GetListsByIdResponseSchema),
  put2ListsId: oc
    .route({
      method: 'PUT',
      path: '/2/lists/{id}',
      tags: ['Lists'],
      summary: 'Update List',
      description:
        'Updates the details of a specific List owned by the authenticated user by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: ListIdSchema,
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('New description for the List (up to 100 characters).'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25)),
            v.description('New name for the List (1-25 characters).'),
          ),
        ),
        private: v.optional(v.pipe(v.boolean(), v.description('Whether the List is private.'))),
      }),
    )
    .output(UpdateListsResponseSchema),
  delete2ListsId: oc
    .route({
      method: 'DELETE',
      path: '/2/lists/{id}',
      tags: ['Lists'],
      summary: 'Delete List',
      description: 'Deletes a specific List owned by the authenticated user by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: ListIdSchema }))
    .output(DeleteListsResponseSchema),
  get2ListsIdFollowers: oc
    .route({
      method: 'GET',
      path: '/2/lists/{id}/followers',
      tags: ['Lists'],
      summary: 'Get List Followers',
      description: 'Retrieves a list of Users who follow a specific List by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: ListIdSchema,
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetListsFollowersResponseSchema),
  get2ListsIdMembers: oc
    .route({
      method: 'GET',
      path: '/2/lists/{id}/members',
      tags: ['Lists'],
      summary: 'Get List Members',
      description: 'Retrieves a list of Users who are members of a specific List by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: ListIdSchema,
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetListsMembersResponseSchema),
  post2ListsIdMembers: oc
    .route({
      method: 'POST',
      path: '/2/lists/{id}/members',
      tags: ['Lists'],
      summary: 'Add List Member',
      description: 'Adds a User to a specific List by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: ListIdSchema, user_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(AddListsMemberResponseSchema),
  delete2ListsIdMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/2/lists/{id}/members/{user_id}',
      tags: ['Lists'],
      summary: 'Remove List Member',
      description: 'Removes a User from a List by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: ListIdSchema, user_id: UserIdSchema }))
    .output(RemoveListsMemberByUserIdResponseSchema),
  get2ListsIdTweets: oc
    .route({
      method: 'GET',
      path: '/2/lists/{id}/tweets',
      tags: ['Lists'],
      summary: 'Get List Posts',
      description: 'Retrieves a list of Posts associated with a specific List by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: ListIdSchema,
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetListsPostsResponseSchema),
  get2Media: oc
    .route({
      method: 'GET',
      path: '/2/media',
      tags: ['Media'],
      summary: 'Get Media by Media Keys',
      description: 'Retrieves details of Media files by their media keys.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        media_keys: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^([0-9]+)_([0-9]+)$/))),
          v.minLength(1),
          v.maxLength(100),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
      }),
    )
    .output(GetMediaByMediaKeysResponseSchema),
  post2MediaAmplifyPosts: oc
    .route({
      method: 'POST',
      path: '/2/media/amplify/posts',
      tags: ['Media'],
      summary: 'Add Post to Amplify Programs',
      description:
        "Publishes one of the authenticated user's video posts into one or more active Amplify pre-roll programs the user is enrolled in as a publisher.",
      successDescription: 'The request has succeeded.',
    })
    .input(AddPostToAmplifyProgramsRequestSchema)
    .output(AddPostToAmplifyProgramsResponseSchema),
  get2MediaAmplifyPrograms: oc
    .route({
      method: 'GET',
      path: '/2/media/amplify/programs',
      tags: ['Media'],
      summary: 'Get Amplify Programs',
      description:
        'Returns the Amplify pre-roll programs the authenticated user is enrolled in as a publisher.',
      successDescription: 'The request has succeeded.',
    })
    .output(GetAmplifyProgramsResponseSchema),
  get2MediaAmplifyProgramsProgramId: oc
    .route({
      method: 'GET',
      path: '/2/media/amplify/programs/{program_id}',
      tags: ['Media'],
      summary: 'Get Amplify Program',
      description:
        'Returns one Amplify pre-roll program the authenticated user is enrolled in as a publisher. A program the user is not enrolled in is reported as not found.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ program_id: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/)) }))
    .output(GetAmplifyProgramResponseSchema),
  get2MediaAmplifyProgramsProgramIdPosts: oc
    .route({
      method: 'GET',
      path: '/2/media/amplify/programs/{program_id}/posts',
      tags: ['Media'],
      summary: 'Get Amplify Program Posts',
      description:
        'Returns the posts published into an Amplify pre-roll program the authenticated user is enrolled in as a publisher.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ program_id: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/)) }))
    .output(GetAmplifyProgramPostsResponseSchema),
  get2MediaAnalytics: oc
    .route({
      method: 'GET',
      path: '/2/media/analytics',
      tags: ['Media'],
      summary: 'Get Media Analytics',
      description: 'Retrieves analytics data for media.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        media_keys: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^([0-9]+)_([0-9]+)$/))),
          v.minLength(1),
          v.maxLength(100),
        ),
        start_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        granularity: v.optional(v.optional(v.picklist(['hourly', 'daily', 'total']), 'daily')),
        'media_analytics.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'cta_url_clicks',
                  'cta_watch_clicks',
                  'media_key',
                  'play_from_tap',
                  'playback25',
                  'playback50',
                  'playback75',
                  'playback_complete',
                  'playback_start',
                  'timestamp',
                  'timestamped_metrics',
                  'video_views',
                  'watch_time_ms',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a MediaAnalytics object.'),
          ),
        ),
      }),
    )
    .output(GetMediaAnalyticsResponseSchema),
  post2MediaLibrary: oc
    .route({
      method: 'POST',
      path: '/2/media/library',
      tags: ['Media'],
      summary: 'Add Media to Library',
      description:
        "Adds previously uploaded media to the authenticated user's Media Library with its library metadata. The user must own the media. Geo restrictions, content expiry, the preview image and the audience policy are set with the Media metadata endpoint.",
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(AddMediaToLibraryRequestSchema)
    .output(AddMediaToLibraryResponseSchema),
  get2MediaLibraryCategories: oc
    .route({
      method: 'GET',
      path: '/2/media/library/categories',
      tags: ['Media'],
      summary: 'Get Media Library Categories',
      description:
        'Returns the video categories a publisher can assign to a media library item and the advertiser categories whose ads can be blocked from running against it.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        lang: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/))),
      }),
    )
    .output(GetMediaLibraryCategoriesResponseSchema),
  put2MediaLibraryMediaKey: oc
    .route({
      method: 'PUT',
      path: '/2/media/library/{media_key}',
      tags: ['Media'],
      summary: 'Update Media Library Item',
      description:
        "Updates the library metadata of an item in the authenticated user's Media Library. Only the fields sent are changed; the others keep their values. Geo restrictions, content expiry, the preview image and the audience policy are set with the Media metadata endpoint.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        media_key: v.pipe(v.string(), v.regex(/^[0-9]+_[0-9]+$/)),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description('Description shown with the video in the player card.'),
          ),
        ),
        label: v.optional(v.pipe(v.string(), v.description('Label of the item in the library.'))),
        monetization: v.optional(UpdateMediaInLibraryMonetizationSchema),
        name: v.optional(v.pipe(v.string(), v.description('Name of the item in the library.'))),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(70)),
            v.description('Title shown with the video in the player card.'),
          ),
        ),
      }),
    )
    .output(UpdateMediaInLibraryResponseSchema),
  delete2MediaLibraryMediaKey: oc
    .route({
      method: 'DELETE',
      path: '/2/media/library/{media_key}',
      tags: ['Media'],
      summary: 'Remove Media Library Item',
      description:
        "Removes an item from the authenticated user's Media Library. Posts scheduled through the API that have not yet been published and still use the media are cancelled. Published posts and the underlying media are not affected.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ media_key: v.pipe(v.string(), v.regex(/^[0-9]+_[0-9]+$/)) }))
    .output(RemoveMediaFromLibraryResponseSchema),
  post2MediaMetadata: oc
    .route({
      method: 'POST',
      path: '/2/media/metadata',
      tags: ['Media'],
      summary: 'Create Media Metadata',
      description: 'Creates metadata for a Media file.',
      successDescription: 'The request has succeeded.',
    })
    .input(CreateMediaMetadataRequestSchema)
    .output(CreateMediaMetadataResponseSchema),
  post2MediaSubtitles: oc
    .route({
      method: 'POST',
      path: '/2/media/subtitles',
      tags: ['Media'],
      summary: 'Create Media Subtitles',
      description: 'Creates subtitles for a specific Media file.',
      successDescription: 'The request has succeeded.',
    })
    .input(CreateMediaSubtitlesRequestSchema)
    .output(CreateMediaSubtitlesResponseSchema),
  delete2MediaSubtitles: oc
    .route({
      method: 'DELETE',
      path: '/2/media/subtitles',
      tags: ['Media'],
      summary: 'Delete Media Subtitles',
      description: 'Deletes subtitles for a specific Media file.',
      successDescription: 'The request has succeeded.',
    })
    .input(DeleteMediaSubtitlesRequestSchema)
    .output(DeleteMediaSubtitlesResponseSchema),
  get2MediaUpload: oc
    .route({
      method: 'GET',
      path: '/2/media/upload',
      tags: ['Media'],
      summary: 'Get Media Upload Status',
      description:
        "Returns how far X has processed an uploaded media file, in processing_info.state: pending, in_progress, succeeded or failed. Call it after Finalize Media Upload returns processing_info, waiting check_after_secs between calls, until the state is succeeded. A failed state means the media can't be used.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ media_id: MediaIdSchema, command: v.optional(v.literal('STATUS')) }))
    .output(GetMediaUploadStatusResponseSchema),
  post2MediaUpload: oc
    .route({
      method: 'POST',
      path: '/2/media/upload',
      tags: ['Media'],
      summary: 'Upload Media',
      description:
        'Uploads a media file in one request and returns its id. Send the file base64-encoded in media (raw bytes in multipart bodies). For a Post, set media_category to tweet_image (JPG, PNG, GIF or WEBP, up to 5 MB) or tweet_gif, then pass the returned id in media.media_ids on Create or Edit Post. DM media uses dm_image or dm_gif. For video, use Initialize Media Upload.',
      successDescription: 'The request has succeeded.',
    })
    .input(MediaUploadRequestSchema)
    .output(MediaUploadResponseSchema),
  post2MediaUploadInitialize: oc
    .route({
      method: 'POST',
      path: '/2/media/upload/initialize',
      tags: ['Media'],
      summary: 'Initialize Media Upload',
      description:
        "Starts a chunked media upload and returns its id. Use it for video and for other files too large for one request. For a video on a Post, set media_category to tweet_video, media_type to the file's type (for example video/mp4) and total_bytes to the file's size. Send the file with Append Media Upload, call Finalize Media Upload, then pass the id in media.media_ids on Create or Edit Post.",
      successDescription: 'The request has succeeded.',
    })
    .input(InitializeMediaUploadRequestSchema)
    .output(InitializeMediaUploadResponseSchema),
  post2MediaUploadIdAppend: oc
    .route({
      method: 'POST',
      path: '/2/media/upload/{id}/append',
      tags: ['Media'],
      summary: 'Append Media Upload',
      description:
        'Appends one segment of the file to a chunked upload. Send the segment base64-encoded in media (raw bytes in multipart bodies) and its position in the file in segment_index, counting from 0. A segment can be up to 8 MB; in a JSON body keep it to 4 MB or less, because base64 adds a third. After the last segment, call Finalize Media Upload.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        media: v.pipe(
          v.union([v.file(), v.string()]),
          v.description(
            'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
          ),
        ),
        segment_index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9999)),
          v.description("The segment's position in the file, counting from 0."),
        ),
      }),
    )
    .output(AppendMediaUploadResponseSchema),
  post2MediaUploadIdFinalize: oc
    .route({
      method: 'POST',
      path: '/2/media/upload/{id}/finalize',
      tags: ['Media'],
      summary: 'Finalize Media Upload',
      description:
        'Completes a chunked upload once every segment is appended. For video the result carries processing_info: the media can go on a Post only when its state is succeeded, so call Get Media Upload Status until it is. A result without processing_info is ready to use.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(FinalizeMediaUploadResponseSchema),
  get2MediaMediaKey: oc
    .route({
      method: 'GET',
      path: '/2/media/{media_key}',
      tags: ['Media'],
      summary: 'Get Media by Media Key',
      description: 'Retrieves details of a specific Media file by its media key.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        media_key: v.pipe(v.string(), v.regex(/^([0-9]+)_([0-9]+)$/)),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
      }),
    )
    .output(GetMediaByMediaKeyResponseSchema),
  get2NewsSearch: oc
    .route({
      method: 'GET',
      path: '/2/news/search',
      tags: ['News'],
      summary: 'Search News',
      description: 'Retrieves a list of News stories matching the specified search query.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        max_age_hours: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 720 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(720),
              ),
              '168',
            ),
            v.metadata({ default: 168 }),
          ),
        ),
        'news.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'category',
                  'cluster_posts_results',
                  'contexts',
                  'contexts',
                  'contexts',
                  'contexts',
                  'disclaimer',
                  'hook',
                  'id',
                  'keywords',
                  'name',
                  'summary',
                  'updated_at',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a News object.'),
          ),
        ),
      }),
    )
    .output(SearchNewsResponseSchema),
  get2NewsId: oc
    .route({
      method: 'GET',
      path: '/2/news/{id}',
      tags: ['News'],
      summary: 'Get News Stories by ID',
      description: 'Retrieves news story by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        'news.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'category',
                  'cluster_posts_results',
                  'contexts',
                  'contexts',
                  'contexts',
                  'contexts',
                  'disclaimer',
                  'hook',
                  'id',
                  'keywords',
                  'name',
                  'summary',
                  'updated_at',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a News object.'),
          ),
        ),
      }),
    )
    .output(GetNewsResponseSchema),
  post2Notes: oc
    .route({
      method: 'POST',
      path: '/2/notes',
      tags: ['Community Notes'],
      summary: 'Create a Community Note',
      description:
        'Creates a Community Note on a Post. With test_mode set to true, the note is only for testing and is not publicly visible.',
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(CreateCommunityNotesRequestSchema)
    .output(CreateCommunityNotesResponseSchema),
  post2NotesEvaluate: oc
    .route({
      method: 'POST',
      path: '/2/notes/evaluate',
      tags: ['Community Notes'],
      summary: 'Evaluate a Community Note',
      description:
        'Evaluates the text of a proposed Community Note on a Post and returns its claim-opinion score.',
      successDescription: 'The request has succeeded.',
    })
    .input(EvaluateCommunityNotesRequestSchema)
    .output(EvaluateCommunityNotesResponseSchema),
  get2NotesSearchNotesWritten: oc
    .route({
      method: 'GET',
      path: '/2/notes/search/notes_written',
      tags: ['Community Notes'],
      summary: 'Search for Community Notes Written',
      description: 'Retrieves the Community Notes written by the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        test_mode: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'note.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['id', 'info', 'scoring_status', 'status', 'test_result'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Note object.'),
          ),
        ),
      }),
    )
    .output(SearchCommunityNotesWrittenResponseSchema),
  get2NotesSearchPostsEligibleForNotes: oc
    .route({
      method: 'GET',
      path: '/2/notes/search/posts_eligible_for_notes',
      tags: ['Community Notes'],
      summary: 'Search for Posts Eligible for Community Notes',
      description: 'Retrieves Posts that are eligible for Community Notes.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        test_mode: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        post_selection: v.optional(v.string()),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(SearchEligiblePostsResponseSchema),
  delete2NotesId: oc
    .route({
      method: 'DELETE',
      path: '/2/notes/{id}',
      tags: ['Community Notes'],
      summary: 'Delete a Community Note',
      description: 'Deletes a community note.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: NoteIdSchema }))
    .output(DeleteCommunityNotesResponseSchema),
  get2OpenapiJson: oc
    .route({
      method: 'GET',
      path: '/2/openapi.json',
      tags: ['General'],
      summary: 'Get OpenAPI Spec',
      description:
        'Retrieves the full OpenAPI Specification in JSON format. (See https://github.com/OAI/OpenAPI-Specification/blob/master/README.md)',
      successDescription: 'The request was successful',
    })
    .output(v.object({})),
  get2PostsDrafts: oc
    .route({
      method: 'GET',
      path: '/2/posts/drafts',
      tags: ['Posts'],
      summary: 'Get Post Drafts',
      description:
        "Returns the authenticated user's Post drafts, newest first, in the fields of the Create or Edit Post body. thread holds the Posts after the first. A draft with unsupported_content is not listed in full: do not publish it from this list or delete it unless the user asks. Needs the tweet.write scope.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
      }),
    )
    .output(GetPostDraftsResponseSchema),
  post2PostsDrafts: oc
    .route({
      method: 'POST',
      path: '/2/posts/drafts',
      tags: ['Posts'],
      summary: 'Create Post Draft',
      description:
        "Saves a Post draft to the authenticated user's X account without publishing it. Takes the body of Create or Edit Post, of which a draft stores text, media with tagged users, a reply and the AI and paid partnership disclosures. Any other field that is set is a 400 that names it.",
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(CreatePostDraftRequestSchema)
    .output(CreatePostDraftResponseSchema),
  delete2PostsDraftsId: oc
    .route({
      method: 'DELETE',
      path: '/2/posts/drafts/{id}',
      tags: ['Posts'],
      summary: 'Delete Post Draft',
      description:
        "Deletes one of the authenticated user's Post drafts by its ID. The whole draft is deleted, including any part Get Post Drafts does not list, and cannot be restored. An ID that is not one of the user's drafts also returns deleted: true.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(DeletePostDraftResponseSchema),
  get2Region: oc
    .route({
      method: 'GET',
      path: '/2/region',
      tags: ['Broadcasts'],
      summary: 'Get the Ingest Region',
      description:
        'Returns the ingest region nearest the server handling the request. Pass it as `region` when creating a stream source to ingest there.',
      successDescription: 'The request has succeeded.',
    })
    .output(GetRegionResponseSchema),
  get2Sources: oc
    .route({
      method: 'GET',
      path: '/2/sources',
      tags: ['Broadcasts'],
      summary: 'List Stream Sources',
      description:
        "Returns the authenticated user's RTMP/RTMPS stream sources. A source's `id` is the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Stream keys are not included; read one with GET /2/sources/:id/stream_key.",
      successDescription: 'The request has succeeded.',
    })
    .output(ListSourcesResponseSchema),
  post2Sources: oc
    .route({
      method: 'POST',
      path: '/2/sources',
      tags: ['Broadcasts'],
      summary: 'Create a Stream Source',
      description:
        'Creates a persistent RTMP/RTMPS ingest point for the authenticated user. Push an encoder to `rtmps_url` with the returned `stream_key`. This is the only response that includes the stream key; read it later with GET /2/sources/:id/stream_key.',
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(CreateSourceRequestSchema)
    .output(CreateSourceResponseSchema),
  get2SourcesId: oc
    .route({
      method: 'GET',
      path: '/2/sources/{id}',
      tags: ['Broadcasts'],
      summary: 'Get a Stream Source',
      description:
        "Returns one of the authenticated user's stream sources. Poll it after starting an encoder and wait for `is_stream_active` before going live. The stream key is not included; read it with GET /2/sources/:id/stream_key.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(GetSourceResponseSchema),
  put2SourcesId: oc
    .route({
      method: 'PUT',
      path: '/2/sources/{id}',
      tags: ['Broadcasts'],
      summary: 'Rename a Stream Source',
      description: "Renames one of the authenticated user's stream sources.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('New label for the source.'),
        ),
      }),
    )
    .output(UpdateSourceResponseSchema),
  delete2SourcesId: oc
    .route({
      method: 'DELETE',
      path: '/2/sources/{id}',
      tags: ['Broadcasts'],
      summary: 'Delete a Stream Source',
      description: "Deletes one of the authenticated user's stream sources.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(DeleteSourceResponseSchema),
  get2SourcesIdStreamKey: oc
    .route({
      method: 'GET',
      path: '/2/sources/{id}/stream_key',
      tags: ['Broadcasts'],
      summary: "Get a Stream Source's Stream Key",
      description:
        "Returns the stream key of one of the authenticated user's stream sources. The stream key is a credential: anyone with it can stream to the source, so keep it out of logs, URLs and client-side code.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.string() }))
    .output(GetSourceStreamKeyResponseSchema),
  get2Spaces: oc
    .route({
      method: 'GET',
      path: '/2/spaces',
      tags: ['Spaces'],
      summary: 'Get Spaces by IDs',
      description: 'Retrieves details of multiple Spaces by their IDs.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/))),
          v.minLength(1),
          v.maxLength(100),
        ),
        'space.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'ended_at',
                  'id',
                  'is_ticketed',
                  'lang',
                  'participant_count',
                  'scheduled_start',
                  'started_at',
                  'state',
                  'subscriber_count',
                  'title',
                  'updated_at',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Space object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'creator_id',
                'host_ids',
                'invited_user_ids',
                'speaker_ids',
                'topic_ids',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'topic.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['description', 'id', 'name'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Topic object.'),
          ),
        ),
      }),
    )
    .output(GetSpacesByIdsResponseSchema),
  get2SpacesByCreatorIds: oc
    .route({
      method: 'GET',
      path: '/2/spaces/by/creator_ids',
      tags: ['Spaces'],
      summary: 'Get Spaces by Creator IDs',
      description: 'Retrieves details of Spaces created by specified User IDs.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        user_ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
          v.minLength(1),
          v.maxLength(100),
        ),
        'space.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'ended_at',
                  'id',
                  'is_ticketed',
                  'lang',
                  'participant_count',
                  'scheduled_start',
                  'started_at',
                  'state',
                  'subscriber_count',
                  'title',
                  'updated_at',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Space object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'creator_id',
                'host_ids',
                'invited_user_ids',
                'speaker_ids',
                'topic_ids',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'topic.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['description', 'id', 'name'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Topic object.'),
          ),
        ),
      }),
    )
    .output(GetSpacesByCreatorIdsResponseSchema),
  get2SpacesSearch: oc
    .route({
      method: 'GET',
      path: '/2/spaces/search',
      tags: ['Spaces'],
      summary: 'Search Spaces',
      description: 'Retrieves a list of Spaces matching the specified search query.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        state: v.optional(v.optional(v.picklist(['live', 'scheduled', 'all']), 'all')),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        'space.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'ended_at',
                  'id',
                  'is_ticketed',
                  'lang',
                  'participant_count',
                  'scheduled_start',
                  'started_at',
                  'state',
                  'subscriber_count',
                  'title',
                  'updated_at',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Space object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'creator_id',
                'host_ids',
                'invited_user_ids',
                'speaker_ids',
                'topic_ids',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'topic.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['description', 'id', 'name'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Topic object.'),
          ),
        ),
      }),
    )
    .output(SearchSpacesResponseSchema),
  get2SpacesId: oc
    .route({
      method: 'GET',
      path: '/2/spaces/{id}',
      tags: ['Spaces'],
      summary: 'Get Space by ID',
      description: 'Retrieves details of a specific Space by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        'space.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'ended_at',
                  'id',
                  'is_ticketed',
                  'lang',
                  'participant_count',
                  'scheduled_start',
                  'started_at',
                  'state',
                  'subscriber_count',
                  'title',
                  'updated_at',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Space object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'creator_id',
                'host_ids',
                'invited_user_ids',
                'speaker_ids',
                'topic_ids',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'topic.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['description', 'id', 'name'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Topic object.'),
          ),
        ),
      }),
    )
    .output(GetSpacesByIdResponseSchema),
  get2SpacesIdBuyers: oc
    .route({
      method: 'GET',
      path: '/2/spaces/{id}/buyers',
      tags: ['Spaces'],
      summary: 'Get Space Ticket Buyers',
      description: 'Retrieves a list of Users who purchased tickets to a specific Space by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(16))),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetSpacesBuyersResponseSchema),
  get2SpacesIdTweets: oc
    .route({
      method: 'GET',
      path: '/2/spaces/{id}/tweets',
      tags: ['Spaces'],
      summary: 'Get Space Posts',
      description: 'Retrieves a list of Posts shared in a specific Space by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetSpacesPostsResponseSchema),
  get2TrendsByWoeidWoeid: oc
    .route({
      method: 'GET',
      path: '/2/trends/by/woeid/{woeid}',
      tags: ['Trends'],
      summary: 'Get Trends by WOEID',
      description:
        'Retrieves trending topics for a specific location identified by its WOEID. `meta.location` describes that location: its `woeid` and `name`, and when they are known its `country`, `country_code`, `place_type` (`town`, `country` or `supername`) and `parent_id`, the WOEID of the place that contains it.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        woeid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        max_trends: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(50),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'trend.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['trend_name', 'tweet_count'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Trend object.'),
          ),
        ),
      }),
    )
    .output(GetTrendsByWoeidResponseSchema),
  get2TrendsLocations: oc
    .route({
      method: 'GET',
      path: '/2/trends/locations',
      tags: ['Trends'],
      summary: 'Get Trend Locations',
      description:
        'Retrieves every location that has trends. Each location has a WOEID to pass to `GET /2/trends/by/woeid/{woeid}`. The list is short and is returned whole, so the route takes no paging parameters.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        'trend_location.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['country', 'country_code', 'name', 'parent_id', 'place_type', 'woeid']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a TrendLocation object.'),
          ),
        ),
      }),
    )
    .output(GetTrendsLocationsResponseSchema),
  get2Tweets: oc
    .route({
      method: 'GET',
      path: '/2/tweets',
      tags: ['Posts'],
      summary: 'Get Posts by IDs',
      description: 'Retrieves details of multiple Posts by their IDs.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PostIdSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetPostsByIdsResponseSchema),
  post2Tweets: oc
    .route({
      method: 'POST',
      path: '/2/tweets',
      tags: ['Posts'],
      summary: 'Create or Edit Post',
      description:
        "Creates a new Post for the authenticated user, or edits an existing Post when edit_options are provided. Media in media.media_ids is attached in the order given; get the ids by uploading each image with Upload Media, or a video with Initialize Media Upload. Supports paid partnership disclosure via the paid_partnership field. To share a clip of another Post's video, set clip to that Post's id and a range of 5 to 60 seconds.",
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(CreatePostsRequestSchema)
    .output(CreatePostsResponseSchema),
  get2TweetsAnalytics: oc
    .route({
      method: 'GET',
      path: '/2/tweets/analytics',
      tags: ['Posts'],
      summary: 'Get Post Analytics',
      description: 'Retrieves analytics data for specified Posts within a defined time range.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AnalyticsIdSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
        start_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        granularity: v.optional(
          v.optional(v.picklist(['hourly', 'weekly', 'daily', 'total']), 'total'),
        ),
        'analytics.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'app_install_attempts',
                  'app_opens',
                  'bookmarks',
                  'detail_expands',
                  'email_tweet',
                  'engagements',
                  'follows',
                  'hashtag_clicks',
                  'id',
                  'impressions',
                  'likes',
                  'media_views',
                  'permalink_clicks',
                  'quote_tweets',
                  'replies',
                  'retweets',
                  'shares',
                  'timestamp',
                  'timestamped_metrics',
                  'unfollows',
                  'unlikes',
                  'url_clicks',
                  'user_profile_clicks',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Analytics object.'),
          ),
        ),
      }),
    )
    .output(GetPostsAnalyticsResponseSchema),
  get2TweetsComplianceStream: oc
    .route({
      method: 'GET',
      path: '/2/tweets/compliance/stream',
      tags: ['Stream'],
      summary: 'Stream Posts Compliance Data',
      description: 'Streams all compliance data related to Posts.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(4),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(StreamPostsComplianceResponseSchema),
  get2TweetsCountsAll: oc
    .route({
      method: 'GET',
      path: '/2/tweets/counts/all',
      tags: ['Posts'],
      summary: 'Get Count of All Posts',
      description:
        'Retrieves the count of Posts matching a search query from the full archive.\n\nAt most one of `pagination_token`, `next_token` may be provided.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        until_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        granularity: v.optional(v.optional(v.picklist(['minute', 'hour', 'day']), 'hour')),
        'search_count.fields': v.optional(v.string()),
      }),
    )
    .output(GetPostsCountsAllResponseSchema),
  get2TweetsCountsRecent: oc
    .route({
      method: 'GET',
      path: '/2/tweets/counts/recent',
      tags: ['Posts'],
      summary: 'Get Count of Recent Posts',
      description:
        'Retrieves the count of Posts from the last 7 days matching a search query.\n\nAt most one of `pagination_token`, `next_token` may be provided.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        until_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        granularity: v.optional(v.optional(v.picklist(['minute', 'hour', 'day']), 'hour')),
        'search_count.fields': v.optional(v.string()),
      }),
    )
    .output(GetPostsCountsRecentResponseSchema),
  get2TweetsFirehoseStream: oc
    .route({
      method: 'GET',
      path: '/2/tweets/firehose/stream',
      tags: ['Stream'],
      summary: 'Stream All Posts',
      description: 'Streams all public Posts in real-time.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article',
                'attachments',
                'author_id',
                'card_uri',
                'community_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'display_text_range',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'matched_media_notes',
                'media_metadata',
                'non_public_metrics',
                'note_request_suggestions',
                'note_tweet',
                'organic_metrics',
                'paid_partnership',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'scopes',
                'source',
                'suggested_source_links',
                'suggested_source_links_with_counts',
                'text',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'entities.note.mentions.username',
                'referenced_tweets.id',
                'referenced_tweets.id.attachments.media_keys',
                'referenced_tweets.id.author_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alt_text',
                'duration_ms',
                'height',
                'media_key',
                'non_public_metrics',
                'organic_metrics',
                'preview_image_url',
                'promoted_metrics',
                'public_metrics',
                'type',
                'url',
                'variants',
                'width',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'affiliation',
                'confirmed_email',
                'connection_status',
                'created_at',
                'description',
                'entities',
                'id',
                'is_identity_verified',
                'location',
                'most_recent_tweet_id',
                'name',
                'parody',
                'pinned_tweet_id',
                'profile_banner_url',
                'profile_image_url',
                'protected',
                'public_metrics',
                'receives_your_dm',
                'subscription',
                'subscription_type',
                'url',
                'username',
                'verified',
                'verified_followers_count',
                'verified_type',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(20),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(StreamPostsFirehoseResponseSchema),
  get2TweetsFirehoseStreamLangEn: oc
    .route({
      method: 'GET',
      path: '/2/tweets/firehose/stream/lang/en',
      tags: ['Stream'],
      summary: 'Stream English Posts',
      description: 'Streams all public English-language Posts in real-time.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article',
                'attachments',
                'author_id',
                'card_uri',
                'community_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'display_text_range',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'matched_media_notes',
                'media_metadata',
                'non_public_metrics',
                'note_request_suggestions',
                'note_tweet',
                'organic_metrics',
                'paid_partnership',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'scopes',
                'source',
                'suggested_source_links',
                'suggested_source_links_with_counts',
                'text',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'entities.note.mentions.username',
                'referenced_tweets.id',
                'referenced_tweets.id.attachments.media_keys',
                'referenced_tweets.id.author_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alt_text',
                'duration_ms',
                'height',
                'media_key',
                'non_public_metrics',
                'organic_metrics',
                'preview_image_url',
                'promoted_metrics',
                'public_metrics',
                'type',
                'url',
                'variants',
                'width',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'affiliation',
                'confirmed_email',
                'connection_status',
                'created_at',
                'description',
                'entities',
                'id',
                'is_identity_verified',
                'location',
                'most_recent_tweet_id',
                'name',
                'parody',
                'pinned_tweet_id',
                'profile_banner_url',
                'profile_image_url',
                'protected',
                'public_metrics',
                'receives_your_dm',
                'subscription',
                'subscription_type',
                'url',
                'username',
                'verified',
                'verified_followers_count',
                'verified_type',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 8 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(8),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(StreamPostsFirehoseEnResponseSchema),
  get2TweetsFirehoseStreamLangJa: oc
    .route({
      method: 'GET',
      path: '/2/tweets/firehose/stream/lang/ja',
      tags: ['Stream'],
      summary: 'Stream Japanese Posts',
      description: 'Streams all public Japanese-language Posts in real-time.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article',
                'attachments',
                'author_id',
                'card_uri',
                'community_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'display_text_range',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'matched_media_notes',
                'media_metadata',
                'non_public_metrics',
                'note_request_suggestions',
                'note_tweet',
                'organic_metrics',
                'paid_partnership',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'scopes',
                'source',
                'suggested_source_links',
                'suggested_source_links_with_counts',
                'text',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'entities.note.mentions.username',
                'referenced_tweets.id',
                'referenced_tweets.id.attachments.media_keys',
                'referenced_tweets.id.author_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alt_text',
                'duration_ms',
                'height',
                'media_key',
                'non_public_metrics',
                'organic_metrics',
                'preview_image_url',
                'promoted_metrics',
                'public_metrics',
                'type',
                'url',
                'variants',
                'width',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'affiliation',
                'confirmed_email',
                'connection_status',
                'created_at',
                'description',
                'entities',
                'id',
                'is_identity_verified',
                'location',
                'most_recent_tweet_id',
                'name',
                'parody',
                'pinned_tweet_id',
                'profile_banner_url',
                'profile_image_url',
                'protected',
                'public_metrics',
                'receives_your_dm',
                'subscription',
                'subscription_type',
                'url',
                'username',
                'verified',
                'verified_followers_count',
                'verified_type',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(StreamPostsFirehoseJaResponseSchema),
  get2TweetsFirehoseStreamLangKo: oc
    .route({
      method: 'GET',
      path: '/2/tweets/firehose/stream/lang/ko',
      tags: ['Stream'],
      summary: 'Stream Korean Posts',
      description: 'Streams all public Korean-language Posts in real-time.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article',
                'attachments',
                'author_id',
                'card_uri',
                'community_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'display_text_range',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'matched_media_notes',
                'media_metadata',
                'non_public_metrics',
                'note_request_suggestions',
                'note_tweet',
                'organic_metrics',
                'paid_partnership',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'scopes',
                'source',
                'suggested_source_links',
                'suggested_source_links_with_counts',
                'text',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'entities.note.mentions.username',
                'referenced_tweets.id',
                'referenced_tweets.id.attachments.media_keys',
                'referenced_tweets.id.author_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alt_text',
                'duration_ms',
                'height',
                'media_key',
                'non_public_metrics',
                'organic_metrics',
                'preview_image_url',
                'promoted_metrics',
                'public_metrics',
                'type',
                'url',
                'variants',
                'width',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'affiliation',
                'confirmed_email',
                'connection_status',
                'created_at',
                'description',
                'entities',
                'id',
                'is_identity_verified',
                'location',
                'most_recent_tweet_id',
                'name',
                'parody',
                'pinned_tweet_id',
                'profile_banner_url',
                'profile_image_url',
                'protected',
                'public_metrics',
                'receives_your_dm',
                'subscription',
                'subscription_type',
                'url',
                'username',
                'verified',
                'verified_followers_count',
                'verified_type',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(StreamPostsFirehoseKoResponseSchema),
  get2TweetsFirehoseStreamLangPt: oc
    .route({
      method: 'GET',
      path: '/2/tweets/firehose/stream/lang/pt',
      tags: ['Stream'],
      summary: 'Stream Portuguese Posts',
      description: 'Streams all public Portuguese-language Posts in real-time.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article',
                'attachments',
                'author_id',
                'card_uri',
                'community_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'display_text_range',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'matched_media_notes',
                'media_metadata',
                'non_public_metrics',
                'note_request_suggestions',
                'note_tweet',
                'organic_metrics',
                'paid_partnership',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'scopes',
                'source',
                'suggested_source_links',
                'suggested_source_links_with_counts',
                'text',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'entities.note.mentions.username',
                'referenced_tweets.id',
                'referenced_tweets.id.attachments.media_keys',
                'referenced_tweets.id.author_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alt_text',
                'duration_ms',
                'height',
                'media_key',
                'non_public_metrics',
                'organic_metrics',
                'preview_image_url',
                'promoted_metrics',
                'public_metrics',
                'type',
                'url',
                'variants',
                'width',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'affiliation',
                'confirmed_email',
                'connection_status',
                'created_at',
                'description',
                'entities',
                'id',
                'is_identity_verified',
                'location',
                'most_recent_tweet_id',
                'name',
                'parody',
                'pinned_tweet_id',
                'profile_banner_url',
                'profile_image_url',
                'protected',
                'public_metrics',
                'receives_your_dm',
                'subscription',
                'subscription_type',
                'url',
                'username',
                'verified',
                'verified_followers_count',
                'verified_type',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(StreamPostsFirehosePtResponseSchema),
  get2TweetsLabelStream: oc
    .route({
      method: 'GET',
      path: '/2/tweets/label/stream',
      tags: ['Stream'],
      summary: 'Stream Post Labels',
      description: 'Streams all labeling events applied to Posts.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(StreamLabelsComplianceResponseSchema),
  get2TweetsSampleStream: oc
    .route({
      method: 'GET',
      path: '/2/tweets/sample/stream',
      tags: ['Stream'],
      summary: 'Stream Sampled Posts',
      description: 'Streams a 1% sample of public Posts in real-time.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article',
                'attachments',
                'author_id',
                'card_uri',
                'community_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'display_text_range',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'matched_media_notes',
                'media_metadata',
                'non_public_metrics',
                'note_request_suggestions',
                'note_tweet',
                'organic_metrics',
                'paid_partnership',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'scopes',
                'source',
                'suggested_source_links',
                'suggested_source_links_with_counts',
                'text',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'entities.note.mentions.username',
                'referenced_tweets.id',
                'referenced_tweets.id.attachments.media_keys',
                'referenced_tweets.id.author_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alt_text',
                'duration_ms',
                'height',
                'media_key',
                'non_public_metrics',
                'organic_metrics',
                'preview_image_url',
                'promoted_metrics',
                'public_metrics',
                'type',
                'url',
                'variants',
                'width',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'affiliation',
                'confirmed_email',
                'connection_status',
                'created_at',
                'description',
                'entities',
                'id',
                'is_identity_verified',
                'location',
                'most_recent_tweet_id',
                'name',
                'parody',
                'pinned_tweet_id',
                'profile_banner_url',
                'profile_image_url',
                'protected',
                'public_metrics',
                'receives_your_dm',
                'subscription',
                'subscription_type',
                'url',
                'username',
                'verified',
                'verified_followers_count',
                'verified_type',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(StreamPostsSampleResponseSchema),
  get2TweetsSample10Stream: oc
    .route({
      method: 'GET',
      path: '/2/tweets/sample10/stream',
      tags: ['Stream'],
      summary: 'Stream 10% Sampled Posts',
      description: 'Streams a 10% sample of public Posts in real-time.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article',
                'attachments',
                'author_id',
                'card_uri',
                'community_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'display_text_range',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'matched_media_notes',
                'media_metadata',
                'non_public_metrics',
                'note_request_suggestions',
                'note_tweet',
                'organic_metrics',
                'paid_partnership',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'scopes',
                'source',
                'suggested_source_links',
                'suggested_source_links_with_counts',
                'text',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'entities.note.mentions.username',
                'referenced_tweets.id',
                'referenced_tweets.id.attachments.media_keys',
                'referenced_tweets.id.author_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alt_text',
                'duration_ms',
                'height',
                'media_key',
                'non_public_metrics',
                'organic_metrics',
                'preview_image_url',
                'promoted_metrics',
                'public_metrics',
                'type',
                'url',
                'variants',
                'width',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'affiliation',
                'confirmed_email',
                'connection_status',
                'created_at',
                'description',
                'entities',
                'id',
                'is_identity_verified',
                'location',
                'most_recent_tweet_id',
                'name',
                'parody',
                'pinned_tweet_id',
                'profile_banner_url',
                'profile_image_url',
                'protected',
                'public_metrics',
                'receives_your_dm',
                'subscription',
                'subscription_type',
                'url',
                'username',
                'verified',
                'verified_followers_count',
                'verified_type',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(StreamPostsSample10ResponseSchema),
  get2TweetsSearchAll: oc
    .route({
      method: 'GET',
      path: '/2/tweets/search/all',
      tags: ['Posts'],
      summary: 'Search All Posts',
      description:
        'Retrieves Posts from the full archive matching a search query.\n\nAt most one of `start_time`, `since_id` may be provided. At most one of `end_time`, `until_id` may be provided. At most one of `pagination_token`, `next_token` may be provided.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        until_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(10),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        sort_order: v.optional(v.picklist(['recency', 'relevancy'])),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(SearchPostsAllResponseSchema),
  get2TweetsSearchRecent: oc
    .route({
      method: 'GET',
      path: '/2/tweets/search/recent',
      tags: ['Posts'],
      summary: 'Search Recent Posts',
      description:
        'Retrieves Posts from the last 7 days matching a search query.\n\nAt most one of `start_time`, `since_id` may be provided. At most one of `end_time`, `until_id` may be provided. At most one of `pagination_token`, `next_token` may be provided.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 10, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(10),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        until_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        sort_order: v.optional(v.picklist(['recency', 'relevancy'])),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(SearchPostsRecentResponseSchema),
  get2TweetsSearchStream: oc
    .route({
      method: 'GET',
      path: '/2/tweets/search/stream',
      tags: ['Stream'],
      summary: 'Stream Filtered Posts',
      description: 'Streams Posts in real-time matching the active rule set.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'tweet.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article',
                'attachments',
                'author_id',
                'card_uri',
                'community_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'display_text_range',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'matched_media_notes',
                'media_metadata',
                'non_public_metrics',
                'note_request_suggestions',
                'note_tweet',
                'organic_metrics',
                'paid_partnership',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'scopes',
                'source',
                'suggested_source_links',
                'suggested_source_links_with_counts',
                'text',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'entities.note.mentions.username',
                'referenced_tweets.id',
                'referenced_tweets.id.attachments.media_keys',
                'referenced_tweets.id.author_id',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alt_text',
                'duration_ms',
                'height',
                'media_key',
                'non_public_metrics',
                'organic_metrics',
                'preview_image_url',
                'promoted_metrics',
                'public_metrics',
                'type',
                'url',
                'variants',
                'width',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'affiliation',
                'confirmed_email',
                'connection_status',
                'created_at',
                'description',
                'entities',
                'id',
                'is_identity_verified',
                'location',
                'most_recent_tweet_id',
                'name',
                'parody',
                'pinned_tweet_id',
                'profile_banner_url',
                'profile_image_url',
                'protected',
                'public_metrics',
                'receives_your_dm',
                'subscription',
                'subscription_type',
                'url',
                'username',
                'verified',
                'verified_followers_count',
                'verified_type',
                'withheld',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(StreamPostsResponseSchema),
  get2TweetsSearchStreamRules: oc
    .route({
      method: 'GET',
      path: '/2/tweets/search/stream/rules',
      tags: ['Stream'],
      summary: 'Get Stream Rules',
      description:
        'Returns the active filtered-stream rules for the authenticated app. Provide `ids` to fetch specific rules; omit it to list all rules.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
            v.maxLength(1000),
          ),
        ),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '1000',
            ),
            v.metadata({ default: 1000 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.codePoints(16))),
      }),
    )
    .output(GetRulesResponseSchema),
  post2TweetsSearchStreamRules: oc
    .route({
      method: 'POST',
      path: '/2/tweets/search/stream/rules',
      tags: ['Stream'],
      summary: 'Update Stream Rules',
      description:
        'Adds or deletes rules from the active rule set for the filtered stream. Exactly one of `add`, `delete`, or `?delete_all=true` must be specified. Use `?dry_run=true` to validate without committing.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        dry_run: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        delete_all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        add: v.optional(v.pipe(v.array(UpdateRulesAddSchema), v.description('Rules to add.'))),
        delete: v.optional(UpdateRulesDeleteSchema),
      }),
    )
    .output(UpdateRulesResponseSchema),
  get2TweetsSearchStreamRulesCounts: oc
    .route({
      method: 'GET',
      path: '/2/tweets/search/stream/rules/counts',
      tags: ['Stream'],
      summary: 'Get Stream Rule Counts',
      description: 'Retrieves the count of rules in the active rule set for the filtered stream.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ 'rules_count.fields': v.optional(v.string()) }))
    .output(GetRuleCountsResponseSchema),
  get2TweetsSearchWebhooks: oc
    .route({
      method: 'GET',
      path: '/2/tweets/search/webhooks',
      tags: ['Webhooks'],
      summary: 'Get Stream Links',
      description: 'Get a list of webhook links associated with a filtered stream ruleset.',
      successDescription: 'The request has succeeded.',
    })
    .output(GetWebhooksStreamLinksResponseSchema),
  post2TweetsSearchWebhooksWebhookId: oc
    .route({
      method: 'POST',
      path: '/2/tweets/search/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Create Stream Link',
      description: 'Creates a link to deliver FilteredStream events to the given webhook.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ webhook_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(CreateWebhooksStreamLinkResponseSchema),
  delete2TweetsSearchWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/2/tweets/search/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Delete Stream Link',
      description: 'Deletes the link delivering FilteredStream events to the given webhook.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ webhook_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(DeleteWebhooksStreamLinkResponseSchema),
  get2TweetsId: oc
    .route({
      method: 'GET',
      path: '/2/tweets/{id}',
      tags: ['Posts'],
      summary: 'Get Post by ID',
      description: 'Retrieves details of a specific Post by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: PostIdSchema,
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetPostsByIdResponseSchema),
  delete2TweetsId: oc
    .route({
      method: 'DELETE',
      path: '/2/tweets/{id}',
      tags: ['Posts'],
      summary: 'Delete Post',
      description: 'Deletes a specific Post by its ID, if owned by the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: PostIdSchema }))
    .output(DeletePostsResponseSchema),
  get2TweetsIdLikingUsers: oc
    .route({
      method: 'GET',
      path: '/2/tweets/{id}/liking_users',
      tags: ['Posts'],
      summary: 'Get Liking Users',
      description: 'Retrieves a list of Users who liked a specific Post by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: PostIdSchema,
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetPostsLikingUsersResponseSchema),
  get2TweetsIdQuoteTweets: oc
    .route({
      method: 'GET',
      path: '/2/tweets/{id}/quote_tweets',
      tags: ['Posts'],
      summary: 'Get Quoted Posts',
      description: 'Retrieves a list of Posts that quote a specific Post by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: PostIdSchema,
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 10, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(10),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['replies', 'retweets'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetPostsQuotedPostsResponseSchema),
  get2TweetsIdRetweetedBy: oc
    .route({
      method: 'GET',
      path: '/2/tweets/{id}/retweeted_by',
      tags: ['Posts'],
      summary: 'Get Reposted By',
      description: 'Retrieves a list of Users who reposted a specific Post by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: PostIdSchema,
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetPostsRepostedByResponseSchema),
  get2TweetsIdRetweets: oc
    .route({
      method: 'GET',
      path: '/2/tweets/{id}/retweets',
      tags: ['Posts'],
      summary: 'Get Reposts',
      description: 'Retrieves a list of Posts that repost a specific Post by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: PostIdSchema,
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetPostsRepostsResponseSchema),
  put2TweetsTweetIdHidden: oc
    .route({
      method: 'PUT',
      path: '/2/tweets/{tweet_id}/hidden',
      tags: ['Posts'],
      summary: 'Hide Reply',
      description: 'Hides or unhides a reply to a conversation owned by the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        tweet_id: PostIdSchema,
        hidden: v.pipe(v.boolean(), v.description('Whether the reply should be hidden.')),
      }),
    )
    .output(HidePostsReplyResponseSchema),
  get2UsageCredits: oc
    .route({
      method: 'GET',
      path: '/2/usage/credits',
      tags: ['Usage'],
      summary: 'Get Usage Credits',
      description:
        "Returns the payer's developer-platform credit balance in USD. total_balance is max(0, prepaid_balance + free_balance); prepaid_balance may be negative.",
      successDescription: 'The request has succeeded.',
    })
    .output(GetUsageCreditsResponseSchema),
  get2UsageTweets: oc
    .route({
      method: 'GET',
      path: '/2/usage/tweets',
      tags: ['Usage'],
      summary: 'Get Usage',
      description: 'Retrieves usage statistics for Posts over a specified number of days.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 90 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(90),
              ),
              '7',
            ),
            v.metadata({ default: 7 }),
          ),
        ),
        'usage.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'cap_reset_day',
                  'daily_client_app_usage',
                  'daily_project_usage',
                  'project_cap',
                  'project_id',
                  'project_usage',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Usage object.'),
          ),
        ),
      }),
    )
    .output(GetUsageResponseSchema),
  get2Users: oc
    .route({
      method: 'GET',
      path: '/2/users',
      tags: ['Users'],
      summary: 'Get Users by IDs',
      description: 'Retrieves details of multiple Users by their IDs.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserIdSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersByIdsResponseSchema),
  get2UsersBy: oc
    .route({
      method: 'GET',
      path: '/2/users/by',
      tags: ['Users'],
      summary: 'Get Users by Usernames',
      description: 'Retrieves details of multiple Users by their usernames.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        usernames: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9_]{1,15}$/))),
          v.minLength(1),
          v.maxLength(100),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersByUsernamesResponseSchema),
  get2UsersByUsernameUsername: oc
    .route({
      method: 'GET',
      path: '/2/users/by/username/{username}',
      tags: ['Users'],
      summary: 'Get User by Username',
      description: 'Retrieves details of a specific User by their username.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        username: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_]{1,15}$/)),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersByUsernameResponseSchema),
  get2UsersComplianceStream: oc
    .route({
      method: 'GET',
      path: '/2/users/compliance/stream',
      tags: ['Stream'],
      summary: 'Stream Users Compliance Data',
      description: 'Streams all compliance data related to Users.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        backfill_minutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(5),
          ),
        ),
        partition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(4),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(StreamUsersComplianceResponseSchema),
  get2UsersMe: oc
    .route({
      method: 'GET',
      path: '/2/users/me',
      tags: ['Users'],
      summary: 'Get My User',
      description: 'Retrieves details of the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersMeResponseSchema),
  get2UsersMeFollowers: oc
    .route({
      method: 'GET',
      path: '/2/users/me/followers',
      tags: ['Users'],
      summary: "Get the Authenticated User's Followers",
      description:
        'Returns the Users who follow the authenticated user. Same results as `GET /2/users/{id}/followers` with your own user ID, without looking it up.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(16))),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersMeFollowersResponseSchema),
  get2UsersMeFollowing: oc
    .route({
      method: 'GET',
      path: '/2/users/me/following',
      tags: ['Users'],
      summary: 'Get the Users the Authenticated User Follows',
      description:
        'Returns the Users the authenticated user follows. Same results as `GET /2/users/{id}/following` with your own user ID, without looking it up.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(16))),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersMeFollowingResponseSchema),
  get2UsersPersonalizedTrends: oc
    .route({
      method: 'GET',
      path: '/2/users/personalized_trends',
      tags: ['Trends'],
      summary: 'Get Personalized Trends',
      description: 'Retrieves personalized trending topics for the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        'personalized_trend.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['category', 'post_count', 'trend_name', 'trending_since'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a PersonalizedTrend object.'),
          ),
        ),
      }),
    )
    .output(GetTrendsPersonalizedTrendsResponseSchema),
  get2UsersPublicKeys: oc
    .route({
      method: 'GET',
      path: '/2/users/public_keys',
      tags: ['Users'],
      summary: 'Get Public Keys for Multiple Users',
      description:
        'Returns the public keys that up to 100 users registered for X Chat encryption, looked up by numeric user ID. Each key carries the user_id of the user it belongs to.\n\nEvery key field is returned by default, so public_key.fields can be left out. It takes public_key, signing_public_key, identity_public_key_signature, public_key_version, juicebox_config and user_id.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PublicKeyIdSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
        'public_key.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'identity_public_key_signature',
                  'juicebox_config',
                  'public_key',
                  'public_key_version',
                  'signing_public_key',
                  'user_id',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a PublicKey object.'),
          ),
        ),
      }),
    )
    .output(GetUsersPublicKeysResponseSchema),
  get2UsersRepostsOfMe: oc
    .route({
      method: 'GET',
      path: '/2/users/reposts_of_me',
      tags: ['Users'],
      summary: 'Get Reposts of Me',
      description: 'Retrieves a list of Posts that repost content from the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetUsersRepostsOfMeResponseSchema),
  get2UsersSearch: oc
    .route({
      method: 'GET',
      path: '/2/users/search',
      tags: ['Users'],
      summary: 'Search Users',
      description: 'Retrieves a list of Users matching a search query.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        query: v.pipe(
          v.string(),
          v.regex(/^[\p{L}\p{M}\p{N}\p{Zs}_'’.@&"-]+$/u),
          v.maxCodePoints(50),
        ),
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(SearchUsersResponseSchema),
  get2UsersId: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}',
      tags: ['Users'],
      summary: 'Get User by ID',
      description: 'Retrieves details of a specific User by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersByIdResponseSchema),
  get2UsersIdAffiliates: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/affiliates',
      tags: ['Users'],
      summary: 'Get Affiliates',
      description:
        'Retrieves a list of Users who are affiliated with a specific organization User by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersAffiliatesResponseSchema),
  get2UsersIdBlocking: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/blocking',
      tags: ['Users'],
      summary: 'Get Blocked Users',
      description: 'Returns the Users that the given User is blocking.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(16))),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersBlockingResponseSchema),
  post2UsersIdBlocking: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/blocking',
      tags: ['Users'],
      summary: 'Block User',
      description:
        'Causes the source User to block the target User. A block also removes any follow between the two Users, in both directions, and unblocking does not restore it. Each call blocks one account: block only accounts the authenticated User named or approved, because finding or reviewing accounts is not approval to block them.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({ id: UserIdSchema, target_user_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
    )
    .output(UsersIdBlockResponseSchema),
  get2UsersIdBookmarks: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/bookmarks',
      tags: ['Users'],
      summary: 'Get Bookmarks',
      description: 'Retrieves a list of Posts bookmarked by the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetUsersBookmarksResponseSchema),
  post2UsersIdBookmarks: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/bookmarks',
      tags: ['Users'],
      summary: 'Create Bookmark',
      description:
        "Adds one or more Posts to the authenticated user's Bookmarks. Supply `tweet_id` for a single Post, or `tweet_ids` (at most 25) to bookmark several in one request. Optional `folder_id` applies to every Post in the request. Billing and rate limits still apply per HTTP request.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        folder_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
            v.description(
              "Optional ID of the Bookmark folder to add the Post(s) to. When omitted, Posts are added to the user's top-level Bookmarks only. A bulk request uses this one folder for every ID.",
            ),
          ),
        ),
        tweet_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
            v.description(
              "The ID of the Post to add to the user's Bookmarks. Mutually exclusive with `tweet_ids`.",
            ),
          ),
        ),
        tweet_ids: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
              v.minLength(1),
              v.maxLength(25),
            ),
            v.description(
              "Post IDs to add to the user's Bookmarks. At most 25. Mutually exclusive with `tweet_id`.",
            ),
          ),
        ),
      }),
    )
    .output(CreateUsersBookmarkResponseSchema),
  get2UsersIdBookmarksFolders: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/bookmarks/folders',
      tags: ['Users'],
      summary: 'Get Bookmark Folders',
      description: 'Retrieves a list of Bookmark folders created by the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(GetUsersBookmarkFoldersResponseSchema),
  post2UsersIdBookmarksFolders: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/bookmarks/folders',
      tags: ['Users'],
      summary: 'Create Bookmark Folder',
      description: 'Creates a new Bookmark folder for the authenticated user.',
      successStatus: 201,
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25)),
          v.description('Name of the Bookmark folder (1-25 characters).'),
        ),
      }),
    )
    .output(CreateUsersBookmarkFolderResponseSchema),
  get2UsersIdBookmarksFoldersFolderId: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/bookmarks/folders/{folder_id}',
      tags: ['Users'],
      summary: 'Get Bookmarks by Folder ID',
      description:
        'Retrieves Posts in a specific Bookmark folder by its ID for the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        folder_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pagination_token: v.optional(v.string()),
      }),
    )
    .output(GetUsersBookmarksByFolderIdResponseSchema),
  delete2UsersIdBookmarksTweetId: oc
    .route({
      method: 'DELETE',
      path: '/2/users/{id}/bookmarks/{tweet_id}',
      tags: ['Users'],
      summary: 'Delete Bookmark',
      description: "Removes a Post from the authenticated user's Bookmarks by its ID.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema, tweet_id: PostIdSchema }))
    .output(DeleteUsersBookmarkResponseSchema),
  get2UsersIdBroadcasts: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/broadcasts',
      tags: ['Broadcasts'],
      summary: "List a User's Broadcasts",
      description:
        "Returns the authenticated user's broadcasts, 100 per page. `id` must be the authenticated user. Deprecated: use GET /2/broadcasts.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema, pagination_token: v.optional(v.string()) }))
    .output(ListUserBroadcastsResponseSchema),
  post2UsersIdBroadcasts: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/broadcasts',
      tags: ['Broadcasts'],
      summary: "Create a Broadcast on a User's Source",
      description:
        "Creates a broadcast on one of the authenticated user's sources. `id` must be the authenticated user. The broadcast is `NOT_STARTED` and posts nothing until it is published with PUT /2/users/:id/broadcasts/:broadcast_id/state; one that is never published is deleted after 7 days. When the source already has a running broadcast, that broadcast is returned.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        is_low_latency: v.optional(
          v.pipe(
            v.union([v.boolean(), v.string(), v.pipe(v.number(), v.integer())]),
            v.description('Ignored.'),
          ),
        ),
        region: v.optional(
          v.pipe(v.string(), v.description('Ignored: the source sets the region.')),
        ),
        source_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,32}$/)),
          v.description("The source's `rtmp_stream_key`."),
        ),
      }),
    )
    .output(CreateUserBroadcastResponseSchema),
  get2UsersIdBroadcastsBroadcastId: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/broadcasts/{broadcast_id}',
      tags: ['Broadcasts'],
      summary: "Get a User's Broadcast",
      description:
        "Returns one of the authenticated user's broadcasts. `id` must be the authenticated user. Deprecated: use GET /2/broadcasts/:id.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        broadcast_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
      }),
    )
    .output(GetUserBroadcastResponseSchema),
  delete2UsersIdBroadcastsBroadcastId: oc
    .route({
      method: 'DELETE',
      path: '/2/users/{id}/broadcasts/{broadcast_id}',
      tags: ['Broadcasts'],
      summary: "Delete a User's Broadcast",
      description:
        "Deletes one of the authenticated user's broadcasts. `id` must be the authenticated user. Deprecated: use DELETE /2/broadcasts/:id.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        broadcast_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
      }),
    )
    .output(DeleteUserBroadcastResponseSchema),
  put2UsersIdBroadcastsBroadcastIdState: oc
    .route({
      method: 'PUT',
      path: '/2/users/{id}/broadcasts/{broadcast_id}/state',
      tags: ['Broadcasts'],
      summary: "Publish or End a User's Broadcast",
      description:
        "Publishes or ends one of the authenticated user's broadcasts. `id` must be the authenticated user. `PUBLISH` takes a broadcast created with POST /2/users/:id/broadcasts live once its source is receiving video, and posts it unless `should_not_tweet` is true. `END` ends the broadcast. Deprecated: use PUT /2/broadcasts/:id/state to end a broadcast.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        broadcast_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        chat_option: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.string()]),
            v.description(
              "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows. A numeric string is also accepted. `PUBLISH` only.",
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(v.string(), v.description('Broadcast language. `PUBLISH` only.')),
        ),
        should_not_tweet: v.optional(
          v.pipe(
            v.union([v.boolean(), v.string(), v.pipe(v.number(), v.integer())]),
            v.description(
              'Skip the announcing Post. Unset keeps the broadcast\'s setting, which defaults to posting. `"true"`, `"false"`, `1` and `0` are also accepted. `PUBLISH` only.',
            ),
          ),
        ),
        state: v.pipe(v.string(), v.description('`PUBLISH` or `END`.')),
        title: v.optional(v.pipe(v.string(), v.description('Broadcast title. `PUBLISH` only.'))),
      }),
    )
    .output(UpdateUserBroadcastStateResponseSchema),
  post2UsersIdDmBlock: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/dm/block',
      tags: ['Users'],
      summary: 'Block DMs',
      description:
        'Blocks direct messages to or from a specific User by their ID for the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema }))
    .output(BlockUsersDmsResponseSchema),
  post2UsersIdDmUnblock: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/dm/unblock',
      tags: ['Users'],
      summary: 'Unblock DMs',
      description:
        'Unblocks direct messages to or from a specific User by their ID for the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema }))
    .output(UnblockUsersDmsResponseSchema),
  get2UsersIdFollowedLists: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/followed_lists',
      tags: ['Users'],
      summary: 'Get Followed Lists',
      description: 'Retrieves a list of Lists followed by a specific User by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'list.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'private',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a List object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('owner_id')),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(GetUsersFollowedListsResponseSchema),
  post2UsersIdFollowedLists: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/followed_lists',
      tags: ['Users'],
      summary: 'Follow List',
      description: 'Causes the authenticated user to follow a specific List by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema, list_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(FollowListResponseSchema),
  delete2UsersIdFollowedListsListId: oc
    .route({
      method: 'DELETE',
      path: '/2/users/{id}/followed_lists/{list_id}',
      tags: ['Users'],
      summary: 'Unfollow List',
      description: 'Causes the authenticated user to unfollow a List by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema, list_id: ListIdSchema }))
    .output(UnfollowListResponseSchema),
  get2UsersIdFollowers: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/followers',
      tags: ['Users'],
      summary: 'Get Followers',
      description: 'Retrieves a list of Users who follow a specific User by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(16))),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersFollowersResponseSchema),
  get2UsersIdFollowing: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/following',
      tags: ['Users'],
      summary: 'Get Following',
      description: 'Retrieves a list of Users followed by a specific User by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(16))),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersFollowingResponseSchema),
  post2UsersIdFollowing: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/following',
      tags: ['Users'],
      summary: 'Follow User',
      description: 'Causes the authenticated user to follow a specific User by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({ id: UserIdSchema, target_user_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
    )
    .output(FollowUserResponseSchema),
  get2UsersIdLikedTweets: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/liked_tweets',
      tags: ['Users'],
      summary: 'Get Liked Posts',
      description: 'Retrieves a list of Posts liked by a specific User by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(5),
            v.maxValue(100),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetUsersLikedPostsResponseSchema),
  post2UsersIdLikes: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/likes',
      tags: ['Users'],
      summary: 'Like Post',
      description: 'Causes the authenticated user to like a specific Post by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema, tweet_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(LikePostResponseSchema),
  delete2UsersIdLikesTweetId: oc
    .route({
      method: 'DELETE',
      path: '/2/users/{id}/likes/{tweet_id}',
      tags: ['Users'],
      summary: 'Unlike Post',
      description: 'Causes the authenticated user to unlike a specific Post by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema, tweet_id: PostIdSchema }))
    .output(UnlikePostResponseSchema),
  get2UsersIdListMemberships: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/list_memberships',
      tags: ['Users'],
      summary: 'Get List Memberships',
      description: 'Retrieves a list of Lists that a specific User is a member of by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'list.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'private',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a List object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('owner_id')),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(GetUsersListMembershipsResponseSchema),
  get2UsersIdMentions: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/mentions',
      tags: ['Users'],
      summary: 'Get Mentions',
      description:
        'Retrieves a list of Posts that mention a specific User by their ID.\n\nWhen both are provided, `start_time` must be earlier than `end_time`. When both are provided, `since_id` must be less than `until_id`.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(5),
            v.maxValue(100),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        until_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetUsersMentionsResponseSchema),
  get2UsersIdMuting: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/muting',
      tags: ['Users'],
      summary: 'Get Muting',
      description: 'Retrieves a list of Users muted by the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
      }),
    )
    .output(GetUsersMutingResponseSchema),
  post2UsersIdMuting: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/muting',
      tags: ['Users'],
      summary: 'Mute User',
      description: 'Causes the authenticated user to mute a specific User by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({ id: UserIdSchema, target_user_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
    )
    .output(MuteUserResponseSchema),
  get2UsersIdOwnedLists: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/owned_lists',
      tags: ['Users'],
      summary: 'Get Owned Lists',
      description: 'Retrieves a list of Lists owned by a specific User by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
        'list.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'private',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a List object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('owner_id')),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(GetUsersOwnedListsResponseSchema),
  get2UsersIdPinnedLists: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/pinned_lists',
      tags: ['Users'],
      summary: 'Get Pinned Lists',
      description: 'Retrieves a list of Lists pinned by the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        'list.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'private',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a List object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('owner_id')),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
      }),
    )
    .output(GetUsersPinnedListsResponseSchema),
  post2UsersIdPinnedLists: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/pinned_lists',
      tags: ['Users'],
      summary: 'Pin List',
      description: 'Causes the authenticated user to pin a specific List by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema, list_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(PinListResponseSchema),
  delete2UsersIdPinnedListsListId: oc
    .route({
      method: 'DELETE',
      path: '/2/users/{id}/pinned_lists/{list_id}',
      tags: ['Users'],
      summary: 'Unpin List',
      description: 'Causes the authenticated user to unpin a List by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema, list_id: ListIdSchema }))
    .output(UnpinListResponseSchema),
  get2UsersIdPublicKeys: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/public_keys',
      tags: ['Users'],
      summary: 'Get User Public Keys',
      description:
        "Returns a user's registered public keys for X Chat encryption.\n\nEvery key field is returned by default, so public_key.fields can be left out. It takes public_key, signing_public_key, identity_public_key_signature, public_key_version and juicebox_config.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        'public_key.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'identity_public_key_signature',
                  'juicebox_config',
                  'public_key',
                  'public_key_version',
                  'signing_public_key',
                  'user_id',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a PublicKey object.'),
          ),
        ),
      }),
    )
    .output(GetUsersPublicKeyResponseSchema),
  post2UsersIdPublicKeys: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/public_keys',
      tags: ['Chat'],
      summary: 'Add Public Key',
      description: "Registers a user's public key for X Chat encryption.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema, public_key: AddUserPublicKeyPublicKeySchema }))
    .output(AddUserPublicKeyResponseSchema),
  post2UsersIdRetweets: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/retweets',
      tags: ['Users'],
      summary: 'Repost Post',
      description: 'Causes the authenticated user to repost a specific Post by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema, tweet_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(RepostPostResponseSchema),
  delete2UsersIdRetweetsSourceTweetId: oc
    .route({
      method: 'DELETE',
      path: '/2/users/{id}/retweets/{source_tweet_id}',
      tags: ['Users'],
      summary: 'Unrepost Post',
      description: 'Causes the authenticated user to unrepost a specific Post by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({ id: UserIdSchema, source_tweet_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
    )
    .output(UnrepostPostResponseSchema),
  get2UsersIdSources: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/sources',
      tags: ['Broadcasts'],
      summary: "List a User's Stream Sources",
      description:
        "Returns the authenticated user's RTMP/RTMPS stream sources (empty array if none). `id` must be the authenticated user.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: UserIdSchema }))
    .output(ListUserSourcesResponseSchema),
  post2UsersIdSources: oc
    .route({
      method: 'POST',
      path: '/2/users/{id}/sources',
      tags: ['Broadcasts'],
      summary: 'Create a Stream Source for a User',
      description:
        'Creates a persistent RTMP/RTMPS ingest point for the authenticated user. `id` must be the authenticated user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Label for the source.'),
        ),
        region: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Ingest data center, `atla` or `pdxa` (default). The AWS regions us-west-1 and us-west-2 map to `pdxa`; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 map to `atla`.',
            ),
          ),
        ),
      }),
    )
    .output(CreateUserSourceResponseSchema),
  get2UsersIdSourcesSourceId: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/sources/{source_id}',
      tags: ['Broadcasts'],
      summary: "Get a User's Stream Source",
      description:
        "Returns one of the authenticated user's stream sources. `id` must be the authenticated user.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({ id: UserIdSchema, source_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,32}$/)) }),
    )
    .output(GetUserSourceResponseSchema),
  put2UsersIdSourcesSourceId: oc
    .route({
      method: 'PUT',
      path: '/2/users/{id}/sources/{source_id}',
      tags: ['Broadcasts'],
      summary: "Rename a User's Stream Source",
      description:
        "Renames one of the authenticated user's stream sources. `id` must be the authenticated user.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        source_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,32}$/)),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('New label for the source.'),
        ),
      }),
    )
    .output(UpdateUserSourceResponseSchema),
  delete2UsersIdSourcesSourceId: oc
    .route({
      method: 'DELETE',
      path: '/2/users/{id}/sources/{source_id}',
      tags: ['Broadcasts'],
      summary: "Delete a User's Stream Source",
      description:
        "Deletes one of the authenticated user's stream sources. `id` must be the authenticated user. Success is an empty object.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({ id: UserIdSchema, source_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,32}$/)) }),
    )
    .output(DeleteUserSourceResponseSchema),
  get2UsersIdTimelinesReverseChronological: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/timelines/reverse_chronological',
      tags: ['Users'],
      summary: 'Get Timeline',
      description:
        "Retrieves a reverse chronological list of Posts in the authenticated user's Timeline.\n\nWhen both are provided, `start_time` must be earlier than `end_time`. When both are provided, `since_id` must be less than `until_id`.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        until_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['replies', 'retweets'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetUsersTimelineResponseSchema),
  get2UsersIdTweets: oc
    .route({
      method: 'GET',
      path: '/2/users/{id}/tweets',
      tags: ['Users'],
      summary: 'Get Posts',
      description:
        'Retrieves a list of Posts authored by a specific User by their ID.\n\nWhen both are provided, `start_time` must be earlier than `end_time`. When both are provided, `since_id` must be less than `until_id`.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: UserIdSchema,
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(5),
            v.maxValue(100),
          ),
        ),
        pagination_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        until_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['replies', 'retweets'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'post.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'article',
                  'article_title',
                  'attachments',
                  'card_uri',
                  'community_id',
                  'context_annotations',
                  'conversation_id',
                  'created_at',
                  'display_text_range',
                  'edit_controls',
                  'entities',
                  'geo',
                  'id',
                  'lang',
                  'matched_media_notes',
                  'media_metadata',
                  'non_public_metrics',
                  'note_post',
                  'note_request_suggestions',
                  'organic_metrics',
                  'paid_partnership',
                  'possibly_sensitive',
                  'promoted_metrics',
                  'public_metrics',
                  'reply_settings',
                  'scopes',
                  'source',
                  'suggested_source_links',
                  'suggested_source_links_with_counts',
                  'text',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Post object.'),
          ),
        ),
        expansions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'active_follower_count',
                  'confirmed_email',
                  'connection_status',
                  'created_at',
                  'description',
                  'entities',
                  'id',
                  'is_identity_verified',
                  'location',
                  'name',
                  'org_only',
                  'parody',
                  'profile_banner_url',
                  'profile_image_url',
                  'protected',
                  'public_metrics',
                  'receives_your_chat',
                  'receives_your_dm',
                  'subscriber_count',
                  'subscribes_to_you',
                  'subscription',
                  'subscription_type',
                  'url',
                  'username',
                  'verified',
                  'verified_followers_count',
                  'verified_type',
                  'withheld',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a User object.'),
          ),
        ),
        'media.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'alt_text',
                  'duration_ms',
                  'height',
                  'media_key',
                  'non_public_metrics',
                  'organic_metrics',
                  'preview_image_url',
                  'promoted_metrics',
                  'public_metrics',
                  'revenue',
                  'type',
                  'url',
                  'variants',
                  'width',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Media object.'),
          ),
        ),
        'poll.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Poll object.'),
          ),
        ),
        'place.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a Place object.'),
          ),
        ),
      }),
    )
    .output(GetUsersPostsResponseSchema),
  delete2UsersSourceUserIdBlockingTargetUserId: oc
    .route({
      method: 'DELETE',
      path: '/2/users/{source_user_id}/blocking/{target_user_id}',
      tags: ['Users'],
      summary: 'Unblock User',
      description:
        'Causes the source User to unblock the target User. Unblocking does not restore any follow the block removed, so blocking and then unblocking a follower removes them as a follower: do that only for followers the authenticated User approved removing.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }))
    .output(UsersIdUnblockResponseSchema),
  delete2UsersSourceUserIdFollowingTargetUserId: oc
    .route({
      method: 'DELETE',
      path: '/2/users/{source_user_id}/following/{target_user_id}',
      tags: ['Users'],
      summary: 'Unfollow User',
      description: 'Causes the authenticated user to unfollow a specific user by their ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }))
    .output(UnfollowUserResponseSchema),
  delete2UsersSourceUserIdMutingTargetUserId: oc
    .route({
      method: 'DELETE',
      path: '/2/users/{source_user_id}/muting/{target_user_id}',
      tags: ['Users'],
      summary: 'Unmute User',
      description: 'Causes the authenticated user to unmute the target user.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }))
    .output(UnmuteUserResponseSchema),
  get2Webhooks: oc
    .route({
      method: 'GET',
      path: '/2/webhooks',
      tags: ['Webhooks'],
      summary: 'Get Webhook',
      description: 'Get a list of webhook configs associated with a client app.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        'webhook_config.fields': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['created_at', 'id', 'url', 'valid'])),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The fields available for a WebhookConfig object.'),
          ),
        ),
      }),
    )
    .output(GetWebhooksResponseSchema),
  post2Webhooks: oc
    .route({
      method: 'POST',
      path: '/2/webhooks',
      tags: ['Webhooks'],
      summary: 'Create Webhook',
      description: 'Creates a new webhook configuration.',
      successDescription: 'The request has succeeded.',
    })
    .input(CreateWebhooksRequestSchema)
    .output(CreateWebhooksResponseSchema),
  post2WebhooksReplay: oc
    .route({
      method: 'POST',
      path: '/2/webhooks/replay',
      tags: ['Webhooks'],
      summary: 'Create Replay Job for Webhook',
      description:
        'Creates a replay job to retrieve events from up to the past 24 hours for all events delivered or attempted to be delivered to the webhook.',
      successDescription: 'The request has succeeded.',
    })
    .input(CreateWebhookReplayJobRequestSchema)
    .output(CreateWebhookReplayJobResponseSchema),
  put2WebhooksWebhookId: oc
    .route({
      method: 'PUT',
      path: '/2/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Validate Webhook',
      description: 'Triggers a CRC check for a given webhook.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ webhook_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(ValidateWebhooksResponseSchema),
  delete2WebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/2/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Delete Webhook',
      description: 'Deletes an existing webhook configuration.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ webhook_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }))
    .output(DeleteWebhooksResponseSchema),
}
