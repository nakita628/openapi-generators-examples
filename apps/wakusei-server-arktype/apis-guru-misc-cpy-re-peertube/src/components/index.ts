import { type, scope } from 'arktype'

export const IdSchema = type('number.integer >= 1')

export type IdSchema = typeof IdSchema.infer

export const AbusePredefinedReasonsSchema = type(
  "'violentOrAbusive' | 'hatefulOrAbusive' | 'spamOrMisleading' | 'privacy' | 'rights' | 'serverRules' | 'thumbnails' | 'captions'",
).array()

export type AbusePredefinedReasonsSchema = typeof AbusePredefinedReasonsSchema.infer

export const UsernameSchema = type('string')
  .and(/\/^[a-z0-9._]+$\//)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('immutable name of the user, used to find or mention its actor')

export type UsernameSchema = typeof UsernameSchema.infer

export const ActorSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'followersCount?': type('number.integer >= 0').describe(
    'number of followers of this actor, as seen by this instance',
  ),
  'followingCount?': type('number.integer >= 0').describe(
    'number of actors subscribed to by this actor, as seen by this instance',
  ),
  'host?': type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ).describe('server on which the actor is resident'),
  'hostRedundancyAllowed?': type('boolean').describe(
    "whether this actor's host allows redundancy of its videos",
  ),
  'id?': IdSchema,
  'name?': UsernameSchema.describe('immutable name of the actor, used to find or mention it'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type ActorSchema = typeof ActorSchema.infer

export const AccountSchema = type(ActorSchema).and(
  type({
    'description?': type('string').describe("text or bio displayed on the account's profile"),
    'displayName?': type('string')
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
      .describe('editable name of the account, displayed in its representations'),
    'userId?': type('unknown').describe('object id for the user tied to this account'),
  }),
)

export type AccountSchema = typeof AccountSchema.infer

export const AbuseStateSetSchema = type('1 | 2 | 3').describe(
  'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
)

export type AbuseStateSetSchema = typeof AbuseStateSetSchema.infer

export const AbuseStateConstantSchema = type({ 'id?': AbuseStateSetSchema, 'label?': 'string' })

export type AbuseStateConstantSchema = typeof AbuseStateConstantSchema.infer

export const VideoInfoSchema = type({ 'id?': 'unknown', 'name?': 'unknown', 'uuid?': 'unknown' })

export type VideoInfoSchema = typeof VideoInfoSchema.infer

export const AbuseSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': IdSchema,
  'moderationComment?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters')),
  'predefinedReasons?': AbusePredefinedReasonsSchema,
  'reason?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters')),
  'reporterAccount?': AccountSchema,
  'state?': AbuseStateConstantSchema,
  'video?': VideoInfoSchema,
})

export type AbuseSchema = typeof AbuseSchema.infer

export const ActorImageSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'path?': 'string',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'width?': 'number.integer',
})

export type ActorImageSchema = typeof ActorImageSchema.infer

export const AccountSummarySchema = type({
  'avatars?': type(ActorImageSchema).array(),
  'displayName?': 'string',
  'host?': type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ),
  'id?': 'number.integer',
  'name?': 'string',
  'url?': 'string.url',
})

export type AccountSummarySchema = typeof AccountSummarySchema.infer

export const AbuseMessageSchema = type({
  'account?': AccountSummarySchema,
  'byModerator?': 'boolean',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': IdSchema,
  'message?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters')),
})

export type AbuseMessageSchema = typeof AbuseMessageSchema.infer

export const ActorInfoSchema = type({
  'avatars?': type(ActorImageSchema).array(),
  'displayName?': 'string',
  'host?': type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ),
  'id?': IdSchema,
  'name?': 'string',
})

export type ActorInfoSchema = typeof ActorInfoSchema.infer

export const UserAdminFlagsSchema = type('0 | 1').describe(
  'Admin flags for the user (None = `0`, Bypass video blocklist = `1`)',
)

export type UserAdminFlagsSchema = typeof UserAdminFlagsSchema.infer

export const UsernameChannelSchema = type('string')
  .and(/\/^[a-zA-Z0-9\\-_.:]+$\//)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('immutable name of the channel, used to interact with its actor')

export type UsernameChannelSchema = typeof UsernameChannelSchema.infer

export const PasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type PasswordSchema = typeof PasswordSchema.infer

export const UserRoleSchema = type('0 | 1 | 2').describe(
  'The user role (Admin = `0`, Moderator = `1`, User = `2`)',
)

export type UserRoleSchema = typeof UserRoleSchema.infer

export const AddUserSchema = type({
  'adminFlags?': UserAdminFlagsSchema,
  'channelName?': UsernameChannelSchema,
  email: type('string.email').describe('The user email'),
  password: PasswordSchema,
  role: UserRoleSchema,
  username: UsernameSchema,
  videoQuota: type('number.integer').describe('The user video quota in bytes'),
  videoQuotaDaily: type('number.integer').describe('The user daily video quota in bytes'),
})

export type AddUserSchema = typeof AddUserSchema.infer

export const AddUserResponseSchema = type({
  'user?': type({ 'account?': type({ 'id?': IdSchema }), 'id?': IdSchema }),
})

export type AddUserResponseSchema = typeof AddUserResponseSchema.infer

export const BlockStatusSchema = type({
  'accounts?': type({
    '[string]': type({ 'blockedByServer?': 'boolean', 'blockedByUser?': 'boolean' }),
  }),
  'hosts?': type({
    '[string]': type({ 'blockedByServer?': 'boolean', 'blockedByUser?': 'boolean' }),
  }),
})

export type BlockStatusSchema = typeof BlockStatusSchema.infer

export const VideoCommentSchema = type({
  'account?': AccountSchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deletedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': IdSchema,
  'inReplyToCommentId?': type(IdSchema).or('null'),
  'isDeleted?': 'boolean',
  'text?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Text of the comment'),
  'threadId?': IdSchema,
  'totalReplies?': 'number.integer >= 0',
  'totalRepliesFromVideoAuthor?': 'number.integer >= 0',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'videoId?': 'unknown',
})

export type VideoCommentSchema = typeof VideoCommentSchema.infer

export const CommentThreadPostResponseSchema = type({ 'comment?': VideoCommentSchema })

export type CommentThreadPostResponseSchema = typeof CommentThreadPostResponseSchema.infer

export const CommentThreadResponseSchema = type({
  'data?': type(type(VideoCommentSchema).array()).and(type('unknown[] <= 100')),
  'total?': 'number.integer',
})

export type CommentThreadResponseSchema = typeof CommentThreadResponseSchema.infer

export const CustomHomepageSchema = type({ 'content?': 'string' })

export type CustomHomepageSchema = typeof CustomHomepageSchema.infer

export const FileRedundancyInformationSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fileUrl?': 'string.url',
  'id?': IdSchema,
  'size?': 'number.integer',
  'strategy?': "'manual' | 'most-views' | 'trending' | 'recently-added'",
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type FileRedundancyInformationSchema = typeof FileRedundancyInformationSchema.infer

