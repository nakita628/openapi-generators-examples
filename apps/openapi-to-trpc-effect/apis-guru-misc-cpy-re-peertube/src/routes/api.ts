import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AbuseMessageSchema,
  AbuseSchema,
  AbuseStateSetSchema,
  AccountSchema,
  ActorImageSchema,
  AddUserResponseSchema,
  AddUserSchema,
  BlockStatusSchema,
  CommentThreadPostResponseSchema,
  CommentThreadResponseSchema,
  CustomHomepageSchema,
  FollowSchema,
  GetMeVideoRatingSchema,
  IdSchema,
  JobSchema,
  LiveVideoLatencyModeSchema,
  LiveVideoResponseSchema,
  LiveVideoSessionResponseSchema,
  NotificationListResponseSchema,
  NotificationSettingValueSchema,
  OAuthClientSchema,
  PasswordSchema,
  PlaybackMetricCreateSchema,
  PluginResponseSchema,
  PluginSchema,
  PredefinedAbuseReasonsSchema,
  RegisterUserSchema,
  RequestTwoFactorResponseSchema,
  SendClientLogSchema,
  ServerConfigAboutSchema,
  ServerConfigCustomSchema,
  ServerConfigSchema,
  ServerStatsSchema,
  ShortUUIDSchema,
  UUIDv4Schema,
  UpdateMeSchema,
  UserAdminFlagsSchema,
  UserRegistrationRequestSchema,
  UserRegistrationSchema,
  UserRoleSchema,
  UserSchema,
  UserWithStatsSchema,
  VideoBlacklistSchema,
  VideoCaptionSchema,
  VideoCategorySetSchema,
  VideoChannelCreateSchema,
  VideoChannelListSchema,
  VideoChannelSchema,
  VideoChannelSyncCreateSchema,
  VideoChannelSyncListSchema,
  VideoChannelSyncSchema,
  VideoChannelUpdateSchema,
  VideoCommentThreadTreeSchema,
  VideoDetailsSchema,
  VideoImportsListSchema,
  VideoLanguageSetSchema,
  VideoLicenceSetSchema,
  VideoListResponseSchema,
  VideoPlaylistSchema,
  VideoPlaylistTypeSetSchema,
  VideoPrivacySetSchema,
  VideoRatingSchema,
  VideoRedundancySchema,
  VideoSourceSchema,
  VideoStatsOverallSchema,
  VideoStatsRetentionSchema,
  VideoStatsTimeserieSchema,
  VideoTokenResponseSchema,
  VideoUploadRequestResumableSchema,
  VideoUploadResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Abuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          predefinedReason: Schema.optionalKey(PredefinedAbuseReasonsSchema),
          search: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(AbuseStateSetSchema),
          searchReporter: Schema.optionalKey(Schema.String),
          searchReportee: Schema.optionalKey(Schema.String),
          searchVideo: Schema.optionalKey(Schema.String),
          searchVideoChannel: Schema.optionalKey(Schema.String),
          videoIs: Schema.optionalKey(Schema.Literals(['deleted', 'blacklisted'])),
          filter: Schema.optionalKey(Schema.Literals(['video', 'comment', 'account'])),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-id', '-createdAt', '-state'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(AbuseSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Abuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Account id to report',
                }),
              ),
            }),
          ),
          comment: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(IdSchema.annotate({ description: 'Comment id to report' })),
            }),
          ),
          predefinedReasons: Schema.optionalKey(PredefinedAbuseReasonsSchema),
          reason: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 3000, {
              expected: 'a string of at most 3000 characters',
            }),
          ).annotate({ description: 'Reason why the user reports this video' }),
          video: Schema.optionalKey(
            Schema.Struct({
              endAt: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'Timestamp in the video that marks the ending of the report',
                }),
              ),
              id: Schema.optionalKey(
                Schema.Unknown.annotate({ description: 'Video id to report' }),
              ),
              startAt: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'Timestamp in the video that marks the beginning of the report',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          abuse: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(IdSchema) })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AbusesAbuseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          abuseId: IdSchema,
          moderationComment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 3000, {
                expected: 'a string of at most 3000 characters',
              }),
            ).annotate({
              description: 'Update the report comment visible only to the moderation team',
            }),
          ),
          state: Schema.optionalKey(AbuseStateSetSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbusesAbuseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ abuseId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbusesAbuseIdMessages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ abuseId: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(AbuseMessageSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbusesAbuseIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          abuseId: IdSchema,
          message: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 3000, {
              expected: 'a string of at most 3000 characters',
            }),
          ).annotate({ description: 'Message to send' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbusesAbuseIdMessagesAbuseMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ abuseId: IdSchema, abuseMessageId: IdSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Accounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literal('createdAt')),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(FollowSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          rating: Schema.optionalKey(Schema.Literals(['like', 'dislike'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoRatingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannelSyncs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelSyncListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          withStats: Schema.optionalKey(Schema.Boolean),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoPlaylists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          search: Schema.optionalKey(Schema.String),
          playlistType: Schema.optionalKey(VideoPlaylistTypeSetSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          categoryOneOf: Schema.optionalKey(
            Schema.Union([VideoCategorySetSchema, Schema.Array(VideoCategorySetSchema)]),
          ),
          isLive: Schema.optionalKey(Schema.Boolean),
          tagsOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String).check(Schema.isMaxLength(5))]),
          ),
          tagsAllOf: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          licenceOneOf: Schema.optionalKey(
            Schema.Union([VideoLicenceSetSchema, Schema.Array(VideoLicenceSetSchema)]),
          ),
          languageOneOf: Schema.optionalKey(
            Schema.Union([VideoLanguageSetSchema, Schema.Array(VideoLanguageSetSchema)]),
          ),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8])),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebtorrentFiles: Schema.optionalKey(Schema.Boolean),
          skipCount: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(
            Schema.Literals([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-trending',
              '-hot',
              '-best',
            ]).annotate({
              description:
                'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlocklistStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accounts: Schema.optionalKey(Schema.Array(Schema.String)),
          hosts: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlockStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Config: t.procedure.output(Schema.toStandardSchemaV1(ServerConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigAbout: t.procedure
    .output(Schema.toStandardSchemaV1(ServerConfigAboutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigCustom: t.procedure
    .output(Schema.toStandardSchemaV1(ServerConfigCustomSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigCustom: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ConfigCustom: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CustomPagesHomepageInstance: t.procedure
    .output(Schema.toStandardSchemaV1(CustomHomepageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomPagesHomepageInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'content of the homepage, that will be injected in the client',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsPause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1JobsResume: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1JobsState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.Literals(['', 'active', 'completed', 'failed', 'waiting', 'delayed']),
          jobType: Schema.optionalKey(
            Schema.Literals([
              'activitypub-follow',
              'activitypub-http-broadcast',
              'activitypub-http-fetcher',
              'activitypub-http-unicast',
              'email',
              'video-transcoding',
              'video-file-import',
              'video-import',
              'videos-views-stats',
              'activitypub-refresher',
              'video-redundancy',
              'video-live-ending',
              'video-channel-import',
            ]),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(JobSchema).check(Schema.isMaxLength(100))),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetricsPlayback: t.procedure
    .input(Schema.toStandardSchemaV1(PlaybackMetricCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OauthClientsLocal: t.procedure
    .output(Schema.toStandardSchemaV1(OAuthClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Plugins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pluginType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          uninstalled: Schema.optionalKey(Schema.Boolean),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PluginResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          pluginType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          currentPeerTubeEngine: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PluginResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsInstall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              npmName: Schema.String.annotate({
                jsonSchemaExamples: ['peertube-plugin-auth-ldap'],
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['npmName'].includes(key)),
            ),
          ),
          Schema.StructWithRest(Schema.Struct({ path: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['path'].includes(key))),
          ),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsUninstall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          npmName: Schema.String.annotate({
            description: 'name of the plugin/theme in its package.json',
            jsonSchemaExamples: ['peertube-plugin-auth-ldap'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              npmName: Schema.String.annotate({
                jsonSchemaExamples: ['peertube-plugin-auth-ldap'],
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['npmName'].includes(key)),
            ),
          ),
          Schema.StructWithRest(Schema.Struct({ path: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['path'].includes(key))),
          ),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PluginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmNamePublicSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmNameRegisteredSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PluginsNpmNameSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
          settings: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideoChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String,
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          searchTarget: Schema.optionalKey(Schema.Literals(['local', 'search-index'])),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideoPlaylists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String,
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          searchTarget: Schema.optionalKey(Schema.Literals(['local', 'search-index'])),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String,
          categoryOneOf: Schema.optionalKey(
            Schema.Union([VideoCategorySetSchema, Schema.Array(VideoCategorySetSchema)]),
          ),
          isLive: Schema.optionalKey(Schema.Boolean),
          tagsOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String).check(Schema.isMaxLength(5))]),
          ),
          tagsAllOf: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          licenceOneOf: Schema.optionalKey(
            Schema.Union([VideoLicenceSetSchema, Schema.Array(VideoLicenceSetSchema)]),
          ),
          languageOneOf: Schema.optionalKey(
            Schema.Union([VideoLanguageSetSchema, Schema.Array(VideoLanguageSetSchema)]),
          ),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8])),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          uuids: Schema.optionalKey(Schema.Unknown),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebtorrentFiles: Schema.optionalKey(Schema.Boolean),
          skipCount: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          searchTarget: Schema.optionalKey(Schema.Literals(['local', 'search-index'])),
          sort: Schema.optionalKey(
            Schema.Literals([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-match',
            ]),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          originallyPublishedStartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          originallyPublishedEndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          durationMin: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          durationMax: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerAuditLogs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.annotate({
            description: 'account to block, in the form `username@domain`',
            jsonSchemaExamples: ['chocobozzz@example.org'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistAccountsAccountName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ).annotate({ description: 'server domain to block' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistServersHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Literals(['pending', 'accepted'])),
          actorType: Schema.optionalKey(
            Schema.Literals(['Person', 'Application', 'Group', 'Service', 'Organization']),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(FollowSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowersNameWithHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nameWithHost: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersNameWithHostAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nameWithHost: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersNameWithHostReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nameWithHost: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Literals(['pending', 'accepted'])),
          actorType: Schema.optionalKey(
            Schema.Literals(['Person', 'Application', 'Group', 'Service', 'Organization']),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(FollowSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          handles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          hosts: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowingHostOrHandle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hostOrHandle: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerLogs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerLogsClient: t.procedure
    .input(Schema.toStandardSchemaV1(SendClientLogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerRedundancyVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.Literals(['my-videos', 'remote-videos']),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literal('name')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoRedundancySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerRedundancyVideos: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.Unknown })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerRedundancyVideosRedundancyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ redundancyId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ServerRedundancyHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          redundancyAllowed: Schema.Boolean.annotate({
            description: "allow mirroring of the host's local videos",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerStats: t.procedure
    .output(Schema.toStandardSchemaV1(ServerStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          blocked: Schema.optionalKey(Schema.Boolean),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-id', '-username', '-createdAt'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(Schema.toStandardSchemaV1(AddUserSchema))
    .output(Schema.toStandardSchemaV1(AddUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersAskSendVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String.annotate({ description: 'User email' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersMe: t.procedure.input(Schema.toStandardSchemaV1(UpdateMeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersMeAbuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          state: Schema.optionalKey(AbuseStateSetSchema),
          sort: Schema.optionalKey(Schema.Literals(['-id', '-createdAt', '-state'])),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(AbuseSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersMeAvatarPick: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeHistoryVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeHistoryVideosRemove: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1UsersMeHistoryVideosVideoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.Unknown })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersMeNotificationSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          abuseAsModerator: Schema.optionalKey(NotificationSettingValueSchema),
          autoInstanceFollowing: Schema.optionalKey(NotificationSettingValueSchema),
          blacklistOnMyVideo: Schema.optionalKey(NotificationSettingValueSchema),
          commentMention: Schema.optionalKey(NotificationSettingValueSchema),
          myVideoImportFinished: Schema.optionalKey(NotificationSettingValueSchema),
          myVideoPublished: Schema.optionalKey(NotificationSettingValueSchema),
          newCommentOnMyVideo: Schema.optionalKey(NotificationSettingValueSchema),
          newFollow: Schema.optionalKey(NotificationSettingValueSchema),
          newInstanceFollower: Schema.optionalKey(NotificationSettingValueSchema),
          newUserRegistration: Schema.optionalKey(NotificationSettingValueSchema),
          newVideoFromSubscription: Schema.optionalKey(NotificationSettingValueSchema),
          videoAutoBlacklistAsModerator: Schema.optionalKey(NotificationSettingValueSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unread: Schema.optionalKey(Schema.Boolean),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNotificationsRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'ids of the notifications to mark as read',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNotificationsReadAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersMeSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uri: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'uri of the video channels to subscribe to',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsExist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uris: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryOneOf: Schema.optionalKey(
            Schema.Union([VideoCategorySetSchema, Schema.Array(VideoCategorySetSchema)]),
          ),
          isLive: Schema.optionalKey(Schema.Boolean),
          tagsOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String).check(Schema.isMaxLength(5))]),
          ),
          tagsAllOf: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          licenceOneOf: Schema.optionalKey(
            Schema.Union([VideoLicenceSetSchema, Schema.Array(VideoLicenceSetSchema)]),
          ),
          languageOneOf: Schema.optionalKey(
            Schema.Union([VideoLanguageSetSchema, Schema.Array(VideoLanguageSetSchema)]),
          ),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8])),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebtorrentFiles: Schema.optionalKey(Schema.Boolean),
          skipCount: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(
            Schema.Literals([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-trending',
              '-hot',
              '-best',
            ]).annotate({
              description:
                'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsSubscriptionHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeSubscriptionsSubscriptionHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideoPlaylistsVideosExist: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoIds: Schema.Array(Schema.Unknown) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoId: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                playlistElementId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                playlistId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                startTimestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                stopTimestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideoQuotaUsed: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoQuotaUsed: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The user video quota used so far in bytes',
              jsonSchemaExamples: [16810141515],
            }),
          ),
          videoQuotaUsedDaily: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The user video quota used today in bytes',
              jsonSchemaExamples: [1681014151],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosImports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          targetUrl: Schema.optionalKey(Schema.String),
          videoChannelSyncId: Schema.optionalKey(Schema.Number),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoImportsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosVideoIdRating: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.Unknown })))
    .output(Schema.toStandardSchemaV1(GetMeVideoRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegister: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersRegistrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt', 'state', '-state'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(UserRegistrationSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsAskSendVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String.annotate({ description: 'Registration email' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRequest: t.procedure
    .input(Schema.toStandardSchemaV1(UserRegistrationRequestSchema))
    .output(Schema.toStandardSchemaV1(UserRegistrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersRegistrationsRegistrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registrationId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrationId: IdSchema,
          moderationResponse: Schema.String.annotate({
            description: 'Moderation response to send to the user',
          }),
          preventEmailDelivery: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Set it to true if you don't want PeerTube to send an email to the user",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrationId: IdSchema,
          moderationResponse: Schema.String.annotate({
            description: 'Moderation response to send to the user',
          }),
          preventEmailDelivery: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Set it to true if you don't want PeerTube to send an email to the user",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrationId: IdSchema,
          verificationString: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRevokeToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersToken: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'valid for 1 day',
              jsonSchemaExamples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'],
            }),
          ),
          expires_in: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [14399],
            }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'valid for 2 weeks',
              jsonSchemaExamples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'],
            }),
          ),
          refresh_token_expires_in: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [1209600],
            }),
          ),
          token_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bearer'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: IdSchema, withStats: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([UserSchema, UserWithStatsSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          adminFlags: Schema.optionalKey(UserAdminFlagsSchema),
          email: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The updated email of the user' }),
          ),
          emailVerified: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Set the email as verified' }),
          ),
          password: Schema.optionalKey(PasswordSchema),
          pluginAuth: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The auth plugin to use to authenticate the user',
              jsonSchemaExamples: ['peertube-plugin-auth-saml2'],
            }),
          ),
          role: Schema.optionalKey(UserRoleSchema),
          videoQuota: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The updated video quota of the user in bytes',
            }),
          ),
          videoQuotaDaily: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The updated daily video quota of the user in bytes',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorConfirmRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          otpToken: Schema.String.annotate({ description: 'OTP token generated by the app' }),
          requestToken: Schema.String.annotate({
            description: 'Token to identify the two factor request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          currentPassword: Schema.optionalKey(
            Schema.String.annotate({ description: 'Password of the currently authenticated user' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          currentPassword: Schema.optionalKey(
            Schema.String.annotate({ description: 'Password of the currently authenticated user' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RequestTwoFactorResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          isPendingEmail: Schema.optionalKey(Schema.Boolean),
          verificationString: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelSyncs: t.procedure
    .input(Schema.toStandardSchemaV1(VideoChannelSyncCreateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ videoChannelSync: Schema.optionalKey(VideoChannelSyncSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelSyncsChannelSyncId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channelSyncId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelSyncsChannelSyncIdSync: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channelSyncId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannels: t.procedure
    .input(Schema.toStandardSchemaV1(VideoChannelCreateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoChannel: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(IdSchema) })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          body: VideoChannelUpdateSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleAvatar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleAvatarPick: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleBanner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleBannerPick: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ banners: Schema.optionalKey(Schema.Array(ActorImageSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literal('createdAt')),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(FollowSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleImportVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          externalChannelUrl: Schema.String.annotate({
            jsonSchemaExamples: ['https://youtube.com/c/UC_myfancychannel'],
          }),
          videoChannelSyncId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideoPlaylists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          playlistType: Schema.optionalKey(VideoPlaylistTypeSetSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          categoryOneOf: Schema.optionalKey(
            Schema.Union([VideoCategorySetSchema, Schema.Array(VideoCategorySetSchema)]),
          ),
          isLive: Schema.optionalKey(Schema.Boolean),
          tagsOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String).check(Schema.isMaxLength(5))]),
          ),
          tagsAllOf: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          licenceOneOf: Schema.optionalKey(
            Schema.Union([VideoLicenceSetSchema, Schema.Array(VideoLicenceSetSchema)]),
          ),
          languageOneOf: Schema.optionalKey(
            Schema.Union([VideoLanguageSetSchema, Schema.Array(VideoLanguageSetSchema)]),
          ),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8])),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebtorrentFiles: Schema.optionalKey(Schema.Boolean),
          skipCount: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(
            Schema.Literals([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-trending',
              '-hot',
              '-best',
            ]).annotate({
              description:
                'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          playlistType: Schema.optionalKey(VideoPlaylistTypeSetSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylists: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoPlaylist: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(IdSchema),
              shortUUID: Schema.optionalKey(Schema.Unknown),
              uuid: Schema.optionalKey(UUIDv4Schema),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPrivacies: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ playlistId: IdSchema })))
    .output(Schema.toStandardSchemaV1(VideoPlaylistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ playlistId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ playlistId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlistId: IdSchema,
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlistId: IdSchema,
          startTimestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Start the video at this specific timestamp',
            }),
          ),
          stopTimestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Stop the video at this specific timestamp',
            }),
          ),
          videoId: Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
            description: 'Video to add in the playlist',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoPlaylistElement: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideosReorder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlistId: IdSchema,
          insertAfterPosition: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description:
              'New position for the block to reorder, to add the block before the first element',
          }),
          reorderLength: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'How many element from `startPosition` to reorder',
            }),
          ),
          startPosition: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({ description: 'Start position of the element to reorder' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlistId: IdSchema,
          playlistElementId: IdSchema,
          startTimestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Start the video at this specific timestamp',
            }),
          ),
          stopTimestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Stop the video at this specific timestamp',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ playlistId: IdSchema, playlistElementId: IdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Videos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryOneOf: Schema.optionalKey(
            Schema.Union([VideoCategorySetSchema, Schema.Array(VideoCategorySetSchema)]),
          ),
          isLive: Schema.optionalKey(Schema.Boolean),
          tagsOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String).check(Schema.isMaxLength(5))]),
          ),
          tagsAllOf: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          licenceOneOf: Schema.optionalKey(
            Schema.Union([VideoLicenceSetSchema, Schema.Array(VideoLicenceSetSchema)]),
          ),
          languageOneOf: Schema.optionalKey(
            Schema.Union([VideoLanguageSetSchema, Schema.Array(VideoLanguageSetSchema)]),
          ),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8])),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebtorrentFiles: Schema.optionalKey(Schema.Boolean),
          skipCount: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(
            Schema.Literals([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-trending',
              '-hot',
              '-best',
            ]).annotate({
              description:
                'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosBlacklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals([1, 2])),
          search: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(
            Schema.Literals([
              '-id',
              'name',
              '-duration',
              '-views',
              '-likes',
              '-dislikes',
              '-uuid',
              '-createdAt',
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(VideoBlacklistSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosCategories: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosImports: t.procedure
    .output(Schema.toStandardSchemaV1(VideoUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosImportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosImportsIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLanguages: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLicences: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosLive: t.procedure
    .output(Schema.toStandardSchemaV1(VideoUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLiveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveVideoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosLiveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          latencyMode: Schema.optionalKey(
            LiveVideoLatencyModeSchema.annotate({
              description: 'User can select live latency mode if enabled by the instance',
            }),
          ),
          permanentLive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'User can stream multiple times in a permanent live',
            }),
          ),
          saveReplay: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLiveIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(LiveVideoSessionResponseSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosOwnership: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosOwnershipIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdRefuse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosPrivacies: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosUpload: t.procedure
    .output(Schema.toStandardSchemaV1(VideoUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosUploadResumable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(VideoUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosUploadResumable: t.procedure
    .input(Schema.toStandardSchemaV1(VideoUploadRequestResumableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosUploadResumable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdBlacklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdBlacklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCaptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(VideoCaptionSchema)),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdCaptionsCaptionLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          captionLanguage: VideoLanguageSetSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdCaptionsCaptionLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          captionLanguage: VideoLanguageSetSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-createdAt', '-totalReplies'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentThreadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          text: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentThreadPostResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentThreadsThreadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          threadId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoCommentThreadTreeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          commentId: IdSchema,
          text: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentThreadPostResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          commentId: IdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdDescription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 10000, {
              expected: 'a string of at most 10000 characters',
            }),
          ),
        ).annotate({
          jsonSchemaExamples: [
            '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdGiveOwnership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdHls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdLiveSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveVideoSessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdRate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          rating: Schema.Literals(['like', 'dislike']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsOverall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoStatsOverallSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsRetention: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoStatsRetentionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsTimeseriesMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          metric: Schema.Literals(['viewers', 'aggregateWatchTime']),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoStatsTimeserieSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdStudioEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdTranscoding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          transcodingType: Schema.Literals(['hls', 'webtorrent']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdViews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          currentTime: Schema.Number.check(Schema.isInt()).annotate({
            description: 'timestamp within the video, in seconds',
            jsonSchemaExamples: [5],
          }),
          viewEvent: Schema.optionalKey(
            Schema.Literal('seek').annotate({
              description:
                'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdWatching: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          currentTime: Schema.Number.check(Schema.isInt()).annotate({
            description: 'timestamp within the video, in seconds',
            jsonSchemaExamples: [5],
          }),
          viewEvent: Schema.optionalKey(
            Schema.Literal('seek').annotate({
              description:
                'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdWebtorrent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
