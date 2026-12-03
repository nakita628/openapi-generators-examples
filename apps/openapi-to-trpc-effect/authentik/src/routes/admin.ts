import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AppSchema,
  FileListSchema,
  PatchedSettingsRequestSchema,
  SettingsRequestSchema,
  SettingsSchema,
  SystemInfoSchema,
  UsageEnumSchema,
  UsedBySchema,
  VersionHistorySchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminApps: t.procedure.output(Schema.toStandardSchemaV1(Schema.Array(AppSchema))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          manageable_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          search: Schema.optionalKey(Schema.String),
          usage: UsageEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('media'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FileListSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminFile: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          usage: UsageEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('media'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminFileUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter_has_attributes: Schema.optionalKey(Schema.NullOr(Schema.Boolean)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AppSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSettings: t.procedure.output(Schema.toStandardSchemaV1(SettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminSettings: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(SettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminSettings: t.procedure
    .input(Schema.toStandardSchemaV1(PatchedSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(SettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSystem: t.procedure.output(Schema.toStandardSchemaV1(SystemInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminSystem: t.procedure.output(Schema.toStandardSchemaV1(SystemInfoSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminVersion: t.procedure.output(Schema.toStandardSchemaV1(VersionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminVersionHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VersionHistorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminVersionHistoryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(VersionHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