export const FollowSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'follower?': ActorSchema,
  'following?': ActorSchema,
  'id?': IdSchema,
  'score?': type('number').describe(
    'score reflecting the reachability of the actor, with steps of `10` and a base score of `1000`.',
  ),
  'state?': "'pending' | 'accepted'",
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type FollowSchema = typeof FollowSchema.infer

export const GetMeVideoRatingSchema = type({
  id: IdSchema,
  rating: type("'like' | 'dislike' | 'none'").describe('Rating of the video'),
})

export type GetMeVideoRatingSchema = typeof GetMeVideoRatingSchema.infer

export const ImportVideosInChannelCreateSchema = type({
  externalChannelUrl: 'string',
  'videoChannelSyncId?': type('number.integer').describe(
    'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
  ),
})

export type ImportVideosInChannelCreateSchema = typeof ImportVideosInChannelCreateSchema.infer

export const JobSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'data?': 'unknown',
  'error?': 'unknown',
  'finishedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': IdSchema,
  'processedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': "'active' | 'completed' | 'failed' | 'waiting' | 'delayed'",
  'type?':
    "'activitypub-http-unicast' | 'activitypub-http-broadcast' | 'activitypub-http-fetcher' | 'activitypub-follow' | 'video-file-import' | 'video-transcoding' | 'email' | 'video-import' | 'videos-views-stats' | 'activitypub-refresher' | 'video-redundancy' | 'video-channel-import'",
})

export type JobSchema = typeof JobSchema.infer

export const LiveVideoLatencyModeSchema = type('1 | 2 | 3').describe(
  'The live latency mode (Default = `1`, High latency = `2`, Small Latency = `3`)',
)

export type LiveVideoLatencyModeSchema = typeof LiveVideoLatencyModeSchema.infer

export const LiveVideoResponseSchema = type({
  'latencyMode?': LiveVideoLatencyModeSchema.describe(
    'User can select live latency mode if enabled by the instance',
  ),
  'permanentLive?': type('boolean').describe('User can stream multiple times in a permanent live'),
  'rtmpUrl?': type('string').describe(
    'Included in the response if an appropriate token is provided',
  ),
  'rtmpsUrl?': type('string').describe(
    'Included in the response if an appropriate token is provided',
  ),
  'saveReplay?': 'boolean',
  'streamKey?': type('string').describe(
    'RTMP stream key to use to stream into this live video. Included in the response if an appropriate token is provided',
  ),
})

export type LiveVideoResponseSchema = typeof LiveVideoResponseSchema.infer

export const ShortUUIDSchema = type('string').describe(
  'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
)

export type ShortUUIDSchema = typeof ShortUUIDSchema.infer

export const UUIDv4Schema = type('string.uuid')
  .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type UUIDv4Schema = typeof UUIDv4Schema.infer

export const LiveVideoSessionResponseSchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('End date of the live session'),
  'error?': type('1 | 2 | 3 | 4 | 5 | null').describe(
    'Error type if an error occurred during the live session:\n  - `1`: Bad socket health (transcoding is too slow)\n  - `2`: Max duration exceeded\n  - `3`: Quota exceeded\n  - `4`: Quota FFmpeg error\n  - `5`: Video has been blacklisted during the live\n',
  ),
  'id?': 'number.integer',
  'replayVideo?': type({
    'id?': 'number',
    'shortUUID?': ShortUUIDSchema,
    'uuid?': UUIDv4Schema,
  }).describe('Video replay information'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start date of the live session'),
})

export type LiveVideoSessionResponseSchema = typeof LiveVideoSessionResponseSchema.infer

export const LiveVideoUpdateSchema = type({
  'latencyMode?': LiveVideoLatencyModeSchema.describe(
    'User can select live latency mode if enabled by the instance',
  ),
  'permanentLive?': type('boolean').describe('User can stream multiple times in a permanent live'),
  'saveReplay?': 'boolean',
})

export type LiveVideoUpdateSchema = typeof LiveVideoUpdateSchema.infer

export const MRSSGroupContentSchema = type({
  'duration?': 'number.integer',
  'fileSize?': 'number.integer',
  'framerate?': 'number.integer',
  'height?': 'number.integer',
  'lang?': 'string',
  'type?': 'string',
  'url?': 'string.url',
})

export type MRSSGroupContentSchema = typeof MRSSGroupContentSchema.infer

export const MRSSPeerLinkSchema = type({ 'href?': 'string', 'type?': "'application/x-bittorrent'" })

export type MRSSPeerLinkSchema = typeof MRSSPeerLinkSchema.infer

export const NSFWPolicySchema = type("'display' | 'blur' | 'do_not_list'")

export type NSFWPolicySchema = typeof NSFWPolicySchema.infer

