import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  NotificationsSchema,
  PinnedSearchSchema,
  RefreshSettingSchema,
  SubjectUrlResponseSchema,
  UserSchema,
  WritePinnedSearchSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiNotificationsArchiveSelectedJson: t.procedure
    .input(z.object({ id: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNotificationsDeleteSelectedJson: t.procedure
    .input(z.object({ id: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsJson: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        per_page: z.int().max(100).exactOptional(),
        starred: z.boolean().exactOptional(),
        archive: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(NotificationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsLookupJson: t.procedure
    .input(z.object({ url: z.string().exactOptional() }))
    .output(SubjectUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsMarkReadSelectedJson: t.procedure
    .input(z.object({ id: z.array(z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotificationsMuteSelectedJson: t.procedure
    .input(z.object({ id: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotificationsIdStarJson: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiNotificationsSyncJson: t.procedure
    .output(z.object({}).meta({ examples: [{}] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsSyncingJson: t.procedure
    .output(
      z
        .object({
          error: z
            .string()
            .nullable()
            .meta({ description: 'Any error from the last sync job' })
            .exactOptional(),
        })
        .meta({ examples: [{ error: null }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsUnreadCountJson: t.procedure
    .output(
      z.object({
        count: z
          .number()
          .meta({ description: 'The number of unread notifications.', examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPinnedSearchesJson: t.procedure.output(z.array(PinnedSearchSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPinnedSearchesJson: t.procedure
    .input(WritePinnedSearchSchema)
    .output(PinnedSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPinnedSearchesIdJson: t.procedure
    .input(z.object({ id: z.number() }))
    .output(PinnedSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPinnedSearchesIdJson: t.procedure.input(z.object({ id: z.number() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiPinnedSearchesIdJson: t.procedure
    .input(
      z.object({
        id: z.number(),
        query: z
          .string()
          .meta({ examples: ['foo'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['bar'] })
          .exactOptional(),
      }),
    )
    .output(PinnedSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersProfileJson: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUsersIdJson: t.procedure
    .input(z.object({ id: z.number() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersIdJson: t.procedure
    .input(
      z.object({
        id: z.number(),
        personal_access_token: z.string().exactOptional(),
        refresh_interval: z.number().exactOptional(),
      }),
    )
    .output(RefreshSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
