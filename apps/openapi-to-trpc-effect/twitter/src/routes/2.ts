import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  get2Account: t.procedure
    .output(Schema.toStandardSchemaV1(GetDeveloperAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Account: t.procedure
    .input(Schema.toStandardSchemaV1(EnsureAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(EnsureAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2AccountActivitySubscriptionsCount: t.procedure
    .output(Schema.toStandardSchemaV1(GetAccountActivitySubscriptionCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2AccountActivityWebhooksWebhookIdSubscriptionsAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: WebhookConfigIdSchema })))
    .output(Schema.toStandardSchemaV1(ValidateAccountActivitySubscriptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2AccountActivityWebhooksWebhookIdSubscriptionsAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: WebhookConfigIdSchema })))
    .output(Schema.toStandardSchemaV1(CreateAccountActivitySubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2AccountActivityWebhooksWebhookIdSubscriptionsAllList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: WebhookConfigIdSchema })))
    .output(Schema.toStandardSchemaV1(GetAccountActivitySubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAccountActivitySubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ActivityStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivityStreamResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ActivitySubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          user_id: Schema.optionalKey(UserIdSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetActivitySubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ActivitySubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateActivitySubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateActivitySubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ActivitySubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteActivitySubscriptionsByIdsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ActivitySubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          tag: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'Optional caller-defined tag.' }),
          ),
          webhook_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
              description: 'Webhook to deliver the subscription events to.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateActivitySubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ActivitySubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscription_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteActivitySubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ArticlesDraft: t.procedure
    .input(Schema.toStandardSchemaV1(ArticleCreateDraftRequestSchema))
    .output(Schema.toStandardSchemaV1(ArticleCreateDraftResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ArticlesArticleIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ article_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArticlePublishResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Bots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBotsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Bots: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBotRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BotsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'New display name.' }),
          ),
          dm_permission: Schema.optionalKey(
            Schema.Literals(['everyone', 'premium', 'no_one']).annotate({
              description:
                "Who may send the bot Direct Messages: everyone, or premium for verified senders only. Premium isn't meant for org-only bots, since everyone in an org-only bot's developer account should be able to message it, verified or not; requesting premium for one may be refused with a 400. The no_one value is deprecated and kept only so bots that already use it can keep it; choosing it for any other bot may be refused with a 400.",
            }),
          ),
          handle: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9_]{5,15}$/),
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 15, {
                expected: 'a string of at most 15 characters',
              }),
            ).annotate({
              description:
                'New handle (X screen name): 5-15 characters, letters, numbers, or underscores.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BotsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteBotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BotsIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Scopes for the new bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RotateBotTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BotsIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RevokeBotTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Broadcasts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/))).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(100),
            ),
          ),
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'broadcast.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Broadcast object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBroadcastsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Broadcasts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBroadcastRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBroadcastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsCategories: t.procedure
    .output(Schema.toStandardSchemaV1(ListLiveCategoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsChatModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatModeratorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsChatModerators: t.procedure
    .input(Schema.toStandardSchemaV1(AddChatModeratorRequestSchema))
    .output(Schema.toStandardSchemaV1(AddChatModeratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsChatModeratorsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveChatModeratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsChatMutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'broadcast_chat_mute.fields': Schema.optionalKey(
            Schema.Array(Schema.Literal('end_at_ms'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a BroadcastChatMute object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('user_id')).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatMutedUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsChatMutes: t.procedure
    .input(Schema.toStandardSchemaV1(MuteChatUserRequestSchema))
    .output(Schema.toStandardSchemaV1(MuteChatUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsChatMutesUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)),
          broadcast_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnmuteChatUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsScheduled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          oldest_start_time: Schema.optionalKey(Schema.String),
          newest_start_time: Schema.optionalKey(Schema.String),
          pagination_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListScheduledBroadcastsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsScheduled: t.procedure
    .input(Schema.toStandardSchemaV1(CreateScheduledBroadcastRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateScheduledBroadcastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsScheduledId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetScheduledBroadcastResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BroadcastsScheduledId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          available_for_replay: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable replay.' }),
          ),
          chat_option: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
              description:
                "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
            }),
          ),
          description: Schema.optionalKey(Schema.String.annotate({ description: 'Description.' })),
          is_locked: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Lock the broadcast.' }),
          ),
          locale: Schema.optionalKey(Schema.String.annotate({ description: 'Locale.' })),
          manual_publish: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, do not auto-publish at start; call POST .../live when ready.',
            }),
          ),
          roll_forward: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: recurring schedules are being retired and `true` will be rejected.',
            }),
          ),
          scheduled_broadcast_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
            description: 'Numeric scheduler id from create/list/get.',
          }),
          scheduled_end_ms: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
            description: 'End time, ms since Unix epoch (decimal string).',
          }),
          scheduled_start_ms: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
            description: 'Start time, ms since Unix epoch (decimal string).',
          }),
          source_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
            }),
          ),
          thumbnail_media_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
              description: 'Pre-live slate media id (numeric string).',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title / status text.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateScheduledBroadcastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsScheduledId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          roll_forward: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteScheduledBroadcastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsScheduledIdLive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoLiveScheduledBroadcastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          'broadcast.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Broadcast object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBroadcastResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BroadcastsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          chat_option: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(6),
            ).annotate({
              description:
                "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
            }),
          ),
          live_category_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                "New live category, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. An empty string removes the broadcast's category.",
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'New broadcast title.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBroadcastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteBroadcastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsIdChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'broadcast_chat_message.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a BroadcastChatMessage object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('author_id')).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBroadcastChatResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsIdChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          relay_source: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({
              description:
                "The platform this message was relayed from, shown as that platform's icon next to the message: `youtube`, `twitch`, `kick`, `facebook`, `rumble`, `tiktok` or `instagram`. Only apps approved for chat relay may set it.",
            }),
          ),
          relay_user: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                "The name of the person who wrote this message on the platform it was relayed from, shown next to that platform's icon. Display text only, not an X account. Requires `relay_source`. Links are not allowed.",
            }),
          ),
          reply_to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
              description: 'Message id to reply to, returned as timestamp when sent.',
            }),
          ),
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ).annotate({ description: 'The chat message text.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendBroadcastChatResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsIdChatMutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          end_at_ms: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)).annotate({
              description:
                'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
            }),
          ),
          message_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)).annotate({
              description: 'A chat message to remove while muting the user.',
            }),
          ),
          user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)).annotate({
            description: 'The user to mute.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MuteBroadcastChatUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsIdChatMutesUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnmuteBroadcastChatUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsIdChatMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          message_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteBroadcastChatMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BroadcastsIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          chat_option: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Not allowed with `END`.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({ description: 'Not allowed with `END`.' }),
          ),
          should_not_tweet: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Not allowed with `END`.' }),
          ),
          state: Schema.String.annotate({ description: '`END`. `PUBLISH` is not supported.' }),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Not allowed with `END`.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBroadcastStateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Calls: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCallRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CallsScheduled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          'scheduled_call.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ScheduledCall object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literals(['call_id', 'invitees', 'organizer_id'])).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'call.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Call object.' }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListScheduledCallsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsScheduled: t.procedure
    .input(Schema.toStandardSchemaV1(ScheduleCallRequestSchema))
    .output(Schema.toStandardSchemaV1(ScheduleCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CallsScheduledId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          'scheduled_call.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ScheduledCall object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literals(['call_id', 'invitees', 'organizer_id'])).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'call.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Call object.' }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetScheduledCallResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2CallsScheduledId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'What the call is about.' }),
          ),
          duration_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(44640),
            ).annotate({ description: 'How long the call lasts, in minutes.' }),
          ),
          invitee_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
              .check(Schema.isMinLength(1), Schema.isMaxLength(100))
              .annotate({
                description:
                  'Everyone to invite: replaces the invite list. At most 25 of them may be people not invited yet.',
              }),
          ),
          notify_invitees: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether invitees get an email about the change. Defaults to true.',
            }),
          ),
          occurrence_start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
              ),
            ).annotate({
              description:
                'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
            }),
          ),
          recurrence: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description: 'RFC 5545 RRULE to repeat the call by, such as FREQ=WEEKLY;BYDAY=MO.',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.Literals(['all', 'this', 'this_and_following']).annotate({
              description:
                'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
              ),
            ).annotate({
              description: 'When the call (or the chosen occurrence) starts now (RFC 3339).',
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'IANA time zone the recurrence follows.' }),
          ),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'Title invitees see.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateScheduledCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2CallsScheduledId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          scope: Schema.optionalKey(Schema.Literals(['all', 'this', 'this_and_following'])),
          occurrence_start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          notify_invitees: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelScheduledCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsScheduledIdRsvp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          occurrence_start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
              ),
            ).annotate({
              description:
                'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
            }),
          ),
          response: Schema.Literals(['accepted', 'declined', 'tentative']).annotate({
            description: 'The answer to the invitation.',
          }),
          scope: Schema.optionalKey(
            Schema.Literals(['all', 'this', 'this_and_following']).annotate({
              description:
                'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RespondToScheduledCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CallsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)),
          'call.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Call object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('host_id')).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCallResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsIdJoin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)),
          media: Schema.optionalKey(
            JoinCallMediaSchema.annotate({ description: 'The media session to start.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JoinCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsIdLeave: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaveCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(200))),
          pagination_token: Schema.optionalKey(Schema.String),
          unread_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          type: Schema.optionalKey(Schema.Literals(['direct', 'group'])),
          is_archived: Schema.optionalKey(Schema.Boolean),
          is_muted: Schema.optionalKey(Schema.Boolean),
          participant_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(10),
              Schema.isUnique(),
            ),
          ),
          participant_query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'chat_conversation.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ChatConversation object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literals(['admin_ids', 'member_ids', 'participant_ids'])).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatConversationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateChatConversationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateChatConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsGroupInitialize: t.procedure
    .output(Schema.toStandardSchemaV1(InitializeChatGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          'chat_conversation.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ChatConversation object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literals(['admin_ids', 'member_ids', 'participant_ids'])).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatConversationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          action_signatures: Schema.optionalKey(
            Schema.Array(UpdateChatGroupActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
          base64_encoded_key_rotation: Schema.optionalKey(
            Schema.String.annotate({ description: 'Base64-encoded key rotation payload.' }),
          ),
          conversation_key_version: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate(
            { description: 'Version of the conversation key the values are encrypted with.' },
          ),
          conversation_participant_keys: Schema.optionalKey(
            Schema.Array(UpdateChatGroupConversationParticipantKeysSchema).annotate({
              description: 'Encrypted conversation keys for each participant.',
            }),
          ),
          group_avatar_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Encrypted group avatar URL.' }),
          ),
          group_description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Encrypted group description.' }),
          ),
          group_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Encrypted group name.' }),
          ),
          modified_fields: Schema.Array(
            Schema.Literals(['group_name', 'group_avatar_url', 'group_description']),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The group values this request changes.' }),
          rotated_pmk_bundle: Schema.optionalKey(
            Schema.Array(UpdateChatGroupRotatedPmkBundleSchema).annotate({
              description: 'Pin keys re-wrapped with the rotated conversation key.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChatGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ChatConversationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(DeleteChatConversationLegacyActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteChatConversationLegacyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdAdminRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatGroupAdminRequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          action_signatures: Schema.optionalKey(
            Schema.Array(CreateChatGroupAdminRequestActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateChatGroupAdminRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminRequestsUserIdApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          action_signatures: Schema.optionalKey(
            Schema.Array(ApproveChatGroupAdminRequestActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApproveChatGroupAdminRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminRequestsUserIdReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          action_signatures: Schema.optionalKey(
            Schema.Array(RejectChatGroupAdminRequestActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RejectChatGroupAdminRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsIdAdminSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          action_signatures: Schema.optionalKey(
            Schema.Array(UpdateChatGroupAdminSettingsActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
          add_member: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'When true, only admins can add members.' }),
          ),
          block_screen_capture: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, only admins can change screen capture blocking. Through the API, only admins can change screen capture in a group, whatever this setting says.',
            }),
          ),
          edit_group_info: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, only admins can edit the group name, avatar, and description.',
            }),
          ),
          edit_message_ttl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When true, only admins can change the disappearing-message timer.',
            }),
          ),
          send_message: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'When true, only admins can send messages.' }),
          ),
          start_call: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'When true, only admins can start calls.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChatGroupAdminSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdmins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          action_signatures: Schema.optionalKey(
            Schema.Array(AddChatGroupAdminsActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
          user_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'List of member user IDs to make admins.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddChatGroupAdminsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminsRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          action_signatures: Schema.optionalKey(
            Schema.Array(RemoveChatGroupAdminsActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
          user_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'List of admin user IDs to revoke admin rights from.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveChatGroupAdminsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(ArchiveChatConversationActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArchiveChatConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ChatConversationsIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(UnarchiveChatConversationLegacyActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnarchiveChatConversationLegacyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(DeleteChatConversationActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteChatConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          'chat_message_event.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ChatMessageEvent object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatConversationEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          action_signatures: Schema.optionalKey(
            Schema.Array(EnableChatGroupInviteActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
          affiliate_user_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
              description: 'ID of the affiliate account to associate with the link.',
            }),
          ),
          decrypted_avatar_url: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^https:\/\//),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'Group avatar URL (https) to show on the invite preview.' }),
          ),
          decrypted_title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'Group name to show on the invite preview.' }),
          ),
          invite_url: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^https:\/\/x\.com\/i\/chat\/group_join\/g[0-9]{1,19}\/[A-Za-z0-9_-]{10}$/,
              ),
            ).annotate({
              description:
                "Invite link built by the client, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. The conversation segment must match the path ID. It is part of the signed payload, so it is required when action_signatures is sent.",
            }),
          ),
          validity_duration_msec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
              description:
                'How long the link stays valid, in milliseconds, from the time of the request. With action_signatures, send validity_expiry_timestamp_msec instead.',
            }),
          ),
          validity_expiry_timestamp_msec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
              description:
                'When the link expires, in epoch milliseconds. Must be in the future. If validity_duration_msec is also sent, the two must agree within a minute.',
            }),
          ),
          welcome_message: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'Message shown to people who open the link.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnableChatGroupInviteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdInviteDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          action_signatures: Schema.optionalKey(
            Schema.Array(DisableChatGroupInviteActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisableChatGroupInviteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdInvitesToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          token: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{10}$/)),
          'chat_group_invite.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ChatGroupInvite object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatGroupInviteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdJoinRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          action_signatures: Schema.optionalKey(
            Schema.Array(CreateChatGroupJoinRequestActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
          token: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{10}$/)).annotate({
            description: "The 10-character invite token from the group's invite link.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateChatGroupJoinRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdJoinRequestsReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          action_signatures: Schema.optionalKey(
            Schema.Array(RejectChatGroupJoinRequestsActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
          user_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'List of user IDs whose join requests to reject.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RejectChatGroupJoinRequestsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(AddConversationKeysActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
          base64_encoded_key_rotation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Base64-encoded key rotation payload for ratchet tree key management.',
            }),
          ),
          conversation_key_version: Schema.String.annotate({
            description:
              'Version of the conversation encryption key (typically a timestamp in milliseconds).',
          }),
          conversation_participant_keys: Schema.Array(
            AddConversationKeysConversationParticipantKeysSchema,
          ).annotate({ description: 'Encrypted conversation keys for each participant.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddConversationKeysResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(AddChatGroupMembersActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
          conversation_key_version: Schema.optionalKey(
            Schema.String.annotate({ description: 'Version of the new rotated conversation key.' }),
          ),
          conversation_participant_keys: Schema.optionalKey(
            Schema.Array(AddChatGroupMembersConversationParticipantKeysSchema).annotate({
              description: 'Encrypted conversation keys for each participant.',
            }),
          ),
          encrypted_avatar_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Re-encrypted group avatar URL with new conversation key.',
            }),
          ),
          encrypted_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Re-encrypted group title with new conversation key.',
            }),
          ),
          user_ids: Schema.Array(Schema.String).annotate({
            description: 'List of user IDs to add to the group conversation.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddChatGroupMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMembersRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(RemoveChatGroupMembersActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
          group_key_rotation_data: Schema.optionalKey(
            RemoveChatGroupMembersGroupKeyRotationDataSchema.annotate({
              description:
                'Conversation key rotated as part of this removal. Omit it when the removal does not change the key.',
            }),
          ),
          user_ids: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'List of user IDs to remove from the group conversation.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveChatGroupMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsIdMessageTtl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(UpdateChatConversationMessageTtlActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
          message_ttl_ms: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
            description: 'How long new messages last, in milliseconds.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChatConversationMessageTtlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMessageTtlRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(DeleteChatConversationMessageTtlActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteChatConversationMessageTtlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          content: Schema.optionalKey(
            SendChatMessageContentSchema.annotate({
              description:
                "Unencrypted fallback: use only when the recipient's `receives_your_chat` is `unencrypted`.",
            }),
          ),
          conversation_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional conversation token.' }),
          ),
          encoded_message_create_event: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default. The end-to-end encrypted message: a base64 Thrift MessageCreateEvent from the Chat XDK.',
            }),
          ),
          encoded_message_event_signature: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Base64-encoded Thrift MessageEventSignature for message verification.',
            }),
          ),
          message_id: Schema.String.annotate({
            description: 'Unique identifier for this message.',
          }),
          xdk_version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Version of the Chat XDK that produced the payload.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendChatMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMessagesDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.Array(DeleteChatMessagesActionSignaturesSchema).annotate({
            description: 'Signatures for this action, forwarded in the order they are sent.',
          }),
          delete_message_action: Schema.Literals(['delete_for_all', 'delete_for_self']).annotate({
            description:
              "delete_for_all removes the messages for every participant; delete_for_self removes them only from the authenticated user's view.",
          }),
          media_hash_keys: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Hash keys of encrypted media blobs to delete alongside the messages (delete_for_all only).',
            }),
          ),
          sequence_ids: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Sequence IDs of the messages to delete.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteChatMessagesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(MuteChatConversationActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MuteChatConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdPinnedMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          ),
          'chat_pinned_message.fields': Schema.optionalKey(
            Schema.Array(Schema.Literal('encoded_event'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ChatPinnedMessage object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatConversationPinnedMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(MarkChatConversationReadActionSignaturesSchema).annotate({
              description:
                'Signature over the read receipt (a MarkConversationReadEvent). Omit to send it unsigned.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarkChatConversationReadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsIdScreenCapture: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          blocking: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether participants are prevented from taking screenshots.',
            }),
          ),
          blocking_action_signatures: Schema.optionalKey(
            Schema.Array(
              UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema,
            ).annotate({
              description:
                'Signatures for the screenshot blocking change, forwarded in the order they are sent.',
            }),
          ),
          detection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether participants are notified when someone takes a screenshot.',
            }),
          ),
          detection_action_signatures: Schema.optionalKey(
            Schema.Array(
              UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema,
            ).annotate({
              description:
                'Signatures for the screenshot detection change, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChatConversationScreenCaptureResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdTyping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendChatTypingIndicatorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdUnarchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(UnarchiveChatConversationActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnarchiveChatConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdUnmute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          action_signatures: Schema.optionalKey(
            Schema.Array(UnmuteChatConversationActionSignaturesSchema).annotate({
              description: 'Signatures for this action, forwarded in the order they are sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnmuteChatConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdUnread: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarkChatConversationUnreadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMediaUploadInitialize: t.procedure
    .input(Schema.toStandardSchemaV1(ChatMediaUploadInitializeRequestSchema))
    .output(Schema.toStandardSchemaV1(ChatMediaUploadInitializeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMediaUploadIdAppend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          conversation_id: Schema.String.annotate({
            description: 'The XChat conversation the upload belongs to.',
          }),
          media: Schema.Union([Schema.instanceOf(File), Schema.String]).annotate({
            description:
              'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
          }),
          media_hash_key: Schema.String.annotate({
            description: 'The media hash key returned by the initialize step.',
          }),
          segment_index: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(999),
          ).annotate({ description: 'The index of this segment in the upload sequence.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChatMediaUploadAppendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMediaUploadIdFinalize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          conversation_id: Schema.String.annotate({
            description: 'The XChat conversation the upload belongs to.',
          }),
          media_hash_key: Schema.String.annotate({
            description: 'The media hash key returned by the initialize step.',
          }),
          message_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional message identifier associated with the upload.',
            }),
          ),
          num_parts: Schema.String.annotate({
            description: 'Total number of uploaded parts, as a numeric string.',
          }),
          ttl_msec: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional TTL for the media in milliseconds, as a numeric string.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChatMediaUploadFinalizeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatMediaIdMediaHashKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          media_hash_key: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,50}$/)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatMessageRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_type: Schema.Literals(['you_may_know', 'low_quality']).pipe(
            Schema.withDecodingDefault(Effect.succeed('you_may_know')),
          ),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,10}$/)),
          ),
          'chat_message_request.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ChatMessageRequest object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatMessageRequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatMessageRequestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/)),
          'chat_message_request_detail.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'conversation_id',
                'conversation_key_events',
                'has_more_events',
                'message_events',
                'message_request_state',
                'participant_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a ChatMessageRequestDetail object.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatMessageRequestResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMessageRequestsIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcceptChatMessageRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat_settings.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'allow_dms_from',
                'always_allow_dms_from_subscribers',
                'av_settings',
                'dm_quality_filter',
                'dm_receipt_settings',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ChatSettings object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateChatSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateChatSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CommunitiesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'community.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'access',
                'created_at',
                'description',
                'id',
                'join_policy',
                'member_count',
                'name',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Community object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchCommunitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CommunitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommunityIdSchema,
          'community.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'access',
                'created_at',
                'description',
                'id',
                'join_policy',
                'member_count',
                'name',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Community object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCommunitiesByIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ComplianceJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['tweets', 'users']),
          status: Schema.optionalKey(
            Schema.Literals(['created', 'in_progress', 'failed', 'complete']),
          ),
          'compliance_job.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetComplianceJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ComplianceJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'compliance_job.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'A user-provided name for this job.' }),
          ),
          resumable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to enable the upload URL with support for resumable uploads.',
            }),
          ),
          type: Schema.Literals(['tweets', 'users']).annotate({
            description: 'Type of compliance job to list.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateComplianceJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ComplianceJobsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          'compliance_job.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetComplianceJobsByIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ComplianceJobsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          'compliance_job.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteComplianceJobsByIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ComplianceJobsIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          token: Schema.String,
          'compliance_job.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ComplianceJobsIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          token: Schema.String,
          'compliance_job.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadComplianceJobSubmissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Connections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['active', 'inactive', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('active')),
          ),
          endpoints: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          'connection.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'client_ip',
                'connected_at',
                'disconnect_reason',
                'disconnected_at',
                'endpoint_name',
                'id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Connection object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConnectionHistoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2Connections: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConnectionsByUuidsRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteConnectionsByUuidsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ConnectionsAll: t.procedure
    .output(Schema.toStandardSchemaV1(DeleteAllConnectionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ConnectionsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteConnectionsByEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDirectMessagesConversationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDirectMessagesConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsMediaDmIdMediaIdResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dm_id: Schema.String,
          media_id: Schema.String,
          resource_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsWithParticipantIdDmEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          participant_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          event_types: Schema.Array(
            Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
              ),
            ),
          'dm_event.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'created_at',
                'dm_conversation_id',
                'entities',
                'event_type',
                'id',
                'text',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.media_keys',
                'participant_ids',
                'referenced_posts',
                'sender_id',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDirectMessagesEventsByParticipantIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversationsWithParticipantIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          participant_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          attachments: Schema.optionalKey(
            Schema.Array(CreateDirectMessagesByParticipantIdAttachmentsSchema).annotate({
              description: 'Attachments to include with the message.',
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Text of the Direct Message.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDirectMessagesByParticipantIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversationsDmConversationIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dm_conversation_id: Schema.String,
          attachments: Schema.optionalKey(
            Schema.Array(CreateDirectMessagesByConversationIdAttachmentsSchema).annotate({
              description: 'Attachments to include with the message.',
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Text of the Direct Message.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDirectMessagesByConversationIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsIdDmEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/)),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          event_types: Schema.Array(
            Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
              ),
            ),
          'dm_event.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'created_at',
                'dm_conversation_id',
                'entities',
                'event_type',
                'id',
                'text',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.media_keys',
                'participant_ids',
                'referenced_posts',
                'sender_id',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDirectMessagesEventsByConversationIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          event_types: Schema.Array(
            Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
              ),
            ),
          'dm_event.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'created_at',
                'dm_conversation_id',
                'entities',
                'event_type',
                'id',
                'text',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.media_keys',
                'participant_ids',
                'referenced_posts',
                'sender_id',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDirectMessagesEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          'dm_event.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'created_at',
                'dm_conversation_id',
                'entities',
                'event_type',
                'id',
                'text',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.media_keys',
                'participant_ids',
                'referenced_posts',
                'sender_id',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDirectMessagesEventsByIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2DmEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDirectMessagesEventsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2LikesComplianceStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamLikesComplianceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2LikesFirehoseStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          partition: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'like_with_tweet_author.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments_media_keys',
                'created_at',
                'id',
                'liked_tweet_author_id',
                'liked_tweet_id',
                'timestamp_ms',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'liked_tweet_author_id',
                'liked_tweet_id',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamLikesFirehoseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2LikesSample10Stream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          partition: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'like_with_tweet_author.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments_media_keys',
                'created_at',
                'id',
                'liked_tweet_author_id',
                'liked_tweet_id',
                'timestamp_ms',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'liked_tweet_author_id',
                'liked_tweet_id',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamLikesSample10ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Lists: t.procedure
    .input(Schema.toStandardSchemaV1(CreateListsRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateListsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: ListIdSchema,
          'list.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'follower_count',
                'id',
                'member_count',
                'name',
                'private',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('owner_id')).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetListsByIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: ListIdSchema,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'New description for the List (up to 100 characters).' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 25, {
                expected: 'a string of at most 25 characters',
              }),
            ).annotate({ description: 'New name for the List (1-25 characters).' }),
          ),
          private: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the List is private.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateListsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ListsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema })))
    .output(Schema.toStandardSchemaV1(DeleteListsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: ListIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetListsFollowersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: ListIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetListsMembersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ListsIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: ListIdSchema,
          user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddListsMemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ListsIdMembersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema, user_id: UserIdSchema })))
    .output(Schema.toStandardSchemaV1(RemoveListsMemberByUserIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdTweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: ListIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetListsPostsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Media: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          media_keys: Schema.Array(
            Schema.String.check(Schema.isPattern(/^([0-9]+)_([0-9]+)$/)),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMediaByMediaKeysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaAmplifyPosts: t.procedure
    .input(Schema.toStandardSchemaV1(AddPostToAmplifyProgramsRequestSchema))
    .output(Schema.toStandardSchemaV1(AddPostToAmplifyProgramsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaAmplifyPrograms: t.procedure
    .output(Schema.toStandardSchemaV1(GetAmplifyProgramsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaAmplifyProgramsProgramId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          program_id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAmplifyProgramResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaAmplifyProgramsProgramIdPosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          program_id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAmplifyProgramPostsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          media_keys: Schema.Array(
            Schema.String.check(Schema.isPattern(/^([0-9]+)_([0-9]+)$/)),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          start_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          granularity: Schema.Literals(['hourly', 'daily', 'total']).pipe(
            Schema.withDecodingDefault(Effect.succeed('daily')),
          ),
          'media_analytics.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a MediaAnalytics object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMediaAnalyticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaLibrary: t.procedure
    .input(Schema.toStandardSchemaV1(AddMediaToLibraryRequestSchema))
    .output(Schema.toStandardSchemaV1(AddMediaToLibraryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaLibraryCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMediaLibraryCategoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2MediaLibraryMediaKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          media_key: Schema.String.check(Schema.isPattern(/^[0-9]+_[0-9]+$/)),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'Description shown with the video in the player card.' }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({ description: 'Label of the item in the library.' }),
          ),
          monetization: Schema.optionalKey(
            UpdateMediaInLibraryMonetizationSchema.annotate({
              description: 'Monetization settings. Videos only.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the item in the library.' }),
          ),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 70, {
                expected: 'a string of at most 70 characters',
              }),
            ).annotate({ description: 'Title shown with the video in the player card.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateMediaInLibraryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2MediaLibraryMediaKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ media_key: Schema.String.check(Schema.isPattern(/^[0-9]+_[0-9]+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveMediaFromLibraryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMediaMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMediaMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaSubtitles: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMediaSubtitlesRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMediaSubtitlesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2MediaSubtitles: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMediaSubtitlesRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteMediaSubtitlesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          media_id: MediaIdSchema,
          command: Schema.optionalKey(Schema.Literal('STATUS')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMediaUploadStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUpload: t.procedure
    .input(Schema.toStandardSchemaV1(MediaUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(MediaUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUploadInitialize: t.procedure
    .input(Schema.toStandardSchemaV1(InitializeMediaUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(InitializeMediaUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUploadIdAppend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          media: Schema.Union([Schema.instanceOf(File), Schema.String]).annotate({
            description:
              'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
          }),
          segment_index: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9999),
          ).annotate({ description: "The segment's position in the file, counting from 0." }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppendMediaUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUploadIdFinalize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FinalizeMediaUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaMediaKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          media_key: Schema.String.check(Schema.isPattern(/^([0-9]+)_([0-9]+)$/)),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMediaByMediaKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NewsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          max_age_hours: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(720),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(168))),
          'news.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a News object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchNewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NewsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          'news.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a News object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetNewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Notes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCommunityNotesRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCommunityNotesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2NotesEvaluate: t.procedure
    .input(Schema.toStandardSchemaV1(EvaluateCommunityNotesRequestSchema))
    .output(Schema.toStandardSchemaV1(EvaluateCommunityNotesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NotesSearchNotesWritten: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_mode: Schema.Boolean,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          'note.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'info', 'scoring_status', 'status', 'test_result']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Note object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchCommunityNotesWrittenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NotesSearchPostsEligibleForNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_mode: Schema.Boolean,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          post_selection: Schema.optionalKey(Schema.String),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchEligiblePostsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2NotesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: NoteIdSchema })))
    .output(Schema.toStandardSchemaV1(DeleteCommunityNotesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2OpenapiJson: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2PostsDrafts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPostDraftsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2PostsDrafts: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePostDraftRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePostDraftResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2PostsDraftsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePostDraftResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Region: t.procedure.output(Schema.toStandardSchemaV1(GetRegionResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2Sources: t.procedure
    .output(Schema.toStandardSchemaV1(ListSourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Sources: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SourcesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetSourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2SourcesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'New label for the source.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2SourcesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SourcesIdStreamKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetSourceStreamKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Spaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/))).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
          'space.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'creator_id',
                'host_ids',
                'invited_user_ids',
                'speaker_ids',
                'topic_ids',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['description', 'id', 'name']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Topic object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpacesByIdsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesByCreatorIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
          'space.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'creator_id',
                'host_ids',
                'invited_user_ids',
                'speaker_ids',
                'topic_ids',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['description', 'id', 'name']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Topic object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpacesByCreatorIdsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          state: Schema.Literals(['live', 'scheduled', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          'space.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'creator_id',
                'host_ids',
                'invited_user_ids',
                'speaker_ids',
                'topic_ids',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['description', 'id', 'name']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Topic object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchSpacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          'space.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'creator_id',
                'host_ids',
                'invited_user_ids',
                'speaker_ids',
                'topic_ids',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['description', 'id', 'name']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Topic object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpacesByIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesIdBuyers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpacesBuyersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesIdTweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpacesPostsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TrendsByWoeidWoeid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          woeid: Schema.Number.check(Schema.isInt32()),
          max_trends: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          'trend.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['trend_name', 'tweet_count']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Trend object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTrendsByWoeidResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TrendsLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trend_location.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'country',
                'country_code',
                'name',
                'parent_id',
                'place_type',
                'woeid',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a TrendLocation object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTrendsLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Tweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(PostIdSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPostsByIdsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Tweets: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePostsRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePostsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(AnalyticsIdSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
          start_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          granularity: Schema.Literals(['hourly', 'weekly', 'daily', 'total']).pipe(
            Schema.withDecodingDefault(Effect.succeed('total')),
          ),
          'analytics.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Analytics object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPostsAnalyticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsComplianceStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          partition: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamPostsComplianceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsCountsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          granularity: Schema.Literals(['minute', 'hour', 'day']).pipe(
            Schema.withDecodingDefault(Effect.succeed('hour')),
          ),
          'search_count.fields': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPostsCountsAllResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsCountsRecent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          granularity: Schema.Literals(['minute', 'hour', 'day']).pipe(
            Schema.withDecodingDefault(Effect.succeed('hour')),
          ),
          'search_count.fields': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPostsCountsRecentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          partition: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamPostsFirehoseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangEn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          partition: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(8),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamPostsFirehoseEnResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangJa: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          partition: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamPostsFirehoseJaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangKo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          partition: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamPostsFirehoseKoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangPt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          partition: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamPostsFirehosePtResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsLabelStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamLabelsComplianceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSampleStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamPostsSampleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSample10Stream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          partition: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamPostsSample10ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          sort_order: Schema.optionalKey(Schema.Literals(['recency', 'relevancy'])),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchPostsAllResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchRecent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          sort_order: Schema.optionalKey(Schema.Literals(['recency', 'relevancy'])),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchPostsRecentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamPostsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchStreamRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
              Schema.isMaxLength(1000),
            ),
          ),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 16, {
                expected: 'a string of 16 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2TweetsSearchStreamRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry_run: Schema.optionalKey(Schema.Boolean),
          delete_all: Schema.optionalKey(Schema.Boolean),
          add: Schema.optionalKey(
            Schema.Array(UpdateRulesAddSchema).annotate({ description: 'Rules to add.' }),
          ),
          delete: Schema.optionalKey(
            UpdateRulesDeleteSchema.annotate({ description: 'Rules to delete by id or by value.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateRulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchStreamRulesCounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'rules_count.fields': Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetRuleCountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchWebhooks: t.procedure
    .output(Schema.toStandardSchemaV1(GetWebhooksStreamLinksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2TweetsSearchWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateWebhooksStreamLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2TweetsSearchWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteWebhooksStreamLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: PostIdSchema,
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPostsByIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2TweetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema })))
    .output(Schema.toStandardSchemaV1(DeletePostsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdLikingUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: PostIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPostsLikingUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdQuoteTweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: PostIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          exclude: Schema.optionalKey(
            Schema.Array(Schema.Literals(['replies', 'retweets'])).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPostsQuotedPostsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdRetweetedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: PostIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPostsRepostedByResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdRetweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: PostIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPostsRepostsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2TweetsTweetIdHidden: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tweet_id: PostIdSchema,
          hidden: Schema.Boolean.annotate({ description: 'Whether the reply should be hidden.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HidePostsReplyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsageCredits: t.procedure
    .output(Schema.toStandardSchemaV1(GetUsageCreditsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsageTweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(90),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(7))),
          'usage.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'cap_reset_day',
                'daily_client_app_usage',
                'daily_project_usage',
                'project_cap',
                'project_id',
                'project_usage',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Usage object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(UserIdSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersByIdsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usernames: Schema.Array(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_]{1,15}$/)),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersByUsernamesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersByUsernameUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_]{1,15}$/)),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersByUsernameResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersComplianceStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5),
            ),
          ),
          partition: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamUsersComplianceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersMeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersMeFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersMeFollowersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersMeFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersMeFollowingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersPersonalizedTrends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'personalized_trend.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['category', 'post_count', 'trend_name', 'trending_since']),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a PersonalizedTrend object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTrendsPersonalizedTrendsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersPublicKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(PublicKeyIdSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
          'public_key.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'identity_public_key_signature',
                'juicebox_config',
                'public_key',
                'public_key_version',
                'signing_public_key',
                'user_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a PublicKey object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersPublicKeysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersRepostsOfMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersRepostsOfMeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.isPattern(/^[\p{L}\p{M}\p{N}\p{Zs}_'’.@&"-]+$/u),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersByIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdAffiliates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersAffiliatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBlocking: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersBlockingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBlocking: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          target_user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersIdBlockResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersBookmarksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          folder_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
              description:
                "Optional ID of the Bookmark folder to add the Post(s) to. When omitted, Posts are added to the user's top-level Bookmarks only. A bulk request uses this one folder for every ID.",
            }),
          ),
          tweet_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
              description:
                "The ID of the Post to add to the user's Bookmarks. Mutually exclusive with `tweet_ids`.",
            }),
          ),
          tweet_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
              .check(Schema.isMinLength(1), Schema.isMaxLength(25))
              .annotate({
                description:
                  "Post IDs to add to the user's Bookmarks. At most 25. Mutually exclusive with `tweet_id`.",
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateUsersBookmarkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBookmarksFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersBookmarkFoldersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBookmarksFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 25, {
              expected: 'a string of at most 25 characters',
            }),
          ).annotate({ description: 'Name of the Bookmark folder (1-25 characters).' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateUsersBookmarkFolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBookmarksFoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          folder_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersBookmarksByFolderIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdBookmarksTweetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, tweet_id: PostIdSchema })))
    .output(Schema.toStandardSchemaV1(DeleteUsersBookmarkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBroadcasts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdSchema, pagination_token: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUserBroadcastsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBroadcasts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          is_low_latency: Schema.optionalKey(
            Schema.Union([
              Schema.Boolean,
              Schema.String,
              Schema.Number.check(Schema.isInt()),
            ]).annotate({ description: 'Ignored.' }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({ description: 'Ignored: the source sets the region.' }),
          ),
          source_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/)).annotate({
            description: "The source's `rtmp_stream_key`.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateUserBroadcastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBroadcastsBroadcastId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          broadcast_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUserBroadcastResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdBroadcastsBroadcastId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          broadcast_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteUserBroadcastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2UsersIdBroadcastsBroadcastIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          broadcast_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          chat_option: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
              description:
                "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows. A numeric string is also accepted. `PUBLISH` only.",
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({ description: 'Broadcast language. `PUBLISH` only.' }),
          ),
          should_not_tweet: Schema.optionalKey(
            Schema.Union([
              Schema.Boolean,
              Schema.String,
              Schema.Number.check(Schema.isInt()),
            ]).annotate({
              description:
                'Skip the announcing Post. Unset keeps the broadcast\'s setting, which defaults to posting. `"true"`, `"false"`, `1` and `0` are also accepted. `PUBLISH` only.',
            }),
          ),
          state: Schema.String.annotate({ description: '`PUBLISH` or `END`.' }),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Broadcast title. `PUBLISH` only.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateUserBroadcastStateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdDmBlock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema })))
    .output(Schema.toStandardSchemaV1(BlockUsersDmsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdDmUnblock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema })))
    .output(Schema.toStandardSchemaV1(UnblockUsersDmsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowedLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'list.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'follower_count',
                'id',
                'member_count',
                'name',
                'private',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('owner_id')).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersFollowedListsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdFollowedLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          list_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FollowListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdFollowedListsListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, list_id: ListIdSchema })))
    .output(Schema.toStandardSchemaV1(UnfollowListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersFollowersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersFollowingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          target_user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FollowUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdLikedTweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(5),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersLikedPostsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdLikes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          tweet_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LikePostResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdLikesTweetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, tweet_id: PostIdSchema })))
    .output(Schema.toStandardSchemaV1(UnlikePostResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdListMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'list.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'follower_count',
                'id',
                'member_count',
                'name',
                'private',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('owner_id')).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersListMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdMentions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(5),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersMentionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdMuting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersMutingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdMuting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          target_user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MuteUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdOwnedLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'list.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'follower_count',
                'id',
                'member_count',
                'name',
                'private',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('owner_id')).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersOwnedListsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdPinnedLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          'list.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'follower_count',
                'id',
                'member_count',
                'name',
                'private',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('owner_id')).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersPinnedListsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdPinnedLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          list_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PinListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdPinnedListsListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, list_id: ListIdSchema })))
    .output(Schema.toStandardSchemaV1(UnpinListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdPublicKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          'public_key.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'identity_public_key_signature',
                'juicebox_config',
                'public_key',
                'public_key_version',
                'signing_public_key',
                'user_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a PublicKey object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersPublicKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdPublicKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          public_key: AddUserPublicKeyPublicKeySchema.annotate({
            description: 'Public key registration payload.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddUserPublicKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdRetweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          tweet_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepostPostResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdRetweetsSourceTweetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_tweet_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnrepostPostResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdSources: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema })))
    .output(Schema.toStandardSchemaV1(ListUserSourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Label for the source.' }),
          region: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Ingest data center, `atla` or `pdxa` (default). The AWS regions us-west-1 and us-west-2 map to `pdxa`; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 map to `atla`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateUserSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdSourcesSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUserSourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2UsersIdSourcesSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/)),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'New label for the source.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateUserSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdSourcesSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteUserSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdTimelinesReverseChronological: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          exclude: Schema.optionalKey(
            Schema.Array(Schema.Literals(['replies', 'retweets'])).check(Schema.isUnique()),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersTimelineResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdTweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(5),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          exclude: Schema.optionalKey(
            Schema.Array(Schema.Literals(['replies', 'retweets'])).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsersPostsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdBlockingTargetUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersIdUnblockResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdFollowingTargetUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnfollowUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdMutingTargetUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnmuteUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'webhook_config.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['created_at', 'id', 'url', 'valid']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ description: 'The fields available for a WebhookConfig object.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWebhooksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Webhooks: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebhooksRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWebhooksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2WebhooksReplay: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebhookReplayJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWebhookReplayJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2WebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValidateWebhooksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2WebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteWebhooksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