export const NotificationSchema = type({
  'account?': type(ActorInfoSchema).or('null'),
  'actorFollow?': type(
    type({
      'follower?': ActorInfoSchema,
      'following?': type({
        'displayName?': 'string',
        'host?': type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
        'name?': 'string',
        'type?': "'account' | 'channel' | 'instance'",
      }),
      'id?': IdSchema,
      'state?': "'pending' | 'accepted'",
    }),
  ).or('null'),
  'comment?': type(
    type({
      'account?': ActorInfoSchema,
      'id?': IdSchema,
      'threadId?': 'number.integer',
      'video?': VideoInfoSchema,
    }),
  ).or('null'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': IdSchema,
  'read?': 'boolean',
  'type?': type('number.integer').describe(
    'Notification type, following the `UserNotificationType` enum:\n- `1` NEW_VIDEO_FROM_SUBSCRIPTION\n- `2` NEW_COMMENT_ON_MY_VIDEO\n- `3` NEW_ABUSE_FOR_MODERATORS\n- `4` BLACKLIST_ON_MY_VIDEO\n- `5` UNBLACKLIST_ON_MY_VIDEO\n- `6` MY_VIDEO_PUBLISHED\n- `7` MY_VIDEO_IMPORT_SUCCESS\n- `8` MY_VIDEO_IMPORT_ERROR\n- `9` NEW_USER_REGISTRATION\n- `10` NEW_FOLLOW\n- `11` COMMENT_MENTION\n- `12` VIDEO_AUTO_BLACKLIST_FOR_MODERATORS\n- `13` NEW_INSTANCE_FOLLOWER\n- `14` AUTO_INSTANCE_FOLLOWING\n- `15` ABUSE_STATE_CHANGE\n- `16` ABUSE_NEW_MESSAGE\n- `17` NEW_PLUGIN_VERSION\n- `18` NEW_PEERTUBE_VERSION\n',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'video?': type(type(VideoInfoSchema).and(type({ 'channel?': ActorInfoSchema }))).or('null'),
  'videoAbuse?': type(type({ 'id?': IdSchema, 'video?': VideoInfoSchema })).or('null'),
  'videoBlacklist?': type(type({ 'id?': IdSchema, 'video?': VideoInfoSchema })).or('null'),
  'videoImport?': type(
    type({
      'id?': IdSchema,
      'magnetUri?': 'unknown',
      'targetUri?': 'string.url | null',
      'torrentName?': 'string | null',
      'video?': type(VideoInfoSchema).or('null'),
    }),
  ).or('null'),
})

export type NotificationSchema = typeof NotificationSchema.infer

export const NotificationListResponseSchema = type({
  'data?': type(type(NotificationSchema).array()).and(type('unknown[] <= 100')),
  'total?': 'number.integer',
})

export type NotificationListResponseSchema = typeof NotificationListResponseSchema.infer

export const NotificationSettingValueSchema = type('number.integer').describe(
  'Notification type. One of the following values, or a sum of multiple values:\n- `0` NONE\n- `1` WEB\n- `2` EMAIL\n',
)

export type NotificationSettingValueSchema = typeof NotificationSettingValueSchema.infer

export const OAuthClientSchema = type({
  'client_id?': type('string')
    .and(/\/^[a-z0-9]$\//)
    .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters')),
  'client_secret?': type('string')
    .and(/\/^[a-zA-Z0-9]$\//)
    .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters')),
})

export type OAuthClientSchema = typeof OAuthClientSchema.infer

export const OAuthTokenPasswordSchema = type(OAuthClientSchema).and(
  type({
    'grant_type?': "'password' | 'refresh_token'",
    'password?': PasswordSchema,
    'username?': UsernameSchema,
  }),
)

export type OAuthTokenPasswordSchema = typeof OAuthTokenPasswordSchema.infer

export const OAuthTokenRefreshTokenSchema = type(OAuthClientSchema).and(
  type({ 'grant_type?': "'password' | 'refresh_token'", 'refresh_token?': 'string' }),
)

export type OAuthTokenRefreshTokenSchema = typeof OAuthTokenRefreshTokenSchema.infer

export const PlaybackMetricCreateSchema = type({
  downloadedBytesHTTP: type('number').describe(
    'How many bytes were downloaded with HTTP since the last metric creation',
  ),
  downloadedBytesP2P: type('number').describe(
    'How many bytes were downloaded with P2P since the last metric creation',
  ),
  errors: type('number').describe('How many errors occured since the last metric creation'),
  'fps?': type('number').describe('Current player video fps'),
  playerMode: "'p2p-media-loader' | 'webtorrent'",
  'resolution?': type('number').describe('Current player video resolution'),
  resolutionChanges: type('number').describe(
    'How many resolution changes occured since the last metric creation',
  ),
  uploadedBytesP2P: type('number').describe(
    'How many bytes were uploaded with P2P since the last metric creation',
  ),
  videoId: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
})

export type PlaybackMetricCreateSchema = typeof PlaybackMetricCreateSchema.infer

export const VideoCategorySetSchema = type('number.integer').describe(
  'category id of the video (see [/videos/categories](#operation/getCategories))',
)

export type VideoCategorySetSchema = typeof VideoCategorySetSchema.infer

export const VideoConstantNumberCategorySchema = type({
  'id?': VideoCategorySetSchema,
  'label?': 'string',
})

export type VideoConstantNumberCategorySchema = typeof VideoConstantNumberCategorySchema.infer

export const VideoChannelSummarySchema = type({
  'avatars?': type(ActorImageSchema).array(),
  'displayName?': 'string',
  'host?': type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ),
  'id?': IdSchema,
  'name?': 'string',
  'url?': 'string.url',
})

export type VideoChannelSummarySchema = typeof VideoChannelSummarySchema.infer

export const VideoLanguageSetSchema = type('string').describe(
  'language id of the video (see [/videos/languages](#operation/getLanguages))',
)

export type VideoLanguageSetSchema = typeof VideoLanguageSetSchema.infer

export const VideoConstantStringLanguageSchema = type({
  'id?': VideoLanguageSetSchema,
  'label?': 'string',
})

export type VideoConstantStringLanguageSchema = typeof VideoConstantStringLanguageSchema.infer

export const VideoLicenceSetSchema = type('number.integer').describe(
  'licence id of the video (see [/videos/licences](#operation/getLicences))',
)

export type VideoLicenceSetSchema = typeof VideoLicenceSetSchema.infer

export const VideoConstantNumberLicenceSchema = type({
  'id?': VideoLicenceSetSchema,
  'label?': 'string',
})

export type VideoConstantNumberLicenceSchema = typeof VideoConstantNumberLicenceSchema.infer

export const VideoPrivacySetSchema = type('1 | 2 | 3 | 4').describe(
  'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
)

export type VideoPrivacySetSchema = typeof VideoPrivacySetSchema.infer

export const VideoPrivacyConstantSchema = type({ 'id?': VideoPrivacySetSchema, 'label?': 'string' })

export type VideoPrivacyConstantSchema = typeof VideoPrivacyConstantSchema.infer

export const VideoScheduledUpdateSchema = type({
  'privacy?': VideoPrivacySetSchema,
  updateAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('When to update the video'),
})

export type VideoScheduledUpdateSchema = typeof VideoScheduledUpdateSchema.infer

export const VideoStateConstantSchema = type({
  'id?': type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9').describe(
    'The video state:\n- `1`: Published\n- `2`: To transcode\n- `3`: To import\n- `4`: Waiting for live stream\n- `5`: Live ended\n- `6`: To move to an external storage (object storage...)\n- `7`: Transcoding failed\n- `8`: Moving to an external storage failed\n- `9`: To edit using studio edition feature\n',
  ),
  'label?': 'string',
})

export type VideoStateConstantSchema = typeof VideoStateConstantSchema.infer

export const VideoSchema = type({
  'account?': AccountSummarySchema,
  'blacklisted?': 'boolean | null',
  'blacklistedReason?': 'string | null',
  'category?': VideoConstantNumberCategorySchema.describe(
    'category in which the video is classified',
  ),
  'channel?': VideoChannelSummarySchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('time at which the video object was first drafted'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe(
      'truncated description of the video, written in Markdown.\nResolve `descriptionPath` to get the full description of maximum `10000` characters.\n',
    ),
  'dislikes?': 'number.integer',
  'duration?': type('number.integer').describe('duration of the video in seconds'),
  'embedPath?': 'string',
  'id?': IdSchema.describe('object id for the video'),
  'isLive?': 'boolean',
  'isLocal?': 'boolean',
  'language?': VideoConstantStringLanguageSchema.describe('main language used in the video'),
  'licence?': VideoConstantNumberLicenceSchema.describe(
    'licence under which the video is distributed',
  ),
  'likes?': 'number.integer',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('title of the video'),
  'nsfw?': 'boolean',
  'originallyPublishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'used to represent a date of first publication, prior to the practical publication date of `publishedAt`',
  ),
  'previewPath?': 'string',
  'privacy?': VideoPrivacyConstantSchema.describe('privacy policy used to distribute the video'),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'time at which the video was marked as ready for playback (with restrictions depending on `privacy`). Usually set after a `state` evolution.',
  ),
  'scheduledUpdate?': type(VideoScheduledUpdateSchema).or('null'),
  'shortUUID?': ShortUUIDSchema,
  'state?': VideoStateConstantSchema.describe(
    'represents the internal state of the video processing within the PeerTube instance',
  ),
  'thumbnailPath?': 'string',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("last time the video's metadata was modified"),
  'userHistory?': type(type({ 'currentTime?': 'number.integer' })).or('null'),
  'uuid?': UUIDv4Schema.describe(
    'universal identifier for the video, that can be used across instances',
  ),
  'views?': 'number.integer',
  'waitTranscoding?': 'boolean | null',
})

export type VideoSchema = typeof VideoSchema.infer

export const PlaylistElementSchema = type({
  'position?': 'number.integer',
  'startTimestamp?': 'number.integer',
  'stopTimestamp?': 'number.integer',
  'video?': type(VideoSchema).or('null'),
})

export type PlaylistElementSchema = typeof PlaylistElementSchema.infer

export const PluginSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'enabled?': 'boolean',
  'homepage?': 'string.url',
  'latestVersion?': 'string',
  'name?': 'string',
  'peertubeEngine?': 'string',
  'settings?': 'unknown',
  'type?': type('1 | 2').describe('- `1`: PLUGIN\n- `2`: THEME\n'),
  'uninstalled?': 'boolean',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'version?': 'string',
})

