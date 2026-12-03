import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
} from '../components'

const t = initTRPC.create()

export const _2Router = t.router({
  get2Account: t.procedure.output(GetDeveloperAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post2Account: t.procedure
    .input(EnsureAccountRequestSchema)
    .output(EnsureAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2AccountActivitySubscriptionsCount: t.procedure
    .output(GetAccountActivitySubscriptionCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2AccountActivityWebhooksWebhookIdSubscriptionsAll: t.procedure
    .input(z.object({ webhook_id: WebhookConfigIdSchema }))
    .output(ValidateAccountActivitySubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2AccountActivityWebhooksWebhookIdSubscriptionsAll: t.procedure
    .input(z.object({ webhook_id: WebhookConfigIdSchema }))
    .output(CreateAccountActivitySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2AccountActivityWebhooksWebhookIdSubscriptionsAllList: t.procedure
    .input(z.object({ webhook_id: WebhookConfigIdSchema }))
    .output(GetAccountActivitySubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAll: t.procedure
    .input(z.object({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema }))
    .output(DeleteAccountActivitySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ActivityStream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ActivityStreamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ActivitySubscriptions: t.procedure
    .input(
      z.object({
        max_results: z.int32().min(1).max(1000).default(1000).exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        user_id: UserIdSchema.exactOptional(),
      }),
    )
    .output(GetActivitySubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ActivitySubscriptions: t.procedure
    .input(CreateActivitySubscriptionRequestSchema)
    .output(CreateActivitySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ActivitySubscriptions: t.procedure
    .input(
      z.object({
        ids: z
          .array(z.string().regex(/^[0-9]{1,19}$/))
          .min(1)
          .max(100),
      }),
    )
    .output(DeleteActivitySubscriptionsByIdsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ActivitySubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscription_id: z.string().regex(/^[0-9]{1,19}$/),
        tag: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'Optional caller-defined tag.' })
          .exactOptional(),
        webhook_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({ description: 'Webhook to deliver the subscription events to.' })
          .exactOptional(),
      }),
    )
    .output(UpdateActivitySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ActivitySubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscription_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(DeleteActivitySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ArticlesDraft: t.procedure
    .input(ArticleCreateDraftRequestSchema)
    .output(ArticleCreateDraftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ArticlesArticleIdPublish: t.procedure
    .input(z.object({ article_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(ArticlePublishResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Bots: t.procedure
    .input(
      z.object({
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetBotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Bots: t.procedure
    .input(CreateBotRequestSchema)
    .output(CreateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BotsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        display_name: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'New display name.' })
          .exactOptional(),
        dm_permission: z
          .enum(['everyone', 'premium', 'no_one'])
          .meta({
            description:
              "Who may send the bot Direct Messages: everyone, or premium for verified senders only. Premium isn't meant for org-only bots, since everyone in an org-only bot's developer account should be able to message it, verified or not; requesting premium for one may be refused with a 400. The no_one value is deprecated and kept only so bots that already use it can keep it; choosing it for any other bot may be refused with a 400.",
          })
          .exactOptional(),
        handle: z
          .string()
          .regex(/^[A-Za-z0-9_]{5,15}$/)
          .min(5)
          .max(15)
          .meta({
            description:
              'New handle (X screen name): 5-15 characters, letters, numbers, or underscores.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BotsId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(DeleteBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BotsIdToken: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'Scopes for the new bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).',
          })
          .exactOptional(),
      }),
    )
    .output(RotateBotTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BotsIdToken: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(RevokeBotTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Broadcasts: t.procedure
    .input(
      z.object({
        ids: z
          .array(z.string().regex(/^[a-zA-Z0-9]{1,24}$/))
          .min(1)
          .max(100)
          .exactOptional(),
        max_results: z.int32().min(1).max(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'broadcast.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Broadcast object.' })
          .exactOptional(),
      }),
    )
    .output(ListBroadcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Broadcasts: t.procedure
    .input(CreateBroadcastRequestSchema)
    .output(CreateBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsCategories: t.procedure.output(ListLiveCategoriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2BroadcastsChatModerators: t.procedure
    .input(
      z.object({
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetChatModeratorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsChatModerators: t.procedure
    .input(AddChatModeratorRequestSchema)
    .output(AddChatModeratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsChatModeratorsUserId: t.procedure
    .input(z.object({ user_id: z.string().regex(/^[1-9][0-9]{0,18}$/) }))
    .output(RemoveChatModeratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsChatMutes: t.procedure
    .input(
      z.object({
        max_results: z.int32().min(1).max(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'broadcast_chat_mute.fields': z
          .array(z.literal('end_at_ms'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a BroadcastChatMute object.' })
          .exactOptional(),
        expansions: z
          .array(z.literal('user_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(GetChatMutedUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsChatMutes: t.procedure
    .input(MuteChatUserRequestSchema)
    .output(MuteChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsChatMutesUserId: t.procedure
    .input(
      z.object({
        user_id: z.string().regex(/^[1-9][0-9]{0,18}$/),
        broadcast_id: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,24}$/)
          .exactOptional(),
      }),
    )
    .output(UnmuteChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsScheduled: t.procedure
    .input(
      z.object({
        max_results: z.int32().min(1).max(100).exactOptional(),
        oldest_start_time: z.string().exactOptional(),
        newest_start_time: z.string().exactOptional(),
        pagination_token: z.string().exactOptional(),
      }),
    )
    .output(ListScheduledBroadcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsScheduled: t.procedure
    .input(CreateScheduledBroadcastRequestSchema)
    .output(CreateScheduledBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsScheduledId: t.procedure
    .input(z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }))
    .output(GetScheduledBroadcastResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BroadcastsScheduledId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        available_for_replay: z.boolean().meta({ description: 'Enable replay.' }).exactOptional(),
        chat_option: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({
            description:
              "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Description.' }).exactOptional(),
        is_locked: z.boolean().meta({ description: 'Lock the broadcast.' }).exactOptional(),
        locale: z.string().meta({ description: 'Locale.' }).exactOptional(),
        manual_publish: z
          .boolean()
          .meta({
            description: 'If true, do not auto-publish at start; call POST .../live when ready.',
          })
          .exactOptional(),
        roll_forward: z
          .boolean()
          .meta({
            description:
              'Deprecated: recurring schedules are being retired and `true` will be rejected.',
          })
          .exactOptional(),
        scheduled_broadcast_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({ description: 'Numeric scheduler id from create/list/get.' }),
        scheduled_end_ms: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({ description: 'End time, ms since Unix epoch (decimal string).' }),
        scheduled_start_ms: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({ description: 'Start time, ms since Unix epoch (decimal string).' }),
        source_id: z
          .string()
          .meta({
            description:
              "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
          })
          .exactOptional(),
        thumbnail_media_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({ description: 'Pre-live slate media id (numeric string).' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title / status text.' }).exactOptional(),
      }),
    )
    .output(UpdateScheduledBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsScheduledId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        roll_forward: z.boolean().exactOptional(),
      }),
    )
    .output(DeleteScheduledBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsScheduledIdLive: t.procedure
    .input(z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }))
    .output(GoLiveScheduledBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        'broadcast.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Broadcast object.' })
          .exactOptional(),
      }),
    )
    .output(GetBroadcastResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BroadcastsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        chat_option: z
          .int()
          .min(0)
          .max(6)
          .meta({
            description:
              "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
          })
          .exactOptional(),
        live_category_id: z
          .string()
          .max(64)
          .meta({
            description:
              "New live category, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. An empty string removes the broadcast's category.",
          })
          .exactOptional(),
        title: z.string().min(1).meta({ description: 'New broadcast title.' }).exactOptional(),
      }),
    )
    .output(UpdateBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsId: t.procedure
    .input(z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }))
    .output(DeleteBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsIdChat: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        max_results: z.int32().min(1).max(200).default(100).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'broadcast_chat_message.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a BroadcastChatMessage object.' })
          .exactOptional(),
        expansions: z
          .array(z.literal('author_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(GetBroadcastChatResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsIdChat: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        relay_source: z
          .string()
          .max(32)
          .meta({
            description:
              "The platform this message was relayed from, shown as that platform's icon next to the message: `youtube`, `twitch`, `kick`, `facebook`, `rumble`, `tiktok` or `instagram`. Only apps approved for chat relay may set it.",
          })
          .exactOptional(),
        relay_user: z
          .string()
          .max(64)
          .meta({
            description:
              "The name of the person who wrote this message on the platform it was relayed from, shown next to that platform's icon. Display text only, not an X account. Requires `relay_source`. Links are not allowed.",
          })
          .exactOptional(),
        reply_to: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({ description: 'Message id to reply to, returned as timestamp when sent.' })
          .exactOptional(),
        text: z.string().min(1).max(140).meta({ description: 'The chat message text.' }),
      }),
    )
    .output(SendBroadcastChatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsIdChatMutes: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        end_at_ms: z
          .string()
          .regex(/^[1-9][0-9]{0,18}$/)
          .meta({
            description:
              'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
          })
          .exactOptional(),
        message_id: z
          .string()
          .regex(/^[1-9][0-9]{0,18}$/)
          .meta({ description: 'A chat message to remove while muting the user.' })
          .exactOptional(),
        user_id: z
          .string()
          .regex(/^[1-9][0-9]{0,18}$/)
          .meta({ description: 'The user to mute.' }),
      }),
    )
    .output(MuteBroadcastChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsIdChatMutesUserId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        user_id: z.string().regex(/^[1-9][0-9]{0,18}$/),
      }),
    )
    .output(UnmuteBroadcastChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsIdChatMessageId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        message_id: z.string().regex(/^[0-9]{1,19}$/),
      }),
    )
    .output(DeleteBroadcastChatMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BroadcastsIdState: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        chat_option: z.int().meta({ description: 'Not allowed with `END`.' }).exactOptional(),
        locale: z.string().meta({ description: 'Not allowed with `END`.' }).exactOptional(),
        should_not_tweet: z
          .boolean()
          .meta({ description: 'Not allowed with `END`.' })
          .exactOptional(),
        state: z.string().meta({ description: '`END`. `PUBLISH` is not supported.' }),
        title: z.string().meta({ description: 'Not allowed with `END`.' }).exactOptional(),
      }),
    )
    .output(UpdateBroadcastStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Calls: t.procedure
    .input(CreateCallRequestSchema)
    .output(CreateCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CallsScheduled: t.procedure
    .input(
      z.object({
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        max_results: z.int32().min(1).max(100).exactOptional(),
        'scheduled_call.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ScheduledCall object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['call_id', 'invitees', 'organizer_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'call.fields': z
          .array(
            z.enum([
              'conversation_id',
              'created_at',
              'id',
              'join_policy',
              'join_url',
              'participant_count',
              'title',
              'viewer_may_join',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Call object.' })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(ListScheduledCallsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsScheduled: t.procedure
    .input(ScheduleCallRequestSchema)
    .output(ScheduleCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CallsScheduledId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        'scheduled_call.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ScheduledCall object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['call_id', 'invitees', 'organizer_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'call.fields': z
          .array(
            z.enum([
              'conversation_id',
              'created_at',
              'id',
              'join_policy',
              'join_url',
              'participant_count',
              'title',
              'viewer_may_join',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Call object.' })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(GetScheduledCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2CallsScheduledId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        description: z
          .string()
          .max(1000)
          .meta({ description: 'What the call is about.' })
          .exactOptional(),
        duration_minutes: z
          .int()
          .min(1)
          .max(44640)
          .meta({ description: 'How long the call lasts, in minutes.' })
          .exactOptional(),
        invitee_ids: z
          .array(z.string().regex(/^[0-9]{1,19}$/))
          .min(1)
          .max(100)
          .meta({
            description:
              'Everyone to invite: replaces the invite list. At most 25 of them may be people not invited yet.',
          })
          .exactOptional(),
        notify_invitees: z
          .boolean()
          .meta({
            description: 'Whether invitees get an email about the change. Defaults to true.',
          })
          .exactOptional(),
        occurrence_start_time: z
          .string()
          .regex(
            /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
          )
          .meta({
            description:
              'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
          })
          .exactOptional(),
        recurrence: z
          .string()
          .min(1)
          .max(500)
          .meta({
            description: 'RFC 5545 RRULE to repeat the call by, such as FREQ=WEEKLY;BYDAY=MO.',
          })
          .exactOptional(),
        scope: z
          .enum(['all', 'this', 'this_and_following'])
          .meta({
            description:
              'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
          })
          .exactOptional(),
        start_time: z
          .string()
          .regex(
            /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
          )
          .meta({ description: 'When the call (or the chosen occurrence) starts now (RFC 3339).' })
          .exactOptional(),
        time_zone: z
          .string()
          .max(64)
          .meta({ description: 'IANA time zone the recurrence follows.' })
          .exactOptional(),
        title: z.string().max(100).meta({ description: 'Title invitees see.' }).exactOptional(),
      }),
    )
    .output(UpdateScheduledCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2CallsScheduledId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        scope: z.enum(['all', 'this', 'this_and_following']).exactOptional(),
        occurrence_start_time: z.iso.datetime({ offset: true }).exactOptional(),
        notify_invitees: z.boolean().exactOptional(),
      }),
    )
    .output(CancelScheduledCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsScheduledIdRsvp: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        occurrence_start_time: z
          .string()
          .regex(
            /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
          )
          .meta({
            description:
              'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
          })
          .exactOptional(),
        response: z
          .enum(['accepted', 'declined', 'tentative'])
          .meta({ description: 'The answer to the invitation.' }),
        scope: z
          .enum(['all', 'this', 'this_and_following'])
          .meta({
            description:
              'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
          })
          .exactOptional(),
      }),
    )
    .output(RespondToScheduledCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CallsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/),
        'call.fields': z
          .array(
            z.enum([
              'conversation_id',
              'created_at',
              'id',
              'join_policy',
              'join_url',
              'participant_count',
              'title',
              'viewer_may_join',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Call object.' })
          .exactOptional(),
        expansions: z
          .array(z.literal('host_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(GetCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsIdJoin: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/),
        media: JoinCallMediaSchema.meta({
          description: 'The media session to start.',
        }).exactOptional(),
      }),
    )
    .output(JoinCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsIdLeave: t.procedure
    .input(z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) }))
    .output(LeaveCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversations: t.procedure
    .input(
      z.object({
        max_results: z.int32().min(1).max(1000).default(200).exactOptional(),
        pagination_token: z.string().exactOptional(),
        unread_only: z.boolean().default(false).exactOptional(),
        type: z.enum(['direct', 'group']).exactOptional(),
        is_archived: z.boolean().exactOptional(),
        is_muted: z.boolean().exactOptional(),
        participant_ids: z
          .array(z.string().regex(/^[0-9]{1,19}$/))
          .min(1)
          .max(10)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        participant_query: z.string().min(1).max(50).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'chat_conversation.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ChatConversation object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['admin_ids', 'member_ids', 'participant_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(GetChatConversationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsGroup: t.procedure
    .input(CreateChatConversationRequestSchema)
    .output(CreateChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsGroupInitialize: t.procedure
    .output(InitializeChatGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'chat_conversation.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ChatConversation object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['admin_ids', 'member_ids', 'participant_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(GetChatConversationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        action_signatures: z
          .array(UpdateChatGroupActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
        base64_encoded_key_rotation: z
          .string()
          .meta({ description: 'Base64-encoded key rotation payload.' })
          .exactOptional(),
        conversation_key_version: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({ description: 'Version of the conversation key the values are encrypted with.' }),
        conversation_participant_keys: z
          .array(UpdateChatGroupConversationParticipantKeysSchema)
          .meta({ description: 'Encrypted conversation keys for each participant.' })
          .exactOptional(),
        group_avatar_url: z
          .string()
          .meta({ description: 'Encrypted group avatar URL.' })
          .exactOptional(),
        group_description: z
          .string()
          .meta({ description: 'Encrypted group description.' })
          .exactOptional(),
        group_name: z.string().meta({ description: 'Encrypted group name.' }).exactOptional(),
        modified_fields: z
          .array(z.enum(['group_name', 'group_avatar_url', 'group_description']))
          .min(1)
          .meta({ description: 'The group values this request changes.' }),
        rotated_pmk_bundle: z
          .array(UpdateChatGroupRotatedPmkBundleSchema)
          .meta({ description: 'Pin keys re-wrapped with the rotated conversation key.' })
          .exactOptional(),
      }),
    )
    .output(UpdateChatGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ChatConversationsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(DeleteChatConversationLegacyActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(DeleteChatConversationLegacyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdAdminRequests: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        pagination_token: z.string().exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetChatGroupAdminRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminRequests: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        action_signatures: z
          .array(CreateChatGroupAdminRequestActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateChatGroupAdminRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminRequestsUserIdApprove: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        user_id: z.string().regex(/^[0-9]{1,19}$/),
        action_signatures: z
          .array(ApproveChatGroupAdminRequestActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(ApproveChatGroupAdminRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminRequestsUserIdReject: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        user_id: z.string().regex(/^[0-9]{1,19}$/),
        action_signatures: z
          .array(RejectChatGroupAdminRequestActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(RejectChatGroupAdminRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsIdAdminSettings: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        action_signatures: z
          .array(UpdateChatGroupAdminSettingsActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
        add_member: z
          .boolean()
          .meta({ description: 'When true, only admins can add members.' })
          .exactOptional(),
        block_screen_capture: z
          .boolean()
          .meta({
            description:
              'When true, only admins can change screen capture blocking. Through the API, only admins can change screen capture in a group, whatever this setting says.',
          })
          .exactOptional(),
        edit_group_info: z
          .boolean()
          .meta({
            description: 'When true, only admins can edit the group name, avatar, and description.',
          })
          .exactOptional(),
        edit_message_ttl: z
          .boolean()
          .meta({
            description: 'When true, only admins can change the disappearing-message timer.',
          })
          .exactOptional(),
        send_message: z
          .boolean()
          .meta({ description: 'When true, only admins can send messages.' })
          .exactOptional(),
        start_call: z
          .boolean()
          .meta({ description: 'When true, only admins can start calls.' })
          .exactOptional(),
      }),
    )
    .output(UpdateChatGroupAdminSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdmins: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        action_signatures: z
          .array(AddChatGroupAdminsActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
        user_ids: z
          .array(z.string().regex(/^[0-9]{1,19}$/))
          .min(1)
          .meta({ description: 'List of member user IDs to make admins.' }),
      }),
    )
    .output(AddChatGroupAdminsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminsRemove: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        action_signatures: z
          .array(RemoveChatGroupAdminsActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
        user_ids: z
          .array(z.string().regex(/^[0-9]{1,19}$/))
          .min(1)
          .meta({ description: 'List of admin user IDs to revoke admin rights from.' }),
      }),
    )
    .output(RemoveChatGroupAdminsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdArchive: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(ArchiveChatConversationActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(ArchiveChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ChatConversationsIdArchive: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(UnarchiveChatConversationLegacyActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(UnarchiveChatConversationLegacyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdDelete: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(DeleteChatConversationActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(DeleteChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdEvents: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        max_results: z.int32().min(1).max(100).default(10).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'chat_message_event.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ChatMessageEvent object.' })
          .exactOptional(),
      }),
    )
    .output(GetChatConversationEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdInvite: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        action_signatures: z
          .array(EnableChatGroupInviteActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
        affiliate_user_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({ description: 'ID of the affiliate account to associate with the link.' })
          .exactOptional(),
        decrypted_avatar_url: z
          .string()
          .regex(/^https:\/\//)
          .max(2048)
          .meta({ description: 'Group avatar URL (https) to show on the invite preview.' })
          .exactOptional(),
        decrypted_title: z
          .string()
          .max(1024)
          .meta({ description: 'Group name to show on the invite preview.' })
          .exactOptional(),
        invite_url: z
          .string()
          .regex(/^https:\/\/x\.com\/i\/chat\/group_join\/g[0-9]{1,19}\/[A-Za-z0-9_-]{10}$/)
          .meta({
            description:
              "Invite link built by the client, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. The conversation segment must match the path ID. It is part of the signed payload, so it is required when action_signatures is sent.",
          })
          .exactOptional(),
        validity_duration_msec: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({
            description:
              'How long the link stays valid, in milliseconds, from the time of the request. With action_signatures, send validity_expiry_timestamp_msec instead.',
          })
          .exactOptional(),
        validity_expiry_timestamp_msec: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({
            description:
              'When the link expires, in epoch milliseconds. Must be in the future. If validity_duration_msec is also sent, the two must agree within a minute.',
          })
          .exactOptional(),
        welcome_message: z
          .string()
          .max(1024)
          .meta({ description: 'Message shown to people who open the link.' })
          .exactOptional(),
      }),
    )
    .output(EnableChatGroupInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdInviteDisable: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        action_signatures: z
          .array(DisableChatGroupInviteActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(DisableChatGroupInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdInvitesToken: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        token: z.string().regex(/^[A-Za-z0-9_-]{10}$/),
        'chat_group_invite.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ChatGroupInvite object.' })
          .exactOptional(),
      }),
    )
    .output(GetChatGroupInviteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdJoinRequests: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        action_signatures: z
          .array(CreateChatGroupJoinRequestActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
        token: z
          .string()
          .regex(/^[A-Za-z0-9_-]{10}$/)
          .meta({ description: "The 10-character invite token from the group's invite link." }),
      }),
    )
    .output(CreateChatGroupJoinRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdJoinRequestsReject: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        action_signatures: z
          .array(RejectChatGroupJoinRequestsActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
        user_ids: z
          .array(z.string().regex(/^[0-9]{1,19}$/))
          .min(1)
          .meta({ description: 'List of user IDs whose join requests to reject.' }),
      }),
    )
    .output(RejectChatGroupJoinRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdKeys: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(AddConversationKeysActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
        base64_encoded_key_rotation: z
          .string()
          .meta({
            description: 'Base64-encoded key rotation payload for ratchet tree key management.',
          })
          .exactOptional(),
        conversation_key_version: z
          .string()
          .meta({
            description:
              'Version of the conversation encryption key (typically a timestamp in milliseconds).',
          }),
        conversation_participant_keys: z
          .array(AddConversationKeysConversationParticipantKeysSchema)
          .meta({ description: 'Encrypted conversation keys for each participant.' }),
      }),
    )
    .output(AddConversationKeysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMembers: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(AddChatGroupMembersActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
        conversation_key_version: z
          .string()
          .meta({ description: 'Version of the new rotated conversation key.' })
          .exactOptional(),
        conversation_participant_keys: z
          .array(AddChatGroupMembersConversationParticipantKeysSchema)
          .meta({ description: 'Encrypted conversation keys for each participant.' })
          .exactOptional(),
        encrypted_avatar_url: z
          .string()
          .meta({ description: 'Re-encrypted group avatar URL with new conversation key.' })
          .exactOptional(),
        encrypted_title: z
          .string()
          .meta({ description: 'Re-encrypted group title with new conversation key.' })
          .exactOptional(),
        user_ids: z
          .array(z.string())
          .meta({ description: 'List of user IDs to add to the group conversation.' }),
      }),
    )
    .output(AddChatGroupMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMembersRemove: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(RemoveChatGroupMembersActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
        group_key_rotation_data: RemoveChatGroupMembersGroupKeyRotationDataSchema.meta({
          description:
            'Conversation key rotated as part of this removal. Omit it when the removal does not change the key.',
        }).exactOptional(),
        user_ids: z
          .array(z.string())
          .min(1)
          .meta({ description: 'List of user IDs to remove from the group conversation.' }),
      }),
    )
    .output(RemoveChatGroupMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsIdMessageTtl: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(UpdateChatConversationMessageTtlActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
        message_ttl_ms: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({ description: 'How long new messages last, in milliseconds.' }),
      }),
    )
    .output(UpdateChatConversationMessageTtlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMessageTtlRemove: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(DeleteChatConversationMessageTtlActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(DeleteChatConversationMessageTtlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMessages: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        content: SendChatMessageContentSchema.meta({
          description:
            "Unencrypted fallback: use only when the recipient's `receives_your_chat` is `unencrypted`.",
        }).exactOptional(),
        conversation_token: z
          .string()
          .meta({ description: 'Optional conversation token.' })
          .exactOptional(),
        encoded_message_create_event: z
          .string()
          .meta({
            description:
              'Default. The end-to-end encrypted message: a base64 Thrift MessageCreateEvent from the Chat XDK.',
          })
          .exactOptional(),
        encoded_message_event_signature: z
          .string()
          .meta({
            description: 'Base64-encoded Thrift MessageEventSignature for message verification.',
          })
          .exactOptional(),
        message_id: z.string().meta({ description: 'Unique identifier for this message.' }),
        xdk_version: z
          .string()
          .meta({ description: 'Version of the Chat XDK that produced the payload.' })
          .exactOptional(),
      }),
    )
    .output(SendChatMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMessagesDelete: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(DeleteChatMessagesActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          }),
        delete_message_action: z
          .enum(['delete_for_all', 'delete_for_self'])
          .meta({
            description:
              "delete_for_all removes the messages for every participant; delete_for_self removes them only from the authenticated user's view.",
          }),
        media_hash_keys: z
          .array(z.string())
          .meta({
            description:
              'Hash keys of encrypted media blobs to delete alongside the messages (delete_for_all only).',
          })
          .exactOptional(),
        sequence_ids: z
          .array(z.string())
          .min(1)
          .meta({ description: 'Sequence IDs of the messages to delete.' }),
      }),
    )
    .output(DeleteChatMessagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMute: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(MuteChatConversationActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(MuteChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdPinnedMessages: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        pagination_token: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        'chat_pinned_message.fields': z
          .array(z.literal('encoded_event'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ChatPinnedMessage object.' })
          .exactOptional(),
      }),
    )
    .output(GetChatConversationPinnedMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdRead: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(MarkChatConversationReadActionSignaturesSchema)
          .meta({
            description:
              'Signature over the read receipt (a MarkConversationReadEvent). Omit to send it unsigned.',
          })
          .exactOptional(),
      }),
    )
    .output(MarkChatConversationReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsIdScreenCapture: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        blocking: z
          .boolean()
          .meta({ description: 'Whether participants are prevented from taking screenshots.' })
          .exactOptional(),
        blocking_action_signatures: z
          .array(UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema)
          .meta({
            description:
              'Signatures for the screenshot blocking change, forwarded in the order they are sent.',
          })
          .exactOptional(),
        detection: z
          .boolean()
          .meta({
            description: 'Whether participants are notified when someone takes a screenshot.',
          })
          .exactOptional(),
        detection_action_signatures: z
          .array(UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema)
          .meta({
            description:
              'Signatures for the screenshot detection change, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateChatConversationScreenCaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdTyping: t.procedure
    .input(
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    )
    .output(SendChatTypingIndicatorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdUnarchive: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(UnarchiveChatConversationActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(UnarchiveChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdUnmute: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: z
          .array(UnmuteChatConversationActionSignaturesSchema)
          .meta({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          })
          .exactOptional(),
      }),
    )
    .output(UnmuteChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdUnread: t.procedure
    .input(
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    )
    .output(MarkChatConversationUnreadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMediaUploadInitialize: t.procedure
    .input(ChatMediaUploadInitializeRequestSchema)
    .output(ChatMediaUploadInitializeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMediaUploadIdAppend: t.procedure
    .input(
      z.object({
        id: z.string(),
        conversation_id: z
          .string()
          .meta({ description: 'The XChat conversation the upload belongs to.' }),
        media: z
          .union([z.file(), z.string()])
          .meta({
            description:
              'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
          }),
        media_hash_key: z
          .string()
          .meta({ description: 'The media hash key returned by the initialize step.' }),
        segment_index: z
          .int()
          .min(0)
          .max(999)
          .meta({ description: 'The index of this segment in the upload sequence.' }),
      }),
    )
    .output(ChatMediaUploadAppendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMediaUploadIdFinalize: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        conversation_id: z
          .string()
          .meta({ description: 'The XChat conversation the upload belongs to.' }),
        media_hash_key: z
          .string()
          .meta({ description: 'The media hash key returned by the initialize step.' }),
        message_id: z
          .string()
          .meta({ description: 'Optional message identifier associated with the upload.' })
          .exactOptional(),
        num_parts: z
          .string()
          .meta({ description: 'Total number of uploaded parts, as a numeric string.' }),
        ttl_msec: z
          .string()
          .meta({ description: 'Optional TTL for the media in milliseconds, as a numeric string.' })
          .exactOptional(),
      }),
    )
    .output(ChatMediaUploadFinalizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatMediaIdMediaHashKey: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        media_hash_key: z.string().regex(/^[a-zA-Z0-9]{1,50}$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatMessageRequests: t.procedure
    .input(
      z.object({
        inbox_type: z.enum(['you_may_know', 'low_quality']).default('you_may_know').exactOptional(),
        max_results: z.int32().min(1).max(50).default(10).exactOptional(),
        pagination_token: z
          .string()
          .regex(/^[0-9]{1,10}$/)
          .exactOptional(),
        'chat_message_request.fields': z
          .array(
            z.enum([
              'conversation_id',
              'conversation_key_events',
              'encoded_message_create_event',
              'has_more_events',
              'message_events',
              'sender_id',
              'sender_recently_modified_profile',
              'social_proof_user_ids',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ChatMessageRequest object.' })
          .exactOptional(),
      }),
    )
    .output(GetChatMessageRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatMessageRequestsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/),
        'chat_message_request_detail.fields': z
          .array(
            z.enum([
              'conversation_id',
              'conversation_key_events',
              'has_more_events',
              'message_events',
              'message_request_state',
              'participant_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ChatMessageRequestDetail object.' })
          .exactOptional(),
      }),
    )
    .output(GetChatMessageRequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMessageRequestsIdAccept: t.procedure
    .input(z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/) }))
    .output(AcceptChatMessageRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatSettings: t.procedure
    .input(
      z.object({
        'chat_settings.fields': z
          .array(
            z.enum([
              'allow_dms_from',
              'always_allow_dms_from_subscribers',
              'av_settings',
              'dm_quality_filter',
              'dm_receipt_settings',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ChatSettings object.' })
          .exactOptional(),
      }),
    )
    .output(GetChatSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatSettings: t.procedure
    .input(UpdateChatSettingsRequestSchema)
    .output(UpdateChatSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CommunitiesSearch: t.procedure
    .input(
      z.object({
        query: z.string().min(1).max(4096),
        max_results: z.int32().min(10).max(100).default(10).exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'community.fields': z
          .array(
            z.enum([
              'access',
              'created_at',
              'description',
              'id',
              'join_policy',
              'member_count',
              'name',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Community object.' })
          .exactOptional(),
      }),
    )
    .output(SearchCommunitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CommunitiesId: t.procedure
    .input(
      z.object({
        id: CommunityIdSchema,
        'community.fields': z
          .array(
            z.enum([
              'access',
              'created_at',
              'description',
              'id',
              'join_policy',
              'member_count',
              'name',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Community object.' })
          .exactOptional(),
      }),
    )
    .output(GetCommunitiesByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ComplianceJobs: t.procedure
    .input(
      z.object({
        type: z.enum(['tweets', 'users']),
        status: z.enum(['created', 'in_progress', 'failed', 'complete']).exactOptional(),
        'compliance_job.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
      }),
    )
    .output(GetComplianceJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ComplianceJobs: t.procedure
    .input(
      z.object({
        'compliance_job.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
        name: z
          .string()
          .max(64)
          .meta({ description: 'A user-provided name for this job.' })
          .exactOptional(),
        resumable: z
          .boolean()
          .meta({
            description: 'Whether to enable the upload URL with support for resumable uploads.',
          })
          .exactOptional(),
        type: z.enum(['tweets', 'users']).meta({ description: 'Type of compliance job to list.' }),
      }),
    )
    .output(CreateComplianceJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ComplianceJobsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        'compliance_job.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
      }),
    )
    .output(GetComplianceJobsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ComplianceJobsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        'compliance_job.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
      }),
    )
    .output(DeleteComplianceJobsByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ComplianceJobsIdDownload: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        token: z.string(),
        'compliance_job.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ComplianceJobsIdUpload: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        token: z.string(),
        'compliance_job.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
      }),
    )
    .output(UploadComplianceJobSubmissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Connections: t.procedure
    .input(
      z.object({
        status: z.enum(['active', 'inactive', 'all']).default('active').exactOptional(),
        endpoints: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        max_results: z.int32().min(1).max(100).default(10).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'connection.fields': z
          .array(
            z.enum([
              'client_ip',
              'connected_at',
              'disconnect_reason',
              'disconnected_at',
              'endpoint_name',
              'id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Connection object.' })
          .exactOptional(),
      }),
    )
    .output(GetConnectionHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2Connections: t.procedure
    .input(DeleteConnectionsByUuidsRequestSchema)
    .output(DeleteConnectionsByUuidsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ConnectionsAll: t.procedure.output(DeleteAllConnectionsResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete2ConnectionsEndpointId: t.procedure
    .input(
      z.object({
        endpoint_id: z.enum([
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
    .output(DeleteConnectionsByEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversations: t.procedure
    .input(CreateDirectMessagesConversationRequestSchema)
    .output(CreateDirectMessagesConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsMediaDmIdMediaIdResourceId: t.procedure
    .input(z.object({ dm_id: z.string(), media_id: z.string(), resource_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsWithParticipantIdDmEvents: t.procedure
    .input(
      z.object({
        participant_id: z.string().regex(/^[0-9]{1,19}$/),
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        event_types: z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .exactOptional(),
        'dm_event.fields': z
          .array(
            z.enum([
              'attachments',
              'created_at',
              'dm_conversation_id',
              'entities',
              'event_type',
              'id',
              'text',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a DmEvent object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
              'attachments.media_keys',
              'attachments.media_keys',
              'participant_ids',
              'referenced_posts',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
      }),
    )
    .output(GetDirectMessagesEventsByParticipantIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversationsWithParticipantIdMessages: t.procedure
    .input(
      z.object({
        participant_id: z.string().regex(/^[0-9]{1,19}$/),
        attachments: z
          .array(CreateDirectMessagesByParticipantIdAttachmentsSchema)
          .meta({ description: 'Attachments to include with the message.' })
          .exactOptional(),
        text: z
          .string()
          .min(1)
          .meta({ description: 'Text of the Direct Message.' })
          .exactOptional(),
      }),
    )
    .output(CreateDirectMessagesByParticipantIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversationsDmConversationIdMessages: t.procedure
    .input(
      z.object({
        dm_conversation_id: z.string(),
        attachments: z
          .array(CreateDirectMessagesByConversationIdAttachmentsSchema)
          .meta({ description: 'Attachments to include with the message.' })
          .exactOptional(),
        text: z
          .string()
          .min(1)
          .meta({ description: 'Text of the Direct Message.' })
          .exactOptional(),
      }),
    )
    .output(CreateDirectMessagesByConversationIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsIdDmEvents: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/),
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        event_types: z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .exactOptional(),
        'dm_event.fields': z
          .array(
            z.enum([
              'attachments',
              'created_at',
              'dm_conversation_id',
              'entities',
              'event_type',
              'id',
              'text',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a DmEvent object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
              'attachments.media_keys',
              'attachments.media_keys',
              'participant_ids',
              'referenced_posts',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
      }),
    )
    .output(GetDirectMessagesEventsByConversationIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmEvents: t.procedure
    .input(
      z.object({
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        event_types: z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .exactOptional(),
        'dm_event.fields': z
          .array(
            z.enum([
              'attachments',
              'created_at',
              'dm_conversation_id',
              'entities',
              'event_type',
              'id',
              'text',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a DmEvent object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
              'attachments.media_keys',
              'attachments.media_keys',
              'participant_ids',
              'referenced_posts',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
      }),
    )
    .output(GetDirectMessagesEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmEventsEventId: t.procedure
    .input(
      z.object({
        event_id: z.string().regex(/^[0-9]{1,19}$/),
        'dm_event.fields': z
          .array(
            z.enum([
              'attachments',
              'created_at',
              'dm_conversation_id',
              'entities',
              'event_type',
              'id',
              'text',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a DmEvent object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
              'attachments.media_keys',
              'attachments.media_keys',
              'participant_ids',
              'referenced_posts',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
      }),
    )
    .output(GetDirectMessagesEventsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2DmEventsEventId: t.procedure
    .input(z.object({ event_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(DeleteDirectMessagesEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2LikesComplianceStream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(StreamLikesComplianceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2LikesFirehoseStream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        partition: z.int32().min(1).max(20),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'like_with_tweet_author.fields': z
          .array(
            z.enum([
              'attachments_media_keys',
              'created_at',
              'id',
              'liked_tweet_author_id',
              'liked_tweet_id',
              'timestamp_ms',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expansions: z
          .array(z.enum(['attachments.media_keys', 'liked_tweet_author_id', 'liked_tweet_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StreamLikesFirehoseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2LikesSample10Stream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        partition: z.int32().min(1).max(2),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'like_with_tweet_author.fields': z
          .array(
            z.enum([
              'attachments_media_keys',
              'created_at',
              'id',
              'liked_tweet_author_id',
              'liked_tweet_id',
              'timestamp_ms',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expansions: z
          .array(z.enum(['attachments.media_keys', 'liked_tweet_author_id', 'liked_tweet_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StreamLikesSample10ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Lists: t.procedure
    .input(CreateListsRequestSchema)
    .output(CreateListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsId: t.procedure
    .input(
      z.object({
        id: ListIdSchema,
        'list.fields': z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a List object.' })
          .exactOptional(),
        expansions: z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(GetListsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ListsId: t.procedure
    .input(
      z.object({
        id: ListIdSchema,
        description: z
          .string()
          .max(100)
          .meta({ description: 'New description for the List (up to 100 characters).' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(25)
          .meta({ description: 'New name for the List (1-25 characters).' })
          .exactOptional(),
        private: z.boolean().meta({ description: 'Whether the List is private.' }).exactOptional(),
      }),
    )
    .output(UpdateListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ListsId: t.procedure
    .input(z.object({ id: ListIdSchema }))
    .output(DeleteListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdFollowers: t.procedure
    .input(
      z.object({
        id: ListIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetListsFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdMembers: t.procedure
    .input(
      z.object({
        id: ListIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetListsMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ListsIdMembers: t.procedure
    .input(z.object({ id: ListIdSchema, user_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(AddListsMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ListsIdMembersUserId: t.procedure
    .input(z.object({ id: ListIdSchema, user_id: UserIdSchema }))
    .output(RemoveListsMemberByUserIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdTweets: t.procedure
    .input(
      z.object({
        id: ListIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetListsPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Media: t.procedure
    .input(
      z.object({
        media_keys: z
          .array(z.string().regex(/^([0-9]+)_([0-9]+)$/))
          .min(1)
          .max(100),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
      }),
    )
    .output(GetMediaByMediaKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaAmplifyPosts: t.procedure
    .input(AddPostToAmplifyProgramsRequestSchema)
    .output(AddPostToAmplifyProgramsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaAmplifyPrograms: t.procedure.output(GetAmplifyProgramsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2MediaAmplifyProgramsProgramId: t.procedure
    .input(z.object({ program_id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) }))
    .output(GetAmplifyProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaAmplifyProgramsProgramIdPosts: t.procedure
    .input(z.object({ program_id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) }))
    .output(GetAmplifyProgramPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaAnalytics: t.procedure
    .input(
      z.object({
        media_keys: z
          .array(z.string().regex(/^([0-9]+)_([0-9]+)$/))
          .min(1)
          .max(100),
        start_time: z.iso.datetime({ offset: true }),
        end_time: z.iso.datetime({ offset: true }),
        granularity: z.enum(['hourly', 'daily', 'total']).default('daily').exactOptional(),
        'media_analytics.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a MediaAnalytics object.' })
          .exactOptional(),
      }),
    )
    .output(GetMediaAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaLibrary: t.procedure
    .input(AddMediaToLibraryRequestSchema)
    .output(AddMediaToLibraryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaLibraryCategories: t.procedure
    .input(
      z.object({
        lang: z
          .string()
          .regex(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/)
          .exactOptional(),
      }),
    )
    .output(GetMediaLibraryCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2MediaLibraryMediaKey: t.procedure
    .input(
      z.object({
        media_key: z.string().regex(/^[0-9]+_[0-9]+$/),
        description: z
          .string()
          .max(200)
          .meta({ description: 'Description shown with the video in the player card.' })
          .exactOptional(),
        label: z
          .string()
          .meta({ description: 'Label of the item in the library.' })
          .exactOptional(),
        monetization: UpdateMediaInLibraryMonetizationSchema.meta({
          description: 'Monetization settings. Videos only.',
        }).exactOptional(),
        name: z.string().meta({ description: 'Name of the item in the library.' }).exactOptional(),
        title: z
          .string()
          .max(70)
          .meta({ description: 'Title shown with the video in the player card.' })
          .exactOptional(),
      }),
    )
    .output(UpdateMediaInLibraryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2MediaLibraryMediaKey: t.procedure
    .input(z.object({ media_key: z.string().regex(/^[0-9]+_[0-9]+$/) }))
    .output(RemoveMediaFromLibraryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaMetadata: t.procedure
    .input(CreateMediaMetadataRequestSchema)
    .output(CreateMediaMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaSubtitles: t.procedure
    .input(CreateMediaSubtitlesRequestSchema)
    .output(CreateMediaSubtitlesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2MediaSubtitles: t.procedure
    .input(DeleteMediaSubtitlesRequestSchema)
    .output(DeleteMediaSubtitlesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaUpload: t.procedure
    .input(z.object({ media_id: MediaIdSchema, command: z.literal('STATUS').exactOptional() }))
    .output(GetMediaUploadStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUpload: t.procedure
    .input(MediaUploadRequestSchema)
    .output(MediaUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUploadInitialize: t.procedure
    .input(InitializeMediaUploadRequestSchema)
    .output(InitializeMediaUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUploadIdAppend: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        media: z
          .union([z.file(), z.string()])
          .meta({
            description:
              'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
          }),
        segment_index: z
          .int()
          .min(0)
          .max(9999)
          .meta({ description: "The segment's position in the file, counting from 0." }),
      }),
    )
    .output(AppendMediaUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUploadIdFinalize: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(FinalizeMediaUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaMediaKey: t.procedure
    .input(
      z.object({
        media_key: z.string().regex(/^([0-9]+)_([0-9]+)$/),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
      }),
    )
    .output(GetMediaByMediaKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NewsSearch: t.procedure
    .input(
      z.object({
        query: z.string().min(1).max(2048),
        max_results: z.int32().min(1).max(100).default(10).exactOptional(),
        max_age_hours: z.int32().min(1).max(720).default(168).exactOptional(),
        'news.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a News object.' })
          .exactOptional(),
      }),
    )
    .output(SearchNewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NewsId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[0-9]{1,19}$/),
        'news.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a News object.' })
          .exactOptional(),
      }),
    )
    .output(GetNewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Notes: t.procedure
    .input(CreateCommunityNotesRequestSchema)
    .output(CreateCommunityNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2NotesEvaluate: t.procedure
    .input(EvaluateCommunityNotesRequestSchema)
    .output(EvaluateCommunityNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NotesSearchNotesWritten: t.procedure
    .input(
      z.object({
        test_mode: z.boolean(),
        max_results: z.int32().min(1).max(100).default(10).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'note.fields': z
          .array(z.enum(['id', 'info', 'scoring_status', 'status', 'test_result']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Note object.' })
          .exactOptional(),
      }),
    )
    .output(SearchCommunityNotesWrittenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NotesSearchPostsEligibleForNotes: t.procedure
    .input(
      z.object({
        test_mode: z.boolean(),
        max_results: z.int32().min(1).max(100).default(10).exactOptional(),
        pagination_token: z.string().exactOptional(),
        post_selection: z.string().exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(SearchEligiblePostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2NotesId: t.procedure
    .input(z.object({ id: NoteIdSchema }))
    .output(DeleteCommunityNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2OpenapiJson: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2PostsDrafts: t.procedure
    .input(
      z.object({
        max_results: z.int32().min(1).max(100).default(20).exactOptional(),
        pagination_token: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
      }),
    )
    .output(GetPostDraftsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2PostsDrafts: t.procedure
    .input(CreatePostDraftRequestSchema)
    .output(CreatePostDraftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2PostsDraftsId: t.procedure
    .input(z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(DeletePostDraftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Region: t.procedure.output(GetRegionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2Sources: t.procedure.output(ListSourcesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post2Sources: t.procedure
    .input(CreateSourceRequestSchema)
    .output(CreateSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SourcesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2SourcesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).meta({ description: 'New label for the source.' }),
      }),
    )
    .output(UpdateSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2SourcesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeleteSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SourcesIdStreamKey: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetSourceStreamKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Spaces: t.procedure
    .input(
      z.object({
        ids: z
          .array(z.string().regex(/^[a-zA-Z0-9]{1,24}$/))
          .min(1)
          .max(100),
        'space.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Space object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'topic.fields': z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Topic object.' })
          .exactOptional(),
      }),
    )
    .output(GetSpacesByIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesByCreatorIds: t.procedure
    .input(
      z.object({
        user_ids: z
          .array(z.string().regex(/^[0-9]{1,19}$/))
          .min(1)
          .max(100),
        'space.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Space object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'topic.fields': z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Topic object.' })
          .exactOptional(),
      }),
    )
    .output(GetSpacesByCreatorIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesSearch: t.procedure
    .input(
      z.object({
        query: z.string().min(1).max(2048),
        state: z.enum(['live', 'scheduled', 'all']).default('all').exactOptional(),
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        'space.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Space object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'topic.fields': z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Topic object.' })
          .exactOptional(),
      }),
    )
    .output(SearchSpacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        'space.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Space object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'topic.fields': z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Topic object.' })
          .exactOptional(),
      }),
    )
    .output(GetSpacesByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesIdBuyers: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetSpacesBuyersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesIdTweets: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetSpacesPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TrendsByWoeidWoeid: t.procedure
    .input(
      z.object({
        woeid: z.int32(),
        max_trends: z.int32().min(1).max(50).default(20).exactOptional(),
        'trend.fields': z
          .array(z.enum(['trend_name', 'tweet_count']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Trend object.' })
          .exactOptional(),
      }),
    )
    .output(GetTrendsByWoeidResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TrendsLocations: t.procedure
    .input(
      z.object({
        'trend_location.fields': z
          .array(z.enum(['country', 'country_code', 'name', 'parent_id', 'place_type', 'woeid']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a TrendLocation object.' })
          .exactOptional(),
      }),
    )
    .output(GetTrendsLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Tweets: t.procedure
    .input(
      z.object({
        ids: z.array(PostIdSchema).min(1).max(100),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetPostsByIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Tweets: t.procedure
    .input(CreatePostsRequestSchema)
    .output(CreatePostsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsAnalytics: t.procedure
    .input(
      z.object({
        ids: z.array(AnalyticsIdSchema).min(1).max(100),
        start_time: z.iso.datetime({ offset: true }),
        end_time: z.iso.datetime({ offset: true }),
        granularity: z
          .enum(['hourly', 'weekly', 'daily', 'total'])
          .default('total')
          .exactOptional(),
        'analytics.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Analytics object.' })
          .exactOptional(),
      }),
    )
    .output(GetPostsAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsComplianceStream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        partition: z.int32().min(1).max(4),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(StreamPostsComplianceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsCountsAll: t.procedure
    .input(
      z.object({
        query: z.string().min(1).max(4096),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
        'search_count.fields': z.string().exactOptional(),
      }),
    )
    .output(GetPostsCountsAllResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsCountsRecent: t.procedure
    .input(
      z.object({
        query: z.string().min(1).max(4096),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
        'search_count.fields': z.string().exactOptional(),
      }),
    )
    .output(GetPostsCountsRecentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        partition: z.int32().min(1).max(20),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(StreamPostsFirehoseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangEn: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        partition: z.int32().min(1).max(8),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(StreamPostsFirehoseEnResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangJa: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        partition: z.int32().min(1).max(2),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(StreamPostsFirehoseJaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangKo: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        partition: z.int32().min(1).max(2),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(StreamPostsFirehoseKoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangPt: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        partition: z.int32().min(1).max(2),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(StreamPostsFirehosePtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsLabelStream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(StreamLabelsComplianceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSampleStream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StreamPostsSampleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSample10Stream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        partition: z.int32().min(1).max(2),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(StreamPostsSample10ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchAll: t.procedure
    .input(
      z.object({
        query: z.string().min(1).max(4096),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        max_results: z.int32().min(10).max(500).default(10).exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(SearchPostsAllResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchRecent: t.procedure
    .input(
      z.object({
        query: z.string().min(1).max(4096),
        max_results: z.int32().min(10).max(100).default(10).exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(SearchPostsRecentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchStream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StreamPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchStreamRules: t.procedure
    .input(
      z.object({
        ids: z
          .array(z.string().regex(/^[0-9]{1,19}$/))
          .max(1000)
          .exactOptional(),
        max_results: z.int32().min(1).max(1000).default(1000).exactOptional(),
        pagination_token: z.string().length(16).exactOptional(),
      }),
    )
    .output(GetRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2TweetsSearchStreamRules: t.procedure
    .input(
      z.object({
        dry_run: z.boolean().exactOptional(),
        delete_all: z.boolean().exactOptional(),
        add: z.array(UpdateRulesAddSchema).meta({ description: 'Rules to add.' }).exactOptional(),
        delete: UpdateRulesDeleteSchema.meta({
          description: 'Rules to delete by id or by value.',
        }).exactOptional(),
      }),
    )
    .output(UpdateRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchStreamRulesCounts: t.procedure
    .input(z.object({ 'rules_count.fields': z.string().exactOptional() }))
    .output(GetRuleCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchWebhooks: t.procedure.output(GetWebhooksStreamLinksResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post2TweetsSearchWebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(CreateWebhooksStreamLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2TweetsSearchWebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(DeleteWebhooksStreamLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsId: t.procedure
    .input(
      z.object({
        id: PostIdSchema,
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetPostsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2TweetsId: t.procedure
    .input(z.object({ id: PostIdSchema }))
    .output(DeletePostsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdLikingUsers: t.procedure
    .input(
      z.object({
        id: PostIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetPostsLikingUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdQuoteTweets: t.procedure
    .input(
      z.object({
        id: PostIdSchema,
        max_results: z.int32().min(10).max(100).default(10).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        exclude: z
          .array(z.enum(['replies', 'retweets']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetPostsQuotedPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdRetweetedBy: t.procedure
    .input(
      z.object({
        id: PostIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetPostsRepostedByResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdRetweets: t.procedure
    .input(
      z.object({
        id: PostIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetPostsRepostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2TweetsTweetIdHidden: t.procedure
    .input(
      z.object({
        tweet_id: PostIdSchema,
        hidden: z.boolean().meta({ description: 'Whether the reply should be hidden.' }),
      }),
    )
    .output(HidePostsReplyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsageCredits: t.procedure.output(GetUsageCreditsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2UsageTweets: t.procedure
    .input(
      z.object({
        days: z.int32().min(1).max(90).default(7).exactOptional(),
        'usage.fields': z
          .array(
            z.enum([
              'cap_reset_day',
              'daily_client_app_usage',
              'daily_project_usage',
              'project_cap',
              'project_id',
              'project_usage',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Usage object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Users: t.procedure
    .input(
      z.object({
        ids: z.array(UserIdSchema).min(1).max(100),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersByIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersBy: t.procedure
    .input(
      z.object({
        usernames: z
          .array(z.string().regex(/^[A-Za-z0-9_]{1,15}$/))
          .min(1)
          .max(100),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersByUsernamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersByUsernameUsername: t.procedure
    .input(
      z.object({
        username: z.string().regex(/^[A-Za-z0-9_]{1,15}$/),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersByUsernameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersComplianceStream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        partition: z.int32().min(1).max(4),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(StreamUsersComplianceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersMe: t.procedure
    .input(
      z.object({
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersMeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersMeFollowers: t.procedure
    .input(
      z.object({
        max_results: z.int32().min(1).max(1000).exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersMeFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersMeFollowing: t.procedure
    .input(
      z.object({
        max_results: z.int32().min(1).max(1000).exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersMeFollowingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersPersonalizedTrends: t.procedure
    .input(
      z.object({
        'personalized_trend.fields': z
          .array(z.enum(['category', 'post_count', 'trend_name', 'trending_since']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a PersonalizedTrend object.' })
          .exactOptional(),
      }),
    )
    .output(GetTrendsPersonalizedTrendsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersPublicKeys: t.procedure
    .input(
      z.object({
        ids: z.array(PublicKeyIdSchema).min(1).max(100),
        'public_key.fields': z
          .array(
            z.enum([
              'identity_public_key_signature',
              'juicebox_config',
              'public_key',
              'public_key_version',
              'signing_public_key',
              'user_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a PublicKey object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersPublicKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersRepostsOfMe: t.procedure
    .input(
      z.object({
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersRepostsOfMeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .regex(/^[\p{L}\p{M}\p{N}\p{Zs}_'’.@&"-]+$/u)
          .max(50),
        max_results: z.int32().min(1).max(1000).default(100).exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(SearchUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersId: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdAffiliates: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(1000).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersAffiliatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBlocking: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(1000).exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersBlockingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBlocking: t.procedure
    .input(z.object({ id: UserIdSchema, target_user_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(UsersIdBlockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBookmarks: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersBookmarksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBookmarks: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        folder_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({
            description:
              "Optional ID of the Bookmark folder to add the Post(s) to. When omitted, Posts are added to the user's top-level Bookmarks only. A bulk request uses this one folder for every ID.",
          })
          .exactOptional(),
        tweet_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .meta({
            description:
              "The ID of the Post to add to the user's Bookmarks. Mutually exclusive with `tweet_ids`.",
          })
          .exactOptional(),
        tweet_ids: z
          .array(z.string().regex(/^[0-9]{1,19}$/))
          .min(1)
          .max(25)
          .meta({
            description:
              "Post IDs to add to the user's Bookmarks. At most 25. Mutually exclusive with `tweet_id`.",
          })
          .exactOptional(),
      }),
    )
    .output(CreateUsersBookmarkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBookmarksFolders: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
      }),
    )
    .output(GetUsersBookmarkFoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBookmarksFolders: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        name: z
          .string()
          .min(1)
          .max(25)
          .meta({ description: 'Name of the Bookmark folder (1-25 characters).' }),
      }),
    )
    .output(CreateUsersBookmarkFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBookmarksFoldersFolderId: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        folder_id: z.string().regex(/^[0-9]{1,19}$/),
        max_results: z.int32().min(1).max(100).exactOptional(),
        pagination_token: z.string().exactOptional(),
      }),
    )
    .output(GetUsersBookmarksByFolderIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdBookmarksTweetId: t.procedure
    .input(z.object({ id: UserIdSchema, tweet_id: PostIdSchema }))
    .output(DeleteUsersBookmarkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBroadcasts: t.procedure
    .input(z.object({ id: UserIdSchema, pagination_token: z.string().exactOptional() }))
    .output(ListUserBroadcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBroadcasts: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        is_low_latency: z
          .union([z.boolean(), z.string(), z.int()])
          .meta({ description: 'Ignored.' })
          .exactOptional(),
        region: z
          .string()
          .meta({ description: 'Ignored: the source sets the region.' })
          .exactOptional(),
        source_id: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,32}$/)
          .meta({ description: "The source's `rtmp_stream_key`." }),
      }),
    )
    .output(CreateUserBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBroadcastsBroadcastId: t.procedure
    .input(z.object({ id: UserIdSchema, broadcast_id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }))
    .output(GetUserBroadcastResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdBroadcastsBroadcastId: t.procedure
    .input(z.object({ id: UserIdSchema, broadcast_id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }))
    .output(DeleteUserBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2UsersIdBroadcastsBroadcastIdState: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        broadcast_id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        chat_option: z
          .union([z.int(), z.string()])
          .meta({
            description:
              "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows. A numeric string is also accepted. `PUBLISH` only.",
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'Broadcast language. `PUBLISH` only.' })
          .exactOptional(),
        should_not_tweet: z
          .union([z.boolean(), z.string(), z.int()])
          .meta({
            description:
              'Skip the announcing Post. Unset keeps the broadcast\'s setting, which defaults to posting. `"true"`, `"false"`, `1` and `0` are also accepted. `PUBLISH` only.',
          })
          .exactOptional(),
        state: z.string().meta({ description: '`PUBLISH` or `END`.' }),
        title: z.string().meta({ description: 'Broadcast title. `PUBLISH` only.' }).exactOptional(),
      }),
    )
    .output(UpdateUserBroadcastStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdDmBlock: t.procedure
    .input(z.object({ id: UserIdSchema }))
    .output(BlockUsersDmsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdDmUnblock: t.procedure
    .input(z.object({ id: UserIdSchema }))
    .output(UnblockUsersDmsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowedLists: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'list.fields': z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a List object.' })
          .exactOptional(),
        expansions: z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersFollowedListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdFollowedLists: t.procedure
    .input(z.object({ id: UserIdSchema, list_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(FollowListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdFollowedListsListId: t.procedure
    .input(z.object({ id: UserIdSchema, list_id: ListIdSchema }))
    .output(UnfollowListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowers: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(1000).exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowing: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(1000).exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersFollowingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdFollowing: t.procedure
    .input(z.object({ id: UserIdSchema, target_user_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(FollowUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdLikedTweets: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(5).max(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersLikedPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdLikes: t.procedure
    .input(z.object({ id: UserIdSchema, tweet_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(LikePostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdLikesTweetId: t.procedure
    .input(z.object({ id: UserIdSchema, tweet_id: PostIdSchema }))
    .output(UnlikePostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdListMemberships: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'list.fields': z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a List object.' })
          .exactOptional(),
        expansions: z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersListMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdMentions: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(5).max(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersMentionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdMuting: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(1000).default(100).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersMutingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdMuting: t.procedure
    .input(z.object({ id: UserIdSchema, target_user_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(MuteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdOwnedLists: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: z.string().exactOptional(),
        'list.fields': z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a List object.' })
          .exactOptional(),
        expansions: z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersOwnedListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdPinnedLists: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        'list.fields': z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a List object.' })
          .exactOptional(),
        expansions: z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersPinnedListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdPinnedLists: t.procedure
    .input(z.object({ id: UserIdSchema, list_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(PinListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdPinnedListsListId: t.procedure
    .input(z.object({ id: UserIdSchema, list_id: ListIdSchema }))
    .output(UnpinListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdPublicKeys: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        'public_key.fields': z
          .array(
            z.enum([
              'identity_public_key_signature',
              'juicebox_config',
              'public_key',
              'public_key_version',
              'signing_public_key',
              'user_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a PublicKey object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersPublicKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdPublicKeys: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        public_key: AddUserPublicKeyPublicKeySchema.meta({
          description: 'Public key registration payload.',
        }),
      }),
    )
    .output(AddUserPublicKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdRetweets: t.procedure
    .input(z.object({ id: UserIdSchema, tweet_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(RepostPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdRetweetsSourceTweetId: t.procedure
    .input(z.object({ id: UserIdSchema, source_tweet_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(UnrepostPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdSources: t.procedure
    .input(z.object({ id: UserIdSchema }))
    .output(ListUserSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdSources: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        name: z.string().min(1).meta({ description: 'Label for the source.' }),
        region: z
          .string()
          .min(1)
          .meta({
            description:
              'Ingest data center, `atla` or `pdxa` (default). The AWS regions us-west-1 and us-west-2 map to `pdxa`; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 map to `atla`.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateUserSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdSourcesSourceId: t.procedure
    .input(z.object({ id: UserIdSchema, source_id: z.string().regex(/^[a-zA-Z0-9]{1,32}$/) }))
    .output(GetUserSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2UsersIdSourcesSourceId: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        source_id: z.string().regex(/^[a-zA-Z0-9]{1,32}$/),
        name: z.string().min(1).meta({ description: 'New label for the source.' }),
      }),
    )
    .output(UpdateUserSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdSourcesSourceId: t.procedure
    .input(z.object({ id: UserIdSchema, source_id: z.string().regex(/^[a-zA-Z0-9]{1,32}$/) }))
    .output(DeleteUserSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdTimelinesReverseChronological: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        exclude: z
          .array(z.enum(['replies', 'retweets']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersTimelineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdTweets: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(5).max(100).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        exclude: z
          .array(z.enum(['replies', 'retweets']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'post.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    )
    .output(GetUsersPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdBlockingTargetUserId: t.procedure
    .input(z.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }))
    .output(UsersIdUnblockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdFollowingTargetUserId: t.procedure
    .input(z.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }))
    .output(UnfollowUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdMutingTargetUserId: t.procedure
    .input(z.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }))
    .output(UnmuteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Webhooks: t.procedure
    .input(
      z.object({
        'webhook_config.fields': z
          .array(z.enum(['created_at', 'id', 'url', 'valid']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The fields available for a WebhookConfig object.' })
          .exactOptional(),
      }),
    )
    .output(GetWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Webhooks: t.procedure
    .input(CreateWebhooksRequestSchema)
    .output(CreateWebhooksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2WebhooksReplay: t.procedure
    .input(CreateWebhookReplayJobRequestSchema)
    .output(CreateWebhookReplayJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2WebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(ValidateWebhooksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2WebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) }))
    .output(DeleteWebhooksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
