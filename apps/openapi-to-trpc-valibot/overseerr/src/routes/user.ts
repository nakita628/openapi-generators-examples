import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        take: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [20] }))),
        skip: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [0] }))),
        sort: v.optional(v.picklist(['created', 'updated', 'requests', 'displayname']), 'created'),
      }),
    )
    .output(v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(UserSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUser: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.array(v.pipe(v.number(), v.integer())),
          permissions: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUser: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['hey@itsme.com'] })),
          username: v.string(),
          permissions: v.number(),
        }),
      ),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserImportFromPlex: t.procedure
    .input(v.partial(v.object({ plexIds: v.array(v.string()) })))
    .output(v.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserRegisterPushSubscription: t.procedure
    .input(
      v.object({
        endpoint: v.string(),
        auth: v.string(),
        p256dh: v.string(),
        userAgent: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPushSubscriptions: t.procedure
    .input(v.object({ userId: v.number() }))
    .output(
      v.partial(
        v.object({
          endpoint: v.string(),
          p256dh: v.string(),
          auth: v.string(),
          userAgent: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPushSubscriptionEndpoint: t.procedure
    .input(v.object({ userId: v.number(), endpoint: v.string() }))
    .output(
      v.partial(
        v.object({
          endpoint: v.string(),
          p256dh: v.string(),
          auth: v.string(),
          userAgent: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIdPushSubscriptionEndpoint: t.procedure
    .input(v.object({ userId: v.number(), endpoint: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(v.object({ userId: v.number() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserId: t.procedure
    .input(
      v.object({
        userId: v.number(),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1], readOnly: true })),
        email: v.pipe(v.string(), v.metadata({ examples: ['hey@itsme.com'], readOnly: true })),
        username: v.optional(v.string()),
        plexToken: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        plexUsername: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        userType: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1], readOnly: true })),
        ),
        permissions: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        avatar: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        createdAt: v.pipe(
          v.string(),
          v.metadata({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.metadata({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
        ),
        requestCount: v.optional(v.pipe(v.number(), v.metadata({ examples: [5], readOnly: true }))),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure
    .input(v.object({ userId: v.number() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdRequests: t.procedure
    .input(
      v.object({
        userId: v.number(),
        take: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [20] }))),
        skip: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [0] }))),
      }),
    )
    .output(v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(MediaRequestSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdQuota: t.procedure
    .input(v.object({ userId: v.number() }))
    .output(
      v.partial(
        v.object({
          movie: v.partial(
            v.object({
              days: v.pipe(v.number(), v.metadata({ examples: [7] })),
              limit: v.pipe(v.number(), v.metadata({ examples: [10] })),
              used: v.pipe(v.number(), v.metadata({ examples: [6] })),
              remaining: v.pipe(v.number(), v.metadata({ examples: [4] })),
              restricted: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            }),
          ),
          tv: v.partial(
            v.object({
              days: v.pipe(v.number(), v.metadata({ examples: [7] })),
              limit: v.pipe(v.number(), v.metadata({ examples: [10] })),
              used: v.pipe(v.number(), v.metadata({ examples: [6] })),
              remaining: v.pipe(v.number(), v.metadata({ examples: [4] })),
              restricted: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
      v.object({
        userId: v.number(),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.number(),
          totalPages: v.number(),
          totalResults: v.number(),
          results: v.array(
            v.partial(
              v.object({
                tmdbId: v.pipe(v.number(), v.metadata({ examples: [1] })),
                ratingKey: v.string(),
                type: v.string(),
                title: v.string(),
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
    .input(v.object({ userId: v.number() }))
    .output(
      v.partial(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['Mr User'] })) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsMain: t.procedure
    .input(v.object({ userId: v.number(), username: v.optional(v.nullable(v.string())) }))
    .output(
      v.partial(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['Mr User'] })) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsPassword: t.procedure
    .input(v.object({ userId: v.number() }))
    .output(
      v.partial(v.object({ hasPassword: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsPassword: t.procedure
    .input(
      v.object({
        userId: v.number(),
        currentPassword: v.optional(v.nullable(v.string())),
        newPassword: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsNotifications: t.procedure
    .input(v.object({ userId: v.number() }))
    .output(UserSettingsNotificationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsNotifications: t.procedure
    .input(
      v.object({
        userId: v.number(),
        notificationTypes: v.optional(NotificationAgentTypesSchema),
        emailEnabled: v.optional(v.boolean()),
        pgpKey: v.optional(v.nullable(v.string())),
        discordEnabled: v.optional(v.boolean()),
        discordEnabledTypes: v.optional(v.nullable(v.number())),
        discordId: v.optional(v.nullable(v.string())),
        pushbulletAccessToken: v.optional(v.nullable(v.string())),
        pushoverApplicationToken: v.optional(v.nullable(v.string())),
        pushoverUserKey: v.optional(v.nullable(v.string())),
        pushoverSound: v.optional(v.nullable(v.string())),
        telegramEnabled: v.optional(v.boolean()),
        telegramBotUsername: v.optional(v.nullable(v.string())),
        telegramChatId: v.optional(v.nullable(v.string())),
        telegramSendSilently: v.optional(v.nullable(v.boolean())),
      }),
    )
    .output(UserSettingsNotificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsPermissions: t.procedure
    .input(v.object({ userId: v.number() }))
    .output(v.partial(v.object({ permissions: v.pipe(v.number(), v.metadata({ examples: [2] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsPermissions: t.procedure
    .input(v.object({ userId: v.number(), permissions: v.number() }))
    .output(v.partial(v.object({ permissions: v.pipe(v.number(), v.metadata({ examples: [2] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdWatchData: t.procedure
    .input(v.object({ userId: v.number() }))
    .output(
      v.partial(v.object({ recentlyWatched: v.array(MediaInfoSchema), playCount: v.number() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