export type PluginSchema = typeof PluginSchema.infer

export const PluginResponseSchema = type({
  'data?': type(type(PluginSchema).array()).and(type('unknown[] <= 100')),
  'total?': 'number.integer',
})

export type PluginResponseSchema = typeof PluginResponseSchema.infer

export const PredefinedAbuseReasonsSchema = type(
  type(
    "'violentOrAbusive' | 'hatefulOrAbusive' | 'spamOrMisleading' | 'privacy' | 'rights' | 'serverRules' | 'thumbnails' | 'captions'",
  ).array(),
)
  .and(type('unknown[] <= 8'))
  .describe('Reason categories that help triage reports')

export type PredefinedAbuseReasonsSchema = typeof PredefinedAbuseReasonsSchema.infer

export const RegisterUserSchema = type({
  'channel?': type({ 'displayName?': 'string', 'name?': UsernameChannelSchema }).describe(
    'channel base information used to create the first channel of the user',
  ),
  'displayName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('editable name of the user, displayed in its representations'),
  email: type('string.email').describe(
    'email of the user, used for login or service communications',
  ),
  password: PasswordSchema,
  username: UsernameSchema.describe(
    'immutable name of the user, used to find or mention its actor',
  ),
})

export type RegisterUserSchema = typeof RegisterUserSchema.infer

export const RequestTwoFactorResponseSchema = type({
  'otpRequest?': type({
    'requestToken?': type('string').describe('The token to send to confirm this request'),
    'secret?': type('string').describe('The OTP secret'),
    'uri?': type('string').describe('The OTP URI'),
  }),
})

export type RequestTwoFactorResponseSchema = typeof RequestTwoFactorResponseSchema.infer

export const SendClientLogSchema = type({
  level: "'error' | 'warn'",
  message: 'string',
  'meta?': type('string').describe('Additional information regarding this log'),
  'stackTrace?': type('string').describe('Stack trace of the error if there is one'),
  url: type('string').describe('URL of the current user page'),
  'userAgent?': type('string').describe('User agent of the web browser that sends the message'),
})

export type SendClientLogSchema = typeof SendClientLogSchema.infer

export const VideoResolutionSetSchema = type('number.integer').describe(
  'Video resolution (`0`, `240`, `360`, `720`, `1080`, `1440` or `2160`)\n\n`0` is used as a special value for stillimage videos dedicated to audio, a.k.a. audio-only videos.\n',
)

export type VideoResolutionSetSchema = typeof VideoResolutionSetSchema.infer

export const ServerConfigSchema = type({
  'autoBlacklist?': type({ 'videos?': type({ 'ofUsers?': type({ 'enabled?': 'boolean' }) }) }),
  'avatar?': type({
    'extensions?': 'string[]',
    'file?': type({ 'size?': type({ 'max?': 'number.integer' }) }),
  }),
  'contactForm?': type({ 'enabled?': 'boolean' }),
  'email?': type({ 'enabled?': 'boolean' }),
  'followings?': type({
    'instance?': type({ 'autoFollowIndex?': type({ 'indexUrl?': 'string.url' }) }),
  }),
  'homepage?': type({ 'enabled?': 'boolean' }),
  'import?': type({
    'videoChannelSynchronization?': type({ 'enabled?': 'boolean' }),
    'videos?': type({
      'http?': type({ 'enabled?': 'boolean' }),
      'torrent?': type({ 'enabled?': 'boolean' }),
    }),
  }),
  'instance?': type({
    'customizations?': type({ 'css?': 'string', 'javascript?': 'string' }),
    'defaultClientRoute?': 'string',
    'defaultNSFWPolicy?': 'string',
    'isNSFW?': 'boolean',
    'name?': 'string',
    'shortDescription?': 'string',
  }),
  'plugin?': type({ 'registered?': 'string[]' }),
  'search?': type({ 'remoteUri?': type({ 'anonymous?': 'boolean', 'users?': 'boolean' }) }),
  'serverCommit?': 'string',
  'serverVersion?': 'string',
  'signup?': type({
    'allowed?': 'boolean',
    'allowedForCurrentIP?': 'boolean',
    'requiresEmailVerification?': 'boolean',
  }),
  'theme?': type({ 'registered?': 'string[]' }),
  'tracker?': type({ 'enabled?': 'boolean' }),
  'transcoding?': type({
    'enabledResolutions?': type(VideoResolutionSetSchema).array(),
    'hls?': type({ 'enabled?': 'boolean' }),
    'webtorrent?': type({ 'enabled?': 'boolean' }),
  }),
  'trending?': type({ 'videos?': type({ 'intervalDays?': 'number.integer' }) }),
  'user?': type({ 'videoQuota?': 'number.integer', 'videoQuotaDaily?': 'number.integer' }),
  'video?': type({
    'file?': type({ 'extensions?': 'string[]' }),
    'image?': type({ 'extensions?': 'string[]', 'size?': type({ 'max?': 'number.integer' }) }),
  }),
  'videoCaption?': type({
    'file?': type({ 'extensions?': 'string[]', 'size?': type({ 'max?': 'number.integer' }) }),
  }),
})

export type ServerConfigSchema = typeof ServerConfigSchema.infer

export const ServerConfigAboutSchema = type({
  'instance?': type({
    'description?': 'string',
    'name?': 'string',
    'shortDescription?': 'string',
    'terms?': 'string',
  }),
})

export type ServerConfigAboutSchema = typeof ServerConfigAboutSchema.infer

