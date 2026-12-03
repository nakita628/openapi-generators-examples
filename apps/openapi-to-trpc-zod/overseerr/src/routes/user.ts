import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        take: z
          .number()
          .nullable()
          .meta({ examples: [20] })
          .exactOptional(),
        skip: z
          .number()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        sort: z
          .enum(['created', 'updated', 'requests', 'displayname'])
          .default('created')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        pageInfo: PageInfoSchema.exactOptional(),
        results: z.array(UserSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUser: t.procedure
    .input(
      z.object({ ids: z.array(z.int()).exactOptional(), permissions: z.int().exactOptional() }),
    )
    .output(z.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUser: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({ examples: ['hey@itsme.com'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        permissions: z.number().exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserImportFromPlex: t.procedure
    .input(z.object({ plexIds: z.array(z.string()).exactOptional() }))
    .output(z.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserRegisterPushSubscription: t.procedure
    .input(
      z.object({
        endpoint: z.string(),
        auth: z.string(),
        p256dh: z.string(),
        userAgent: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPushSubscriptions: t.procedure
    .input(z.object({ userId: z.number() }))
    .output(
      z.object({
        endpoint: z.string().exactOptional(),
        p256dh: z.string().exactOptional(),
        auth: z.string().exactOptional(),
        userAgent: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPushSubscriptionEndpoint: t.procedure
    .input(z.object({ userId: z.number(), endpoint: z.string() }))
    .output(
      z.object({
        endpoint: z.string().exactOptional(),
        p256dh: z.string().exactOptional(),
        auth: z.string().exactOptional(),
        userAgent: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIdPushSubscriptionEndpoint: t.procedure
    .input(z.object({ userId: z.number(), endpoint: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(z.object({ userId: z.number() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserId: t.procedure
    .input(
      z.object({
        userId: z.number(),
        id: z.int().meta({ examples: [1], readOnly: true }),
        email: z.string().meta({ examples: ['hey@itsme.com'], readOnly: true }),
        username: z.string().exactOptional(),
        plexToken: z.string().meta({ readOnly: true }).exactOptional(),
        plexUsername: z.string().meta({ readOnly: true }).exactOptional(),
        userType: z
          .int()
          .meta({ examples: [1], readOnly: true })
          .exactOptional(),
        permissions: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        avatar: z.string().meta({ readOnly: true }).exactOptional(),
        createdAt: z.string().meta({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
        updatedAt: z.string().meta({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
        requestCount: z
          .number()
          .meta({ examples: [5], readOnly: true })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure
    .input(z.object({ userId: z.number() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdRequests: t.procedure
    .input(
      z.object({
        userId: z.number(),
        take: z
          .number()
          .nullable()
          .meta({ examples: [20] })
          .exactOptional(),
        skip: z
          .number()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        pageInfo: PageInfoSchema.exactOptional(),
        results: z.array(MediaRequestSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdQuota: t.procedure
    .input(z.object({ userId: z.number() }))
    .output(
      z.object({
        movie: z
          .object({
            days: z
              .number()
              .meta({ examples: [7] })
              .exactOptional(),
            limit: z
              .number()
              .meta({ examples: [10] })
              .exactOptional(),
            used: z
              .number()
              .meta({ examples: [6] })
              .exactOptional(),
            remaining: z
              .number()
              .meta({ examples: [4] })
              .exactOptional(),
            restricted: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
          })
          .exactOptional(),
        tv: z
          .object({
            days: z
              .number()
              .meta({ examples: [7] })
              .exactOptional(),
            limit: z
              .number()
              .meta({ examples: [10] })
              .exactOptional(),
            used: z
              .number()
              .meta({ examples: [6] })
              .exactOptional(),
            remaining: z
              .number()
              .meta({ examples: [4] })
              .exactOptional(),
            restricted: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdWatchlist: t.procedure
    .input(
      z.object({
        userId: z.number(),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z.number().exactOptional(),
        totalPages: z.number().exactOptional(),
        totalResults: z.number().exactOptional(),
        results: z
          .array(
            z.object({
              tmdbId: z
                .number()
                .meta({ examples: [1] })
                .exactOptional(),
              ratingKey: z.string().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsMain: t.procedure
    .input(z.object({ userId: z.number() }))
    .output(
      z.object({
        username: z
          .string()
          .meta({ examples: ['Mr User'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsMain: t.procedure
    .input(z.object({ userId: z.number(), username: z.string().nullable().exactOptional() }))
    .output(
      z.object({
        username: z
          .string()
          .meta({ examples: ['Mr User'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsPassword: t.procedure
    .input(z.object({ userId: z.number() }))
    .output(
      z.object({
        hasPassword: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsPassword: t.procedure
    .input(
      z.object({
        userId: z.number(),
        currentPassword: z.string().nullable().exactOptional(),
        newPassword: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsNotifications: t.procedure
    .input(z.object({ userId: z.number() }))
    .output(UserSettingsNotificationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsNotifications: t.procedure
    .input(
      z.object({
        userId: z.number(),
        notificationTypes: NotificationAgentTypesSchema.exactOptional(),
        emailEnabled: z.boolean().exactOptional(),
        pgpKey: z.string().nullable().exactOptional(),
        discordEnabled: z.boolean().exactOptional(),
        discordEnabledTypes: z.number().nullable().exactOptional(),
        discordId: z.string().nullable().exactOptional(),
        pushbulletAccessToken: z.string().nullable().exactOptional(),
        pushoverApplicationToken: z.string().nullable().exactOptional(),
        pushoverUserKey: z.string().nullable().exactOptional(),
        pushoverSound: z.string().nullable().exactOptional(),
        telegramEnabled: z.boolean().exactOptional(),
        telegramBotUsername: z.string().nullable().exactOptional(),
        telegramChatId: z.string().nullable().exactOptional(),
        telegramSendSilently: z.boolean().nullable().exactOptional(),
      }),
    )
    .output(UserSettingsNotificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsPermissions: t.procedure
    .input(z.object({ userId: z.number() }))
    .output(
      z.object({
        permissions: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsPermissions: t.procedure
    .input(z.object({ userId: z.number(), permissions: z.number() }))
    .output(
      z.object({
        permissions: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdWatchData: t.procedure
    .input(z.object({ userId: z.number() }))
    .output(
      z.object({
        recentlyWatched: z.array(MediaInfoSchema).exactOptional(),
        playCount: z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
