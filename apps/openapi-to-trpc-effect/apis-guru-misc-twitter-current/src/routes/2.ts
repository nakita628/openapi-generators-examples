import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddOrDeleteRulesRequestSchema,
  AddOrDeleteRulesResponseSchema,
  BlockUserMutationResponseSchema,
  BookmarkMutationResponseSchema,
  CreateComplianceJobRequestSchema,
  CreateComplianceJobResponseSchema,
  CreateDmConversationRequestSchema,
  CreateDmEventResponseSchema,
  CreateMessageRequestSchema,
  DmConversationIdSchema,
  FilteredStreamingTweetResponseSchema,
  Get2ComplianceJobsIdResponseSchema,
  Get2ComplianceJobsResponseSchema,
  Get2DmConversationsIdDmEventsResponseSchema,
  Get2DmConversationsWithParticipantIdDmEventsResponseSchema,
  Get2DmEventsResponseSchema,
  Get2ListsIdFollowersResponseSchema,
  Get2ListsIdMembersResponseSchema,
  Get2ListsIdResponseSchema,
  Get2ListsIdTweetsResponseSchema,
  Get2SpacesByCreatorIdsResponseSchema,
  Get2SpacesIdBuyersResponseSchema,
  Get2SpacesIdResponseSchema,
  Get2SpacesIdTweetsResponseSchema,
  Get2SpacesResponseSchema,
  Get2SpacesSearchResponseSchema,
  Get2TweetsCountsAllResponseSchema,
  Get2TweetsCountsRecentResponseSchema,
  Get2TweetsIdLikingUsersResponseSchema,
  Get2TweetsIdQuoteTweetsResponseSchema,
  Get2TweetsIdResponseSchema,
  Get2TweetsIdRetweetedByResponseSchema,
  Get2TweetsResponseSchema,
  Get2TweetsSample10StreamResponseSchema,
  Get2TweetsSearchAllResponseSchema,
  Get2TweetsSearchRecentResponseSchema,
  Get2UsersByResponseSchema,
  Get2UsersByUsernameUsernameResponseSchema,
  Get2UsersIdBlockingResponseSchema,
  Get2UsersIdBookmarksResponseSchema,
  Get2UsersIdFollowedListsResponseSchema,
  Get2UsersIdFollowersResponseSchema,
  Get2UsersIdFollowingResponseSchema,
  Get2UsersIdLikedTweetsResponseSchema,
  Get2UsersIdListMembershipsResponseSchema,
  Get2UsersIdMentionsResponseSchema,
  Get2UsersIdMutingResponseSchema,
  Get2UsersIdOwnedListsResponseSchema,
  Get2UsersIdPinnedListsResponseSchema,
  Get2UsersIdResponseSchema,
  Get2UsersIdTimelinesReverseChronologicalResponseSchema,
  Get2UsersIdTweetsResponseSchema,
  Get2UsersMeResponseSchema,
  Get2UsersResponseSchema,
  JobIdSchema,
  ListCreateRequestSchema,
  ListCreateResponseSchema,
  ListDeleteResponseSchema,
  ListFollowedResponseSchema,
  ListIdSchema,
  ListMutateResponseSchema,
  ListPinnedResponseSchema,
  ListUnpinResponseSchema,
  ListUpdateResponseSchema,
  MuteUserMutationResponseSchema,
  PaginationToken32Schema,
  PaginationToken36Schema,
  PaginationTokenLongSchema,
  RuleIdSchema,
  RulesLookupResponseSchema,
  StreamingTweetResponseSchema,
  TweetComplianceStreamResponseSchema,
  TweetCreateRequestSchema,
  TweetCreateResponseSchema,
  TweetDeleteResponseSchema,
  TweetHideResponseSchema,
  TweetIdSchema,
  TweetLabelStreamResponseSchema,
  UserComplianceStreamResponseSchema,
  UserIdMatchesAuthenticatedUserSchema,
  UserIdSchema,
  UsersFollowingCreateResponseSchema,
  UsersFollowingDeleteResponseSchema,
  UsersLikesCreateResponseSchema,
  UsersLikesDeleteResponseSchema,
  UsersRetweetsCreateResponseSchema,
  UsersRetweetsDeleteResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _2Router = t.router({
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
              .annotate({
                description: 'The fields available for a ComplianceJob object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2ComplianceJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ComplianceJobs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateComplianceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateComplianceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ComplianceJobsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: JobIdSchema,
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
              .annotate({
                description: 'The fields available for a ComplianceJob object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2ComplianceJobsIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDmConversationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDmEventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsWithParticipantIdDmEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          participant_id: UserIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(PaginationToken32Schema),
          event_types: Schema.Array(
            Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
              ),
            )
            .annotate({ jsonSchemaExamples: [['MessageCreate', 'ParticipantsLeave']] }),
          'dm_event.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'created_at',
                'dm_conversation_id',
                'event_type',
                'id',
                'participant_ids',
                'referenced_tweets',
                'sender_id',
                'text',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a DmEvent object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'event_type',
                    'id',
                    'participant_ids',
                    'referenced_tweets',
                    'sender_id',
                    'text',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'participant_ids',
                'referenced_tweets.id',
                'sender_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_tweets.id',
                    'sender_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2DmConversationsWithParticipantIdDmEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversationsWithParticipantIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ participant_id: UserIdSchema, body: CreateMessageRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDmEventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversationsDmConversationIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dm_conversation_id: Schema.String, body: CreateMessageRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDmEventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsIdDmEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: DmConversationIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(PaginationToken32Schema),
          event_types: Schema.Array(
            Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
              ),
            )
            .annotate({ jsonSchemaExamples: [['MessageCreate', 'ParticipantsLeave']] }),
          'dm_event.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'created_at',
                'dm_conversation_id',
                'event_type',
                'id',
                'participant_ids',
                'referenced_tweets',
                'sender_id',
                'text',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a DmEvent object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'event_type',
                    'id',
                    'participant_ids',
                    'referenced_tweets',
                    'sender_id',
                    'text',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'participant_ids',
                'referenced_tweets.id',
                'sender_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_tweets.id',
                    'sender_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2DmConversationsIdDmEventsResponseSchema))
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
          pagination_token: Schema.optionalKey(PaginationToken32Schema),
          event_types: Schema.Array(
            Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
              ),
            )
            .annotate({ jsonSchemaExamples: [['MessageCreate', 'ParticipantsLeave']] }),
          'dm_event.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'created_at',
                'dm_conversation_id',
                'event_type',
                'id',
                'participant_ids',
                'referenced_tweets',
                'sender_id',
                'text',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a DmEvent object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'event_type',
                    'id',
                    'participant_ids',
                    'referenced_tweets',
                    'sender_id',
                    'text',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'participant_ids',
                'referenced_tweets.id',
                'sender_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_tweets.id',
                    'sender_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2DmEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Lists: t.procedure
    .input(Schema.toStandardSchemaV1(ListCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ListCreateResponseSchema))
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
                'owner_id',
                'private',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a List object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'owner_id',
                    'private',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('owner_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['owner_id']],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2ListsIdResponseSchema))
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
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 25, {
                expected: 'a string of at most 25 characters',
              }),
            ),
          ),
          private: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ListsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema })))
    .output(Schema.toStandardSchemaV1(ListDeleteResponseSchema))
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
          pagination_token: Schema.optionalKey(PaginationTokenLongSchema),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2ListsIdFollowersResponseSchema))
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
          pagination_token: Schema.optionalKey(PaginationTokenLongSchema),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2ListsIdMembersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ListsIdMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema, user_id: UserIdSchema })))
    .output(Schema.toStandardSchemaV1(ListMutateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ListsIdMembersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema, user_id: UserIdSchema })))
    .output(Schema.toStandardSchemaV1(ListMutateResponseSchema))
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
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2ListsIdTweetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2OpenapiJson: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2Spaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,13}$/)).annotate({
              description: 'The unique identifier of this Space.',
              jsonSchemaExamples: ['1SLjjRYNejbKM'],
            }),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          'space.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'creator_id',
                'ended_at',
                'host_ids',
                'id',
                'invited_user_ids',
                'is_ticketed',
                'lang',
                'participant_count',
                'scheduled_start',
                'speaker_ids',
                'started_at',
                'state',
                'subscriber_count',
                'title',
                'topic_ids',
                'updated_at',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Space object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'creator_id',
                    'ended_at',
                    'host_ids',
                    'id',
                    'invited_user_ids',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'speaker_ids',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'topic_ids',
                    'updated_at',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['description', 'id', 'name']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Topic object.',
                jsonSchemaExamples: [['description', 'id', 'name']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2SpacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesByCreatorIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_ids: Schema.Array(UserIdSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
          'space.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'creator_id',
                'ended_at',
                'host_ids',
                'id',
                'invited_user_ids',
                'is_ticketed',
                'lang',
                'participant_count',
                'scheduled_start',
                'speaker_ids',
                'started_at',
                'state',
                'subscriber_count',
                'title',
                'topic_ids',
                'updated_at',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Space object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'creator_id',
                    'ended_at',
                    'host_ids',
                    'id',
                    'invited_user_ids',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'speaker_ids',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'topic_ids',
                    'updated_at',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['description', 'id', 'name']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Topic object.',
                jsonSchemaExamples: [['description', 'id', 'name']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2SpacesByCreatorIdsResponseSchema))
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
          ).annotate({ jsonSchemaExamples: ['crypto'] }),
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
                'creator_id',
                'ended_at',
                'host_ids',
                'id',
                'invited_user_ids',
                'is_ticketed',
                'lang',
                'participant_count',
                'scheduled_start',
                'speaker_ids',
                'started_at',
                'state',
                'subscriber_count',
                'title',
                'topic_ids',
                'updated_at',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Space object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'creator_id',
                    'ended_at',
                    'host_ids',
                    'id',
                    'invited_user_ids',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'speaker_ids',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'topic_ids',
                    'updated_at',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['description', 'id', 'name']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Topic object.',
                jsonSchemaExamples: [['description', 'id', 'name']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2SpacesSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,13}$/)).annotate({
            description: 'The unique identifier of this Space.',
            jsonSchemaExamples: ['1SLjjRYNejbKM'],
          }),
          'space.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'creator_id',
                'ended_at',
                'host_ids',
                'id',
                'invited_user_ids',
                'is_ticketed',
                'lang',
                'participant_count',
                'scheduled_start',
                'speaker_ids',
                'started_at',
                'state',
                'subscriber_count',
                'title',
                'topic_ids',
                'updated_at',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Space object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'creator_id',
                    'ended_at',
                    'host_ids',
                    'id',
                    'invited_user_ids',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'speaker_ids',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'topic_ids',
                    'updated_at',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  ['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['description', 'id', 'name']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Topic object.',
                jsonSchemaExamples: [['description', 'id', 'name']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2SpacesIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesIdBuyers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,13}$/)).annotate({
            description: 'The unique identifier of this Space.',
            jsonSchemaExamples: ['1SLjjRYNejbKM'],
          }),
          pagination_token: Schema.optionalKey(PaginationToken32Schema),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2SpacesIdBuyersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesIdTweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,13}$/)).annotate({
            description: 'The unique identifier of this Space.',
            jsonSchemaExamples: ['1SLjjRYNejbKM'],
          }),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [25] }),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2SpacesIdTweetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Tweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(TweetIdSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2TweetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Tweets: t.procedure
    .input(Schema.toStandardSchemaV1(TweetCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TweetCreateResponseSchema))
    .mutation(() => {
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
    .output(Schema.toStandardSchemaV1(TweetComplianceStreamResponseSchema))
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
          ).annotate({
            jsonSchemaExamples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'],
          }),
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
          since_id: Schema.optionalKey(TweetIdSchema),
          until_id: Schema.optionalKey(TweetIdSchema),
          next_token: Schema.optionalKey(PaginationToken36Schema),
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          granularity: Schema.Literals(['minute', 'hour', 'day']).pipe(
            Schema.withDecodingDefault(Effect.succeed('hour')),
          ),
          'search_count.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['end', 'start', 'tweet_count']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a SearchCount object.',
                jsonSchemaExamples: [['end', 'start', 'tweet_count']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2TweetsCountsAllResponseSchema))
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
          ).annotate({
            jsonSchemaExamples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'],
          }),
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
          since_id: Schema.optionalKey(TweetIdSchema),
          until_id: Schema.optionalKey(TweetIdSchema),
          next_token: Schema.optionalKey(PaginationToken36Schema),
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          granularity: Schema.Literals(['minute', 'hour', 'day']).pipe(
            Schema.withDecodingDefault(Effect.succeed('hour')),
          ),
          'search_count.fields': Schema.optionalKey(
            Schema.Array(Schema.Literals(['end', 'start', 'tweet_count']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a SearchCount object.',
                jsonSchemaExamples: [['end', 'start', 'tweet_count']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2TweetsCountsRecentResponseSchema))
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
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamingTweetResponseSchema))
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
    .output(Schema.toStandardSchemaV1(TweetLabelStreamResponseSchema))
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
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamingTweetResponseSchema))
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
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2TweetsSample10StreamResponseSchema))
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
          ).annotate({
            jsonSchemaExamples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'],
          }),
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
          since_id: Schema.optionalKey(TweetIdSchema),
          until_id: Schema.optionalKey(TweetIdSchema),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          next_token: Schema.optionalKey(PaginationToken36Schema),
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          sort_order: Schema.optionalKey(Schema.Literals(['recency', 'relevancy'])),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2TweetsSearchAllResponseSchema))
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
          ).annotate({
            jsonSchemaExamples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'],
          }),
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
          since_id: Schema.optionalKey(TweetIdSchema),
          until_id: Schema.optionalKey(TweetIdSchema),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          next_token: Schema.optionalKey(PaginationToken36Schema),
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          sort_order: Schema.optionalKey(Schema.Literals(['recency', 'relevancy'])),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2TweetsSearchRecentResponseSchema))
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
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilteredStreamingTweetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchStreamRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.Array(RuleIdSchema)),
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
    .output(Schema.toStandardSchemaV1(RulesLookupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2TweetsSearchStreamRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry_run: Schema.optionalKey(Schema.Boolean),
          body: AddOrDeleteRulesRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddOrDeleteRulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TweetIdSchema,
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2TweetsIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2TweetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TweetIdSchema })))
    .output(Schema.toStandardSchemaV1(TweetDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdLikingUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TweetIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2TweetsIdLikingUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdQuoteTweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TweetIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          exclude: Schema.optionalKey(
            Schema.Array(Schema.Literals(['replies', 'retweets']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ jsonSchemaExamples: [['replies', 'retweets']] }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2TweetsIdQuoteTweetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdRetweetedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TweetIdSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2TweetsIdRetweetedByResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2TweetsTweetIdHidden: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tweet_id: TweetIdSchema, hidden: Schema.Boolean })),
    )
    .output(Schema.toStandardSchemaV1(TweetHideResponseSchema))
    .mutation(() => {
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
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usernames: Schema.Array(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_]{1,15}$/)).annotate({
              description: 'The Twitter handle (screen name) of this User.',
            }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({ jsonSchemaExamples: ['TwitterDev,TwitterAPI'] }),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersByResponseSchema))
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
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersByUsernameUsernameResponseSchema))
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
    .output(Schema.toStandardSchemaV1(UserComplianceStreamResponseSchema))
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
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersMeResponseSchema))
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
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBlocking: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdMatchesAuthenticatedUserSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pagination_token: Schema.optionalKey(PaginationToken32Schema),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdBlockingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBlocking: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlockUserMutationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdMatchesAuthenticatedUserSchema,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdBookmarksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkMutationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdBookmarksTweetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkMutationResponseSchema))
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
          pagination_token: Schema.optionalKey(PaginationTokenLongSchema),
          'list.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'follower_count',
                'id',
                'member_count',
                'name',
                'owner_id',
                'private',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a List object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'owner_id',
                    'private',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('owner_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['owner_id']],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdFollowedListsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdFollowedLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFollowedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdFollowedListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFollowedResponseSchema))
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
          pagination_token: Schema.optionalKey(PaginationToken32Schema),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdFollowersResponseSchema))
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
          pagination_token: Schema.optionalKey(PaginationToken32Schema),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdFollowingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersFollowingCreateResponseSchema))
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
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdLikedTweetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdLikes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersLikesCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdLikesTweetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersLikesDeleteResponseSchema))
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
          pagination_token: Schema.optionalKey(PaginationTokenLongSchema),
          'list.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'follower_count',
                'id',
                'member_count',
                'name',
                'owner_id',
                'private',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a List object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'owner_id',
                    'private',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('owner_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['owner_id']],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdListMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdMentions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          since_id: Schema.optionalKey(TweetIdSchema),
          until_id: Schema.optionalKey(TweetIdSchema),
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(5),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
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
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdMentionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdMuting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdMatchesAuthenticatedUserSchema,
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(PaginationTokenLongSchema),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('pinned_tweet_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['pinned_tweet_id']],
              }),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdMutingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdMuting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MuteUserMutationResponseSchema))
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
          pagination_token: Schema.optionalKey(PaginationTokenLongSchema),
          'list.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'follower_count',
                'id',
                'member_count',
                'name',
                'owner_id',
                'private',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a List object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'owner_id',
                    'private',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('owner_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['owner_id']],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdOwnedListsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdPinnedLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdMatchesAuthenticatedUserSchema,
          'list.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'follower_count',
                'id',
                'member_count',
                'name',
                'owner_id',
                'private',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a List object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'owner_id',
                    'private',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(Schema.Literal('owner_id'))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [['owner_id']],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdPinnedListsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdPinnedLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPinnedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdPinnedListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUnpinResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdRetweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersRetweetsCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdRetweetsSourceTweetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: UserIdMatchesAuthenticatedUserSchema, source_tweet_id: TweetIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersRetweetsDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdTimelinesReverseChronological: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdMatchesAuthenticatedUserSchema,
          since_id: Schema.optionalKey(TweetIdSchema),
          until_id: Schema.optionalKey(TweetIdSchema),
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          exclude: Schema.optionalKey(
            Schema.Array(Schema.Literals(['replies', 'retweets']))
              .check(Schema.isUnique())
              .annotate({ jsonSchemaExamples: [['replies', 'retweets']] }),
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
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdTimelinesReverseChronologicalResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdTweets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          since_id: Schema.optionalKey(TweetIdSchema),
          until_id: Schema.optionalKey(TweetIdSchema),
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(5),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pagination_token: Schema.optionalKey(PaginationToken36Schema),
          exclude: Schema.optionalKey(
            Schema.Array(Schema.Literals(['replies', 'retweets']))
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({ jsonSchemaExamples: [['replies', 'retweets']] }),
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
                'attachments',
                'author_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'edit_controls',
                'edit_history_tweet_ids',
                'entities',
                'geo',
                'id',
                'in_reply_to_user_id',
                'lang',
                'non_public_metrics',
                'organic_metrics',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'referenced_tweets',
                'reply_settings',
                'source',
                'text',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Tweet object.',
                jsonSchemaExamples: [
                  [
                    'attachments',
                    'author_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'non_public_metrics',
                    'organic_metrics',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'source',
                    'text',
                    'withheld',
                  ],
                ],
              }),
          ),
          expansions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'attachments.media_keys',
                'attachments.poll_ids',
                'author_id',
                'edit_history_tweet_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_tweets.id',
                'referenced_tweets.id.author_id',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description:
                  'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
                jsonSchemaExamples: [
                  [
                    'attachments.media_keys',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_tweets.id',
                    'referenced_tweets.id.author_id',
                  ],
                ],
              }),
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
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a Media object.',
                jsonSchemaExamples: [
                  [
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
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Poll object.',
                jsonSchemaExamples: [
                  ['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'],
                ],
              }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'description',
                'entities',
                'id',
                'location',
                'name',
                'pinned_tweet_id',
                'profile_image_url',
                'protected',
                'public_metrics',
                'url',
                'username',
                'verified',
                'verified_type',
                'withheld',
              ]),
            )
              .check(Schema.isMinLength(1), Schema.isUnique())
              .annotate({
                description: 'The fields available for a User object.',
                jsonSchemaExamples: [
                  [
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'location',
                    'name',
                    'pinned_tweet_id',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'url',
                    'username',
                    'verified',
                    'verified_type',
                    'withheld',
                  ],
                ],
              }),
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
              .annotate({
                description: 'The fields available for a Place object.',
                jsonSchemaExamples: [
                  [
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ],
                ],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Get2UsersIdTweetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdBlockingTargetUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_user_id: UserIdMatchesAuthenticatedUserSchema,
          target_user_id: UserIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlockUserMutationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdFollowingTargetUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_user_id: UserIdMatchesAuthenticatedUserSchema,
          target_user_id: UserIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersFollowingDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdMutingTargetUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_user_id: UserIdMatchesAuthenticatedUserSchema,
          target_user_id: UserIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MuteUserMutationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