export const ServerConfigCustomSchema = type({
  'admin?': type({ 'email?': 'string.email' }),
  'autoBlacklist?': type({ 'videos?': type({ 'ofUsers?': type({ 'enabled?': 'boolean' }) }) }),
  'cache?': type({
    'captions?': type({ 'size?': 'number.integer' }),
    'previews?': type({ 'size?': 'number.integer' }),
  }),
  'contactForm?': type({ 'enabled?': 'boolean' }),
  'followers?': type({
    'instance?': type({ 'enabled?': 'boolean', 'manualApproval?': 'boolean' }),
  }),
  'import?': type({
    'video_channel_synchronization?': type({ 'enabled?': 'boolean' }),
    'videos?': type({
      'http?': type({ 'enabled?': 'boolean' }),
      'torrent?': type({ 'enabled?': 'boolean' }),
    }),
  }),
  'instance?': type({
    'customizations?': type({ 'css?': 'string', 'javascript?': 'string' }),
    'defaultClientRoute?': 'string',
    'defaultNSFWPolicy?': 'string',
    'description?': 'string',
    'isNSFW?': 'boolean',
    'name?': 'string',
    'shortDescription?': 'string',
    'terms?': 'string',
  }),
  'services?': type({ 'twitter?': type({ 'username?': 'string', 'whitelisted?': 'boolean' }) }),
  'signup?': type({
    'enabled?': 'boolean',
    'limit?': 'number.integer',
    'requiresEmailVerification?': 'boolean',
  }),
  'theme?': type({ 'default?': 'string' }),
  'transcoding?': type({
    'allowAdditionalExtensions?': type('boolean').describe(
      'Allow your users to upload .mkv, .mov, .avi, .wmv, .flv, .f4v, .3g2, .3gp, .mts, m2ts, .mxf, .nut videos',
    ),
    'allowAudioFiles?': type('boolean').describe(
      'If a user uploads an audio file, PeerTube will create a video by merging the preview file and the audio file',
    ),
    'concurrency?': type('number').describe('Amount of transcoding jobs to execute in parallel'),
    'enabled?': 'boolean',
    'hls?': type({ 'enabled?': 'boolean' }).describe('HLS-specific settings'),
    'profile?': type("'default'").describe(
      "New profiles can be added by plugins ; available in core PeerTube: 'default'.\n",
    ),
    'resolutions?': type({
      '0p?': 'boolean',
      '1080p?': 'boolean',
      '1440p?': 'boolean',
      '144p?': 'boolean',
      '2160p?': 'boolean',
      '240p?': 'boolean',
      '360p?': 'boolean',
      '480p?': 'boolean',
      '720p?': 'boolean',
    }).describe('Resolutions to transcode _new videos_ to'),
    'threads?': type('number.integer').describe(
      'Amount of threads used by ffmpeg for 1 transcoding job',
    ),
    'webtorrent?': type({ 'enabled?': 'boolean' }).describe('WebTorrent-specific settings'),
  }).describe('Settings pertaining to transcoding jobs'),
  'user?': type({ 'videoQuota?': 'number.integer', 'videoQuotaDaily?': 'number.integer' }).describe(
    'Settings that apply to new users, if registration is enabled',
  ),
})

export type ServerConfigCustomSchema = typeof ServerConfigCustomSchema.infer

export const ServerStatsSchema = type({
  'activityPubMessagesProcessedPerSecond?': 'number',
  'totalActivityPubMessagesErrors?': 'number',
  'totalActivityPubMessagesProcessed?': 'number',
  'totalActivityPubMessagesSuccesses?': 'number',
  'totalActivityPubMessagesWaiting?': 'number',
  'totalDailyActiveUsers?': 'number',
  'totalInstanceFollowers?': 'number',
  'totalInstanceFollowing?': 'number',
  'totalLocalDailyActiveVideoChannels?': 'number',
  'totalLocalMonthlyActiveVideoChannels?': 'number',
  'totalLocalPlaylists?': 'number',
  'totalLocalVideoChannels?': 'number',
  'totalLocalVideoComments?': type('number').describe('Total comments made by local users'),
  'totalLocalVideoFilesSize?': 'number',
  'totalLocalVideoViews?': type('number').describe('Total video views made on the instance'),
  'totalLocalVideos?': 'number',
  'totalLocalWeeklyActiveVideoChannels?': 'number',
  'totalMonthlyActiveUsers?': 'number',
  'totalUsers?': 'number',
  'totalVideoComments?': 'number',
  'totalVideos?': 'number',
  'totalWeeklyActiveUsers?': 'number',
  'videosRedundancy?': type(
    type({
      'strategy?': 'string',
      'totalSize?': 'number',
      'totalUsed?': 'number',
      'totalVideoFiles?': 'number',
      'totalVideos?': 'number',
    }),
  ).array(),
})

export type ServerStatsSchema = typeof ServerStatsSchema.infer

export const UpdateMeSchema = type({
  'autoPlayNextVideo?': type('boolean').describe(
    'new preference regarding playing following videos automatically',
  ),
  'autoPlayNextVideoPlaylist?': type('boolean').describe(
    'new preference regarding playing following playlist videos automatically',
  ),
  'autoPlayVideo?': type('boolean').describe(
    'new preference regarding playing videos automatically',
  ),
  'currentPassword?': PasswordSchema,
  'displayNSFW?': type("'true' | 'false' | 'both'").describe('new NSFW display policy'),
  'displayName?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('new name of the user in its representations'),
  'email?': type('unknown').describe('new email used for login and service communications'),
  'noAccountSetupWarningModal?': 'boolean',
  'noInstanceConfigWarningModal?': 'boolean',
  'noWelcomeModal?': 'boolean',
  'p2pEnabled?': type('boolean').describe('whether to enable P2P in the player or not'),
  'password?': PasswordSchema,
  'theme?': 'string',
  'videoLanguages?': type('string[]').describe('list of languages to filter videos down to'),
  'videosHistoryEnabled?': type('boolean').describe(
    'whether to keep track of watched history or not',
  ),
})

export type UpdateMeSchema = typeof UpdateMeSchema.infer

export const UpdateUserSchema = type({
  'adminFlags?': UserAdminFlagsSchema,
  'email?': type('unknown').describe('The updated email of the user'),
  'emailVerified?': type('boolean').describe('Set the email as verified'),
  'password?': PasswordSchema,
  'pluginAuth?': type('string | null').describe('The auth plugin to use to authenticate the user'),
  'role?': UserRoleSchema,
  'videoQuota?': type('number.integer').describe('The updated video quota of the user in bytes'),
  'videoQuotaDaily?': type('number.integer').describe(
    'The updated daily video quota of the user in bytes',
  ),
})

export type UpdateUserSchema = typeof UpdateUserSchema.infer

