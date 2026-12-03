import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ id: v.array(v.string()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNotificationsDeleteSelectedJson: t.procedure
    .input(v.partial(v.object({ id: v.array(v.string()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsJson: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer(), v.maxValue(100)),
          starred: v.boolean(),
          archive: v.boolean(),
          q: v.string(),
        }),
      ),
    )
    .output(NotificationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsLookupJson: t.procedure
    .input(v.partial(v.object({ url: v.string() })))
    .output(SubjectUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsMarkReadSelectedJson: t.procedure
    .input(v.partial(v.object({ id: v.array(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotificationsMuteSelectedJson: t.procedure
    .input(v.partial(v.object({ id: v.array(v.string()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotificationsIdStarJson: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiNotificationsSyncJson: t.procedure
    .output(v.pipe(v.object({}), v.metadata({ examples: [{}] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsSyncingJson: t.procedure
    .output(
      v.pipe(
        v.partial(
          v.object({
            error: v.pipe(
              v.nullable(v.string()),
              v.description('Any error from the last sync job'),
            ),
          }),
        ),
        v.metadata({ examples: [{ error: null }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsUnreadCountJson: t.procedure
    .output(
      v.partial(
        v.object({
          count: v.pipe(
            v.number(),
            v.description('The number of unread notifications.'),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPinnedSearchesJson: t.procedure.output(v.array(PinnedSearchSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPinnedSearchesJson: t.procedure
    .input(WritePinnedSearchSchema)
    .output(PinnedSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPinnedSearchesIdJson: t.procedure
    .input(v.object({ id: v.number() }))
    .output(PinnedSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPinnedSearchesIdJson: t.procedure.input(v.object({ id: v.number() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiPinnedSearchesIdJson: t.procedure
    .input(
      v.object({
        id: v.number(),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['foo'] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['bar'] }))),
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
    .input(v.object({ id: v.number() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersIdJson: t.procedure
    .input(
      v.object({
        id: v.number(),
        personal_access_token: v.optional(v.string()),
        refresh_interval: v.optional(v.number()),
      }),
    )
    .output(RefreshSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
