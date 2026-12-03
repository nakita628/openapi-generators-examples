import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getAdminApps: t.procedure.output(v.array(AppSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminFile: t.procedure
    .input(
      v.object({
        manageable_only: v.optional(v.boolean(), false),
        search: v.optional(v.string()),
        usage: v.optional(UsageEnumSchema, 'media'),
      }),
    )
    .output(v.array(FileListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminFile: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminFile: t.procedure
    .input(v.object({ name: v.optional(v.string()), usage: v.optional(UsageEnumSchema, 'media') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminFileUsedBy: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminModels: t.procedure
    .input(v.partial(v.object({ filter_has_attributes: v.nullable(v.boolean()) })))
    .output(v.array(AppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSettings: t.procedure.output(SettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminSettings: t.procedure
    .input(SettingsRequestSchema)
    .output(SettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminSettings: t.procedure
    .input(PatchedSettingsRequestSchema)
    .output(SettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSystem: t.procedure.output(SystemInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminSystem: t.procedure.output(SystemInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminVersion: t.procedure.output(VersionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminVersionHistory: t.procedure
    .input(
      v.partial(
        v.object({
          build: v.string(),
          ordering: v.string(),
          search: v.string(),
          version: v.string(),
        }),
      ),
    )
    .output(v.array(VersionHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminVersionHistoryId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(VersionHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