export const VideoChannelSchema = type(ActorSchema).and(
  type({
    'banners?': type(ActorImageSchema).array(),
    'description?': type('string')
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    'displayName?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
      .describe('editable name of the channel, displayed in its representations'),
    'isLocal?': 'boolean',
    'ownerAccount?': type(type({ 'id?': 'number.integer', 'uuid?': UUIDv4Schema })).or('null'),
    'support?': type('string')
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
      .describe(
        'text shown by default on all videos of this channel, to tell the audience how to support it',
      ),
    'updatedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
)

export type VideoChannelSchema = typeof VideoChannelSchema.infer

export const UserSchema = type({
  'account?': AccountSchema,
  'autoPlayNextVideo?': type('boolean').describe(
    'Automatically start playing the upcoming video after the currently playing video',
  ),
  'autoPlayNextVideoPlaylist?': type('boolean').describe(
    'Automatically start playing the video on the playlist after the currently playing video',
  ),
  'autoPlayVideo?': type('boolean').describe(
    'Automatically start playing the video on the watch page',
  ),
  'blocked?': 'boolean',
  'blockedReason?': 'string',
  'createdAt?': 'string',
  'email?': type('string.email').describe('The user email'),
  'emailVerified?': type('boolean').describe('Has the user confirmed their email address?'),
  'id?': IdSchema,
  'lastLoginDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'noAccountSetupWarningModal?': 'boolean',
  'noInstanceConfigWarningModal?': 'boolean',
  'noWelcomeModal?': 'boolean',
  'nsfwPolicy?': NSFWPolicySchema,
  'p2pEnabled?': type('boolean').describe('Enable P2P in the player'),
  'pluginAuth?': type('string').describe('Auth plugin to use to authenticate the user'),
  'role?': type({ 'id?': UserRoleSchema, 'label?': "'User' | 'Moderator' | 'Administrator'" }),
  'theme?': type('string').describe('Theme enabled by this user'),
  'username?': UsernameSchema,
  'videoChannels?': type(VideoChannelSchema).array(),
  'videoQuota?': type('number.integer').describe('The user video quota in bytes'),
  'videoQuotaDaily?': type('number.integer').describe('The user daily video quota in bytes'),
})

export type UserSchema = typeof UserSchema.infer

export const UserRegistrationSchema = type({
  'accountDisplayName?': 'string',
  'channelDisplayName?': 'string',
  'channelHandle?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email?': 'string.email',
  'emailVerified?': 'boolean',
  'id?': IdSchema,
  'moderationResponse?': 'string | null',
  'registrationReason?': 'string',
  'state?': type({
    'id?': type('1 | 2 | 3').describe(
      'The registration state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
    ),
    'label?': 'string',
  }),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': type(type({ 'id?': IdSchema }))
    .or('null')
    .describe(
      'If the registration has been accepted, this is a partial user object created by the registration',
    ),
  'username?': 'string',
})

export type UserRegistrationSchema = typeof UserRegistrationSchema.infer

export const UserRegistrationAcceptOrRejectSchema = type({
  moderationResponse: type('string').describe('Moderation response to send to the user'),
  'preventEmailDelivery?': type('boolean').describe(
    "Set it to true if you don't want PeerTube to send an email to the user",
  ),
})

export type UserRegistrationAcceptOrRejectSchema = typeof UserRegistrationAcceptOrRejectSchema.infer

export const UserRegistrationRequestSchema = type(RegisterUserSchema).and(
  type({
    registrationReason: type('string').describe('reason for the user to register on the instance'),
  }),
)

export type UserRegistrationRequestSchema = typeof UserRegistrationRequestSchema.infer

export const UserViewingVideoSchema = type({
  currentTime: type('number.integer').describe('timestamp within the video, in seconds'),
  'viewEvent?': type("'seek'").describe(
    'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
  ),
})

export type UserViewingVideoSchema = typeof UserViewingVideoSchema.infer

export const UserWithStatsSchema = type(UserSchema).and(
  type({
    'abusesAcceptedCount?': type('number.integer').describe(
      'Count of reports/abuses created by the user and accepted/acted upon by the moderation team',
    ),
    'abusesCount?': type('number.integer').describe(
      'Count of reports/abuses of which the user is a target',
    ),
    'abusesCreatedCount?': type('number.integer').describe(
      'Count of reports/abuses created by the user',
    ),
    'videoCommentsCount?': type('number.integer').describe('Count of comments published'),
    'videosCount?': type('number.integer').describe('Count of videos published'),
  }),
)

export type UserWithStatsSchema = typeof UserWithStatsSchema.infer

export const VideoBlacklistSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters')),
  'dislikes?': 'number.integer',
  'duration?': 'number.integer',
  'id?': IdSchema,
  'likes?': 'number.integer',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
  'nsfw?': 'boolean',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'uuid?': UUIDv4Schema,
  'videoId?': 'unknown',
  'views?': 'number.integer',
})

export type VideoBlacklistSchema = typeof VideoBlacklistSchema.infer

export const VideoCaptionSchema = type({
  'captionPath?': 'string',
  'language?': VideoConstantStringLanguageSchema,
})

export type VideoCaptionSchema = typeof VideoCaptionSchema.infer

export const VideoChannelEditSchema = type({
  'description?': type('unknown').describe('Channel description'),
  'displayName?': type('unknown').describe('Channel display name'),
  'support?': type('unknown').describe('How to support/fund the channel'),
})

export type VideoChannelEditSchema = typeof VideoChannelEditSchema.infer

export const VideoChannelCreateSchema = type(VideoChannelEditSchema).and(
  type({ 'name?': UsernameChannelSchema.describe('username of the channel to create') }),
)

export type VideoChannelCreateSchema = typeof VideoChannelCreateSchema.infer

export const VideoChannelListSchema = type({
  'data?': type(type(VideoChannelSchema).and(ActorSchema)).array(),
  'total?': 'number.integer',
})

export type VideoChannelListSchema = typeof VideoChannelListSchema.infer

export const VideoChannelSyncSchema = type({
  'channel?': VideoChannelSchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'externalChannelUrl?': 'string',
  'id?': IdSchema,
  'lastSyncAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'state?': type({ 'id?': 'number.integer', 'label?': 'string' }),
})

export type VideoChannelSyncSchema = typeof VideoChannelSyncSchema.infer

export const VideoChannelSyncCreateSchema = type({
  'externalChannelUrl?': 'string',
  'videoChannelId?': IdSchema,
})

export type VideoChannelSyncCreateSchema = typeof VideoChannelSyncCreateSchema.infer

export const VideoChannelSyncListSchema = type({
  'data?': type(VideoChannelSyncSchema).array(),
  'total?': 'number.integer',
})

export type VideoChannelSyncListSchema = typeof VideoChannelSyncListSchema.infer

export const VideoChannelUpdateSchema = type(VideoChannelEditSchema).and(
  type({
    'bulkVideosSupportUpdate?': type('boolean').describe(
      'Update the support field for all videos of this channel',
    ),
  }),
)

export type VideoChannelUpdateSchema = typeof VideoChannelUpdateSchema.infer

export const VideoCommentThreadTreeSchema = scope({
  VideoCommentSchema: VideoCommentSchema,
  VideoCommentThreadTreeSchema: {
    'children?': 'VideoCommentThreadTreeSchema[]',
    'comment?': 'VideoCommentSchema',
  },
}).export().VideoCommentThreadTreeSchema

export type VideoCommentThreadTreeSchema = typeof VideoCommentThreadTreeSchema.infer

