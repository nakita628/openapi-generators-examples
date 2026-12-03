import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
          .meta({
            description: 'The fields available for a ComplianceJob object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2ComplianceJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ComplianceJobs: t.procedure
    .input(CreateComplianceJobRequestSchema)
    .output(CreateComplianceJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ComplianceJobsId: t.procedure
    .input(
      z.object({
        id: JobIdSchema,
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
          .meta({
            description: 'The fields available for a ComplianceJob object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2ComplianceJobsIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversations: t.procedure
    .input(CreateDmConversationRequestSchema)
    .output(CreateDmEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsWithParticipantIdDmEvents: t.procedure
    .input(
      z.object({
        participant_id: UserIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        event_types: z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .meta({ examples: [['MessageCreate', 'ParticipantsLeave']] })
          .exactOptional(),
        'dm_event.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a DmEvent object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
              'attachments.media_keys',
              'participant_ids',
              'referenced_tweets.id',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
              ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
            ],
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2DmConversationsWithParticipantIdDmEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversationsWithParticipantIdMessages: t.procedure
    .input(z.object({ participant_id: UserIdSchema, body: CreateMessageRequestSchema }))
    .output(CreateDmEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversationsDmConversationIdMessages: t.procedure
    .input(z.object({ dm_conversation_id: z.string(), body: CreateMessageRequestSchema }))
    .output(CreateDmEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsIdDmEvents: t.procedure
    .input(
      z.object({
        id: DmConversationIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        event_types: z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .meta({ examples: [['MessageCreate', 'ParticipantsLeave']] })
          .exactOptional(),
        'dm_event.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a DmEvent object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
              'attachments.media_keys',
              'participant_ids',
              'referenced_tweets.id',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
              ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
            ],
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2DmConversationsIdDmEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmEvents: t.procedure
    .input(
      z.object({
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        event_types: z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .meta({ examples: [['MessageCreate', 'ParticipantsLeave']] })
          .exactOptional(),
        'dm_event.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a DmEvent object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
              'attachments.media_keys',
              'participant_ids',
              'referenced_tweets.id',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
              ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
            ],
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2DmEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Lists: t.procedure
    .input(ListCreateRequestSchema)
    .output(ListCreateResponseSchema)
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
              'owner_id',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a List object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['owner_id']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2ListsIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ListsId: t.procedure
    .input(
      z.object({
        id: ListIdSchema,
        description: z.string().min(0).max(100).exactOptional(),
        name: z.string().min(1).max(25).exactOptional(),
        private: z.boolean().exactOptional(),
      }),
    )
    .output(ListUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ListsId: t.procedure
    .input(z.object({ id: ListIdSchema }))
    .output(ListDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdFollowers: t.procedure
    .input(
      z.object({
        id: ListIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2ListsIdFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdMembers: t.procedure
    .input(
      z.object({
        id: ListIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2ListsIdMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ListsIdMembers: t.procedure
    .input(z.object({ id: ListIdSchema, user_id: UserIdSchema }))
    .output(ListMutateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ListsIdMembersUserId: t.procedure
    .input(z.object({ id: ListIdSchema, user_id: UserIdSchema }))
    .output(ListMutateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdTweets: t.procedure
    .input(
      z.object({
        id: ListIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2ListsIdTweetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2OpenapiJson: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2Spaces: t.procedure
    .input(
      z.object({
        ids: z
          .array(
            z
              .string()
              .regex(/^[a-zA-Z0-9]{1,13}$/)
              .meta({
                description: 'The unique identifier of this Space.',
                examples: ['1SLjjRYNejbKM'],
              }),
          )
          .min(1)
          .max(100),
        'space.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Space object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        'topic.fields': z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Topic object.',
            examples: [['description', 'id', 'name']],
          })
          .exactOptional(),
      }),
    )
    .output(Get2SpacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesByCreatorIds: t.procedure
    .input(
      z.object({
        user_ids: z.array(UserIdSchema).min(1).max(100),
        'space.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Space object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        'topic.fields': z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Topic object.',
            examples: [['description', 'id', 'name']],
          })
          .exactOptional(),
      }),
    )
    .output(Get2SpacesByCreatorIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .min(1)
          .max(2048)
          .meta({ examples: ['crypto'] }),
        state: z.enum(['live', 'scheduled', 'all']).default('all').exactOptional(),
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        'space.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Space object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        'topic.fields': z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Topic object.',
            examples: [['description', 'id', 'name']],
          })
          .exactOptional(),
      }),
    )
    .output(Get2SpacesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,13}$/)
          .meta({
            description: 'The unique identifier of this Space.',
            examples: ['1SLjjRYNejbKM'],
          }),
        'space.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Space object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        'topic.fields': z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Topic object.',
            examples: [['description', 'id', 'name']],
          })
          .exactOptional(),
      }),
    )
    .output(Get2SpacesIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesIdBuyers: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,13}$/)
          .meta({
            description: 'The unique identifier of this Space.',
            examples: ['1SLjjRYNejbKM'],
          }),
        pagination_token: PaginationToken32Schema.exactOptional(),
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2SpacesIdBuyersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesIdTweets: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,13}$/)
          .meta({
            description: 'The unique identifier of this Space.',
            examples: ['1SLjjRYNejbKM'],
          }),
        max_results: z
          .int32()
          .min(1)
          .max(100)
          .default(100)
          .meta({ examples: [25] })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2SpacesIdTweetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Tweets: t.procedure
    .input(
      z.object({
        ids: z.array(TweetIdSchema).min(1).max(100),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2TweetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Tweets: t.procedure
    .input(TweetCreateRequestSchema)
    .output(TweetCreateResponseSchema)
    .mutation(() => {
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
    .output(TweetComplianceStreamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsCountsAll: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .min(1)
          .max(4096)
          .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        next_token: PaginationToken36Schema.exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
        'search_count.fields': z
          .array(z.enum(['end', 'start', 'tweet_count']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a SearchCount object.',
            examples: [['end', 'start', 'tweet_count']],
          })
          .exactOptional(),
      }),
    )
    .output(Get2TweetsCountsAllResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsCountsRecent: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .min(1)
          .max(4096)
          .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        next_token: PaginationToken36Schema.exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
        'search_count.fields': z
          .array(z.enum(['end', 'start', 'tweet_count']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a SearchCount object.',
            examples: [['end', 'start', 'tweet_count']],
          })
          .exactOptional(),
      }),
    )
    .output(Get2TweetsCountsRecentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        partition: z.int32().min(1).max(20),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(StreamingTweetResponseSchema)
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
    .output(TweetLabelStreamResponseSchema)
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(StreamingTweetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSample10Stream: t.procedure
    .input(
      z.object({
        backfill_minutes: z.int32().min(0).max(5).exactOptional(),
        partition: z.int32().min(1).max(2),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2TweetsSample10StreamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchAll: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .min(1)
          .max(4096)
          .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        max_results: z.int32().min(10).max(500).default(10).exactOptional(),
        next_token: PaginationToken36Schema.exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2TweetsSearchAllResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchRecent: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .min(1)
          .max(4096)
          .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        max_results: z.int32().min(10).max(100).default(10).exactOptional(),
        next_token: PaginationToken36Schema.exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2TweetsSearchRecentResponseSchema)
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(FilteredStreamingTweetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchStreamRules: t.procedure
    .input(
      z.object({
        ids: z.array(RuleIdSchema).exactOptional(),
        max_results: z.int32().min(1).max(1000).default(1000).exactOptional(),
        pagination_token: z.string().length(16).exactOptional(),
      }),
    )
    .output(RulesLookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2TweetsSearchStreamRules: t.procedure
    .input(z.object({ dry_run: z.boolean().exactOptional(), body: AddOrDeleteRulesRequestSchema }))
    .output(AddOrDeleteRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsId: t.procedure
    .input(
      z.object({
        id: TweetIdSchema,
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2TweetsIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2TweetsId: t.procedure
    .input(z.object({ id: TweetIdSchema }))
    .output(TweetDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdLikingUsers: t.procedure
    .input(
      z.object({
        id: TweetIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2TweetsIdLikingUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdQuoteTweets: t.procedure
    .input(
      z.object({
        id: TweetIdSchema,
        max_results: z.int32().min(10).max(100).default(10).exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        exclude: z
          .array(z.enum(['replies', 'retweets']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ examples: [['replies', 'retweets']] })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2TweetsIdQuoteTweetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdRetweetedBy: t.procedure
    .input(
      z.object({
        id: TweetIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2TweetsIdRetweetedByResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2TweetsTweetIdHidden: t.procedure
    .input(z.object({ tweet_id: TweetIdSchema, hidden: z.boolean() }))
    .output(TweetHideResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Users: t.procedure
    .input(
      z.object({
        ids: z.array(UserIdSchema).min(1).max(100),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersBy: t.procedure
    .input(
      z.object({
        usernames: z
          .array(
            z
              .string()
              .regex(/^[A-Za-z0-9_]{1,15}$/)
              .meta({ description: 'The Twitter handle (screen name) of this User.' }),
          )
          .min(1)
          .max(100)
          .meta({ examples: ['TwitterDev,TwitterAPI'] }),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersByResponseSchema)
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersByUsernameUsernameResponseSchema)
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
    .output(UserComplianceStreamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersMe: t.procedure
    .input(
      z.object({
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersMeResponseSchema)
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBlocking: t.procedure
    .input(
      z.object({
        id: UserIdMatchesAuthenticatedUserSchema,
        max_results: z.int32().min(1).max(1000).exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdBlockingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBlocking: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }))
    .output(BlockUserMutationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBookmarks: t.procedure
    .input(
      z.object({
        id: UserIdMatchesAuthenticatedUserSchema,
        max_results: z.int32().min(1).max(100).exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdBookmarksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBookmarks: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }))
    .output(BookmarkMutationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdBookmarksTweetId: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }))
    .output(BookmarkMutationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowedLists: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'list.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a List object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['owner_id']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdFollowedListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdFollowedLists: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }))
    .output(ListFollowedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdFollowedListsListId: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }))
    .output(ListFollowedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowers: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(1000).exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowing: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(1000).exactOptional(),
        pagination_token: PaginationToken32Schema.exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdFollowingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdFollowing: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }))
    .output(UsersFollowingCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdLikedTweets: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(5).max(100).exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdLikedTweetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdLikes: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }))
    .output(UsersLikesCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdLikesTweetId: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }))
    .output(UsersLikesDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdListMemberships: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'list.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a List object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['owner_id']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdListMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdMentions: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        max_results: z.int32().min(5).max(100).exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdMentionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdMuting: t.procedure
    .input(
      z.object({
        id: UserIdMatchesAuthenticatedUserSchema,
        max_results: z.int32().min(1).max(1000).default(100).exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['pinned_tweet_id']],
          })
          .exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdMutingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdMuting: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }))
    .output(MuteUserMutationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdOwnedLists: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        max_results: z.int32().min(1).max(100).default(100).exactOptional(),
        pagination_token: PaginationTokenLongSchema.exactOptional(),
        'list.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a List object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['owner_id']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdOwnedListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdPinnedLists: t.procedure
    .input(
      z.object({
        id: UserIdMatchesAuthenticatedUserSchema,
        'list.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a List object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
            examples: [['owner_id']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdPinnedListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdPinnedLists: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }))
    .output(ListPinnedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdPinnedListsListId: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }))
    .output(ListUnpinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdRetweets: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }))
    .output(UsersRetweetsCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdRetweetsSourceTweetId: t.procedure
    .input(z.object({ id: UserIdMatchesAuthenticatedUserSchema, source_tweet_id: TweetIdSchema }))
    .output(UsersRetweetsDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdTimelinesReverseChronological: t.procedure
    .input(
      z.object({
        id: UserIdMatchesAuthenticatedUserSchema,
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        max_results: z.int32().min(1).max(100).exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        exclude: z
          .array(z.enum(['replies', 'retweets']))
          .refine((val) => new Set(val).size === val.length)
          .meta({ examples: [['replies', 'retweets']] })
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdTimelinesReverseChronologicalResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdTweets: t.procedure
    .input(
      z.object({
        id: UserIdSchema,
        since_id: TweetIdSchema.exactOptional(),
        until_id: TweetIdSchema.exactOptional(),
        max_results: z.int32().min(5).max(100).exactOptional(),
        pagination_token: PaginationToken36Schema.exactOptional(),
        exclude: z
          .array(z.enum(['replies', 'retweets']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ examples: [['replies', 'retweets']] })
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Tweet object.',
            examples: [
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
          })
          .exactOptional(),
        expansions: z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Media object.',
            examples: [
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
          })
          .exactOptional(),
        'poll.fields': z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a Poll object.',
            examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
          })
          .exactOptional(),
        'user.fields': z
          .array(
            z.enum([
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
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The fields available for a User object.',
            examples: [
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
          })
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
          .meta({
            description: 'The fields available for a Place object.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(Get2UsersIdTweetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdBlockingTargetUserId: t.procedure
    .input(
      z.object({
        source_user_id: UserIdMatchesAuthenticatedUserSchema,
        target_user_id: UserIdSchema,
      }),
    )
    .output(BlockUserMutationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdFollowingTargetUserId: t.procedure
    .input(
      z.object({
        source_user_id: UserIdMatchesAuthenticatedUserSchema,
        target_user_id: UserIdSchema,
      }),
    )
    .output(UsersFollowingDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdMutingTargetUserId: t.procedure
    .input(
      z.object({
        source_user_id: UserIdMatchesAuthenticatedUserSchema,
        target_user_id: UserIdSchema,
      }),
    )
    .output(MuteUserMutationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
