import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  MediaInfoSchema,
  MediaRequestSchema,
  NotificationAgentTypesSchema,
  PageInfoSchema,
  UserSchema,
  UserSettingsNotificationsSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [20] }),
          ),
          skip: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0] }),
          ),
          sort: Schema.Literals(['created', 'updated', 'requests', 'displayname']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageInfo: Schema.optionalKey(PageInfoSchema),
          results: Schema.optionalKey(Schema.Array(UserSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          permissions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['hey@itsme.com'] }),
          ),
          username: Schema.optionalKey(Schema.String),
          permissions: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserImportFromPlex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ plexIds: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserRegisterPushSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.String,
          auth: Schema.String,
          p256dh: Schema.String,
          userAgent: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPushSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.optionalKey(Schema.String),
          p256dh: Schema.optionalKey(Schema.String),
          auth: Schema.optionalKey(Schema.String),
          userAgent: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPushSubscriptionEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number, endpoint: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.optionalKey(Schema.String),
          p256dh: Schema.optionalKey(Schema.String),
          auth: Schema.optionalKey(Schema.String),
          userAgent: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIdPushSubscriptionEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number, endpoint: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.Number,
          id: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [1],
            readOnly: true,
          }),
          email: Schema.String.annotate({ jsonSchemaExamples: ['hey@itsme.com'], readOnly: true }),
          username: Schema.optionalKey(Schema.String),
          plexToken: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          plexUsername: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          userType: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              jsonSchemaExamples: [1],
              readOnly: true,
            }),
          ),
          permissions: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          avatar: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          createdAt: Schema.String.annotate({
            jsonSchemaExamples: ['2020-09-02T05:02:23.000Z'],
            readOnly: true,
          }),
          updatedAt: Schema.String.annotate({
            jsonSchemaExamples: ['2020-09-02T05:02:23.000Z'],
            readOnly: true,
          }),
          requestCount: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [5], readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.Number,
          take: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [20] }),
          ),
          skip: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageInfo: Schema.optionalKey(PageInfoSchema),
          results: Schema.optionalKey(Schema.Array(MediaRequestSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdQuota: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie: Schema.optionalKey(
            Schema.Struct({
              days: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
              limit: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
              used: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [6] })),
              remaining: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4] })),
              restricted: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
            }),
          ),
          tv: Schema.optionalKey(
            Schema.Struct({
              days: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
              limit: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
              used: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [6] })),
              remaining: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4] })),
              restricted: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdWatchlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.Number,
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number),
          totalPages: Schema.optionalKey(Schema.Number),
          totalResults: Schema.optionalKey(Schema.Number),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                tmdbId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                ratingKey: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsMain: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mr User'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsMain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.Number,
          username: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mr User'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsPassword: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hasPassword: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.Number,
          currentPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
          newPassword: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsNotifications: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number })))
    .output(Schema.toStandardSchemaV1(UserSettingsNotificationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.Number,
          notificationTypes: Schema.optionalKey(NotificationAgentTypesSchema),
          emailEnabled: Schema.optionalKey(Schema.Boolean),
          pgpKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
          discordEnabled: Schema.optionalKey(Schema.Boolean),
          discordEnabledTypes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          discordId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          pushbulletAccessToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
          pushoverApplicationToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
          pushoverUserKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
          pushoverSound: Schema.optionalKey(Schema.NullOr(Schema.String)),
          telegramEnabled: Schema.optionalKey(Schema.Boolean),
          telegramBotUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
          telegramChatId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          telegramSendSilently: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSettingsNotificationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissions: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.Number, permissions: Schema.Number }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissions: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdWatchData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recentlyWatched: Schema.optionalKey(Schema.Array(MediaInfoSchema)),
          playCount: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