export const VideoCommentsForXMLSchema = type(
  type({
    'content:encoded?': 'string',
    'dc:creator?': 'string',
    'guid?': 'string',
    'link?': 'string.url',
    'pubDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
).array()

export type VideoCommentsForXMLSchema = typeof VideoCommentsForXMLSchema.infer

export const VideoUploadRequestCommonSchema = type({
  'category?': VideoCategorySetSchema,
  channelId: type('number.integer >= 1').describe('Channel id that will contain this video'),
  'commentsEnabled?': type('boolean').describe('Enable or disable comments for this video'),
  'description?': type('string').describe('Video description'),
  'downloadEnabled?': type('boolean').describe('Enable or disable downloading for this video'),
  'language?': VideoLanguageSetSchema,
  'licence?': VideoLicenceSetSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('Video name'),
  'nsfw?': type('boolean').describe('Whether or not this video contains sensitive content'),
  'originallyPublishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the content was originally published'),
  'previewfile?': type('File').describe('Video preview file'),
  'privacy?': VideoPrivacySetSchema,
  'scheduleUpdate?': VideoScheduledUpdateSchema,
  'support?': type('string').describe('A text tell the audience how to support the video creator'),
  'tags?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 5'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Video tags (maximum 5 tags each between 2 and 30 characters)'),
  'thumbnailfile?': type('File').describe('Video thumbnail file'),
  'waitTranscoding?': type('boolean').describe(
    'Whether or not we wait transcoding before publish the video',
  ),
})

export type VideoUploadRequestCommonSchema = typeof VideoUploadRequestCommonSchema.infer

export const VideoCreateImportSchema = type(
  type(type(type({ targetUrl: 'unknown' })).or(type({ magnetUri: 'unknown' }))).or(
    type({ torrentfile: 'unknown' }),
  ),
).and(VideoUploadRequestCommonSchema)

export type VideoCreateImportSchema = typeof VideoCreateImportSchema.infer

export const VideoResolutionConstantSchema = type({
  'id?': VideoResolutionSetSchema,
  'label?': 'string',
}).describe('resolutions and their labels for the video')

export type VideoResolutionConstantSchema = typeof VideoResolutionConstantSchema.infer

export const VideoFileSchema = type({
  'fileDownloadUrl?': type('string.url').describe(
    'URL endpoint that transfers the video file as an attachment (so that the browser opens a download dialog)',
  ),
  'fileUrl?': type('string.url').describe('Direct URL of the video'),
  'fps?': type('number').describe('Frames per second of the video file'),
  'id?': IdSchema,
  'magnetUri?': type('string.url')
    .and(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)
    .describe('magnet URI allowing to resolve the video via BitTorrent without a metainfo file'),
  'metadataUrl?': type('string.url').describe(
    'URL dereferencing the output of ffprobe on the file',
  ),
  'resolution?': VideoResolutionConstantSchema,
  'size?': type('number.integer').describe('Video file size in bytes'),
  'torrentDownloadUrl?': type('string.url').describe(
    'URL endpoint that transfers the torrent file as an attachment (so that the browser opens a download dialog)',
  ),
  'torrentUrl?': type('string.url').describe('Direct URL of the torrent file'),
})

export type VideoFileSchema = typeof VideoFileSchema.infer

export const VideoStreamingPlaylistsHLSSchema = type({
  'files?': type(VideoFileSchema)
    .array()
    .describe(
      'Video files associated to this playlist.\n\nThe difference with the root `files` property is that these files are fragmented, so they can be used in this streaming playlist (HLS, etc.)\n',
    ),
  'playlistUrl?': 'string.url',
  'redundancies?': type(type({ 'baseUrl?': 'string.url' })).array(),
  'segmentsSha256Url?': 'string.url',
})

export type VideoStreamingPlaylistsHLSSchema = typeof VideoStreamingPlaylistsHLSSchema.infer

export const VideoStreamingPlaylistsSchema = type(
  type({ 'id?': IdSchema, 'type?': type('1').describe('Playlist type:\n- `1`: HLS\n') }),
).and(VideoStreamingPlaylistsHLSSchema)

export type VideoStreamingPlaylistsSchema = typeof VideoStreamingPlaylistsSchema.infer

export const VideoDetailsSchema = type(VideoSchema).and(
  type({
    'account?': AccountSchema,
    'channel?': VideoChannelSchema,
    'commentsEnabled?': 'boolean',
    'descriptionPath?': type('string').describe(
      'path at which to get the full description of maximum `10000` characters',
    ),
    'downloadEnabled?': 'boolean',
    'files?': type(VideoFileSchema)
      .array()
      .describe(
        'WebTorrent/raw video files. If WebTorrent is disabled on the server:\n\n- field will be empty\n- video files will be found in `streamingPlaylists[].files` field\n',
      ),
    'streamingPlaylists?': type(VideoStreamingPlaylistsSchema)
      .array()
      .describe(
        'HLS playlists/manifest files. If HLS is disabled on the server:\n\n- field will be empty\n- video files will be found in `files` field\n',
      ),
    'support?': type('string')
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
      .describe('A text tell the audience how to support the video creator'),
    'tags?': type(
      type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
      ).array(),
    ).and(type('1 <= unknown[] <= 5')),
    'trackerUrls?': 'string.url[]',
    'viewers?': type('number.integer').describe(
      'If the video is a live, you have the amount of current viewers',
    ),
  }),
)

export type VideoDetailsSchema = typeof VideoDetailsSchema.infer

export const VideoImportStateConstantSchema = type({
  'id?': type('1 | 2 | 3').describe(
    'The video import state (Pending = `1`, Success = `2`, Failed = `3`)',
  ),
  'label?': 'string',
})

export type VideoImportStateConstantSchema = typeof VideoImportStateConstantSchema.infer

export const VideoImportSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error?': 'string',
  'id?': IdSchema,
  'magnetUri?': type('string.url')
    .and(/\/magnet:\?xt=urn:[a-z0-9]+:[a-z0-9]{32}\/i/)
    .describe("magnet URI allowing to resolve the import's source video"),
  'state?': VideoImportStateConstantSchema,
  'targetUrl?': type('string.url').describe("remote URL where to find the import's source video"),
  'torrentName?': 'string',
  'torrentfile?': type('File').describe('Torrent file containing only the video file'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'video?': type(VideoSchema).or('null'),
})

export type VideoImportSchema = typeof VideoImportSchema.infer

export const VideoImportsListSchema = type({
  'data?': type(type(VideoImportSchema).array()).and(type('unknown[] <= 100')),
  'total?': 'number.integer',
})

export type VideoImportsListSchema = typeof VideoImportsListSchema.infer

export const VideoListResponseSchema = type({
  'data?': type(type(VideoSchema).array()).and(type('unknown[] <= 100')),
  'total?': 'number.integer',
})

export type VideoListResponseSchema = typeof VideoListResponseSchema.infer

export const VideoPlaylistPrivacySetSchema = type('1 | 2 | 3').describe(
  'Video playlist privacy policy (see [/video-playlists/privacies])',
)

