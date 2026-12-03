import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNotificationsDeleteSelectedJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)),
          ),
          starred: Schema.optionalKey(Schema.Boolean),
          archive: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsLookupJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(SubjectUrlResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsMarkReadSelectedJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotificationsMuteSelectedJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotificationsIdStarJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotificationsSyncJson: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsSyncingJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Any error from the last sync job',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ error: null }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsUnreadCountJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of unread notifications.',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPinnedSearchesJson: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PinnedSearchSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPinnedSearchesJson: t.procedure
    .input(Schema.toStandardSchemaV1(WritePinnedSearchSchema))
    .output(Schema.toStandardSchemaV1(PinnedSearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPinnedSearchesIdJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number })))
    .output(Schema.toStandardSchemaV1(PinnedSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPinnedSearchesIdJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPinnedSearchesIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number,
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['foo'] })),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bar'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PinnedSearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersProfileJson: t.procedure.output(Schema.toStandardSchemaV1(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUsersIdJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number,
          personal_access_token: Schema.optionalKey(Schema.String),
          refresh_interval: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefreshSettingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
