import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddOrDeleteRulesResponseSchema,
  BlockUserMutationResponseSchema,
  BookmarkMutationResponseSchema,
  CreateComplianceJobRequestSchema,
  CreateComplianceJobResponseSchema,
  CreateDmConversationRequestSchema,
  CreateDmEventResponseSchema,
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

export const get2ComplianceJobs = os
  .route({
    method: 'GET',
    path: '/2/compliance/jobs',
    tags: ['Compliance'],
    summary: 'List Compliance Jobs',
    description: 'Returns recent Compliance Jobs for a given job type and optional job status',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      type: type("'tweets' | 'users'"),
      'status?': type("'created' | 'in_progress' | 'failed' | 'complete'"),
      'compliance_job.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ComplianceJob object.'),
      ),
    }),
  )
  .output(Get2ComplianceJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2ComplianceJobs = os
  .route({
    method: 'POST',
    path: '/2/compliance/jobs',
    tags: ['Compliance'],
    summary: 'Create compliance job',
    description: 'Creates a compliance for the given job type',
    successDescription: 'The request has succeeded.',
  })
  .input(CreateComplianceJobRequestSchema)
  .output(CreateComplianceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2ComplianceJobsId = os
  .route({
    method: 'GET',
    path: '/2/compliance/jobs/{id}',
    tags: ['Compliance'],
    summary: 'Get Compliance Job',
    description: 'Returns a single Compliance Job by ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: JobIdSchema,
      'compliance_job.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ComplianceJob object.'),
      ),
    }),
  )
  .output(Get2ComplianceJobsIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2DmConversations = os
  .route({
    method: 'POST',
    path: '/2/dm_conversations',
    tags: ['Direct Messages'],
    summary: 'Create a new DM Conversation',
    description: 'Creates a new DM Conversation.',
    successStatus: 201,
    successDescription: 'The request has succeeded.',
  })
  .input(CreateDmConversationRequestSchema)
  .output(CreateDmEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2DmConversationsWithParticipantIdDmEvents = os
  .route({
    method: 'GET',
    path: '/2/dm_conversations/with/{participant_id}/dm_events',
    tags: ['Direct Messages'],
    summary: 'Get DM Events for a DM Conversation',
    description: 'Returns DM Events for a DM Conversation',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      participant_id: UserIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken32Schema,
      'event_types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      'dm_event.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments' | 'created_at' | 'dm_conversation_id' | 'event_type' | 'id' | 'participant_ids' | 'referenced_tweets' | 'sender_id' | 'text'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a DmEvent object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'participant_ids' | 'referenced_tweets.id' | 'sender_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2DmConversationsWithParticipantIdDmEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2DmConversationsWithParticipantIdMessages = os
  .route({
    method: 'POST',
    path: '/2/dm_conversations/with/{participant_id}/messages',
    tags: ['Direct Messages'],
    summary: 'Send a new message to a user',
    description: 'Creates a new message for a DM Conversation with a participant user by ID',
    successStatus: 201,
    successDescription: 'The request has succeeded.',
  })
  .input(type({ participant_id: UserIdSchema }))
  .output(CreateDmEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2DmConversationsDmConversationIdMessages = os
  .route({
    method: 'POST',
    path: '/2/dm_conversations/{dm_conversation_id}/messages',
    tags: ['Direct Messages'],
    summary: 'Send a new message to a DM Conversation',
    description: 'Creates a new message for a DM Conversation specified by DM Conversation ID',
    successStatus: 201,
    successDescription: 'The request has succeeded.',
  })
  .input(type({ dm_conversation_id: type('string') }))
  .output(CreateDmEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2DmConversationsIdDmEvents = os
  .route({
    method: 'GET',
    path: '/2/dm_conversations/{id}/dm_events',
    tags: ['Direct Messages'],
    summary: 'Get DM Events for a DM Conversation',
    description: 'Returns DM Events for a DM Conversation',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: DmConversationIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken32Schema,
      'event_types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      'dm_event.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments' | 'created_at' | 'dm_conversation_id' | 'event_type' | 'id' | 'participant_ids' | 'referenced_tweets' | 'sender_id' | 'text'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a DmEvent object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'participant_ids' | 'referenced_tweets.id' | 'sender_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2DmConversationsIdDmEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2DmEvents = os
  .route({
    method: 'GET',
    path: '/2/dm_events',
    tags: ['Direct Messages'],
    summary: 'Get recent DM Events',
    description: 'Returns recent DM Events across DM conversations',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken32Schema,
      'event_types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      'dm_event.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments' | 'created_at' | 'dm_conversation_id' | 'event_type' | 'id' | 'participant_ids' | 'referenced_tweets' | 'sender_id' | 'text'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a DmEvent object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'participant_ids' | 'referenced_tweets.id' | 'sender_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2DmEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2Lists = os
  .route({
    method: 'POST',
    path: '/2/lists',
    tags: ['Lists'],
    summary: 'Create List',
    description: 'Creates a new List.',
    successDescription: 'The request has succeeded.',
  })
  .input(ListCreateRequestSchema)
  .output(ListCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2ListsId = os
  .route({
    method: 'GET',
    path: '/2/lists/{id}',
    tags: ['Lists'],
    summary: 'List lookup by List ID.',
    description: 'Returns a List.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: ListIdSchema,
      'list.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'owner_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
    }),
  )
  .output(Get2ListsIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put2ListsId = os
  .route({
    method: 'PUT',
    path: '/2/lists/{id}',
    tags: ['Lists'],
    summary: 'Update List.',
    description: 'Update a List that you own.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: ListIdSchema,
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      'private?': type('boolean'),
    }),
  )
  .output(ListUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete2ListsId = os
  .route({
    method: 'DELETE',
    path: '/2/lists/{id}',
    tags: ['Lists'],
    summary: 'Delete List',
    description: 'Delete a List that you own.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: ListIdSchema }))
  .output(ListDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2ListsIdFollowers = os
  .route({
    method: 'GET',
    path: '/2/lists/{id}/followers',
    tags: ['Users'],
    summary: 'Returns User objects that follow a List by the provided List ID',
    description: 'Returns a list of Users that follow a List by the provided List ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: ListIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2ListsIdFollowersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2ListsIdMembers = os
  .route({
    method: 'GET',
    path: '/2/lists/{id}/members',
    tags: ['Users'],
    summary: 'Returns User objects that are members of a List by the provided List ID.',
    description: 'Returns a list of Users that are members of a List by the provided List ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: ListIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2ListsIdMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2ListsIdMembers = os
  .route({
    method: 'POST',
    path: '/2/lists/{id}/members',
    tags: ['Lists'],
    summary: 'Add a List member',
    description: 'Causes a User to become a member of a List.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: ListIdSchema, user_id: UserIdSchema }))
  .output(ListMutateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete2ListsIdMembersUserId = os
  .route({
    method: 'DELETE',
    path: '/2/lists/{id}/members/{user_id}',
    tags: ['Lists'],
    summary: 'Remove a List member',
    description: 'Causes a User to be removed from the members of a List.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: ListIdSchema, user_id: UserIdSchema }))
  .output(ListMutateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2ListsIdTweets = os
  .route({
    method: 'GET',
    path: '/2/lists/{id}/tweets',
    tags: ['Tweets'],
    summary: 'List Tweets timeline by List ID.',
    description: 'Returns a list of Tweets associated with the provided List ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: ListIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2ListsIdTweetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2OpenapiJson = os
  .route({
    method: 'GET',
    path: '/2/openapi.json',
    tags: ['General'],
    summary: 'Returns the OpenAPI Specification document.',
    description:
      'Full OpenAPI Specification in JSON format. (See https://github.com/OAI/OpenAPI-Specification/blob/master/README.md)',
    successDescription: 'The request was successful',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2Spaces = os
  .route({
    method: 'GET',
    path: '/2/spaces',
    tags: ['Spaces'],
    summary: 'Space lookup up Space IDs',
    description: 'Returns a variety of information about the Spaces specified by the requested IDs',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .and(/^[a-zA-Z0-9]{1,13}$/)
              .describe('The unique identifier of this Space.'),
          ).array(),
        ).and(type('1 <= unknown[] <= 100')),
      ),
      'space.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'topic.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      ),
    }),
  )
  .output(Get2SpacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2SpacesByCreatorIds = os
  .route({
    method: 'GET',
    path: '/2/spaces/by/creator_ids',
    tags: ['Spaces'],
    summary: 'Space lookup by their creators',
    description:
      'Returns a variety of information about the Spaces created by the provided User IDs',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      user_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      'space.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'topic.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      ),
    }),
  )
  .output(Get2SpacesByCreatorIdsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2SpacesSearch = os
  .route({
    method: 'GET',
    path: '/2/spaces/search',
    tags: ['Spaces'],
    summary: 'Search for Spaces',
    description: 'Returns Spaces that match the provided query.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'state?': type("'live' | 'scheduled' | 'all'"),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'space.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'topic.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      ),
    }),
  )
  .output(Get2SpacesSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2SpacesId = os
  .route({
    method: 'GET',
    path: '/2/spaces/{id}',
    tags: ['Spaces'],
    summary: 'Space lookup by Space ID',
    description: 'Returns a variety of information about the Space specified by the requested ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[a-zA-Z0-9]{1,13}$/)
        .describe('The unique identifier of this Space.'),
      'space.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'topic.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      ),
    }),
  )
  .output(Get2SpacesIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2SpacesIdBuyers = os
  .route({
    method: 'GET',
    path: '/2/spaces/{id}/buyers',
    tags: ['Spaces', 'Tweets'],
    summary: 'Retrieve the list of Users who purchased a ticket to the given space',
    description: 'Retrieves the list of Users who purchased a ticket to the given space',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[a-zA-Z0-9]{1,13}$/)
        .describe('The unique identifier of this Space.'),
      'pagination_token?': PaginationToken32Schema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2SpacesIdBuyersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2SpacesIdTweets = os
  .route({
    method: 'GET',
    path: '/2/spaces/{id}/tweets',
    tags: ['Spaces', 'Tweets'],
    summary: 'Retrieve Tweets from a Space.',
    description: 'Retrieves Tweets shared in the specified Space.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[a-zA-Z0-9]{1,13}$/)
        .describe('The unique identifier of this Space.'),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2SpacesIdTweetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2Tweets = os
  .route({
    method: 'GET',
    path: '/2/tweets',
    tags: ['Tweets'],
    summary: 'Tweet lookup by Tweet IDs',
    description: 'Returns a variety of information about the Tweet specified by the requested ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ids: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TweetIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2TweetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2Tweets = os
  .route({
    method: 'POST',
    path: '/2/tweets',
    tags: ['Tweets'],
    summary: 'Creation of a Tweet',
    description: 'Causes the User to create a Tweet under the authorized account.',
    successStatus: 201,
    successDescription: 'The request has succeeded.',
  })
  .input(TweetCreateRequestSchema)
  .output(TweetCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsComplianceStream = os
  .route({
    method: 'GET',
    path: '/2/tweets/compliance/stream',
    tags: ['Compliance'],
    summary: 'Tweets Compliance stream',
    description: 'Streams 100% of compliance data for Tweets',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(TweetComplianceStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsCountsAll = os
  .route({
    method: 'GET',
    path: '/2/tweets/counts/all',
    tags: ['Tweets'],
    summary: 'Full archive search counts',
    description: 'Returns Tweet Counts that match a search query.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'next_token?': PaginationToken36Schema,
      'pagination_token?': PaginationToken36Schema,
      'granularity?': type("'minute' | 'hour' | 'day'"),
      'search_count.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'end' | 'start' | 'tweet_count'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a SearchCount object.'),
      ),
    }),
  )
  .output(Get2TweetsCountsAllResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsCountsRecent = os
  .route({
    method: 'GET',
    path: '/2/tweets/counts/recent',
    tags: ['Tweets'],
    summary: 'Recent search counts',
    description: 'Returns Tweet Counts from the last 7 days that match a search query.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'next_token?': PaginationToken36Schema,
      'pagination_token?': PaginationToken36Schema,
      'granularity?': type("'minute' | 'hour' | 'day'"),
      'search_count.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'end' | 'start' | 'tweet_count'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a SearchCount object.'),
      ),
    }),
  )
  .output(Get2TweetsCountsRecentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsFirehoseStream = os
  .route({
    method: 'GET',
    path: '/2/tweets/firehose/stream',
    tags: ['Tweets'],
    summary: 'Firehose stream',
    description: 'Streams 100% of public Tweets.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(StreamingTweetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsLabelStream = os
  .route({
    method: 'GET',
    path: '/2/tweets/label/stream',
    tags: ['Compliance'],
    summary: 'Tweets Label stream',
    description: 'Streams 100% of labeling events applied to Tweets',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(TweetLabelStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsSampleStream = os
  .route({
    method: 'GET',
    path: '/2/tweets/sample/stream',
    tags: ['Tweets'],
    summary: 'Sample stream',
    description: 'Streams a deterministic 1% of public Tweets.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(StreamingTweetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsSample10Stream = os
  .route({
    method: 'GET',
    path: '/2/tweets/sample10/stream',
    tags: ['Tweets'],
    summary: 'Sample 10% stream',
    description: 'Streams a deterministic 10% of public Tweets.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2TweetsSample10StreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsSearchAll = os
  .route({
    method: 'GET',
    path: '/2/tweets/search/all',
    tags: ['Tweets'],
    summary: 'Full-archive search',
    description: 'Returns Tweets that match a search query.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 500',
        ),
      'next_token?': PaginationToken36Schema,
      'pagination_token?': PaginationToken36Schema,
      'sort_order?': type("'recency' | 'relevancy'"),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2TweetsSearchAllResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsSearchRecent = os
  .route({
    method: 'GET',
    path: '/2/tweets/search/recent',
    tags: ['Tweets'],
    summary: 'Recent search',
    description: 'Returns Tweets from the last 7 days that match a search query.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
        ),
      'next_token?': PaginationToken36Schema,
      'pagination_token?': PaginationToken36Schema,
      'sort_order?': type("'recency' | 'relevancy'"),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2TweetsSearchRecentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsSearchStream = os
  .route({
    method: 'GET',
    path: '/2/tweets/search/stream',
    tags: ['Tweets'],
    summary: 'Filtered stream',
    description: "Streams Tweets matching the stream's active rule set.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(FilteredStreamingTweetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsSearchStreamRules = os
  .route({
    method: 'GET',
    path: '/2/tweets/search/stream/rules',
    tags: ['Tweets'],
    summary: 'Rules lookup',
    description:
      "Returns rules from a User's active rule set. Users can fetch all of their rules or a subset, specified by the provided rule ids.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RuleIdSchema).array(),
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'),
      ),
    }),
  )
  .output(RulesLookupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2TweetsSearchStreamRules = os
  .route({
    method: 'POST',
    path: '/2/tweets/search/stream/rules',
    tags: ['Tweets'],
    summary: 'Add/Delete rules',
    description:
      "Add or delete rules from a User's active rule set. Users can provide unique, optionally tagged rules to add. Users can delete their entire rule set or a subset specified by rule ids or values.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'dry_run?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(AddOrDeleteRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsId = os
  .route({
    method: 'GET',
    path: '/2/tweets/{id}',
    tags: ['Tweets'],
    summary: 'Tweet lookup by Tweet ID',
    description: 'Returns a variety of information about the Tweet specified by the requested ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: TweetIdSchema,
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2TweetsIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete2TweetsId = os
  .route({
    method: 'DELETE',
    path: '/2/tweets/{id}',
    tags: ['Tweets'],
    summary: 'Tweet delete by Tweet ID',
    description: 'Delete specified Tweet (in the path) by ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: TweetIdSchema }))
  .output(TweetDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsIdLikingUsers = os
  .route({
    method: 'GET',
    path: '/2/tweets/{id}/liking_users',
    tags: ['Users'],
    summary: 'Returns User objects that have liked the provided Tweet ID',
    description: 'Returns a list of Users that have liked the provided Tweet ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2TweetsIdLikingUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsIdQuoteTweets = os
  .route({
    method: 'GET',
    path: '/2/tweets/{id}/quote_tweets',
    tags: ['Tweets'],
    summary: 'Retrieve Tweets that quote a Tweet.',
    description:
      'Returns a variety of information about each Tweet that quotes the Tweet specified by the requested ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'replies' | 'retweets'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2TweetsIdQuoteTweetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2TweetsIdRetweetedBy = os
  .route({
    method: 'GET',
    path: '/2/tweets/{id}/retweeted_by',
    tags: ['Users'],
    summary: 'Returns User objects that have retweeted the provided Tweet ID',
    description: 'Returns a list of Users that have retweeted the provided Tweet ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2TweetsIdRetweetedByResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put2TweetsTweetIdHidden = os
  .route({
    method: 'PUT',
    path: '/2/tweets/{tweet_id}/hidden',
    tags: ['Tweets'],
    summary: 'Hide replies',
    description: 'Hides or unhides a reply to an owned conversation.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ tweet_id: TweetIdSchema, hidden: type('boolean') }))
  .output(TweetHideResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2Users = os
  .route({
    method: 'GET',
    path: '/2/users',
    tags: ['Users'],
    summary: 'User lookup by IDs',
    description: 'This endpoint returns information about Users. Specify Users by their ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ids: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        ),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2UsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersBy = os
  .route({
    method: 'GET',
    path: '/2/users/by',
    tags: ['Users'],
    summary: 'User lookup by usernames',
    description: 'This endpoint returns information about Users. Specify Users by their username.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      usernames: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .and(/^[A-Za-z0-9_]{1,15}$/)
                .describe('The Twitter handle (screen name) of this User.'),
            ).array(),
          ).and(type('1 <= unknown[] <= 100')),
        ),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2UsersByResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersByUsernameUsername = os
  .route({
    method: 'GET',
    path: '/2/users/by/username/{username}',
    tags: ['Users'],
    summary: 'User lookup by username',
    description: 'This endpoint returns information about a User. Specify User by username.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      username: type('string').and(/^[A-Za-z0-9_]{1,15}$/),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2UsersByUsernameUsernameResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersComplianceStream = os
  .route({
    method: 'GET',
    path: '/2/users/compliance/stream',
    tags: ['Compliance'],
    summary: 'Users Compliance stream',
    description: 'Streams 100% of compliance data for Users',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(UserComplianceStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersMe = os
  .route({
    method: 'GET',
    path: '/2/users/me',
    tags: ['Users'],
    summary: 'User lookup me',
    description: 'This endpoint returns information about the requesting User.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2UsersMeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersId = os
  .route({
    method: 'GET',
    path: '/2/users/{id}',
    tags: ['Users'],
    summary: 'User lookup by ID',
    description: 'This endpoint returns information about a User. Specify User by ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdSchema,
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2UsersIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdBlocking = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/blocking',
    tags: ['Users'],
    summary: 'Returns User objects that are blocked by provided User ID',
    description: 'Returns a list of Users that are blocked by the provided User ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdMatchesAuthenticatedUserSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': PaginationToken32Schema,
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2UsersIdBlockingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2UsersIdBlocking = os
  .route({
    method: 'POST',
    path: '/2/users/{id}/blocking',
    tags: ['Users'],
    summary: 'Block User by User ID',
    description:
      'Causes the User (in the path) to block the target User. The User (in the path) must match the User context authorizing the request',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }))
  .output(BlockUserMutationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdBookmarks = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/bookmarks',
    tags: ['Bookmarks'],
    summary: 'Bookmarks by User',
    description: 'Returns Tweet objects that have been bookmarked by the requesting User',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdMatchesAuthenticatedUserSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2UsersIdBookmarksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2UsersIdBookmarks = os
  .route({
    method: 'POST',
    path: '/2/users/{id}/bookmarks',
    tags: ['Bookmarks'],
    summary: 'Add Tweet to Bookmarks',
    description: "Adds a Tweet (ID in the body) to the requesting User's (in the path) bookmarks",
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }))
  .output(BookmarkMutationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete2UsersIdBookmarksTweetId = os
  .route({
    method: 'DELETE',
    path: '/2/users/{id}/bookmarks/{tweet_id}',
    tags: ['Bookmarks'],
    summary: 'Remove a bookmarked Tweet',
    description: "Removes a Tweet from the requesting User's bookmarked Tweets.",
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }))
  .output(BookmarkMutationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdFollowedLists = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/followed_lists',
    tags: ['Lists'],
    summary: "Get User's Followed Lists",
    description: "Returns a User's followed Lists.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'list.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'owner_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
    }),
  )
  .output(Get2UsersIdFollowedListsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2UsersIdFollowedLists = os
  .route({
    method: 'POST',
    path: '/2/users/{id}/followed_lists',
    tags: ['Lists'],
    summary: 'Follow a List',
    description: 'Causes a User to follow a List.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }))
  .output(ListFollowedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete2UsersIdFollowedListsListId = os
  .route({
    method: 'DELETE',
    path: '/2/users/{id}/followed_lists/{list_id}',
    tags: ['Lists'],
    summary: 'Unfollow a List',
    description: 'Causes a User to unfollow a List.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }))
  .output(ListFollowedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdFollowers = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/followers',
    tags: ['Users'],
    summary: 'Followers by User ID',
    description: 'Returns a list of Users who are followers of the specified User ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': PaginationToken32Schema,
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2UsersIdFollowersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdFollowing = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/following',
    tags: ['Users'],
    summary: 'Following by User ID',
    description: 'Returns a list of Users that are being followed by the provided User ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': PaginationToken32Schema,
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2UsersIdFollowingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2UsersIdFollowing = os
  .route({
    method: 'POST',
    path: '/2/users/{id}/following',
    tags: ['Users'],
    summary: 'Follow User',
    description:
      'Causes the User(in the path) to follow, or “request to follow” for protected Users, the target User. The User(in the path) must match the User context authorizing the request',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }))
  .output(UsersFollowingCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdLikedTweets = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/liked_tweets',
    tags: ['Tweets'],
    summary: 'Returns Tweet objects liked by the provided User ID',
    description: 'Returns a list of Tweets liked by the provided User ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2UsersIdLikedTweetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2UsersIdLikes = os
  .route({
    method: 'POST',
    path: '/2/users/{id}/likes',
    tags: ['Tweets'],
    summary: 'Causes the User (in the path) to like the specified Tweet',
    description:
      'Causes the User (in the path) to like the specified Tweet. The User in the path must match the User context authorizing the request.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }))
  .output(UsersLikesCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete2UsersIdLikesTweetId = os
  .route({
    method: 'DELETE',
    path: '/2/users/{id}/likes/{tweet_id}',
    tags: ['Tweets'],
    summary: 'Causes the User (in the path) to unlike the specified Tweet',
    description:
      'Causes the User (in the path) to unlike the specified Tweet. The User must match the User context authorizing the request',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }))
  .output(UsersLikesDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdListMemberships = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/list_memberships',
    tags: ['Lists'],
    summary: "Get a User's List Memberships",
    description: "Get a User's List Memberships.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'list.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'owner_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
    }),
  )
  .output(Get2UsersIdListMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdMentions = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/mentions',
    tags: ['Tweets'],
    summary: 'User mention timeline by User ID',
    description: 'Returns Tweet objects that mention username associated to the provided User ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdSchema,
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2UsersIdMentionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdMuting = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/muting',
    tags: ['Users'],
    summary: 'Returns User objects that are muted by the provided User ID',
    description: 'Returns a list of Users that are muted by the provided User ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdMatchesAuthenticatedUserSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pinned_tweet_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
    }),
  )
  .output(Get2UsersIdMutingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2UsersIdMuting = os
  .route({
    method: 'POST',
    path: '/2/users/{id}/muting',
    tags: ['Users'],
    summary: 'Mute User by User ID.',
    description:
      'Causes the User (in the path) to mute the target User. The User (in the path) must match the User context authorizing the request.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }))
  .output(MuteUserMutationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdOwnedLists = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/owned_lists',
    tags: ['Lists'],
    summary: "Get a User's Owned Lists.",
    description: "Get a User's Owned Lists.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'list.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'owner_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
    }),
  )
  .output(Get2UsersIdOwnedListsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdPinnedLists = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/pinned_lists',
    tags: ['Lists'],
    summary: "Get a User's Pinned Lists",
    description: "Get a User's Pinned Lists.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdMatchesAuthenticatedUserSchema,
      'list.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'owner_id'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
    }),
  )
  .output(Get2UsersIdPinnedListsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2UsersIdPinnedLists = os
  .route({
    method: 'POST',
    path: '/2/users/{id}/pinned_lists',
    tags: ['Lists'],
    summary: 'Pin a List',
    description: 'Causes a User to pin a List.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }))
  .output(ListPinnedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete2UsersIdPinnedListsListId = os
  .route({
    method: 'DELETE',
    path: '/2/users/{id}/pinned_lists/{list_id}',
    tags: ['Lists'],
    summary: 'Unpin a List',
    description: 'Causes a User to remove a pinned List.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }))
  .output(ListUnpinResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post2UsersIdRetweets = os
  .route({
    method: 'POST',
    path: '/2/users/{id}/retweets',
    tags: ['Tweets'],
    summary: 'Causes the User (in the path) to retweet the specified Tweet.',
    description:
      'Causes the User (in the path) to retweet the specified Tweet. The User in the path must match the User context authorizing the request.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }))
  .output(UsersRetweetsCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete2UsersIdRetweetsSourceTweetId = os
  .route({
    method: 'DELETE',
    path: '/2/users/{id}/retweets/{source_tweet_id}',
    tags: ['Tweets'],
    summary: 'Causes the User (in the path) to unretweet the specified Tweet',
    description:
      'Causes the User (in the path) to unretweet the specified Tweet. The User must match the User context authorizing the request',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ id: UserIdMatchesAuthenticatedUserSchema, source_tweet_id: TweetIdSchema }))
  .output(UsersRetweetsDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdTimelinesReverseChronological = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/timelines/reverse_chronological',
    tags: ['Tweets'],
    summary: 'User home timeline by User ID',
    description: "Returns Tweet objects that appears in the provided User ID's home timeline",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdMatchesAuthenticatedUserSchema,
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'replies' | 'retweets'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2UsersIdTimelinesReverseChronologicalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get2UsersIdTweets = os
  .route({
    method: 'GET',
    path: '/2/users/{id}/tweets',
    tags: ['Tweets'],
    summary: 'User Tweets timeline by User ID',
    description: 'Returns a list of Tweets authored by the provided User ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: UserIdSchema,
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'replies' | 'retweets'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Tweet object.'),
      ),
      'expansions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
          ),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      ),
    }),
  )
  .output(Get2UsersIdTweetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete2UsersSourceUserIdBlockingTargetUserId = os
  .route({
    method: 'DELETE',
    path: '/2/users/{source_user_id}/blocking/{target_user_id}',
    tags: ['Users'],
    summary: 'Unblock User by User ID',
    description:
      'Causes the source User to unblock the target User. The source User must match the User context authorizing the request',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({ source_user_id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }),
  )
  .output(BlockUserMutationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete2UsersSourceUserIdFollowingTargetUserId = os
  .route({
    method: 'DELETE',
    path: '/2/users/{source_user_id}/following/{target_user_id}',
    tags: ['Users'],
    summary: 'Unfollow User',
    description:
      'Causes the source User to unfollow the target User. The source User must match the User context authorizing the request',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({ source_user_id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }),
  )
  .output(UsersFollowingDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete2UsersSourceUserIdMutingTargetUserId = os
  .route({
    method: 'DELETE',
    path: '/2/users/{source_user_id}/muting/{target_user_id}',
    tags: ['Users'],
    summary: 'Unmute User by User ID',
    description:
      'Causes the source User to unmute the target User. The source User must match the User context authorizing the request',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({ source_user_id: UserIdMatchesAuthenticatedUserSchema, target_user_id: UserIdSchema }),
  )
  .output(MuteUserMutationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