export type VideoPlaylistPrivacySetSchema = typeof VideoPlaylistPrivacySetSchema.infer

export const VideoPlaylistPrivacyConstantSchema = type({
  'id?': VideoPlaylistPrivacySetSchema,
  'label?': 'string',
})

export type VideoPlaylistPrivacyConstantSchema = typeof VideoPlaylistPrivacyConstantSchema.infer

export const VideoPlaylistTypeSetSchema = type('1 | 2').describe(
  'The video playlist type (Regular = `1`, Watch Later = `2`)',
)

export type VideoPlaylistTypeSetSchema = typeof VideoPlaylistTypeSetSchema.infer

export const VideoPlaylistTypeConstantSchema = type({
  'id?': VideoPlaylistTypeSetSchema,
  'label?': 'string',
})

export type VideoPlaylistTypeConstantSchema = typeof VideoPlaylistTypeConstantSchema.infer

export const VideoPlaylistSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  'displayName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
  'id?': IdSchema,
  'isLocal?': 'boolean',
  'ownerAccount?': AccountSummarySchema,
  'privacy?': VideoPlaylistPrivacyConstantSchema,
  'shortUUID?': ShortUUIDSchema,
  'thumbnailPath?': 'string',
  'type?': VideoPlaylistTypeConstantSchema,
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'uuid?': UUIDv4Schema,
  'videoChannel?': VideoChannelSummarySchema,
  'videoLength?': 'number.integer >= 0',
})

export type VideoPlaylistSchema = typeof VideoPlaylistSchema.infer

export const VideoRatingSchema = type({
  rating: type("'like' | 'dislike' | 'none'").describe('Rating of the video'),
  video: VideoSchema,
})

export type VideoRatingSchema = typeof VideoRatingSchema.infer

export const VideoRedundancySchema = type({
  'id?': IdSchema,
  'name?': 'string',
  'redundancies?': type({
    'files?': type(FileRedundancyInformationSchema).array(),
    'streamingPlaylists?': type(FileRedundancyInformationSchema).array(),
  }),
  'url?': 'string.url',
  'uuid?': UUIDv4Schema,
})

export type VideoRedundancySchema = typeof VideoRedundancySchema.infer

export const VideoSourceSchema = type({ 'filename?': 'string' })

export type VideoSourceSchema = typeof VideoSourceSchema.infer

export const VideoStatsOverallSchema = type({
  'averageWatchTime?': 'number',
  'countries?': type(type({ 'isoCode?': 'string', 'viewers?': 'number' })).array(),
  'totalWatchTime?': 'number',
  'viewersPeak?': 'number',
  'viewersPeakDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type VideoStatsOverallSchema = typeof VideoStatsOverallSchema.infer

export const VideoStatsRetentionSchema = type({
  'data?': type(type({ 'retentionPercent?': 'number', 'second?': 'number' })).array(),
})

export type VideoStatsRetentionSchema = typeof VideoStatsRetentionSchema.infer

export const VideoStatsTimeserieSchema = type({
  'data?': type(type({ 'date?': 'string', 'value?': 'number' })).array(),
})

export type VideoStatsTimeserieSchema = typeof VideoStatsTimeserieSchema.infer

export const VideoStudioCreateTaskSchema = type(
  type(
    type(
      type(
        type({
          'name?': "'cut'",
          'options?': type({ 'end?': 'number.integer', 'start?': 'number.integer' }),
        }),
      ).or(type({ 'name?': "'add-intro'", 'options?': type({ 'file?': 'File' }) })),
    ).or(type({ 'name?': "'add-outro'", 'options?': type({ 'file?': 'File' }) })),
  ).or(type({ 'name?': "'add-watermark'", 'options?': type({ 'file?': 'File' }) })),
).array()

export type VideoStudioCreateTaskSchema = typeof VideoStudioCreateTaskSchema.infer

export const VideoTokenResponseSchema = type({
  'files?': type({
    'expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'token?': 'string',
  }),
})

export type VideoTokenResponseSchema = typeof VideoTokenResponseSchema.infer

export const VideoUploadRequestLegacySchema = type(VideoUploadRequestCommonSchema).and(
  type({ videofile: type('File').describe('Video file') }),
)

export type VideoUploadRequestLegacySchema = typeof VideoUploadRequestLegacySchema.infer

export const VideoUploadRequestResumableSchema = type(VideoUploadRequestCommonSchema).and(
  type({
    filename: type('string').describe('Video filename including extension'),
    'previewfile?': type('File').describe('Video preview file'),
    'thumbnailfile?': type('File').describe('Video thumbnail file'),
  }),
)

export type VideoUploadRequestResumableSchema = typeof VideoUploadRequestResumableSchema.infer

export const VideoUploadResponseSchema = type({
  'video?': type({ 'id?': 'unknown', 'shortUUID?': 'unknown', 'uuid?': 'unknown' }),
})

export type VideoUploadResponseSchema = typeof VideoUploadResponseSchema.infer

export const VideosForXMLSchema = type(
  type({
    'content:encoded?': type('string').describe('video description'),
    'dc:creator?': type('string').describe('publisher user name'),
    'description?': type('string').describe('video description'),
    'enclosure?': type({
      'length?': 'number.integer',
      'type?': "'application/x-bittorrent'",
      'url?': 'string.url',
    }).describe('main streamable file for the video'),
    'guid?': type('string').describe('video canonical URL'),
    'link?': type('string.url').describe('video watch page URL'),
    'media:category?': type('number.integer').describe('video category (MRSS)'),
    'media:community?': type({
      'media:statistics?': type({ 'views?': 'number.integer' }),
    }).describe('see [media:community](https://www.rssboard.org/media-rss#media-community) (MRSS)'),
    'media:description?': 'string',
    'media:embed?': type({
      'url?': type('string.url').describe(
        'video embed path, relative to the canonical URL domain (MRSS)',
      ),
    }),
    'media:group?': type(type(MRSSPeerLinkSchema).or(MRSSGroupContentSchema))
      .array()
      .describe(
        'list of streamable files for the video. see [media:peerLink](https://www.rssboard.org/media-rss#media-peerlink) and [media:content](https://www.rssboard.org/media-rss#media-content) or  (MRSS)',
      ),
    'media:player?': type({
      'url?': type('string.url').describe(
        'video watch path, relative to the canonical URL domain (MRSS)',
      ),
    }),
    'media:rating?': type("'nonadult' | 'adult'").describe(
      'see [media:rating](https://www.rssboard.org/media-rss#media-rating) (MRSS)',
    ),
    'media:thumbnail?': type({
      'height?': 'number.integer',
      'url?': 'string.url',
      'width?': 'number.integer',
    }),
    'media:title?': type('string').describe(
      'see [media:title](https://www.rssboard.org/media-rss#media-title) (MRSS). We only use `plain` titles.',
    ),
    'pubDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('video publication date'),
  }),
).array()

export type VideosForXMLSchema = typeof VideosForXMLSchema.infer
